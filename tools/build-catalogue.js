#!/usr/bin/env node
/* URBALUX : génère le catalogue PDF à partir de catalogue.js et fiches.js.
     node tools/build-catalogue.js            -> catalogue.pdf (écran) + catalogue-impression.pdf (imprimeur, fond perdu 3 mm)
     node tools/build-catalogue.js --html     -> écrit aussi tools/catalogue/out.html (contrôle)
   Rien à modifier quand on ajoute un produit ou une fiche : le catalogue se refait tout seul.
   Familles imposées : tools/catalogue/familles.js */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const QR = require("qrcode");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://urbalux-dz.com";
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const { GROUPS, CATALOG, SPECS } = new Function(rd("catalogue.js") + "\n" + rd("fiches.js") + "\n;return {GROUPS,CATALOG,SPECS};")();
const FAMS = require("./catalogue/familles.js");
const INDEX = rd("index.html");
const T = k => { const m = INDEX.match(new RegExp('data-i="' + k + '">([^<]*)<')); return m ? m[1] : ""; };

const esc = s => String(s).replace(/&(?!amp;|#)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const img = f => "file://" + path.join(ROOT, "img/catalogue", f);
const MOIS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const now = new Date(), EDITION = "Édition " + MOIS[now.getMonth()] + " " + now.getFullYear();

/* ---------- familles ---------- */
const stem = n => n.replace(/\(modèle \d+\)/g, "").replace(/\b\d+([.,]\d+)?\s?(W|KW|kW|Wc)\b/g, "")
  .replace(/\s*[–\/]\s*(?=[–\/]|$)/g, "").replace(/[–\/]\s*$/, "").replace(/\s+[–\/]\s+/g, " ").replace(/\s{2,}/g, " ").trim();

function families(g) {
  const fams = [];
  for (const p of CATALOG.filter(p => p.g === g.id)) {
    const ex = FAMS.find(x => x.re.test(p.n)); let f;
    if (ex) f = fams.find(x => x.ex === ex);
    else if (SPECS[p.n]) f = fams.find(x => !x.ex && x.ps.some(q => SPECS[q.n] && (q.n === p.n || SPECS[q.n].sub === SPECS[p.n].sub)));
    else f = fams.find(x => !x.ex && !x.ps.some(q => SPECS[q.n]) && x.stem === stem(p.n));
    if (!f) { f = { ex, stem: ex ? ex.title : stem(p.n), ps: [] }; fams.push(f); }
    f.ps.push(p);
    if (!ex && SPECS[p.n] && !f.fstem) f.fstem = stem(p.n);
  }
  for (const f of fams.filter(f => !f.ps.some(p => SPECS[p.n]))) {
    const t = fams.find(x => x !== f && x.fstem && x.fstem === f.stem);
    if (t) { t.ps.push(...f.ps); f.ps = []; }
  }
  return fams.filter(f => f.ps.length).map(f => ({ ...f, fiche: f.ps.some(p => SPECS[p.n]) }));
}

const nice = s => s.replace(/(\d)([.,]?\d*)\s?(KW|kW)\b/g, (m, a, b) => a + b.replace(".", ",") + " kW").replace(/(\d)\s?W\b/g, "$1 W").trim();
function label(name, fam) {
  let s = name;
  const st = fam.ex ? commonPrefix(fam.ps.map(p => p.n)) : fam.stem;
  if (st && s.startsWith(st)) s = s.slice(st.length);
  else for (const w of st.split(" ")) s = s.replace(new RegExp("(^|\\s)" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=\\s|$)"), " ");
  s = s.replace(/\(modèle \d+\)/g, "").replace(/\s{2,}/g, " ").trim();
  return nice(s || name.replace(/\s*\(modèle \d+\)/g, ""));
}
function commonPrefix(ns) {
  const w = ns.map(n => n.split(" ")); const out = [];
  for (let i = 0; i < w[0].length; i++) { if (w.every(x => x[i] === w[0][i])) out.push(w[0][i]); else break; }
  return out.join(" ");
}

/* ---------- fiche condensée ---------- */
const short = (v, n) => { v = String(v); return v.length > n ? v.slice(0, n - 1).replace(/[\s,;·]+\S*$/, "") + "…" : v; };
function rowsOf(f, i) {
  const m = new Map(); let sec = "";
  for (const r of f.s || []) {
    if (r.length === 1 && String(r[0]).startsWith("#")) { sec = r[0].slice(1); continue; }
    const v = Array.isArray(r[1]) ? r[1][i] : r[1];
    if (v !== undefined && v !== null && v !== "") m.set(r[0], { v: String(v), sec });
  }
  return m;
}
function itemsOf(fam) {
  const it = [];
  for (const p of fam.ps) {
    const f = SPECS[p.n]; if (!f) continue;
    if (f.v && f.v.length > 1) f.v.forEach((lab, i) => it.push({ lab: nice(String(lab)), p, f, m: rowsOf(f, i) }));
    else it.push({ lab: label(p.n, fam), p, f, m: rowsOf(f, 0) });
  }
  return it;
}
const KEYCOL = /Puissance|Capacité|Flux|Courant|Tension nominale|Dimensions|Poids|Hauteur|Pmax|Imp\b|Voc|Isc|Calibre|Débit|HMT|Section|Énergie/i;
const SKIPCOMMON = /^(Référence|Modèle|Marque)/i;

function numRange(vals) {
  const p = vals.map(v => { const m = String(v).match(/^≈?\s*([\d\s ]+(?:[.,]\d+)?)\s*(.*)$/); return m ? { n: parseFloat(m[1].replace(/[\s ]/g, "").replace(",", ".")), u: m[2].trim(), raw: v } : null; });
  if (p.some(x => !x) || new Set(p.map(x => x.u)).size > 1) return null;
  const s = p.slice().sort((a, b) => a.n - b.n), a = s[0].raw.replace(/^≈\s*/, ""), b = s[s.length - 1].raw.replace(/^≈\s*/, "");
  return a === b ? a : a.replace(" " + p[0].u, "").replace(p[0].u, "") + " – " + b;
}

function condensed(fam) {
  const it = itemsOf(fam), fs0 = it[0].f, single = fam.ps.length === 1;
  const fiches = [...new Set(it.map(x => x.f))];
  // points clés
  const hl = [];
  for (const [k, v] of fs0.hl || []) {
    const vals = fiches.map(f => (f.hl || []).find(h => h[0] === k)).filter(Boolean).map(h => h[1]);
    if (vals.length < fiches.length) continue;
    if (new Set(vals).size === 1) hl.push([k, v]);
    else { const r = numRange(vals); if (r) hl.push([k, r]); }
  }
  // tableau de gamme
  let table = null;
  const tj = fiches.map(f => JSON.stringify(f.t || null));
  if (fs0.t && new Set(tj).size === 1) table = { cap: fs0.t.cap || "Gamme disponible", h: fs0.t.h, r: fs0.t.r };
  else if (it.length > 1) {
    const keys = []; for (const x of it) for (const k of x.m.keys()) if (!keys.includes(k)) keys.push(k);
    let diff = keys.filter(k => new Set(it.map(x => x.m.get(k) ? x.m.get(k).v : "—")).size > 1);
    diff = diff.filter(k => KEYCOL.test(k)).concat(diff.filter(k => !KEYCOL.test(k))).slice(0, 5);
    diff = keys.filter(k => diff.includes(k));
    table = { cap: "Modèles disponibles", h: ["Modèle", ...diff], r: it.map(x => [x.lab, ...diff.map(k => x.m.get(k) ? short(x.m.get(k).v, 34) : "—")]) };
  }
  // caractéristiques communes
  const inTable = new Set(table ? table.h : []);
  const common = [], max = single ? 12 : 10;
  for (const [k, o] of it[0].m) {
    if (inTable.has(k) || SKIPCOMMON.test(k) || o.v.length > 90) continue;
    if (!it.every(x => x.m.get(k) && x.m.get(k).v === o.v)) continue;
    common.push([k, short(o.v, 64)]);
    if (common.length >= max) break;
  }
  const others = [...new Set(fam.ps.filter(p => !SPECS[p.n]).map(p => label(p.n, fam)))];
  return { hl: hl.slice(0, 4), table, common, use: fs0.use, note: fs0.note, sub: fs0.sub, others };
}

/* ---------- lien direct produit (même règle que prodSlug() dans index.html) ---------- */
const sl = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const prodUrl = p => { const i = CATALOG.indexOf(p), s0 = sl(p.n); let k = 1; for (let j = 0; j < i; j++) if (sl(CATALOG[j].n) === s0) k++; return SITE + "/#produit/" + s0 + (k > 1 ? "-" + k : ""); };

/* ---------- QR ---------- */
const qrCache = new Map();
async function qr(url, dark = "#071A3F") {
  const k = url + dark;
  if (!qrCache.has(k)) qrCache.set(k, await QR.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark, light: "#0000" } }));
  return qrCache.get(k);
}
const famUrl = (fam, g) => { const c = commonPrefix(fam.ps.map(p => p.n)); return c.split(" ").length >= 2 ? SITE + "/#recherche/" + encodeURIComponent(c) : SITE + "/#gamme/" + g.id; };

/* ---------- rendu HTML ---------- */
function titleOf(fam) {
  if (fam.ex) return fam.ex.title;
  if (fam.ps.length === 1) return nice(fam.ps[0].n);
  return nice(fam.fstem || fam.stem);
}

async function ficheBlock(fam, g, solo) {
  const c = condensed(fam);
  const imgs = [...new Set(fam.ps.map(p => p.i))];
  const thumbs = imgs.slice(1, 5).map(i => `<img src="${img(i)}">`).join("");
  const tbl = c.table ? `<div class="tb"><div class="cap">${esc(c.table.cap)}</div><table><thead><tr>${c.table.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${c.table.r.map(r => `<tr>${r.map((v, i) => `<td${i ? "" : ' class="m"'}>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  return `<article class="fam${solo ? " solo" : ""}">
  <header><h3>${esc(titleOf(fam))}</h3><p>${esc(short(c.sub || "", solo ? 230 : 170))}</p></header>
  <div class="top">
    <div class="ph"><img src="${img(imgs[0])}">${thumbs ? `<div class="th">${thumbs}</div>` : ""}</div>
    <div class="kp">${c.hl.map(([k, v]) => `<div class="k"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}
      <div class="qr">${await qr(famUrl(fam, g))}<span>Voir sur<br><b>urbalux-dz.com</b></span></div></div>
  </div>
  ${tbl}
  ${c.common.length ? `<div class="cm"><div class="cap">Caractéristiques communes</div><dl>${c.common.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>` : ""}
  ${c.others.length ? `<p class="oth"><b>Autres modèles disponibles :</b> ${esc(c.others.join(" · "))}</p>` : ""}
  ${c.use ? `<p class="use"><b>Applications :</b> ${esc(short(c.use, 200))}</p>` : ""}
</article>`;
}

function card(fam) {
  const labs = fam.ps.map(p => label(p.n, fam));
  const imgs = [...new Set(fam.ps.map(p => p.i))];
  let sub = "";
  if (fam.ps.length > 1) {
    const pw = [...new Set(fam.ps.map(p => (p.n.match(/\d+([.,]\d+)?\s?(KW|kW|W)\b/g) || []).map(nice).join(" / ")).filter(Boolean))];
    sub = pw.length > 1 || fam.ex ? "Disponible : " + [...new Set(labs.map(l => l.replace(/\s*\(modèle \d+\)/, "")))].join(" · ") : fam.ps.length + " modèles";
  }
  return `<div class="card"><div class="ci"><img src="${img(imgs[0])}">${imgs.length > 1 ? `<span class="n">${imgs.length} modèles</span>` : ""}</div><b>${esc(titleOf(fam))}</b>${sub ? `<span>${esc(short(sub, 120))}</span>` : ""}</div>`;
}

async function pcard(p) {
  const f = SPECS[p.n];
  const hl = f ? (f.hl || []).slice(0, 3).map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(short(v, 30))}</b></li>`).join("") : "";
  return `<div class="pc"><div class="pi"><img src="${img(p.i)}">${f ? '<em>Fiche technique</em>' : ""}</div>
  <h5>${esc(nice(p.n))}</h5>
  <div class="pb2">${hl ? `<ul>${hl}</ul>` : '<p class="nf">Fiche technique<br>sur demande</p>'}<div class="pq">${await qr(prodUrl(p))}<span>${f ? "Fiche complète" : "Voir le produit"}</span></div></div></div>`;
}

const DOM = { energie: "Énergie solaire", eclairage: "Éclairage" };
async function build(opt) {
  const groups = GROUPS.filter(g => CATALOG.some(p => p.g === g.id));
  const body = [];
  for (const [gi, g] of groups.entries()) {
    const fams = families(g), n = CATALOG.filter(p => p.g === g.id).length;
    const withF = fams.filter(f => f.fiche), noF = fams.filter(f => !f.fiche);
    const perPage = g.id === "panneaux";
    const gh = `<div class="gh"><div><span class="mk">@@G${gi}@@</span><em>${esc(DOM[g.d] || "")} · ${String(gi + 1).padStart(2, "0")}</em><h2>${esc(g.fr)}</h2><p>${n} produit${n > 1 ? "s" : ""}</p></div><img src="${img(g.cover)}"></div>`;
    const ps = fams.flatMap(f => f.ps);
    const cards = [];
    for (const p of ps) cards.push(await pcard(p));
    body.push(`<section class="grp" id="g-${g.id}">${gh}<div class="pg3">${cards.join("")}</div></section>`);
  }
  const toc = groups.map((g, i) => `<li><span class="no">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(g.fr)}</span><span class="d"></span><span class="pg">${opt.pages ? opt.pages[i] : "00"}</span></li>`).join("");
  const svc = [1, 2, 3, 4].map(i => `<div><b>${T("s" + i + "t")}</b><p>${T("s" + i + "p")}</p></div>`).join("");
  const why = [1, 2, 3, 4].map(i => `<li><b>${T("w" + i + "t")}</b> ${T("w" + i + "p")}</li>`).join("");
  const B = opt.bleed;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page{size:${210 + 2 * B}mm ${297 + 2 * B}mm;margin:${14 + B}mm ${14 + B}mm ${17 + B}mm}
@page full{margin:0}
:root{--blue:#0B45C8;--navy:#071A3F;--navy2:#0C2554;--green:#14A83C;--ink:#1F2933;--muted:#5B6B7F;--line:#E3E8F0;--bg:#F4F6FA}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Poppins,Arial,sans-serif;color:var(--ink);font-size:8.6pt;line-height:1.42}
.full{page:full;width:${210 + 2 * B}mm;height:${297 + 2 * B}mm;position:relative;overflow:hidden;break-after:page}
.mk{font-size:1px;color:#fff}
.part-inner .full{display:none}.part-cover>:not(.cover),.part-back>:not(.back){display:none}
.keep{break-inside:avoid}.g2{margin-top:4mm}
.final .mk{display:none}
/* couverture */
.cover{background:linear-gradient(160deg,var(--navy) 0%,var(--navy2) 55%,#0B3A9E 100%);color:#fff}
.cover .bgi{position:absolute;inset:0;background:url(file://${ROOT}/img/hero-route.jpg) center/cover;opacity:.28}
.cover .in{position:absolute;inset:${B + 18}mm ${B + 18}mm ${B + 20}mm;display:flex;flex-direction:column}
.cover .logo{width:62mm}
.cover h1{font-size:44pt;line-height:1.02;font-weight:800;margin-top:auto;letter-spacing:-.5pt}
.cover h1 span{color:#2DD45E}
.cover .sub{font-size:14pt;font-weight:500;margin-top:5mm;opacity:.92}
.cover .bar{height:2.2mm;width:40mm;background:var(--green);border-radius:2mm;margin:9mm 0 7mm}
.cover .chips{display:flex;gap:3mm;flex-wrap:wrap}
.cover .chips span{border:1px solid #ffffff55;border-radius:20mm;padding:1.6mm 4.5mm;font-size:9pt}
.cover .ft{display:flex;justify-content:space-between;align-items:end;margin-top:14mm;font-size:9.5pt;opacity:.95}
.cover .ft b{font-size:13pt;display:block}
/* pages intérieures */
h2,h3,h4{color:var(--navy)}
.about h2{font-size:22pt;line-height:1.15;margin-bottom:3mm}.about h2 span{color:var(--green)}
.about .lead{font-size:10.5pt;color:var(--muted);max-width:165mm;margin-bottom:7mm}
.pil{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:8mm}
.pil>div{border-radius:4mm;padding:6mm;color:#fff;background:linear-gradient(135deg,var(--blue),var(--navy2))}
.pil>div:nth-child(2){background:linear-gradient(135deg,#0F8A33,var(--green))}
.pil b{font-size:13pt;display:block;margin-bottom:1.5mm}
.lbl{font-size:8pt;font-weight:700;letter-spacing:1.2pt;text-transform:uppercase;color:var(--green);margin-bottom:3mm}
.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-bottom:8mm}
.svc>div{background:var(--bg);border-radius:3mm;padding:4.5mm;border-top:1mm solid var(--blue)}
.svc b{color:var(--navy);font-size:10pt}.svc p{color:var(--muted);margin-top:1.5mm}
.why{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm;margin-bottom:8mm}
.why li{padding-left:5mm;position:relative}.why li:before{content:"";position:absolute;left:0;top:1.6mm;width:2.4mm;height:2.4mm;border-radius:50%;background:var(--green)}
.why b{color:var(--navy)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.stats div{border:1px solid var(--line);border-radius:3mm;padding:4mm;text-align:center}
.stats b{display:block;font-size:17pt;color:var(--blue);font-weight:800}
.toc{break-before:page}
.toc h2{font-size:22pt;margin-bottom:7mm}
.toc ol{list-style:none}
.toc li{display:flex;align-items:baseline;gap:4mm;padding:3.1mm 0;border-bottom:1px solid var(--line);font-size:11pt}
.toc .no{color:var(--green);font-weight:700;width:9mm}.toc .t{font-weight:600;color:var(--navy)}
.toc .d{flex:1;border-bottom:1px dotted #b9c3d3}.toc .pg{font-weight:700;color:var(--blue)}
.toc .hint{margin-top:8mm;display:flex;gap:5mm;align-items:center;background:var(--bg);border-radius:3mm;padding:5mm;color:var(--muted)}
.toc .hint svg{width:22mm;height:22mm;flex:none}
/* groupes */
.grp{break-before:page}
.gh{display:flex;justify-content:space-between;align-items:center;gap:6mm;background:linear-gradient(120deg,var(--navy),var(--blue));color:#fff;border-radius:4mm;padding:5mm 6mm;margin-bottom:6mm;overflow:hidden}
.gh em{font-style:normal;font-size:7.5pt;letter-spacing:1.4pt;text-transform:uppercase;color:#8CF0AC;font-weight:600}
.gh h2{color:#fff;font-size:19pt;line-height:1.15}
.gh p{opacity:.85;font-size:9pt}
.gh img{height:25mm;width:33mm;object-fit:contain;background:#fff;border-radius:2.5mm;flex:none}
.pb{break-before:page}
.fam{break-inside:avoid;border:1px solid var(--line);border-radius:3.5mm;padding:5mm;margin-bottom:5mm}
.fam header h3{font-size:13pt;line-height:1.2}
.fam header p{color:var(--muted);margin-top:1mm}
.fam .top{display:grid;grid-template-columns:62mm 1fr;gap:5mm;margin:4mm 0}
.solo .top{grid-template-columns:78mm 1fr}
.ph>img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:2.5mm}
.th{display:flex;gap:1.5mm;margin-top:1.5mm}.th img{width:13.5mm;height:10mm;object-fit:contain;border:1px solid var(--line);border-radius:1.5mm}
.kp{display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;align-content:start}
.k{background:var(--bg);border-left:1mm solid var(--green);border-radius:2mm;padding:2.4mm 3mm}
.k span{display:block;font-size:7pt;text-transform:uppercase;letter-spacing:.5pt;color:var(--muted)}
.k b{color:var(--navy);font-size:10pt;line-height:1.25}
.qr{grid-column:1/-1;display:flex;align-items:center;gap:3mm;margin-top:1mm;color:var(--muted);font-size:7.5pt;line-height:1.3}
.qr svg{width:17mm;height:17mm;flex:none}.qr b{color:var(--blue)}
.cap{font-size:7.5pt;font-weight:700;letter-spacing:1pt;text-transform:uppercase;color:var(--blue);margin-bottom:1.5mm}
.tb{margin-bottom:3.5mm}
table{width:100%;border-collapse:collapse;font-size:7.9pt}
th{background:var(--navy);color:#fff;text-align:left;padding:1.6mm 2mm;font-weight:600}
th:first-child{border-radius:1.5mm 0 0 0}th:last-child{border-radius:0 1.5mm 0 0}
td{padding:1.4mm 2mm;border-bottom:1px solid var(--line)}
tr:nth-child(even) td{background:#F8FAFD}td.m{font-weight:600;color:var(--navy)}
dl{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm}
dl>div{display:flex;gap:3mm;justify-content:space-between;border-bottom:1px solid var(--line);padding:1.2mm 0;break-inside:avoid}
dt{color:var(--muted)}dd{font-weight:600;text-align:right;color:var(--ink)}
.oth,.use{margin-top:2.5mm;font-size:8pt;color:var(--muted)}.oth b,.use b{color:var(--navy)}
.ot{font-size:11pt;margin:6mm 0 3mm;padding-left:3mm;border-left:1.2mm solid var(--green);break-after:avoid}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.card{break-inside:avoid;border:1px solid var(--line);border-radius:3mm;padding:3mm;display:flex;flex-direction:column;gap:1mm}
.ci{position:relative}.ci img{width:100%;aspect-ratio:4/3;object-fit:contain;display:block}
.ci .n{position:absolute;right:0;top:0;background:var(--green);color:#fff;font-size:6.8pt;border-radius:10mm;padding:.5mm 2mm}
.card b{color:var(--navy);font-size:9pt;line-height:1.25}.card span{color:var(--muted);font-size:7.6pt}
.pg3{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.pc{break-inside:avoid;border:1px solid var(--line);border-radius:3mm;padding:3mm;display:flex;flex-direction:column;height:60mm}
.pi{position:relative;height:27mm;margin-bottom:2mm}.pi img{width:100%;height:100%;object-fit:contain}
.pi em{position:absolute;left:0;top:0;font-style:normal;background:var(--green);color:#fff;font-size:6.3pt;font-weight:600;border-radius:10mm;padding:.4mm 2mm}
.pc h5{font-size:8.4pt;line-height:1.25;color:var(--navy);font-weight:700;min-height:6.6mm}
.pc ul{list-style:none}
.pc li{display:flex;justify-content:space-between;gap:2mm;font-size:6.9pt;border-bottom:1px dotted var(--line);padding:.35mm 0;line-height:1.25}
.pc li span{color:var(--muted);white-space:nowrap}.pc li b{text-align:right;font-weight:600}
.pc .nf{font-size:7pt;color:var(--muted)}
.pb2{margin-top:auto;display:grid;grid-template-columns:1fr 16mm;gap:3mm;align-items:end}
.pq{text-align:center;font-size:5.6pt;color:var(--blue);font-weight:600;line-height:1.1}
.pq svg{width:16mm;height:16mm;display:block;margin-bottom:.8mm}
/* dos */
.back{background:linear-gradient(200deg,var(--navy) 0%,var(--navy2) 60%,#0B3A9E 100%);color:#fff}
.back .in{position:absolute;inset:${B + 18}mm;display:flex;flex-direction:column}
.back h2{color:#fff;font-size:26pt;margin:12mm 0 3mm}.back .lead{opacity:.85;font-size:11pt;max-width:150mm}
.back .co{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:10mm 0}
.back .co div{background:#ffffff14;border:1px solid #ffffff26;border-radius:3mm;padding:5mm}
.back .co span{display:block;font-size:7.5pt;text-transform:uppercase;letter-spacing:1pt;color:#8CF0AC}
.back .co b{font-size:12pt}
.back .qrs{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:auto}
.back .qrs div{background:#fff;color:var(--navy);border-radius:3mm;padding:5mm;text-align:center;font-size:8.5pt}
.back .qrs svg{width:30mm;height:30mm;display:block;margin:0 auto 2.5mm}
.back .qrs b{display:block;font-size:10pt}
.back .nb{font-size:7.5pt;opacity:.7;margin-top:6mm}
</style></head><body class="${opt.pages ? "final" : ""} part-${opt.part}">
<div class="full cover"><div class="bgi"></div><div class="in">
  <img class="logo" src="file://${ROOT}/img/logo-white.png">
  <h1>Catalogue<br><span>produits</span></h1>
  <div class="sub">Éclairage public &amp; énergie solaire</div>
  <div class="bar"></div>
  <div class="chips"><span>Panneaux &amp; onduleurs</span><span>Batteries</span><span>Pompage solaire</span><span>Luminaires LED &amp; solaires</span><span>Projecteurs</span><span>Candélabres</span></div>
  <div class="ft"><div><b>urbalux-dz.com</b>0696 60 24 60 · 0561 39 12 30</div><div>${EDITION}</div></div>
</div></div>
<section class="about">
  <div class="lbl">Qui sommes-nous</div>
  <h2>${T("why_title").replace(/,\s*/, ",<br><span>")}</span></h2>
  <p class="lead">${T("why_lead")}</p>
  <div class="pil"><div><b>${T("p1t")}</b>${T("p1p")}</div><div><b>${T("p2t")}</b>${T("p2p")}</div></div>
  <div class="lbl">Nos services</div><div class="svc">${svc}</div>
  <div class="lbl">Pourquoi URBALUX</div><ul class="why">${why}</ul>
  <div class="stats"><div><b>${CATALOG.length}+</b>produits</div><div><b>${groups.length}</b>gammes</div><div><b>58</b>wilayas livrées</div><div><b>${Object.keys(SPECS).length}</b>fiches techniques</div></div>
</section>
<section class="toc"><div class="lbl">Sommaire</div><h2>Nos gammes</h2><ol>${toc}</ol>
  <div class="hint">${await qr(SITE + "/#produits")}<div><b style="color:var(--navy)">Un code QR par produit</b><br>Chaque produit porte un code QR : scannez-le avec l'appareil photo de votre téléphone pour ouvrir sa fiche technique complète sur urbalux-dz.com. Photos non contractuelles ; caractéristiques susceptibles d'évoluer.</div></div>
</section>
${body.join("\n")}
<div class="full back" ><div class="in">
  <img src="file://${ROOT}/img/logo-white.png" style="width:52mm">
  <h2>Parlons de votre projet</h2>
  <p class="lead">Étude gratuite, devis rapide et livraison vers toutes les wilayas. Contactez-nous pour le dimensionnement de votre installation.</p>
  <div class="co"><div><span>Téléphone</span><b>0696 60 24 60<br>0561 39 12 30</b></div><div><span>Adresse</span><b>Cité les Rosiers, El Hamiz<br>Dar El Beida, Alger</b></div><div><span>Site web</span><b>urbalux-dz.com</b></div><div><span>E-mail</span><b>Urbalux.dz@gmail.com</b></div></div>
  <div class="qrs">
    <div>${await qr("https://wa.me/213696602460")}<b>WhatsApp</b>Devis en direct</div>
    <div>${await qr(SITE + "/#etude")}<b>Calculateur solaire</b>Dimensionnez votre kit</div>
    <div>${await qr(SITE + "/guide")}<b>Guide solaire</b>Apprenez pas à pas</div>
  </div>
  <p class="nb">© ${now.getFullYear()} URBALUX · ${EDITION} · Document généré automatiquement depuis urbalux-dz.com</p>
</div></div>
</body></html>`;
}

async function pdf(browser, html, out, B, footer) {
  const page = await browser.newPage();
  const f = path.join(__dirname, "catalogue", ".page.html");
  fs.writeFileSync(f, html);
  await page.goto("file://" + f, { waitUntil: "networkidle" });
  fs.unlinkSync(f);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, displayHeaderFooter: footer,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font:7pt Poppins,Arial,sans-serif;color:#5B6B7F;padding:0 ${14 + B}mm ${6 + B}mm;display:flex;justify-content:space-between"><span><b style="color:#0B45C8">URBALUX</b> · Catalogue produits · urbalux-dz.com</span><span class="pageNumber"></span></div>` });
  await page.close();
}

(async () => {
  const browser = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "urbalux-cat-"));
  for (const [name, B] of [["catalogue.pdf", 0], ["catalogue-impression.pdf", 3]]) {
    const f = k => path.join(tmp, k + ".pdf");
    // passe 1 : repérer la page de chaque gamme pour le sommaire
    await pdf(browser, await build({ bleed: B, part: "inner" }), f("p1"), B, true);
    const txt = execFileSync("pdftotext", ["-layout", f("p1"), "-"]).toString().split("\f");
    const pages = GROUPS.map((g, i) => { const p = txt.findIndex(t => t.includes("@@G" + i + "@@")); return p < 0 ? "" : String(p + 1); });
    for (const part of ["cover", "inner", "back"]) {
      const html = await build({ bleed: B, pages, part });
      if (part === "inner" && !B && process.argv.includes("--html")) fs.writeFileSync(path.join(__dirname, "catalogue/out.html"), html);
      await pdf(browser, html, f(part), B, part === "inner");
    }
    execFileSync("pdfunite", [f("cover"), f("inner"), f("back"), path.join(ROOT, name)]);
    const n = execFileSync("pdfinfo", [path.join(ROOT, name)]).toString().match(/Pages:\s+(\d+)/)[1];
    console.log(name, "OK", n, "pages");
  }
  fs.rmSync(tmp, { recursive: true });
  await browser.close();
})();
