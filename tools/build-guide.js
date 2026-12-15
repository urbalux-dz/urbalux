#!/usr/bin/env node
/* Génère guide.html à partir de index.html (même en-tête, pied de page, styles et scripts).
   Lancé automatiquement par Netlify à chaque mise en ligne (voir netlify.toml).
   Ne pas modifier guide.html à la main : modifier index.html puis relancer  node tools/build-guide.js */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");

const T = "Guide : calculer et brancher une installation solaire · URBALUX";
const D = "Guide gratuit pas à pas : calculer sa consommation, le nombre de panneaux solaires, de batteries et l'onduleur, avec des schémas de branchement série / parallèle et un schéma complet.";
const must = (re, to) => { if (!re.test(html)) throw new Error("motif introuvable : " + re); html = html.replace(re, to); };

must(/<title>[^<]*<\/title>/, `<title>${T}</title>`);
must(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${D}">`);
must(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${T}">`);
must(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${D}">`);
must(/<meta property="og:url" content="([^"]*?)\/?">/, `<meta property="og:url" content="$1/guide">`);
must(/<body>/, `<!-- FICHIER GÉNÉRÉ par tools/build-guide.js à partir de index.html : ne pas modifier à la main -->\n<body class="page-guide">`);

// liens « #section » du balisage fixe (menu, logo, pied de page) → vers l'accueil
const cut = html.indexOf("<script");
let head = html.slice(0, cut), tail = html.slice(cut);
head = head.replace(/(<a\b[^>]*?\shref=")#([a-z][\w-]*)"/g, '$1index.html#$2"');   // seulement les liens <a>, pas les icônes <use>
head = head.replace('<a href="guide.html" data-i="nav_guide">', '<a href="guide.html" class="active" aria-current="page" data-i="nav_guide">');
head = head.replace(/loading="eager"/g, 'loading="lazy"');
html = head + tail;

fs.writeFileSync(path.join(root, "guide.html"), html);
console.log("guide.html généré (" + Math.round(html.length / 1024) + " Ko)");
