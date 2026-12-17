#!/usr/bin/env node
/* URBALUX : génère le catalogue PDF à partir de catalogue.js et fiches.js.
     node tools/build-catalogue.js            -> catalogue.pdf (écran, A4 paysage) + catalogue-impression.pdf (imprimeur, fond perdu 3 mm, CMYK, traits de coupe ; nécessite Ghostscript)
     node tools/build-catalogue.js --html     -> écrit aussi tools/catalogue/out.html (contrôle)
   Rien à modifier quand on ajoute un produit ou une fiche : le catalogue se refait tout seul.
   Familles imposées : tools/catalogue/familles.js */
const fs = require("fs"), path = require("path");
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
let IMGDIR = path.join(ROOT, "img/catalogue");
const img = f => "file://" + path.join(IMGDIR, f);
/* version écran : photos réduites (≈ 440 px) pour un PDF léger ; la version imprimeur garde les originaux */
function smallImages() {
  const out = path.join(require("os").tmpdir(), "urbalux-cat-img");
  const py = `import sys,os\nfrom PIL import Image\nsrc,dst=sys.argv[1],sys.argv[2]\nos.makedirs(dst,exist_ok=True)\nfor f in os.listdir(src):\n  d=os.path.join(dst,f)\n  if os.path.exists(d) and os.path.getmtime(d)>=os.path.getmtime(os.path.join(src,f)): continue\n  im=Image.open(os.path.join(src,f)).convert("RGB"); im.thumbnail((440,440)); im.save(d,"JPEG",quality=74,optimize=True,progressive=True)\n`;
  try { require("child_process").execFileSync("python3", ["-c", py, path.join(ROOT, "img/catalogue"), out]); return out; }
  catch (e) { console.warn("Photos non réduites (Pillow absent) : " + e.message.split("\n")[0]); return path.join(ROOT, "img/catalogue"); }
}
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

const short = (v, n) => { v = String(v); return v.length > n ? v.slice(0, n - 1).replace(/[\s,;·]+\S*$/, "") + "…" : v; };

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
function titleOf(fam) {
  if (fam.ex) return fam.ex.title;
  if (fam.ps.length === 1) return nice(fam.ps[0].n);
  return nice(fam.fstem || fam.stem);
}


/* =====================================================================
   MISE EN PAGE : A4 paysage, chaque page = deux demi-pages (sans trait)
   ===================================================================== */
const DOM = { energie: "Énergie solaire", eclairage: "Éclairage" };
const PHONES = "0696 60 24 60 · 0561 39 12 30";

/* décor géométrique léger (triangles), varie d'une page à l'autre */
function decor(i, W, H, B) {
  const m = i % 2 === 1, X = x => (m ? W - x : x);
  const tri = (pts, fill, op) => `<polygon points="${pts.map(([x, y]) => X(x) + "," + y).join(" ")}" fill="${fill}" opacity="${op}"/>`;
  const v = i % 3;
  return `<svg class="bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
  <defs><linearGradient id="pg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF3FA"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#pg${i})"/>
  ${tri([[W, 0], [W - 70 - v * 12, 0], [W, 62 + v * 8]], "#DCE6F4", .55)}
  ${tri([[W, 0], [W - 34, 0], [W, 30]], "#C9D8EE", .55)}
  ${tri([[W * .62, H], [W * .80 + v * 6, H - 74], [W * .98, H]], "#E3EAF5", .7)}
  ${tri([[W * .74, H], [W * .88, H - 46], [W, H - 12], [W, H]], "#D6E1F1", .55)}
  ${tri([[0, H], [0, H - 92 - v * 10], [60, H]], "#E6EDF7", .8)}
  ${tri([[W * .43, H], [W * .5, H - 30], [W * .57, H]], "#E8EEF7", .7)}
  ${tri([[0, 0], [52, 0], [0, 40]], "#F0F4FA", .9)}
  </svg>`;
}

function headerBar(left, eyebrow, right) {
  return `<header class="hb"><div class="hl"><img src="file://${ROOT}/img/logo.png"><span>${left}</span></div>
  <div class="hr"><em>${esc(eyebrow)}</em><b>${esc(right)}</b></div></header>`;
}
function footerBar(n) {
  return `<footer class="fb"><span><b>urbalux-dz.com</b> · ${PHONES} · Cité les Rosiers, El Hamiz, Dar El Beida, Alger</span><span class="fm">Éclairage public &amp; énergie solaire</span><span class="pn">${String(n).padStart(2, "0")}</span></footer>`;
}
function page(i, ctx, B, eyebrow, right, left, halfL, halfR) {
  const W = 297 + 2 * B, H = 210 + 2 * B;
  return `<div class="pg">${decor(i, W, H, B)}<div class="fr">${headerBar("Catalogue produits", eyebrow, right)}
  <div class="hv"><div class="half">${halfL}</div><div class="half">${halfR}</div></div>${footerBar(i)}</div></div>`;
}

/* carte produit */
async function pcard(p, wide) {
  const f = SPECS[p.n];
  const hl = f ? (f.hl || []).slice(0, 3).map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(short(v, 30))}</b></li>`).join("") : "";
  return `<div class="pc${wide ? " w" : ""}"><div class="pi"><img src="${img(p.i)}">${f ? '<em>Fiche technique</em>' : ""}</div>
  <div class="tx"><h5>${esc(nice(p.n))}</h5>
  <div class="pb2">${hl ? `<ul>${hl}</ul>` : '<p class="nf">Fiche technique<br>sur demande</p>'}<div class="pq">${await qr(prodUrl(p))}<span>${f ? "Fiche complète" : "Voir le produit"}</span></div></div></div></div>`;
}

/* image d'ouverture : tools/catalogue/img/cover-<gamme>.jpg si elle existe (catalogue seulement), sinon la couverture du site */
const coverOf = g => { const f = path.join(__dirname, "catalogue/img", "cover-" + g.id + ".jpg"); return fs.existsSync(f) ? "file://" + f : img(g.cover); };
/* demi-page d'ouverture d'une gamme */
async function intro(g, gi, fams, n) {
  const nf = CATALOG.filter(p => p.g === g.id && SPECS[p.n]).length;
  const chips = [...new Set(fams.map(titleOf).map(t => short(t.replace(/\s*\(modèle \d+\)/, ""), 42)))].slice(0, 9);
  return `<div class="gi"><div class="gnum">${String(gi + 1).padStart(2, "0")}</div>
  <em class="eb">${esc(DOM[g.d] || "")}</em><h2>${esc(g.fr)}</h2>
  <p class="gm"><b>${n}</b> produit${n > 1 ? "s" : ""}${nf ? ` · <b>${nf}</b> fiche${nf > 1 ? "s" : ""} technique${nf > 1 ? "s" : ""}` : ""}</p>
  <div class="gimg"><img src="${coverOf(g)}"></div>
  <div class="gl"><span>Dans cette gamme</span>${chips.map(c => `<i>${esc(c)}</i>`).join("")}</div>
  <div class="gq">${await qr(SITE + "/#gamme/" + g.id)}<p><b>Toute la gamme en ligne</b>Scannez pour voir les produits, les photos et demander un devis.</p></div></div>`;
}

/* demi-pages « promo » pour ne jamais laisser une demi-page vide */
let promoN = 0;
const CAP = f => "file://" + path.join(__dirname, "catalogue/img", f);
const shot = f => `<img class="shot" src="${CAP(f)}">`;
const phone = inner => `<div class="phone">${inner}</div>`;
/* maquette de conversation WhatsApp (dessinée, pas une capture) */
const waChat = () => phone(`<div class="wa"><div class="wah"><img src="file://${ROOT}/img/icon-192.png"><div><b>URBALUX</b><span>en ligne</span></div></div>
  <div class="wab"><p class="me">Bonjour, je voudrais un devis pour 10 luminaires solaires 100 W.</p>
  <p class="them">Bonjour et merci ! Pour quelle wilaya et quelle hauteur de poteau ?</p>
  <p class="me">Wilaya de Blida, poteaux de 8 m.</p>
  <p class="them">Parfait. Voici notre offre détaillée avec la livraison, et la fiche technique du luminaire.</p>
  <p class="doc">Devis URBALUX.pdf</p></div><div class="waf"><span>Message</span><i></i></div></div>`);
async function promo() {
  const P = [
    { t: "Dimensionnez votre installation solaire", p: "Notre calculateur en ligne propose en une minute les panneaux, les batteries, l'onduleur et le régulateur adaptés à votre consommation, avec le schéma de branchement.", u: SITE + "/#etude", c: "Calculateur solaire", s: shot("calc-res.jpg") + shot("calc-schema.jpg") },
    { t: "Votre devis gratuit sur WhatsApp", p: "Envoyez-nous la liste de vos besoins : nous vous répondons rapidement avec une offre adaptée et la livraison vers toutes les wilayas.", u: "https://wa.me/213696602460", c: "WhatsApp 0696 60 24 60", s: waChat() },
    { t: "Le guide solaire, pas à pas", p: "Comprendre la consommation, le choix des panneaux, des batteries et des protections, les schémas de branchement et le pompage solaire.", u: SITE + "/guide", c: "Guide solaire", s: phone(`<img src="${CAP("guide-1.jpg")}">`) + phone(`<img src="${CAP("guide-2.jpg")}">`) },
    { t: "Pompage solaire pour l'agriculture", p: "Indiquez la profondeur du forage et vos cultures : le calculateur propose la pompe, le variateur et le nombre de panneaux.", u: SITE + "/#etude", c: "Calcul du pompage", ph: CAP("pompage-photo.jpg") }
  ];
  const x = P[promoN++ % P.length];
  return `<div class="promo">${x.ph ? `<div class="shots ph"><img src="${x.ph}"></div>` : `<div class="shots">${x.s}</div>`}<div class="pt"><em class="eb">URBALUX vous accompagne</em><h3>${x.t}</h3><p>${x.p}</p>
  <div class="pqr">${await qr(x.u, "#071A3F")}<b>${x.c}</b></div></div></div>`;
}

const grid = cards => `<div class="cg n${cards.length}">${cards.join("")}</div>`;

async function build(B) {
  const W = 297 + 2 * B, H = 210 + 2 * B;
  const groups = GROUPS.filter(g => CATALOG.some(p => p.g === g.id));
  promoN = 0;
  /* 1. pages de gammes (numérotées à partir de 4) */
  const gpages = [], start = {};
  let pn = 4;
  for (const [gi, g] of groups.entries()) {
    const fams = families(g), ps = fams.flatMap(f => f.ps);
    const halves = [await intro(g, gi, fams, ps.length)];
    // répartition équilibrée : 4 cartes max par demi-page, jamais une carte seule en fin de gamme
    const k = Math.ceil(ps.length / 4);
    for (let h = 0, i = 0; h < k; h++) {
      const sz = Math.floor(ps.length / k) + (h < ps.length % k ? 1 : 0);
      const cs = [], sl2 = ps.slice(i, i + sz);
      for (const [j, p] of sl2.entries()) cs.push(await pcard(p, sz < 4 && (sz < 3 || j === 2)));
      halves.push(grid(cs)); i += sz;
    }
    if (halves.length % 2) halves.push(await promo());
    start[g.id] = pn;
    for (let i = 0; i < halves.length; i += 2) gpages.push(page(pn++, null, B, DOM[g.d] || "", g.fr, "", halves[i], halves[i + 1]));
  }
  const last = pn;

  /* 2. couverture */
  const cover = `<div class="pg cover"><svg class="bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071A3F"/><stop offset=".6" stop-color="#0C2554"/><stop offset="1" stop-color="#0B3A9E"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#cv)"/></svg>
    <div class="cimg"></div>
    <div class="csun"></div>
    <svg class="bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      <polygon points="${W * .46},0 ${W * .60},0 ${W * .50},${H} ${W * .36},${H}" fill="#071A3F" opacity=".9"/>
      <polygon points="${W * .60},0 ${W * .63},0 ${W * .53},${H} ${W * .50},${H}" fill="#14A83C"/>
      <polygon points="${W},${H} ${W - 70},${H} ${W},${H - 60}" fill="#0B45C8" opacity=".85"/>
      <polygon points="${W},${H} ${W - 34},${H} ${W},${H - 30}" fill="#14A83C"/>
      <polygon points="0,0 70,0 0,52" fill="#0B45C8" opacity=".35"/></svg>
    <div class="fr cin">
      <img class="clogo" src="file://${ROOT}/img/logo-white.png">
      <div class="ct"><em>${EDITION}</em><h1>Catalogue<br><span>produits</span></h1><p>Éclairage public &amp; énergie solaire</p>
      <div class="cbar"></div>
      <div class="chips">${groups.filter((g, i) => [0, 1, 3, 4, 6, 9, 8].includes(i)).map(g => `<span>${esc(g.fr.replace(/ \(.*\)/, ""))}</span>`).join("")}</div></div>
      <div class="cft"><b>urbalux-dz.com</b>${PHONES}</div>
    </div></div>`;

  /* 3. qui sommes-nous */
  const svc = [1, 2, 3, 4].map(i => `<div><b>${T("s" + i + "t")}</b><p>${T("s" + i + "p")}</p></div>`).join("");
  const why = [1, 2, 3, 4].map(i => `<li><b>${T("w" + i + "t")}</b><p>${T("w" + i + "p")}</p></li>`).join("");
  const about = page(2, null, B, "Présentation", "Qui sommes-nous", "",
    `<div class="ab"><em class="eb">Qui sommes-nous</em><h2 class="big">${T("why_title").replace(/,\s*/, ",<br><span>")}</span></h2>
     <p class="lead">${T("why_lead")}</p>
     <div class="pil"><div><b>${T("p1t")}</b>${T("p1p")}</div><div><b>${T("p2t")}</b>${T("p2p")}</div></div>
     <div class="stats"><div><b>${CATALOG.length}+</b>produits</div><div><b>${groups.length}</b>gammes</div><div><b>58</b>wilayas livrées</div><div><b>${Object.keys(SPECS).length}</b>fiches techniques</div></div></div>`,
    `<div class="ab"><em class="eb">Nos services</em><div class="svc">${svc}</div>
     <em class="eb" style="margin-top:6mm">Pourquoi URBALUX</em><ul class="why">${why}</ul></div>`);

  /* 4. sommaire */
  const toc = page(3, null, B, "Sommaire", "Nos gammes", "",
    `<div class="toc"><em class="eb">Sommaire</em><h2 class="big">Nos <span>gammes</span></h2><ol>${groups.map((g, i) => `<li><i>${String(i + 1).padStart(2, "0")}</i><span>${esc(g.fr)}</span><s></s><b>P.${String(start[g.id]).padStart(2, "0")}</b></li>`).join("")}</ol>
     <div class="hint">${await qr(SITE)}<p><b>Un code QR par produit</b>Scannez le code avec l'appareil photo de votre téléphone pour ouvrir la fiche technique complète sur urbalux-dz.com.</p></div></div>`,
    `<div class="idx">${groups.map(g => `<div><img src="${img(g.cover)}"><span><em>${esc(g.fr)}</em><b>P.${String(start[g.id]).padStart(2, "0")}</b></span></div>`).join("")}</div>`);

  /* 5. dos */
  const back = `<div class="pg cover back"><svg class="bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="bk" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071A3F"/><stop offset=".6" stop-color="#0C2554"/><stop offset="1" stop-color="#0B3A9E"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#bk)"/>
    <polygon points="0,${H} 0,${H - 70} 80,${H}" fill="#0B45C8" opacity=".8"/><polygon points="0,${H} 0,${H - 34} 40,${H}" fill="#14A83C"/>
    <polygon points="${W},0 ${W - 90},0 ${W},${70}" fill="#0B45C8" opacity=".35"/></svg>
    <div class="fr bin"><div class="half">
      <img class="clogo" src="file://${ROOT}/img/logo-white.png">
      <h2>Parlons de votre projet</h2><p class="lead">Étude gratuite, devis rapide et livraison vers toutes les wilayas. Contactez-nous pour le dimensionnement de votre installation.</p>
      <div class="co"><div><span>Téléphone</span><b>0696 60 24 60<br>0561 39 12 30</b></div><div><span>Adresse</span><b>Cité les Rosiers, El Hamiz<br>Dar El Beida, Alger</b></div><div><span>Site web</span><b>urbalux-dz.com</b></div><div><span>E-mail</span><b>Urbalux.dz@gmail.com</b></div></div>
      </div><div class="half qrs">
      <div>${await qr("https://wa.me/213696602460")}<b>WhatsApp</b>Devis en direct</div>
      <div>${await qr(SITE + "/#etude")}<b>Calculateur solaire</b>Dimensionnez votre kit</div>
      <div>${await qr(SITE + "/guide")}<b>Guide solaire</b>Apprenez pas à pas</div>
      <div>${await qr(SITE)}<b>Site web</b>Tous nos produits</div>
      <p class="nb">© ${now.getFullYear()} URBALUX · ${EDITION} · Photos non contractuelles ; caractéristiques susceptibles d'évoluer.</p>
    </div></div></div>`;

  return { pages: last, html: `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
@page{size:${W}mm ${H}mm;margin:0}
:root{--blue:#0B45C8;--navy:#071A3F;--navy2:#0C2554;--green:#14A83C;--ink:#1F2933;--muted:#5B6B7F;--line:#E3E8F0;--bg:#F4F6FA}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Poppins,Arial,sans-serif;color:var(--ink);font-size:8.4pt;line-height:1.42}
.pg{width:${W}mm;height:${H}mm;position:relative;overflow:hidden;break-after:page}
.pg:last-child{break-after:auto}
.bg{position:absolute;inset:0;width:100%;height:100%}
.fr{position:absolute;left:${B}mm;top:${B}mm;width:297mm;height:210mm}
.eb{display:block;font-style:normal;font-size:7.5pt;font-weight:600;letter-spacing:2.2pt;text-transform:uppercase;color:var(--green);margin-bottom:2mm}
h2.big{font-size:24pt;line-height:1.1;color:var(--navy);font-weight:800}h2.big span{color:var(--blue)}
/* en-tête / pied */
.hb{position:absolute;left:12mm;right:12mm;top:7mm;height:11mm;display:flex;justify-content:space-between;align-items:center;border-bottom:.3mm solid #D8E1EE}
.hb:after{content:"";position:absolute;left:0;bottom:-.3mm;width:34mm;height:.8mm;background:linear-gradient(90deg,var(--blue),var(--green))}
.hl{display:flex;align-items:center;gap:4mm}.hl img{height:7.2mm}
.hl span{font-size:7pt;letter-spacing:2.4pt;text-transform:uppercase;color:var(--muted);border-left:.3mm solid #C9D4E4;padding-left:4mm}
.hr{text-align:right;line-height:1.15}.hr em{display:block;font-style:normal;font-size:6.5pt;letter-spacing:2pt;text-transform:uppercase;color:var(--green);font-weight:600}
.hr b{font-size:10.5pt;color:var(--navy);font-weight:700}
.fb{position:absolute;left:12mm;right:12mm;bottom:5mm;height:9mm;display:flex;align-items:center;gap:6mm;font-size:6.8pt;color:var(--muted)}
.fb b{color:var(--blue)}.fb .fm{margin-left:auto;letter-spacing:1.2pt;text-transform:uppercase;font-size:6.3pt}
.fb .pn{background:var(--navy);color:#fff;font-weight:700;font-size:8pt;min-width:9mm;height:7mm;border-radius:1.6mm;display:grid;place-items:center;box-shadow:1.2mm 1.2mm 0 var(--green)}
/* deux demi-pages, sans trait */
.hv{position:absolute;left:12mm;right:12mm;top:22mm;bottom:18mm;display:grid;grid-template-columns:1fr 1fr;gap:16mm}
.half{position:relative;min-height:0}
/* cartes produits */
.cg{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:5mm;height:100%}
.cg.n1,.cg.n2{grid-template-columns:1fr}.cg.n1{grid-template-rows:1fr}
.cg.n3>:last-child{grid-column:1/-1}
.pc.w{flex-direction:row;gap:4mm}.pc.w .pi{flex:0 0 50%;margin:0}.pc.w .tx{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding-right:1mm}
.tx,.pb2,.pb2>ul{min-width:0}.pc li b{overflow-wrap:anywhere}
.pc.w h5{font-size:9.8pt;margin-bottom:3mm}.pc.w .pb2{grid-template-columns:1fr 18mm}.pc.w .pq svg{width:18mm;height:18mm}.pc.w li{font-size:7.6pt}
.pc{background:#fff;border:.3mm solid #E1E8F2;border-radius:3.5mm;padding:3mm;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.pi{position:relative;flex:1;min-height:30mm;margin-bottom:2.5mm;border-radius:2.5mm;background:#F5F8FC}
.pi img{position:absolute;inset:2mm;width:calc(100% - 4mm);height:calc(100% - 4mm);object-fit:contain}
.pi em{position:absolute;left:1.5mm;top:1.5mm;font-style:normal;background:var(--green);color:#fff;font-size:6.2pt;font-weight:600;border-radius:10mm;padding:.4mm 2.2mm}
.pc h5{font-size:8.6pt;line-height:1.25;color:var(--navy);font-weight:700;min-height:6.8mm;margin-bottom:1.5mm}
.pb2{display:grid;grid-template-columns:1fr 16mm;gap:3mm;align-items:end}
.pc ul{list-style:none}
.pc li{display:flex;justify-content:space-between;gap:2mm;font-size:6.9pt;border-bottom:.25mm dotted #D5DEEA;padding:.45mm 0;line-height:1.25}
.pc li span{color:var(--muted);white-space:nowrap}.pc li b{text-align:right;font-weight:600}
.pc .nf{font-size:7pt;color:var(--muted)}
.pq{text-align:center;font-size:5.6pt;color:var(--blue);font-weight:600;line-height:1.1}
.pq svg{width:16mm;height:16mm;display:block;margin-bottom:.8mm}
/* ouverture de gamme */
.gi{height:100%;display:flex;flex-direction:column;position:relative}
.gnum{position:absolute;right:0;top:-4mm;font-size:64pt;font-weight:800;color:#0B45C8;opacity:.08;line-height:1}
.gi h2{font-size:24pt;line-height:1.08;color:var(--navy);font-weight:800;padding-right:34mm}
.gm{color:var(--muted);margin:1.5mm 0 4mm;font-size:9pt}.gm b{color:var(--blue)}
.gimg{flex:1;min-height:0;background:#fff;border-radius:4mm;position:relative;border:.3mm solid #E1E8F2}
.gimg:before{content:"";position:absolute;left:0;bottom:0;border-left:22mm solid var(--blue);border-top:22mm solid transparent;border-radius:0 0 0 4mm;opacity:.9}
.gimg:after{content:"";position:absolute;left:0;bottom:0;border-left:11mm solid var(--green);border-top:11mm solid transparent;border-radius:0 0 0 4mm}
.gimg img{position:absolute;inset:5mm;width:calc(100% - 10mm);height:calc(100% - 10mm);object-fit:contain}
.gl{margin-top:4mm;display:flex;flex-wrap:wrap;gap:1.6mm;align-items:center}
.gl span{font-size:6.8pt;font-weight:700;letter-spacing:1.4pt;text-transform:uppercase;color:var(--navy);margin-right:1.5mm}
.gl i{font-style:normal;font-size:6.9pt;background:#fff;border:.3mm solid #D5DFEE;border-radius:10mm;padding:.5mm 2.6mm;color:var(--ink)}
.gq{display:flex;gap:4mm;align-items:center;margin-top:3.5mm}.gq svg{width:17mm;height:17mm;flex:none}
.gq p{font-size:7.5pt;color:var(--muted);line-height:1.35}.gq b{display:block;color:var(--navy);font-size:8.5pt}
/* promo */
.promo{height:100%;border-radius:4mm;overflow:hidden;position:relative;background:linear-gradient(140deg,var(--navy) 0%,var(--navy2) 55%,#0B3A9E 100%);color:#fff;display:flex;flex-direction:column}
.promo:after{content:"";position:absolute;right:0;bottom:0;border-right:46mm solid var(--green);border-top:40mm solid transparent;opacity:.9}
.shots{height:60%;padding:7mm 7mm 0;display:flex;gap:5mm;justify-content:center;align-items:center;position:relative;z-index:1}
.shots.ph{padding:0;display:block}.shots.ph img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 25%}
.shot{max-height:100%;max-width:49%;width:auto;height:auto;border-radius:2.5mm;border:.5mm solid #ffffff40;background:#fff}
.shots .shot+.shot{margin-top:8mm}
.phone{height:100%;aspect-ratio:9/18.3;border:1.8mm solid #050B18;border-radius:6mm;overflow:hidden;background:#fff;position:relative}
.phone>img{width:100%;height:100%;object-fit:cover;object-position:top}
.phone+.phone{margin-top:10mm}
.wa{height:100%;display:flex;flex-direction:column;background:#ECE5DD;font-size:6.6pt;color:#111}
.wah{background:#075E54;color:#fff;display:flex;gap:2mm;align-items:center;padding:3mm 2.5mm 2mm}.wah img{width:7mm;height:7mm;border-radius:50%;background:#fff}
.wah b{display:block;font-size:7.5pt}.wah span{font-size:5.6pt;opacity:.8}
.wab{flex:1;padding:2.5mm;display:flex;flex-direction:column;gap:1.8mm}
.wab p{max-width:84%;padding:1.5mm 2mm;border-radius:1.8mm;line-height:1.3}
.wab .me{align-self:flex-end;background:#DCF8C6}.wab .them{align-self:flex-start;background:#fff}
.wab .doc{align-self:flex-start;background:#fff;font-weight:600;color:#075E54;border-left:1.2mm solid #D93025}
.waf{display:flex;gap:1.5mm;padding:2mm;align-items:center}.waf span{flex:1;background:#fff;border-radius:10mm;padding:1.3mm 2.5mm;color:#999}
.waf i{width:6mm;height:6mm;border-radius:50%;background:#128C7E}
.pt{padding:6mm 8mm 7mm;position:relative;z-index:1;flex:1;display:flex;flex-direction:column}
.promo .eb{color:#8CF0AC}.promo h3{font-size:16pt;line-height:1.15;margin-bottom:2mm}
.promo .pt>p{opacity:.85;font-size:8.4pt;max-width:100mm}
.pqr{margin-top:auto;display:flex;align-items:center;gap:4mm}.pqr svg{width:22mm;height:22mm;background:#fff;padding:1.6mm;border-radius:2mm;flex:none}
.pqr b{font-size:10pt}
/* qui sommes-nous */
.ab .lead{color:var(--muted);font-size:9.3pt;margin:3.5mm 0 5mm}
.pil{display:grid;gap:3.5mm;margin-bottom:5mm}
.pil>div{border-radius:3.5mm;padding:4.5mm 5mm;color:#fff;background:linear-gradient(135deg,var(--blue),var(--navy2));font-size:8.2pt}
.pil>div:nth-child(2){background:linear-gradient(135deg,#0F8A33,var(--green))}
.pil b{font-size:11.5pt;display:block;margin-bottom:1mm}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.stats div{background:#fff;border:.3mm solid var(--line);border-radius:3mm;padding:3mm;text-align:center;font-size:7.5pt;color:var(--muted)}
.stats b{display:block;font-size:16pt;color:var(--blue);font-weight:800;line-height:1.2}
.svc{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm}
.svc>div{background:#fff;border-radius:3mm;padding:4mm;border:.3mm solid var(--line);border-top:1mm solid var(--blue)}
.svc b{color:var(--navy);font-size:9.5pt}.svc p{color:var(--muted);margin-top:1mm;font-size:7.8pt}
.why{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:3.5mm}
.why li{padding-left:5.5mm;position:relative;font-size:7.8pt;color:var(--muted)}
.why li:before{content:"";position:absolute;left:0;top:1mm;border-left:3.2mm solid var(--green);border-top:3.2mm solid transparent}
.why b{color:var(--navy);font-size:9pt;display:block}
/* sommaire */
.toc ol{list-style:none;margin-top:4mm}
.toc li{display:flex;align-items:baseline;gap:3mm;padding:1.25mm 0;border-bottom:.25mm solid #E1E8F2;font-size:9pt}
.toc li i{font-style:normal;color:var(--green);font-weight:700;width:7mm}.toc li span{font-weight:600;color:var(--navy)}
.toc li s{flex:1;border-bottom:.3mm dotted #B9C3D3;text-decoration:none}.toc li b{color:var(--blue);font-weight:700}
.hint{margin-top:4mm;display:flex;gap:4mm;align-items:center;background:#fff;border:.3mm solid var(--line);border-radius:3mm;padding:3mm 4mm}
.hint svg{width:16mm;height:16mm;flex:none}.hint p{font-size:7.4pt;color:var(--muted)}.hint b{display:block;color:var(--navy);font-size:8.5pt}
.idx{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:3mm;height:100%}
.idx div{background:#fff;border:.3mm solid #E1E8F2;border-radius:2.5mm;overflow:hidden;display:flex;flex-direction:column}
.idx img{flex:1;min-height:0;width:100%;object-fit:contain;padding:1.5mm}
.idx span{background:var(--blue);color:#fff;font-size:6.2pt;font-weight:600;padding:1mm 1.8mm;line-height:1.2;display:flex;justify-content:space-between;align-items:flex-end;gap:1.5mm;min-height:8mm}.idx span em{font-style:normal}
.idx div:nth-child(even) span{background:var(--navy)}
.idx b{flex:none;color:#8CF0AC}
/* couverture & dos */
.cover{color:#fff}
.cimg{position:absolute;right:0;top:0;width:55%;height:100%;background:url(file://${ROOT}/img/hero-route.jpg) center/cover;opacity:.85}
.csun{position:absolute;right:0;top:0;height:100%;width:31%;background:#2DD45E;clip-path:polygon(26% 0,100% 0,100% 100%,0 100%)}
.csun:after{content:"";position:absolute;inset:0;background:url(file://${ROOT}/img/hero-solaire.jpg) 55% 45%/cover;clip-path:polygon(calc(26% + 1.8mm) 0,100% 0,100% 100%,1.8mm 100%)}
.cin .clogo{position:absolute;left:18mm;top:18mm;width:118mm}
.ct{position:absolute;left:18mm;top:66mm;width:125mm}
.ct em{font-style:normal;font-size:8pt;letter-spacing:2.4pt;text-transform:uppercase;color:#8CF0AC}
.ct h1{font-size:44pt;line-height:1.0;font-weight:800;margin-top:3mm;letter-spacing:-.4pt}.ct h1 span{color:#2DD45E}
.ct p{font-size:13pt;font-weight:300;margin-top:3mm;opacity:.95}
.cbar{height:1.8mm;width:34mm;background:var(--green);border-radius:2mm;margin:6mm 0 5mm}
.chips{display:flex;gap:2mm;flex-wrap:wrap}.chips span{border:.3mm solid #ffffff60;border-radius:20mm;padding:1.1mm 3.6mm;font-size:7.5pt;background:#ffffff10}
.cft{position:absolute;left:18mm;bottom:14mm;font-size:9pt;opacity:.95}.cft b{display:block;font-size:13pt}
.bin{display:grid;grid-template-columns:1fr 1fr;gap:16mm;padding:18mm}
.bin .half{display:flex;flex-direction:column}
.back .clogo{width:90mm}
.back h2{font-size:24pt;margin:10mm 0 2mm}.back .lead{opacity:.85;font-size:10pt}
.co{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm;margin-top:7mm}
.co div{background:#ffffff14;border:.3mm solid #ffffff26;border-radius:3mm;padding:3.5mm 4mm}
.co span{display:block;font-size:6.8pt;text-transform:uppercase;letter-spacing:1.2pt;color:#8CF0AC}.co b{font-size:10.5pt}
.qrs{display:grid!important;grid-template-columns:1fr 1fr;gap:4mm;align-content:center}
.qrs div{background:#fff;color:var(--navy);border-radius:3mm;padding:4mm;text-align:center;font-size:7.8pt}
.qrs svg{width:30mm;height:30mm;display:block;margin:0 auto 2mm}.qrs b{display:block;font-size:9.5pt}
.qrs .nb{grid-column:1/-1;font-size:6.8pt;opacity:.7;margin-top:2mm}
</style></head><body>
${cover}
${about}
${toc}
${gpages.join("\n")}
${back}
</body></html>` };
}

async function pdf(browser, html, out) {
  const page = await browser.newPage();
  const f = path.join(__dirname, "catalogue", ".page.html");
  fs.writeFileSync(f, html);
  await page.goto("file://" + f, { waitUntil: "networkidle" });
  fs.unlinkSync(f);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
  await page.close();
}

(async () => {
  const browser = await chromium.launch();
  for (const [name, B] of [["catalogue.pdf", 0], ["catalogue-impression.pdf", 3]]) {
    IMGDIR = B ? path.join(ROOT, "img/catalogue") : smallImages();
    const { html, pages } = await build(B);
    if (!B && process.argv.includes("--html")) fs.writeFileSync(path.join(__dirname, "catalogue/out.html"), html);
    await pdf(browser, html, path.join(ROOT, name));
    if (B) await require("./print-prep")(path.join(ROOT, name), B);   // CMYK + traits de coupe
    console.log(name, "OK", pages, "pages");
  }
  await browser.close();
})();
