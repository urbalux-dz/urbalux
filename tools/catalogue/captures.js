/* Lance-le quand le calculateur, le pompage ou le guide changent :
     cd urbalux && python3 -m http.server 8765 &   puis   node tools/catalogue/captures.js
   Produit les captures d'écran du site utilisées dans les encadrés bleus du catalogue PDF. */
const { chromium, devices } = require("playwright"), path = require("path"), fs = require("fs");
const O = path.join(__dirname, "img"), URL = process.env.SITE_URL || "http://localhost:8765";
const clean = p => p.addStyleTag({ content: "body>header,.topbar{display:none!important}" }).then(() =>
  p.evaluate(() => document.querySelectorAll("body *").forEach(e => { const s = getComputedStyle(e).position; if (s === "fixed") e.style.display = "none"; else if (s === "sticky") e.style.position = "static"; })));
(async () => {
  fs.mkdirSync(O, { recursive: true });
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto(URL + "/"); await p.waitForTimeout(900); await clean(p);
  await p.evaluate(() => { calcTab = "home"; renderCalcTabs(); }); await p.waitForTimeout(500);
  await (await p.$("#c-res")).screenshot({ path: O + "/calc-res.jpg", type: "jpeg", quality: 82 });
  await (await p.$("#c-wire")).screenshot({ path: O + "/calc-schema.jpg", type: "jpeg", quality: 82 });
  await p.evaluate(() => { calcTab = "pump"; renderCalcTabs(); }); await p.waitForTimeout(500);
  const card = await p.evaluateHandle(() => { const h = [...document.querySelectorAll("#calc5 *")].find(e => e.children.length === 0 && /Votre pompage solaire/.test(e.textContent)); let e = h; while (e && e.parentElement && e.getBoundingClientRect().height < 300) e = e.parentElement; return e; });
  await card.asElement().screenshot({ path: O + "/pompe-res.jpg", type: "jpeg", quality: 82 });
  const tbl = await p.evaluateHandle(() => { const h = [...document.querySelectorAll("#calc5 *")].find(e => e.children.length === 0 && /Combien de panneaux/.test(e.textContent)); let e = h; while (e && e.parentElement && !e.querySelector("table")) e = e.parentElement; return e; });
  await tbl.asElement().screenshot({ path: O + "/pompe-table.jpg", type: "jpeg", quality: 82 });
  const m = await (await b.newContext(devices["Pixel 7"])).newPage();
  await m.goto(URL + "/guide.html"); await m.waitForTimeout(1500); await clean(m);
  await m.screenshot({ path: O + "/guide-1.jpg", type: "jpeg", quality: 82 });
  const t = await m.evaluate(() => { const e = document.querySelector("#g-pompage,.lp") || document.body; return e.getBoundingClientRect().top + scrollY; });
  await m.evaluate(y => scrollTo(0, y - 20), t); await m.waitForTimeout(700);
  await m.screenshot({ path: O + "/guide-2.jpg", type: "jpeg", quality: 82 });
  await b.close();
  console.log("captures OK");
})();
