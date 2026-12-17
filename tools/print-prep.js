/* URBALUX : prépare le PDF imprimeur.
   1. conversion RGB -> CMYK avec Ghostscript (images non rééchantillonnées)
   2. traits de coupe (couleur de repérage) + TrimBox / BleedBox
   Usage : node tools/print-prep.js fichier.pdf [fond_perdu_mm] */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { PDFDocument, cmyk } = require("pdf-lib");
const MM = 72 / 25.4;

async function prep(file, bleedMm = 3) {
  const tmp = file.replace(/\.pdf$/, ".cmyk.tmp.pdf");
  execFileSync("gs", ["-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite",
    "-dCompatibilityLevel=1.6", "-sColorConversionStrategy=CMYK", "-sProcessColorModel=DeviceCMYK",
    "-dOverrideICC=true", "-dDownsampleColorImages=false", "-dDownsampleGrayImages=false", "-dDownsampleMonoImages=false",
    "-dAutoFilterColorImages=false", "-sColorImageFilter=DCTEncode", "-dJPEGQ=92",
    "-dEmbedAllFonts=true", "-dSubsetFonts=true", "-o", tmp, file], { stdio: "inherit" });

  const doc = await PDFDocument.load(fs.readFileSync(tmp));
  const B = bleedMm * MM, S = 9 * MM;            // fond perdu + marge pour les traits
  const off = B + 1 * MM, len = 6 * MM;           // trait : commence 1 mm après le fond perdu, 6 mm de long
  const reg = cmyk(1, 1, 1, 1), th = 0.25;
  for (const p of doc.getPages()) {
    const { width: w, height: h } = p.getSize();   // taille avec fond perdu
    p.translateContent(S, S);
    const W = w + 2 * S, H = h + 2 * S;
    p.setMediaBox(0, 0, W, H); p.setCropBox(0, 0, W, H);
    p.setBleedBox(S, S, w, h);
    const x0 = S + B, y0 = S + B, x1 = S + w - B, y1 = S + h - B;   // format fini
    p.setTrimBox(x0, y0, x1 - x0, y1 - y0); p.setArtBox(x0, y0, x1 - x0, y1 - y0);
    const L = (a, b, c, d) => p.drawLine({ start: { x: a - S, y: b - S }, end: { x: c - S, y: d - S }, thickness: th, color: reg }); // translateContent décale aussi les tracés suivants
    for (const x of [x0, x1]) for (const [y, d] of [[y0, -1], [y1, 1]])
      L(x, y + d * off, x, y + d * (off + len));
    for (const y of [y0, y1]) for (const [x, d] of [[x0, -1], [x1, 1]])
      L(x + d * off, y, x + d * (off + len), y);
  }
  doc.setProducer("URBALUX"); 
  fs.writeFileSync(file, await doc.save({ useObjectStreams: false }));
  fs.unlinkSync(tmp);
}
module.exports = prep;
if (require.main === module) prep(path.resolve(process.argv[2]), +(process.argv[3] || 3)).catch(e => { console.error(e); process.exit(1); });
