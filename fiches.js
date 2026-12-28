/* Fiches techniques URBALUX : clé = nom exact du produit dans catalogue.js (CATALOG[].n).
   Format : sub (sous-titre), hl (4 chiffres clés), s (lignes ; ["#Titre"] = section), t (tableau de gamme), use (applications), note.
   Données issues des fiches fournisseurs, sans marque ni référence fournisseur. */
const SPECS = {};

/* ---------- Luminaires LED COB routiers (famille 100 → 200 W) ---------- */
(() => {
  const R = [ // P, efficacité, flux, LED/driver, dimensions
    [100,100,"10 000","2 × 50 W","620 × 250 × 70"],
    [120, 90,"10 800","2 × 60 W","620 × 250 × 70"],
    [150, 98,"14 700","3 × 50 W","720 × 280 × 70"],
    [180, 85,"15 300","3 × 60 W","720 × 280 × 70"],
    [200, 93,"18 600","4 × 50 W","950 × 340 × 95"]];
  const tab = hi => ({cap:"Gamme disponible", h:["Puissance","Flux (lm)","Efficacité","LED COB","Dimensions (mm)"],
    r:R.map(x=>[x[0]+" W",x[2],x[1]+" lm/W",x[3],x[4]]), hi});
  const mk = (name,P) => { const k=R.findIndex(x=>x[0]===P), x=R[k];
    SPECS[name] = {
      sub:"Luminaire routier LED COB à haut rendement, corps aluminium.",
      hl:[["Puissance",P+" W"],["Flux lumineux",x[2]+" lm"],["Étanchéité","IP66"],["Durée de vie","50 000 h"]],
      s:[["#Électrique"],["Puissance",P+" W"],["Tension d'entrée","90 – 264 V AC"],["Facteur de puissance","> 0,97"],["LED / driver",x[3]+" (COB)"],["Protection parafoudre","4 kV (option 10 kV)"],
         ["#Optique"],["Flux lumineux",x[2]+" lm"],["Efficacité lumineuse",x[1]+" lm/W"],["Température de couleur","6 500 K (blanc froid)"],["Angle de rayonnement","75° × 150°"],
         ["#Mécanique"],["Dimensions",x[4]+" mm"],["Indice de protection","IP66"],["Température de fonctionnement","−40 °C à +60 °C"],["Durée de vie","50 000 h"],["Couleurs disponibles","Noir, rouge, blanc, vert, bleu"]],
      t:tab(k), use:"Routes, rues, avenues, parkings, zones industrielles." };
  };
  mk("Luminaire LED COB 100W",100); mk("Luminaire LED COB 150W",150); mk("Luminaire LED COB 200W",200);
})();

/* ---------- Projecteurs LED COB série noire (200 → 1000 W) ---------- */
(() => {
  const R = [[200,4,"360 × 290 × 76"],[300,6,"425 × 310 × 76"],[400,8,"550 × 340 × 76"],[500,10,"630 × 350 × 78"],
             [600,12,"675 × 350 × 96"],[800,16,"830 × 355 × 96"],[1000,20,"975 × 355 × 101"]];
  const fx = P => (P*100).toLocaleString("fr-FR").replace(/ /g," ");
  const mk = (name,P) => { const k=R.findIndex(x=>x[0]===P), x=R[k];
    SPECS[name] = {
      sub:"Projecteur LED COB haute puissance, boîtier aluminium moulé sous pression et verre trempé.",
      hl:[["Puissance",P+" W"],["Flux lumineux","≈ "+fx(P)+" lm"],["Étanchéité","IP66 · IK08"],["Durée de vie","50 000 h"]],
      s:[["#Électrique"],["Puissance",P+" W"],["Tension d'entrée","AC 85 – 265 V, 50/60 Hz"],["Facteur de puissance","> 0,95"],["Type de LED","COB haute puissance · "+x[1]+" LED"],
         ["#Optique"],["Efficacité lumineuse","100 lm/W"],["Flux lumineux théorique","≈ "+fx(P)+" lm"],["Température de couleur","3 000 K / 4 000 K / 6 500 K"],["Angle de faisceau","90°"],
         ["#Mécanique"],["Dimensions (L × H × P)",x[2]+" mm"],["Indice de protection","IP66"],["Résistance aux chocs","IK08"],["Boîtier","Aluminium moulé sous pression, noir"],["Diffuseur","Verre trempé"],["Fixation","Support métallique réglable : sol, mur, plafond ou mât"],["Durée de vie","50 000 h"],
         ["#Raccordement"],["Câble","L : marron · N : bleu · Terre : jaune/vert"]],
      t:{cap:"Gamme disponible", h:["Puissance","Nombre de LED","Dimensions (mm)","Flux théorique"], r:R.map(r=>[r[0]+" W",r[1],r[2],"≈ "+fx(r[0])+" lm"]), hi:k},
      use:"Stades et terrains de sport, panneaux publicitaires, chantiers, usines, villas, ponts et infrastructures.",
      note:"Flux théorique calculé à 100 lm/W." };
  };
  mk("Projecteur COB 200W (modèle 2)",200); mk("Projecteur COB 300W (modèle 2)",300); mk("Projecteur COB 400W",400);
  mk("Projecteur COB 500W",500); mk("Projecteur COB 600W",600); mk("Projecteur COB 800W",800); mk("Projecteur COB 1000W (modèle 2)",1000);
})();

/* ---------- Luminaires solaires ---------- */
SPECS["Luminaire solaire All-in-Two 80W / 100W"] = {
  sub:"Luminaire solaire avec panneau photovoltaïque séparé, orientable plein soleil. Batterie LiFePO4 intégrée au luminaire.",
  v:["80 W","100 W"],
  hl:[["Efficacité","170 lm/W"],["Autonomie","5 à 7 jours"],["Étanchéité","IP66"],["Garantie","3 ans"]],
  s:[["#Optique et LED"],["Puissance",["80 W","100 W"]],["Source LED",["192 LED Bridgelux 3030","240 LED Bridgelux 3030"]],["Flux lumineux",["≈ 13 600 lm","≈ 17 000 lm"]],["Efficacité lumineuse","170 lm/W"],["Angle de diffusion","140°"],["Température de couleur","6 000 à 6 500 K (personnalisable)"],["Durée de vie des LED","100 000 h"],["Modules","Orientables selon le profil de la voie"],
     ["#Alimentation solaire"],["Panneau photovoltaïque",["100 W / 18 V monocristallin","130 W / 18 V monocristallin"]],["Batterie","LiFePO4 45 Ah / 12,8 V, intégrée au luminaire"],["Recharge","5 à 6 h en plein soleil"],["Autonomie","5 à 7 jours par temps couvert ou pluvieux"],["Cycle d'éclairage (12 h)","3 h à 100 % · 2 h à 80 % · 7 h à 25 %"],
     ["#Installation"],["Hauteur de montage",["8 à 10 m","9 à 12 m"]],["Entraxe recommandé",["27 à 34 m","30 à 40 m"]],["Diamètre du mât","60 à 65 mm"],["Dimensions du luminaire",["755 × 280 × 100 mm","845 × 280 × 100 mm"]],["Matériau","Alliage d'aluminium"],["Indice de protection","IP66"],["Température de fonctionnement","−25 °C à +65 °C"],["Conformité","CE, RoHS"],
     ["#Commande"],["Télécommande","1 par lot, portée jusqu'à 30 m (réglages, démo, luminosité ±5 %, ON/OFF)"],["Détecteur de mouvement","Sur demande"],
     ["#Colisage"],["Carton luminaire",["790 × 320 × 140 mm · 9 kg","875 × 320 × 140 mm · 10,5 kg"]],["Carton panneau",["940 × 640 × 70 mm · 8,5 kg","1 220 × 640 × 70 mm · 10,5 kg"]]],
  use:"Routes, rues, voies communales, parkings, cités et lotissements." };

SPECS["Luminaire solaire All-in-One 100W"] = {
  sub:"Luminaire solaire tout-en-un avec capteur de présence micro-ondes. Batterie LiFePO4 longue durée.",
  hl:[["Flux lumineux","16 000 lm"],["Autonomie","7 nuits"],["Étanchéité","IP67"],["Garantie","2 ans"]],
  s:[["#Optique"],["Puissance","100 W"],["Puce LED","Bridgelux"],["Flux lumineux","16 000 lm"],["Température de couleur","7 500 K"],
     ["#Alimentation solaire"],["Panneau solaire","100 W monocristallin, rendement 21 %"],["Batterie","LiFePO4, ≥ 8 000 cycles"],["Temps de recharge","9 à 10 h de soleil"],["Autonomie","7 nuits"],
     ["#Détection"],["Capteur","Micro-ondes"],["Distance de détection","12 m de chaque côté"],["Angle de détection","120°"],
     ["#Installation"],["Hauteur d'installation","5 à 8 m"],["Distance entre deux poteaux","10 à 25 m"],["Dimensions","1 423 × 396 × 95 mm"],["Matériau","Alliage d'aluminium, verre trempé"],["Indice de protection","IP67"],["Température de fonctionnement","−20 °C à +60 °C"],["Conformité","CE, FCC, RoHS"]],
  use:"Autoroutes, rues, parkings, places publiques, campus, fermes, zones isolées." };

SPECS["Luminaire solaire All-in-One 60W"] = {
  sub:"Luminaire solaire tout-en-un avec capteur crépusculaire et détecteur de présence PIR.",
  hl:[["Flux lumineux","6 400 lm"],["Autonomie","18 h"],["Batterie","12,8 V 33 Ah"],["Garantie","3 ans"]],
  s:[["#Optique"],["Puissance","60 W"],["LED","120 LED SMD 3030 Philips"],["Flux lumineux","6 400 lm"],
     ["#Alimentation solaire"],["Panneau solaire","18 V / 70 W"],["Batterie","12,8 V / 33 Ah"],["Temps de charge","6 à 7 h"],["Autonomie (décharge)","18 h"],
     ["#Général"],["Mode d'éclairage","Capteur de lumière + détecteur PIR"],["Matériau","Aluminium"],["Dimensions","789 × 367 × 63,5 mm"],["Durée de vie","30 000 h"],["Conformité","CE, RoHS"]],
  use:"Rues, ruelles, cités, parkings, cours et entrées." };

SPECS["Luminaire solaire intégré 80W"] = {
  sub:"Luminaire solaire intégré : panneau, batterie LiFePO4 et LED dans un seul corps en aluminium étanche.",
  hl:[["Flux lumineux","10 000 lm"],["Autonomie","7 nuits"],["Étanchéité","IP65"],["Hauteur","7 à 9 m"]],
  s:[["#Optique"],["Puissance LED","80 W"],["Flux lumineux","10 000 lm"],["Température de couleur","6 500 K"],
     ["#Alimentation solaire"],["Panneau solaire","80 W"],["Batterie","LiFePO4 17,2 Ah / 12,8 V"],["Temps de charge","10 à 12 h"],["Autonomie","7 nuits"],
     ["#Installation"],["Hauteur d'installation","7 à 9 m"],["Distance entre 2 poteaux","15 m"],["Dimensions","1 370 × 380 × 85 mm"],["Matériaux","Aluminium / verre"],["Indice d'étanchéité","IP65"]],
  use:"Routes et voiries, parkings, zones industrielles, lotissements, espaces publics et parcs." };

SPECS["Luminaire solaire All-in-One 120W (20 LED)"] = {
  sub:"Luminaire solaire tout-en-un de 120 W à 20 puces LED avec lentilles : panneau monocristallin de 120 W intégré, grande batterie LiFePO4 de 806 Wh et contrôleur intelligent qui adapte l'éclairage à la météo.",
  hl:[["Flux lumineux","16 000 lm"],["Batterie","LiFePO4 806 Wh"],["Autonomie","5 à 7 jours de pluie"],["Étanchéité","IP65"]],
  s:[["#Optique"],["Puissance","120 W"],["Source lumineuse","20 puces LED haute efficacité, lentilles optiques"],["Flux lumineux","16 000 lm"],["Efficacité lumineuse","≈ 133 lm/W"],["Angle d'éclairage","150° × 70°"],["Température de couleur","3 000 à 7 500 K (au choix)"],["Indice de rendu des couleurs","Ra ≥ 70"],["Durée de vie des LED","50 000 h"],
     ["#Alimentation solaire"],["Panneau solaire","120 W / 18 V monocristallin intégré (rendement 19 à 22 %)"],["Batterie","Lithium LiFePO4 806 Wh (252 Ah), plus de 2 000 cycles"],["Autonomie","5 à 7 jours de pluie"],["Indicateur","Voyants de niveau de charge de la batterie"],
     ["#Commande"],["Contrôleur","Intelligent : puissance d'éclairage adaptée à la météo, modes programmables"],["Détecteur de présence","Radar hyperfréquence (option)"],["Protections","Double protection charge / décharge (matérielle et logicielle), équilibrage des cellules"],
     ["#Installation"],["Hauteur de montage","8 à 10 m"],["Espacement","20 à 40 m"],["Diamètre du mât","76 mm"],["Dimensions","1 666 × 426 × 42 mm"],["Indice de protection","IP65"],["Température de fonctionnement","−20 à +60 °C (charge au-dessus de 0 °C)"],["Conception","Modulaire : batterie et LED remplaçables, sans câblage"]],
  use:"Routes, avenues, voies communales, parkings, zones industrielles, cités et lotissements." };

SPECS["Luminaire solaire All-in-One 120W modulaire"] = {
  sub:"Luminaire solaire tout-en-un de 120 W à 6 modules LED : panneau monocristallin intégré, batterie LiFePO4 et contrôleur MPPT dans un corps en aluminium avec revêtement anticorrosion.",
  hl:[["Flux lumineux","20 400 lm"],["Batterie","LiFePO4 512 Wh"],["Panneau solaire","158 Wc"],["Protection","IP65 · IK08"]],
  s:[["#Optique"],["Puissance LED","120 W"],["Source lumineuse","216 LED · 6 modules"],["Flux lumineux","20 400 lm"],["Efficacité lumineuse","170 lm/W"],["Température de couleur","2 200 à 6 000 K (au choix)"],["Indice de rendu des couleurs","Ra ≥ 70"],["Lentilles","PMMA anti-UV et anti-jaunissement, utilisation de la lumière ≥ 93 %"],["Durée de vie des LED","> 100 000 h"],
     ["#Alimentation solaire"],["Panneau solaire","158 Wc monocristallin intégré (± 5 %)"],["Rendement des cellules","21,5 %"],["Tension maximale","36 V"],["Verre","Trempé haute résistance"],["Durée de vie du panneau","> 20 ans"],["Batterie","LiFePO4 3,2 V / 512 Wh"],["Cycles de la batterie","4 000 cycles (décharge à 50 %)"],
     ["#Commande"],["Contrôleur","MPPT, rendement de suivi 98 %"],["Courant de charge","15 A"],["Puissance de sortie maximale","200 W"],["Détecteur de présence","PIR ou micro-ondes (option)"],
     ["#Installation"],["Dimensions","1 500 × 380 × 320 mm"],["Diamètre du mât","76 mm"],["Matériau","Alliage d'aluminium, peinture poudre anticorrosion"],["Couleur","Gris"],["Indice de protection","IP65 · IK08"],["Température de la batterie","0 à +60 °C"],["Température du panneau","−40 à +85 °C"],["Conformité","CE, RoHS"],["Carton","1 640 × 420 × 250 mm"]],
  use:"Routes, avenues, voies communales, parkings, zones industrielles, cités et lotissements." };

SPECS["Luminaire solaire All-in-One 150W"] = {
  sub:"Luminaire solaire tout-en-un à 3 modules LED, panneau solaire au dos, batterie lithium LiFePO4, sans câblage.",
  hl:[["Flux lumineux","≈ 15 000 lm"],["Autonomie","20 à 24 h"],["Étanchéité","IP65"],["Garantie","2 ans"]],
  s:[["#Optique"],["Puissance","150 W"],["Source lumineuse","LED SMD 5050"],["Flux lumineux","≈ 15 000 lm"],["Efficacité lumineuse","100 lm/W"],["Température de couleur","8 000 K"],["Angle d'éclairage","120°"],["Dégradation lumineuse","≤ 30 % après 25 000 h"],
     ["#Alimentation solaire"],["Panneau solaire","6 V / 45 W monocristallin"],["Batterie","Lithium LiFePO4 3,2 V / 50 Ah"],["Temps de charge","8 à 10 h"],["Autonomie","20 à 24 h"],
     ["#Fonctionnement"],["Mode","100 % en présence · 30 % sans présence (12 h)"],
     ["#Installation"],["Hauteur d'installation","8 à 10 m"],["Dimensions","1 100 × 280 × 50 mm"],["Matériau","Alliage d'aluminium"],["Indice de protection","IP65"],["Durée de vie","50 000 h"]],
  use:"Routes, rues, parkings, sites industriels, chantiers, écoles, espaces publics." };

SPECS["Luminaire solaire All-in-One 200W"] = {
  sub:"Luminaire solaire tout-en-un à 4 modules LED, panneau solaire au dos, batterie lithium LiFePO4, sans câblage.",
  hl:[["Flux lumineux","≈ 20 000 lm"],["Autonomie","20 à 24 h"],["Étanchéité","IP65"],["Garantie","2 ans"]],
  s:[["#Optique"],["Puissance","200 W"],["Source lumineuse","LED SMD 3030"],["Flux lumineux","≈ 20 000 lm"],["Efficacité lumineuse","100 lm/W"],["Température de couleur","8 000 K"],["Angle d'éclairage","120°"],["Dégradation lumineuse","≤ 30 % après 25 000 h"],
     ["#Alimentation solaire"],["Panneau solaire","6 V / 52 W monocristallin"],["Batterie","Lithium LiFePO4 3,2 V / 50 Ah"],["Temps de charge","8 à 10 h"],["Autonomie","20 à 24 h"],
     ["#Fonctionnement"],["Mode","100 % en présence · 30 % sans présence (12 h)"],
     ["#Installation"],["Hauteur d'installation","8 à 10 m"],["Dimensions","1 200 × 320 × 150 mm"],["Matériau","Alliage d'aluminium"],["Indice de protection","IP65"],["Durée de vie","50 000 h"]],
  use:"Routes, rues, parkings, sites industriels, chantiers, écoles, espaces publics." };

SPECS["Luminaire solaire 8 modules 80W"] = {
  sub:"Luminaire solaire tout-en-un 8 modules SMD, corps aluminium étanche IP67.",
  hl:[["Flux lumineux","≈ 8 000 lm"],["Autonomie","24 h"],["Étanchéité","IP67"],["Hauteur","5 à 8 m"]],
  s:[["#Optique"],["Puissance","80 W"],["Type de LED","SMD · 8 modules"],["Flux lumineux","≈ 8 000 lm"],["Efficacité lumineuse","100 lm/W"],["Température de couleur","7 500 K"],
     ["#Alimentation solaire"],["Panneau solaire","80 W monocristallin"],["Batterie","3,2 V / 50 Ah"],["Temps de recharge","7 à 9 h"],["Autonomie d'éclairage","24 h"],
     ["#Installation"],["Hauteur d'installation","5 à 8 m"],["Distance entre 2 poteaux","10 à 20 m"],["Dimensions","1 100 × 380 mm"],["Matière","Aluminium"],["Indice d'étanchéité","IP67"],["Température de fonctionnement","−20 °C à +60 °C"]],
  use:"Autoroutes, places publiques, usines, écoles, administrations." };

SPECS["Luminaire solaire All-in-One 120W (12 modules)"] = {
  sub:"Luminaire solaire tout-en-un 120 W, 12 modules SMD, corps aluminium étanche IP67.",
  hl:[["Puissance","120 W"],["Flux lumineux","≈ 12 000 lm"],["Étanchéité","IP67"],["Hauteur","5 à 8 m"]],
  s:[["#Optique"],["Puissance","120 W"],["Type de LED","SMD · 12 modules"],["Flux lumineux","≈ 12 000 lm"],["Efficacité lumineuse","100 lm/W"],["Température de couleur","7 500 K"],
     ["#Alimentation solaire"],["Panneau solaire","100 W monocristallin"],["Batterie","3,2 V / 70 Ah"],["Temps de recharge","7 à 9 h"],["Autonomie d'éclairage","24 h"],
     ["#Installation"],["Hauteur d'installation","5 à 8 m"],["Distance entre 2 poteaux","10 à 20 m"],["Dimensions","1 320 × 380 mm"],["Matière","Aluminium"],["Indice d'étanchéité","IP67"],["Température de fonctionnement","−20 °C à +60 °C"]],
  use:"Autoroutes, places publiques, usines, écoles, administrations." };

SPECS["Luminaire solaire 90W"] = {
  sub:"Lampadaire solaire LED avec télécommande, capteur de lumière et détection radar intelligente.",
  hl:[["Autonomie","≈ 12 h"],["Zone éclairée","100 à 120 m²"],["Étanchéité","IP65"],["Classe","A+"]],
  s:[["#Caractéristiques"],["Puissance","90 W"],["Source lumineuse","216 LED SMD, 9 modules"],["Matériau du boîtier","ABS"],["Temps de charge","≈ 6 h en plein soleil"],["Autonomie","≈ 12 h"],["Zone d'éclairage","100 à 120 m²"],["Hauteur d'installation","4 à 5 m"],["Distance de détection","4 à 5 m"],["Indice de protection","IP65"],["Contrôle","Capteur de lumière + détection radar"],["Classe énergétique","A+"],["Accessoires","Télécommande, support de fixation"]],
  use:"Jardins, parkings, ruelles, entrées, fermes." };

/* ---------- Réflecteurs / tête de mât ---------- */
SPECS["Luminaire LED urbain tête de mât"] = {
  sub:"Luminaire LED 150 W de jardin et d'espace urbain, montage en tête de mât, corps aluminium.",
  hl:[["Flux lumineux","21 000 lm"],["Efficacité","140 lm/W"],["Étanchéité","IP65"],["Garantie","2 ans"]],
  s:[["#Électrique"],["Puissance","150 W"],["Tension de fonctionnement","100 – 265 V AC"],["Facteur de puissance","0,95"],["Protection parafoudre","6 kV"],["Protections","Court-circuit, surtension, surchauffe, surintensité"],
     ["#Optique"],["Flux lumineux","21 000 lm"],["Efficacité lumineuse","140 lm/W"],["Température de couleur","5 500 K"],["Indice de rendu des couleurs","Ra 70"],["Angle de rayonnement","120°"],
     ["#Mécanique"],["Dimensions","Ø 305 mm"],["Poids","2,5 kg"],["Corps","Aluminium AS13"],["Indice de protection","IP65"],["Température de fonctionnement","−25 °C à +50 °C"],["Durée de vie","50 000 h"]],
  use:"Jardins, places, allées, résidences, parcs et espaces urbains." };

/* ---------- Candélabres (base commune 3 → 12 m) ---------- */
(() => {
  const R = [["3 m","2,8","70","120","250×250×6","200×200","M18×400","350×100","17 kg"],
             ["4 m","2,8","70","120","300×300×6","220×220","M18×400","350×100","21 kg"],
             ["5 m","2,8","60","125","315×315×6","220×220","M20×450","350×100","40 kg"],
             ["6 m","2,8","70","136","320×320×8","220×220","M20×450","350×100","49 kg"],
             ["7 m","2,8","70","150","335×335×8","220×220","M22×450","350×100","80 kg"],
             ["8 m","4","70","160","335×335×8","220×220","M22×500","350×100","76 kg"],
             ["9 m","4","70","165","400×400×8","300×300","M24×500","350×100","76 kg"],
             ["10 m","4","72","184","400×400×8","300×300","M24×500","350×80","82 kg"],
             ["12 m","4","65","196","400×400×10","300×300","M24×500","350×80","160 kg"]];
  const H = ["Hauteur","Ép. tôle","Ø sommet","Ø base","Platine","Entraxe","Tiges","Portillon","Poids"];
  const mk = (name, o) => {
    SPECS[name] = {
      sub:o.sub,
      hl:[["Hauteurs","3 à 12 m"],["Acier","S235JR (E24)"],o.hl3||["Galvanisation","≥ 80 µm"],["Normes","NF EN 40"]],
      s:[["#Description"],["Matière","Tôle d'acier S235JR (E24)"],["Forme",o.forme||"Cylindro-conique"],["Hauteurs","3 à 12 m"],["Traitement","Galvanisation à chaud (épaisseur minimale 80 µm) + thermolaquage"],["Couleur","Au choix du client"],["Ancrage","Tiges avec 2 rondelles et 2 écrous de même diamètre"],
         ...(o.extra||[["Crosse (option)","Saillie 1 m, emmanchement 40 cm"]]),
         ["#Référentiels"],["Normes","NF EN 40 (candélabres d'éclairage public) · NF EN 10027 (désignation des aciers)"]],
      t:{cap:"Dimensions par hauteur", h:H, r:R},
      note:"Cotes en mm sauf indication."+(o.note?" "+o.note:""),
      use:o.use };
  };
  const SOL = "Platine, ancrages et portée des crosses à confirmer selon le site (vent, fondations) et les équipements.";

  mk("Candélabre conique", {
    sub:"Candélabre cylindro-conique en tôle d'acier S235JR (E24), de 3 à 12 m, galvanisé à chaud et thermolaqué. Supporte un ou plusieurs luminaires ou projecteurs.",
    use:"Routes, avenues, places publiques, zones industrielles ; support de luminaires ou de projecteurs." });

  mk("Candélabre tubulaire", {
    sub:"Candélabre en acier S235JR (E24), de 3 à 12 m, galvanisé à chaud et thermolaqué. Supporte un ou plusieurs luminaires ou projecteurs.",
    forme:"Tubulaire",
    use:"Rues, cités, lotissements, places publiques, parkings." });

  mk("Candélabre simple crosse", {
    sub:"Candélabre en acier S235JR (E24) avec crosse simple, de 3 à 12 m, galvanisé à chaud et thermolaqué.",
    hl3:["Crosse","Simple"],
    extra:[["#Crosse"],["Type","Simple crosse"],["Saillie","1 à 1,5 m selon la hauteur"],["Emmanchement luminaire","Ø 60 mm"]],
    use:"Rues, cités, lotissements, voies communales." });

  mk("Candélabre double crosse", {
    sub:"Candélabre en acier S235JR (E24) avec double crosse, de 3 à 12 m, galvanisé à chaud et thermolaqué. Éclaire les deux côtés de la voie.",
    hl3:["Crosse","Double"],
    extra:[["#Crosse"],["Type","Double crosse (côtés opposés)"],["Saillie","1 à 1,5 m selon la hauteur"],["Emmanchement luminaire","Ø 60 mm"]],
    use:"Routes à deux sens, avenues, terre-pleins centraux, places publiques." });

  mk("Candélabre pour luminaire solaire avec support panneau", {
    sub:"Candélabre en acier S235JR (E24), de 3 à 12 m, galvanisé à chaud et thermolaqué, avec crosse et support de panneau solaire en tête. Conçu pour les luminaires solaires All-in-Two.",
    hl3:["Support","Panneau solaire"],
    extra:[["#Crosse et support solaire"],["Crosse","Simple crosse pour luminaire solaire"],["Support panneau","En tête de mât, orientation et inclinaison réglables"]],
    note:SOL,
    use:"Éclairage public solaire : routes, rues, lotissements, sites isolés sans réseau électrique." });

  mk("Candélabre double crosse pour luminaire solaire avec support panneau", {
    sub:"Candélabre en acier S235JR (E24), de 3 à 12 m, galvanisé à chaud et thermolaqué, double crosse (côtés opposés) et support de panneau solaire en tête. Conçu pour les luminaires solaires All-in-Two.",
    hl3:["Crosses","Double"],
    extra:[["#Double crosse et support solaire"],["Crosses","Double crosse, côtés opposés (180°), hauteurs de fixation selon le mât"],["Support panneau","En tête de mât, orientation et inclinaison réglables"]],
    note:SOL,
    use:"Éclairage public solaire : routes, voies à deux sens, entrées de ville, lotissements." });
})();

/* ---------- Divers ---------- */
SPECS["Dispositif d'extinction automatique par aérosol"] = {
  sub:"Dispositif compact d'extinction automatique à aérosol thermique, pour espaces techniques confinés. Déclenchement automatique, sans pression, sans alimentation.",
  hl:[["Activation","175 ± 15 °C"],["Volume protégé","≤ 100 litres"],["Durée de vie","10 ans"],["Dimensions","76,5 × 65,5 × 19,5 mm"]],
  s:[["#Caractéristiques"],["Technologie","Aérosol thermique de type S"],["Masse de l'agent générateur","10 ± 1 g"],["Densité d'extinction","100 g/m³"],["Volume de protection","≤ 0,1 m³ (100 litres)"],["Mode de déclenchement","Thermique automatique (fils thermosensibles)"],["Température d'activation","175 ± 15 °C"],["Délai de diffusion","≤ 2 s"],["Temps de diffusion","≤ 20 s"],
     ["#Mécanique"],["Dimensions","76,5 × 65,5 × 19,5 mm"],["Poids net","71,6 ± 1 g"],["Boîtier","Plastique ignifugé PA66"],["Fixation","Adhésif 3M ou montage encastré / rail"],["Température de fonctionnement","−50 °C à +90 °C"],["Température de surface du boîtier","≤ 200 °C"],["Humidité admissible","≤ 95 % HR"],["Durée de vie","10 ans"],
     ["#Classes de feux"],["Efficace sur","Classe A (solides), B (liquides inflammables), C (gaz) · équipements électriques (catégorie E)"]],
  note:"Utilisation sur équipements électriques sous tension selon essais et validation du fabricant.",
  use:"Coffrets et armoires électriques, tableaux, onduleurs et parcs batteries, compteurs." };

/* ---------- Batteries solaires 12 V ---------- */
SPECS["Batterie GEL 12V 26Ah"] = {
  sub:"Batterie plomb étanche à cycle profond 12 V 26 Ah, sans entretien. Conçue pour les décharges profondes répétées.",
  hl:[["Tension","12 V"],["Capacité","26 Ah (C20)"],["Cycles à 100 % DOD","> 300"],["Dimensions","166 × 175 × 125 mm"]],
  s:[["#Électrique"],["Tension nominale","12 V (6 éléments)"],["Capacité nominale","26 Ah (décharge 20 h, 1,75 V/élément, 25 °C)"],["Usage","Cycle profond"],["Durée de vie en cyclage","> 300 cycles à 100 % de profondeur de décharge"],
     ["#Mécanique"],["Technologie","Plomb étanche VRLA, sans entretien"],["Dimensions","166 × 175 × 125 mm"],["Bornes","F3 / F13"]],
  use:"Luminaires et kits solaires, éclairage de secours, petits systèmes autonomes, véhicules électriques légers." };

SPECS["Batterie GEL 12V 33Ah"] = {
  sub:"Batterie plomb étanche 12 V 33 Ah sans entretien, conçue pour une longue durée de service et une forte homogénéité en montage série.",
  hl:[["Tension","12 V"],["Capacité","33 Ah (C10)"],["Poids","≈ 10,2 kg"],["Durée de vie","10 ans (floating)"]],
  s:[["#Électrique"],["Tension nominale","12 V (6 éléments)"],["Capacité nominale","33 Ah (décharge 10 h, 1,80 V/élément, 25 °C)"],["Résistance interne","≈ 9 mΩ"],["Courant de décharge max.","330 A (5 s)"],["Courant de charge max.","9,9 A"],["Tension de floating","13,6 – 13,8 V à 25 °C"],["Tension de charge (cyclage)","14,6 – 14,8 V à 25 °C"],["Autodécharge","< 3 % par mois à 25 °C"],
     ["#Mécanique"],["Technologie","Plomb étanche VRLA, sans entretien"],["Dimensions","195 × 130 × 180 mm"],["Poids","≈ 10,2 kg"],["Bornes","F7 / F11"],["Bac","ABS (UL94-HB), V1 sur demande"],
     ["#Environnement"],["Température de fonctionnement","Décharge −20 à +60 °C · charge 0 à +50 °C"],["Durée de vie","10 ans en floating"],["Normes","IEC, JIS, BS, Eurobat"]],
  use:"Systèmes solaires, onduleurs et UPS, éclairage de secours, alarme et sécurité, télécoms." };

SPECS["Batterie GEL 12V 80Ah"] = {
  sub:"Batterie plomb étanche 12 V 80 Ah sans entretien, haute pureté des matériaux, pour une fiabilité et une durée de service élevées.",
  hl:[["Tension","12 V"],["Capacité","80 Ah (C10)"],["Poids","≈ 20,5 kg"],["Durée de vie","12 ans (floating)"]],
  s:[["#Électrique"],["Tension nominale","12 V (6 éléments)"],["Capacité nominale","80 Ah (décharge 10 h, 1,80 V/élément, 25 °C)"],["Capacités de référence","C3 61,8 Ah · C5 70 Ah · C10 80 Ah · C20 84,8 Ah"],["Résistance interne","≈ 6 mΩ"],["Courant de décharge max.","800 A (5 s)"],["Courant de court-circuit","1 840 A"],["Courant de charge max.","24 A"],["Tension de floating","13,6 – 13,8 V à 25 °C (−3 mV/°C/élément)"],["Tension de charge (cyclage)","14,6 – 14,8 V à 25 °C (−4 mV/°C/élément)"],["Autodécharge","< 3 % par mois à 25 °C"],
     ["#Mécanique"],["Technologie","Plomb étanche VRLA, sans entretien"],["Dimensions","350 × 167 × 182 mm"],["Poids","≈ 20,5 kg (± 3 %)"],["Bornes","F5 (M8) / F11 (M6)"],["Bac","ABS UL94-HB (UL94-V0 en option)"],
     ["#Environnement"],["Température de fonctionnement","Décharge −20 à +60 °C · charge 0 à +50 °C"],["Durée de vie","12 ans en floating"],["Normes","IEC, JIS, BS, GB/T, YD/T · ISO 9001, CE, UL"]],
  use:"Systèmes solaires, onduleurs et UPS, télécoms, réseau électrique, équipement médical, éclairage de secours." };

SPECS["Batterie GEL 12V 150Ah"] = {
  sub:"Batterie GEL hybride 12 V 150 Ah sans entretien, grande capacité pour le stockage solaire et les installations de secours.",
  hl:[["Tension","12 V"],["Capacité","150 Ah (C10)"],["Poids","≈ 43,6 kg"],["Stockage","9 mois sans recharge"]],
  s:[["#Électrique"],["Tension nominale","12 V"],["Capacité nominale","150 Ah (décharge 10 h, 1,80 V/élément, 25 °C)"],["Capacités de référence","C20 154,6 Ah · C10 150 Ah · C5 127,5 Ah · C3 110,7 Ah · C1 85,4 Ah"],["Résistance interne","≈ 3,5 mΩ"],["Courant de décharge max.","1 500 A (5 s)"],["Courant de charge initial max.","37,5 A (cyclage et floating)"],["Tension de charge (cyclage)","14,4 – 15,0 V à 25 °C (−30 mV/°C)"],["Tension de floating","13,5 – 13,8 V à 25 °C (−20 mV/°C)"],["Capacité selon température","40 °C : 103 % · 25 °C : 100 % · 0 °C : 86 %"],
     ["#Mécanique"],["Technologie","GEL hybride, plomb étanche VRLA, sans entretien"],["Dimensions","483 × 170 × 238,5 mm"],["Poids","≈ 43,6 kg"],["Bornes","T11 (M8)"],["Bac","ABS"],
     ["#Environnement"],["Température de fonctionnement","Décharge −20 à +55 °C · charge 0 à +40 °C"],["Autodécharge","≤ 3 % par mois"],["Stockage","Jusqu'à 9 mois à 25 °C avant recharge d'entretien"],["Normes","IEC 60896 · Eurobat « Long Life » · UL · CE"]],
  use:"Stockage d'énergie solaire, onduleurs et UPS, alimentation de secours, télécoms, signalisation, alarme et sécurité." };

/* ---------- Régulateur PWM ---------- */
SPECS["Régulateur de charge PWM"] = {
  sub:"Régulateur de charge solaire PWM avec écran LCD rétroéclairé et double port USB. Plusieurs modes de commande de la charge, statistiques d'énergie. Disponible de 10 à 60 A.",
  v:["10 A","20 A","30 A","45 A","60 A"],
  hl:[["Courant","10 – 60 A"],["Tension système","12 / 24 V auto (48 V en option)"],["Écran","LCD + 2 × USB"],["Plage de travail","−25 à +55 °C"]],
  s:[["#Électrique"],["Courant de charge / décharge",["10 A","20 A","30 A","45 A","60 A"]],["Tension système","12 / 24 V (détection automatique) · version 12 / 24 / 36 / 48 V pour 30, 45 et 60 A"],["Plage de tension batterie","9 – 32 V (12 / 24 V) · 9 – 64 V (version 48 V)"],["Tension PV max. (circuit ouvert)","50 V (12 / 24 V) · 96 V (version 48 V)"],["Type de charge","PWM 3 étapes : bulk, boost / égalisation, floating"],["Types de batterie","Étanche (défaut), GEL, ouverte"],["Charge d'égalisation","Étanche 14,6 V · GEL non · ouverte 14,8 V"],["Charge boost","Étanche 14,4 V · GEL 14,2 V · ouverte 14,6 V"],["Charge floating","13,8 V"],["Reconnexion basse tension","12,6 V"],["Déconnexion basse tension","11,1 V"],["Compensation de température","−3 mV/°C/2 V (25 °C)"],["Chute de tension","Charge ≤ 0,29 V · décharge ≤ 0,16 V"],["Sortie USB","2 ports, 5 V DC / 2,4 A (total)"],["Autoconsommation","≤ 9,2 mA (12 V) · ≤ 11,7 mA (24 V) · ≤ 14,5 mA (36 V) · ≤ 17 mA (48 V)"],["Masse","Positif commun"],
     ["#Protections"],["Protections électroniques","Inversion de polarité PV et batterie · surtension et décharge profonde batterie · surchauffe batterie et régulateur · court-circuit et surcharge de la sortie"],
     ["#Mécanique"],["Dimensions",["142 × 85 × 41,5 mm","160 × 94,9 × 49,3 mm","181 × 100,9 × 59,8 mm","194 × 118,4 × 63,8 mm","214 × 128,7 × 72,2 mm"]],["Entraxe de fixation",["130 × 60 mm","148 × 70 mm","172 × 80 mm","185 × 90 mm","205 × 100 mm"]],["Bornes",["4 mm² (12 AWG)","10 mm² (8 AWG)","16 mm² (6 AWG)","16 mm² (6 AWG)","25 mm² (4 AWG)"]],["Poids net (12 / 24 V)",["0,22 kg","0,35 kg","0,55 kg","0,76 kg","1,02 kg"]],["Poids net (version 48 V)",["—","—","0,58 kg","0,88 kg","1,04 kg"]],["Indice de protection","IP30"],["Température de fonctionnement","−25 à +55 °C (pleine charge en continu)"],["Écran LCD","−20 à +70 °C"],["Humidité","≤ 95 % sans condensation"],["Conformité","CE, RoHS"]],
  note:"Valeurs de tension données pour un système 12 V à 25 °C ; à multiplier par 2 en 24 V, par 3 en 36 V et par 4 en 48 V.",
  use:"Kits solaires domestiques, éclairage public et lampadaires solaires, éclairage de jardin, signalisation." };

/* ---------- Variateur de pompe solaire ---------- */
SPECS["Variateur de pompe 4KW / 5.5KW"] = {
  sub:"Variateur de fréquence pour pompage solaire, alimentation directe par champ photovoltaïque, sortie triphasée 380 V.",
  v:["4 kW","5,5 kW"],
  hl:[["Puissance","4 / 5,5 kW"],["Sortie","3 ph 380 V"],["Fréquence","50 / 60 Hz"],["Classe","IE2"]],
  s:[["#Électrique"],["Puissance moteur",["4 kW","5,5 kW"]],["Puissance apparente",["6,2 kVA","9,2 kVA"]],["Courant de sortie nominal",["9,5 A","14 A"]],["Tension de sortie","Triphasé 380 V"],["Fréquence","50 / 60 Hz (plage 47 – 63 Hz)"],["Pertes en veille","9 W"],["Classe d'efficacité","IE2"],
     ["#Environnement"],["Température max. de fonctionnement","50 °C (déclassement de 1 % par °C au-delà de 40 °C)"]],
  use:"Pompage solaire immergé ou de surface : forages, irrigation agricole, alimentation en eau." };

/* ---------- Onduleur hybride 3 / 5,2 kW (MPPT 450 V) ---------- */
SPECS["Onduleur hybride 3KW / 5.2KW MPPT 450V"] = {
  sub:"Onduleur-chargeur hybride à onde sinusoïdale pure avec régulateur solaire MPPT intégré. Fonctionne avec ou sans batterie, entrée photovoltaïque jusqu'à 450 V.",
  v:["3 kW","5,2 kW"],
  hl:[["Puissance","3 / 5,2 kW"],["Batterie","24 / 48 V"],["Tension PV max.","450 V DC"],["Charge solaire","80 A MPPT"]],
  s:[["#Sortie onduleur"],["Puissance nominale",["3 000 VA / 3 000 W","5 200 VA / 5 200 W"]],["Puissance de pointe",["6 000 W","10 400 W"]],["Forme d'onde","Sinusoïdale pure"],["Tension de sortie (mode batterie)","230 V AC ± 5 % (réglable)"],["Rendement max.","93 %"],["Temps de transfert","10 ms (ordinateurs, UPS) · 20 ms (appareils domestiques)"],
     ["#Entrée réseau / groupe"],["Tension","230 V AC"],["Plage de tension sélectionnable","170 – 280 V AC (UPS) · 90 – 280 V AC (appareils domestiques)"],["Fréquence","50 / 60 Hz (détection automatique)"],
     ["#Batterie"],["Tension nominale",["24 V DC","48 V DC"]],["Tension de floating",["27,4 V","54,8 V"]],["Protection de surcharge",["30 V","60 V"]],
     ["#Chargeur solaire et réseau"],["Tension PV max. (circuit ouvert)","450 V DC"],["Plage de tension MPPT","150 – 430 V DC"],["Courant PV max.","18 A"],["Courant de charge solaire max.","80 A"],["Courant de charge réseau max.","60 A"],["Courant de charge max. (total)","80 A"],
     ["#Fonctions"],["Fonctionnement sans batterie","Oui"],["Démarrage à froid","Oui"],["Réglages","Écran LCD : modes de fonctionnement, courant et tension de charge"],["Communication","USB, RS485 · Wi-Fi en option"],["Mise en parallèle",["—","Carte parallèle : jusqu'à 6 onduleurs, jusqu'à 30 kW"]],["Protections","Surcharge, court-circuit, décharge profonde de la batterie"],
     ["#Mécanique"],["Dimensions (L × H × P)",["272 × 355 × 100 mm","295 × 528 × 121 mm"]],["Poids net",["11 kg","14 kg"]],["Température de fonctionnement","0 à +50 °C"],["Température de stockage","−15 à +60 °C"],["Humidité","5 à 95 % sans condensation"]],
  note:"Le modèle 5 kW est équipé d'une carte parallèle : jusqu'à 6 onduleurs raccordés ensemble pour atteindre 30 kW. Avec une entrée PV jusqu'à 450 V, les panneaux se branchent en série : vérifier la tension à vide totale de la chaîne, surtout par temps froid.",
  use:"Maisons, commerces, fermes et sites isolés ; secours en cas de coupure ; installations solaires avec ou sans batterie." };

/* ---------- Régulateur PWM compact avec USB ---------- */
SPECS["Régulateur de charge PWM 10A / 20A / 30A + USB"] = {
  sub:"Régulateur de charge solaire PWM compact et économique, avec voyants LED d'état de la batterie, boutons de réglage et port USB 5 V.",
  v:["10 A","20 A","30 A"],
  hl:[["Tension système","12 / 24 V auto"],["Courant","10 / 20 / 30 A"],["Tension PV max.","50 V"],["Sortie USB","5 V / 1,2 A"]],
  s:[["#Électrique"],["Courant de charge / décharge",["10 A","20 A","30 A"]],["Tension système","12 / 24 V (détection automatique)"],["Plage de tension batterie","8 – 32 V"],["Tension PV max. (circuit ouvert)","50 V"],["Type de charge","PWM série"],["Types de batterie","Étanche (défaut), GEL, ouverte"],["Charge d'égalisation","Étanche 14,6 V · ouverte 14,8 V"],["Charge boost","GEL 14,2 V · étanche 14,4 V · ouverte 14,6 V"],["Charge floating","13,8 V"],["Reconnexion basse tension","12,6 V"],["Déconnexion basse tension","11,1 V"],["Compensation de température","−5 mV/°C/2 V"],["Sortie USB","5 V DC / 1,2 A"],["Autoconsommation","≤ 5 mA (12 V) · ≤ 7 mA (24 V)"],["Masse","Positif commun"],
     ["#Protections"],["Protections électroniques","Protections électroniques étendues, compensation de température de la batterie"],
     ["#Mécanique"],["Dimensions",["120,3 × 67 × 21,8 mm","148 × 85,6 × 34,8 mm","148 × 106,8 × 43,7 mm"]],["Poids",["0,10 kg","0,18 kg","0,29 kg"]],["Indice de protection","IP20"],["Température de fonctionnement","−35 à +50 °C"],["Humidité","≤ 95 % sans condensation"]],
  note:"Valeurs de tension données pour un système 12 V ; à multiplier par 2 en 24 V.",
  use:"Kits solaires domestiques, éclairage solaire, camping-cars et bateaux, petits systèmes autonomes." };

/* ---------- Régulateur MPPT 50 → 100 A ---------- */
SPECS["Régulateur de charge MPPT 50A – 100A"] = {
  sub:"Régulateur de charge solaire MPPT de forte puissance pour les systèmes autonomes 12 à 48 V : suivi du point de puissance maximale ≥ 99,5 %, rendement jusqu'à 98,6 %, batteries plomb ou lithium et jusqu'à 6 régulateurs en parallèle.",
  v:["50 A","60 A","80 A","100 A"],
  hl:[["Courant de charge","50 – 100 A"],["Tension système","12 / 24 / 36 / 48 V auto"],["Tension PV max.","150 V ou 200 V"],["Rendement","jusqu'à 98,6 %"]],
  s:[["#Électrique"],["Courant de charge nominal",["50 A","60 A","80 A","100 A"]],["Tension système","12 / 24 / 36 / 48 V (détection automatique)"],["Plage de tension batterie","8 – 68 V"],
     ["Puissance PV nominale en 12 V",["625 W","750 W","1 000 W","1 250 W"]],["Puissance PV nominale en 24 V",["1 250 W","1 500 W","2 000 W","2 500 W"]],["Puissance PV nominale en 36 V",["1 875 W","2 250 W","3 000 W","3 750 W"]],["Puissance PV nominale en 48 V",["2 500 W","3 000 W","4 000 W","5 000 W"]],
     ["Fusible batterie",["80 A / 58 V","80 A / 58 V","125 A / 58 V","150 A / 58 V"]],
     ["#Entrée PV"],["Tension PV max. (circuit ouvert)","Version 150 V : 150 V au plus froid (138 V à 25 °C) · version 200 V : 200 V au plus froid (180 V à 25 °C)"],["Plage de tension MPPT","Tension batterie + 2 V jusqu'à 108 V (version 150 V) ou 144 V (version 200 V), à 25 °C"],["Efficacité de suivi MPPT","≥ 99,5 %"],["Rendement de conversion max.",["98,3 %","98,6 % (150 V) · 98,1 % (200 V)","98,5 %","98,6 % (150 V) · 98,5 % (200 V)"]],["Rendement à pleine charge",["97,8 % (150 V) · 97,1 % (200 V)","98,0 % (150 V) · 97,5 % (200 V)","98,0 % (150 V) · 97,5 % (200 V)","98,0 % (150 V) · 97,6 % (200 V)"]],
     ["#Batterie et charge"],["Batteries plomb","Étanche (défaut), GEL, ouverte, réglage personnalisé"],["Batteries lithium","LiFePO4, Li(NiCoMn)O2, réglage personnalisé"],["Mode de charge","3 étapes adaptatif, réduction automatique de puissance en cas de forte chaleur"],["Compensation de température","−3 mV/°C/2 V (par défaut)"],["Autoconsommation","98 mA (12 V) · 60 mA (24 V) · 50 mA (36 V) · 46 mA (48 V)"],["Masse","Négatif commun"],
     ["#Fonctions"],["Écran","LCD rétroéclairé, statistiques d'énergie"],["Contacts secs","Charge, réseau / groupe électrogène : 5 A / 30 V DC (max. 0,5 A / 60 V DC)"],["Communication","RS485 isolé (Modbus), 2 ports RJ45, alimentation 5 V / 200 mA · application et logiciel PC"],["Mise en parallèle","Jusqu'à 6 régulateurs"],["Capteurs déportés","Température et tension de la batterie"],
     ["#Protections"],["Protections électroniques","Limitation du courant et de la puissance PV · court-circuit et inversion de polarité PV · retour de courant la nuit · surtension et décharge profonde de la batterie · surchauffe de la batterie et du régulateur · protection basse température des batteries lithium"],
     ["#Mécanique"],["Dimensions (L × l × H)",["261 × 216 × 119 mm","340 × 236 × 119 mm","394 × 240 × 134 mm","394 × 242 × 143 mm"]],["Entraxe de fixation",["180 × 204 mm","260 × 224 mm","300 × 228 mm","300 × 230 mm"]],["Trous de fixation","Ø 7 mm"],["Bornes",["16 mm² (6 AWG)","35 mm² (2 AWG)","35 mm² (2 AWG)","35 mm² (2 AWG)"]],["Câble conseillé",["16 mm²","16 mm²","25 mm²","35 mm²"]],["Poids net",["3,5 kg","4,5 kg","6,1 kg","7,4 kg"]],["Indice de protection","IP20 (montage à l'intérieur)"],["Température de fonctionnement","−25 à +60 °C (puissance réduite au-delà de 45 °C)"],["Écran LCD","−20 à +70 °C"],["Stockage","−30 à +85 °C"],["Humidité","5 à 95 % sans condensation"],["Normes","IEC 62109-1, EN 61000-6-1 / 6-3, RoHS"]],
  note:"Pas de protection contre l'inversion de polarité de la batterie : respecter le + et le − au branchement. La tension à vide de la chaîne de panneaux par grand froid ne doit pas dépasser 150 V (ou 200 V selon la version).",
  use:"Maisons et fermes autonomes, sites isolés, télécoms, pompage sur batteries et grands kits solaires 12 à 48 V." };

/* ---------- Batteries GEL grande capacité ---------- */
SPECS["Batterie GEL 12V 200Ah"] = {
  sub:"Batterie GEL hybride 12 V 200 Ah sans entretien, longue durée de vie, pour le stockage solaire et les installations de secours.",
  hl:[["Tension","12 V"],["Capacité","200 Ah (C10)"],["Poids","≈ 60,3 kg"],["Stockage","9 mois sans recharge"]],
  s:[["#Électrique"],["Tension nominale","12 V"],["Capacité nominale","200 Ah (décharge 10 h, 1,80 V/élément, 25 °C)"],["Capacités de référence","C20 206 Ah · C10 200 Ah · C5 170 Ah · C3 147,6 Ah · C1 113,9 Ah"],["Résistance interne","≈ 3,2 mΩ"],["Courant de décharge max.","2 000 A (5 s)"],["Courant de charge initial max.","50 A (cyclage et floating)"],["Tension de charge (cyclage)","14,4 – 15,0 V à 25 °C (−30 mV/°C)"],["Tension de floating","13,5 – 13,8 V à 25 °C (−20 mV/°C)"],["Capacité selon température","40 °C : 103 % · 25 °C : 100 % · 0 °C : 86 %"],
     ["#Mécanique"],["Technologie","GEL hybride, plomb étanche VRLA, sans entretien"],["Dimensions","522 × 240 × 218 mm (hauteur totale 224 mm)"],["Poids","≈ 60,3 kg"],["Bornes","M8"],["Bac","ABS"],
     ["#Environnement"],["Température de fonctionnement","Décharge −20 à +55 °C · charge 0 à +40 °C"],["Autodécharge","≤ 3 % par mois"],["Stockage","Jusqu'à 9 mois à 25 °C avant recharge d'entretien"],["Normes","IEC 60896 · Eurobat « Long Life » · UL · CE"]],
  use:"Stockage d'énergie solaire et éolienne, onduleurs et UPS, télécoms, alimentation de secours." };

(() => {
  const mk = (name, x) => { SPECS[name] = {
    sub:"Batterie GEL 12 V "+x.c+" Ah étanche et sans entretien, conçue pour les conditions climatiques difficiles. Bonne acceptation de charge, en floating comme en cyclage.",
    hl:[["Tension","12 V"],["Capacité",x.c+" Ah (C20)"],["Poids","≈ "+x.kg+" kg"],["Durée de vie","15 ans (floating)"]],
    s:[["#Électrique"],["Tension nominale","12 V (6 éléments)"],["Capacité nominale",x.c+" Ah (décharge 20 h, 25 °C)"],["Capacités de référence",x.ref],["Résistance interne","≈ "+x.r+" mΩ (pleine charge, 25 °C)"],["Courant de décharge max.",x.imax+" (5 s)"],["Courant de charge initial max.",x.ich+" A"],["Tension de charge (cyclage)","14,5 – 14,9 V à 25 °C"],["Tension de floating","13,6 – 13,8 V à 25 °C"],["Capacité selon température","40 °C : 102 % · 25 °C : 100 % · 0 °C : 85 % · −15 °C : 65 %"],["Capacité restante après stockage","3 mois : 91 % · 6 mois : 82 % · 12 mois : 64 %"],
       ["#Mécanique"],["Technologie","GEL, plomb étanche VRLA, sans entretien"],["Dimensions",x.dim],["Poids","≈ "+x.kg+" kg"],["Bornes","M8, cuivre"],["Bac","ABS UL94-HB (UL94-V0 ignifugé en option)"],
       ["#Environnement"],["Durée de vie","15 ans en floating à 25 °C"]],
    use:"Stockage solaire et éolien, onduleurs et UPS, télécoms, alarme et sécurité incendie, équipement médical, marine." }; };
  mk("Batterie GEL 12V 150Ah (modèle 2)", {c:150,kg:38,r:"3,8",imax:"1 200 A",ich:45,dim:"484 × 171 × 241 mm",ref:"C20 150 Ah · C5 125 Ah · C3 105 Ah · C1 50 Ah"});
  mk("Batterie GEL 12V 200Ah (modèle 2)", {c:200,kg:52,r:"3,5",imax:"1 600 A",ich:60,dim:"522 × 240 × 216 mm (hauteur totale 236 mm)",ref:"C20 200 Ah · C5 150 Ah · C3 120 Ah · C1 60 Ah"});
})();

SPECS["Batterie GEL 12V 260Ah"] = {
  sub:"Batterie GEL 12 V 260 Ah de très grande capacité, étanche et sans entretien, 10 ans de durée de vie en floating.",
  hl:[["Tension","12 V"],["Capacité","260 Ah (C20)"],["Poids","≈ 65 kg"],["Durée de vie","10 ans (floating)"]],
  s:[["#Électrique"],["Tension nominale","12 V (6 éléments)"],["Capacité nominale","260 Ah (décharge 20 h, 1,80 V/élément, 25 °C)"],["Résistance interne","≈ 3,5 mΩ"],["Courant de décharge max.","2 600 A (5 s)"],["Courant de charge max. recommandé","78 A"],["Tension de floating","13,6 – 13,8 V à 25 °C"],["Tension de charge (cyclage / égalisation)","14,6 – 14,8 V à 25 °C"],["Capacité selon température","40 °C : 104 % · 25 °C : 100 % · 0 °C : 83 % · −20 °C : 50 %"],["Autodécharge","< 3 % par mois à 25 °C"],
     ["#Mécanique"],["Technologie","GEL, plomb étanche VRLA, sans entretien"],["Dimensions","520 × 268 × 220 mm"],["Poids","≈ 65 kg (± 1,5 %)"],["Bornes","F14"],["Bac","ABS UL94-HB (UL94-V0 en option)"],
     ["#Environnement"],["Température de fonctionnement","Décharge −20 à +60 °C · charge 0 à +50 °C"],["Stockage","Plus de 6 mois à 25 °C ; recharger avant utilisation"],["Durée de vie","10 ans en floating"],["Normes","IEC, JIS, BS · UL"]],
  use:"Grandes installations solaires, onduleurs et UPS, éclairage de secours, équipement médical, alarme et sécurité." };

/* ---------- Connecteurs MC4 ---------- */
SPECS["Connecteur MC4 simple M/F"] = {
  sub:"Paire de connecteurs solaires MC4 mâle / femelle à sertir, étanches, pour câbles photovoltaïques de 2,5 à 6 mm².",
  hl:[["Tension","1 000 / 1 500 V DC"],["Courant","30 – 45 A"],["Étanchéité","IP67"],["Câble","2,5 – 6 mm²"]],
  s:[["#Électrique"],["Tension assignée","1 000 V DC ou 1 500 V DC selon version"],["Courant assigné","30 A (2,5 – 6 mm²) · 45 A (4 – 6 mm²)"],["Tension d'essai","6 000 V (50 Hz, 1 min)"],["Catégorie de surtension / pollution","CAT III / 2"],["Résistance de contact","≤ 1 mΩ"],["Classe de sécurité","II"],
     ["#Mécanique"],["Section de câble","2,5 / 4 / 6 mm² (AWG 14 / 12 / 10)"],["Diamètre extérieur du câble","4,5 – 8,5 mm"],["Raccordement","Sertissage"],["Contacts","Cuivre étamé"],["Isolant","PPO"],["Indice de protection","IP2X (débranché) · IP67 (branché)"],["Tenue au feu","UL94-V0"],["Force d'insertion / de retrait","≤ 50 N / ≥ 50 N"],["Température de fonctionnement","−40 à +125 °C"]],
  use:"Raccordement des panneaux solaires entre eux et vers le régulateur ou l'onduleur." };

SPECS["Connecteur MC4 en Y"] = {
  sub:"Connecteurs de dérivation MC4 en Y pour mettre en parallèle des chaînes de panneaux solaires. Fournis par paire : 2 mâles → 1 femelle et 2 femelles → 1 mâle.",
  hl:[["Tension","1 000 V DC"],["Courant","30 A"],["Étanchéité","IP67"],["Dérivations","2 à 5 entrées"]],
  s:[["#Électrique"],["Tension assignée","1 000 V DC"],["Courant assigné","30 A"],["Tension d'essai","6 000 V (50 Hz, 1 min)"],["Catégorie de surtension / pollution","CAT III / 2"],["Résistance de contact","≤ 1 mΩ"],["Classe de sécurité","II"],
     ["#Mécanique"],["Types disponibles","2 → 1, 3 → 1, 4 → 1, 5 → 1"],["Contacts","Cuivre étamé"],["Isolant","PA / PPO"],["Indice de protection","IP2X (débranché) · IP67 (branché)"],["Tenue au feu","UL94-V0"],["Force d'insertion / de retrait","≤ 50 N / ≥ 50 N"],["Température de fonctionnement","−40 à +110 °C"]],
  use:"Mise en parallèle de plusieurs chaînes de panneaux vers une seule entrée du régulateur ou de l'onduleur." };

/* ---------- Fusibles PV 10 × 38 et porte-fusibles ---------- */
(() => {
  const s = [["#Électrique"],["Tension assignée","1 000 V DC"],["Calibres disponibles","1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 32 A"],["Pouvoir de coupure","20 kA"],["Classe","gPV (protection photovoltaïque)"],["Puissance dissipée max.","3,5 W"],["Normes","IEC 60269-1 · UL 248-1"],
     ["#Installation"],["Format de fusible","10 × 38 mm"],["Nombre de pôles","1P"],["Section de raccordement","2,5 – 10 mm²"],["Montage","Rail DIN"],["Dimensions du porte-fusible","18 × 60 × 78 mm"],["Poids","Fusible 11 g · porte-fusible 70 g"],["Indice de protection","IP20"],["Température de fonctionnement","−30 à +70 °C"],["Altitude","≤ 2 000 m"],["Humidité","≤ 95 %"]];
  const use = "Protection de chaque chaîne de panneaux contre les surintensités et les courants inverses (défaut sur une chaîne en parallèle).";
  SPECS["Fusible DC 10x38 6A"] = { sub:"Fusible photovoltaïque gPV 10 × 38 mm, 1 000 V DC, conçu pour couper les faibles surintensités des chaînes de panneaux.",
    hl:[["Calibre","6 A (gamme 1 – 32 A)"],["Tension","1 000 V DC"],["Pouvoir de coupure","20 kA"],["Format","10 × 38 mm"]], s, use };
  const holder = { sub:"Porte-fusible modulaire sur rail DIN pour fusibles photovoltaïques 10 × 38 mm, 1 000 V DC.",
    hl:[["Fusibles","10 × 38 mm"],["Tension","1 000 V DC"],["Calibres","1 – 32 A"],["Montage","Rail DIN"]], s, use };
  SPECS["Porte-fusible 10x38"] = holder; SPECS["Porte-fusible DC"] = holder;
})();

/* ---------- Disjoncteurs DC jusqu'à 63 A ---------- */
(() => {
  const P = {"1P":[18,"0,12"],"2P":[36,"0,24"],"3P":[54,"0,36"],"4P":[72,"0,48"]};
  const mk = (name, pole, cal) => { SPECS[name] = {
    sub:"Disjoncteur miniature DC magnéto-thermique, courbe C, pour la protection des circuits photovoltaïques et batteries.",
    hl:[["Calibre",cal||"1 – 63 A"],["Pôles",pole],["Pouvoir de coupure","6 kA"],["Courbe","C"]],
    s:[["#Électrique"],["Calibres disponibles","1 – 63 A"],["Tension d'emploi","12 – 1 000 V DC (selon nombre de pôles en série)"],["Tension d'isolement","1 200 V DC"],["Tension de choc","4 kV"],["Pouvoir de coupure ultime (Icu)","6 kA"],["Pouvoir de coupure de service (Ics)","75 % de Icu"],["Courbe de déclenchement","C"],["Déclenchement","Magnéto-thermique"],["Options","Déclencheur à émission, à manque de tension, contacts auxiliaire et d'alarme"],
       ["#Installation"],["Nombre de pôles",pole],["Section de câble","1 – 25 mm² (≤ 32 A) · 10 – 35 mm² (≥ 40 A)"],["Dimensions (L × H × P)",P[pole][0]+" × 78 × 71 mm"],["Poids","≈ "+P[pole][1]+" kg"],["Montage","Rail DIN"],["Température ambiante","−20 à +40 °C"],["Altitude","≤ 2 000 m"],["Humidité","≤ 95 %"],["Catégorie d'installation","III"]],
    use:"Protection des liaisons panneaux – régulateur, régulateur – batterie et batterie – onduleur." }; };
  mk("Disjoncteur DC 1P","1P"); mk("Disjoncteur DC 2P","2P"); mk("Disjoncteur DC 2P double","2P"); mk("Disjoncteur DC 4P 25A","4P","25 A");
})();

SPECS["Disjoncteur DC haute intensité 63A – 125A"] = {
  sub:"Disjoncteur DC à fort pouvoir de coupure pour installations photovoltaïques, calibres de 63 à 125 A, jusqu'à 1 000 V DC.",
  v:["1P","2P","3P","4P"],
  hl:[["Calibres","63 – 125 A"],["Tension","jusqu'à 1 000 V DC"],["Pouvoir de coupure","10 kA"],["Norme","IEC/EN 60947-2"]],
  s:[["#Électrique"],["Calibres disponibles","63, 80, 100, 125 A"],["Tension assignée",["250 V DC","550 / 800 V DC","750 V DC","1 000 V DC"]],["Pouvoir de coupure ultime (Icu)","10 kA"],["Pouvoir de coupure de service (Ics)","10 kA (63 – 100 A) · 7,5 kA (125 A)"],["Déclenchement","Thermique (1,3 In) et magnétique (8 – 12 In)"],["Endurance mécanique","20 000 manœuvres"],["Endurance électrique","20 000 manœuvres (1 000 pour 125 A)"],
     ["#Mécanique"],["Largeur",["27 mm","54 mm","81 mm","108 mm"]],["Poids",["150 g","300 g","460 g","620 g"]],["Montage","Rail DIN"]],
  note:"Calibre donné à 30 °C : à 40 °C le courant admissible baisse d'environ 8 % (63 A → 57,7 A ; 125 A → 116 A).",
  use:"Protection des liaisons batterie – onduleur et des circuits DC de forte puissance." };

/* ---------- Parafoudres DC type 2 ---------- */
(() => {
  const mk = (name, pole, U, up, w, kg) => { SPECS[name] = {
    sub:"Parafoudre DC type 2 pour installations photovoltaïques : protège régulateurs et onduleurs contre les surtensions dues à la foudre. Modules débrochables avec voyant de défaut.",
    v:U,
    hl:[["Type","2 (classe II)"],["Courant max.","40 kA"],["Tension",U.join(" / ")+" DC"],["Pôles",pole]],
    s:[["#Électrique"],["Norme","EN 50539-11"],["Tension max. de service (Uc)",U.map(x=>x+" DC")],["Niveau de protection (Up)",up],["Courant nominal de décharge (In 8/20 µs)","20 kA"],["Courant max. de décharge (Imax 8/20 µs)","40 kA"],["Signalisation","Voyant de défaut ; contact à distance 250 V AC / 30 V DC, 1 A (selon modèle)"],
       ["#Installation"],["Nombre de pôles",pole],["Section de câble","Rigide 4 – 25 mm² · souple 4 – 16 mm²"],["Bornes","M5, couple de serrage 3,5 Nm"],["Dimensions (L × H × P)",w+" × 90 × 67,6 mm"],["Poids","≈ "+kg+" kg"],["Montage","Rail DIN 35 mm"],["Indice de protection","IP40 (face avant) · IP20 (bornes)"],["Température de fonctionnement","−30 à +70 °C"],["Humidité","30 à 90 %"],["Altitude","≤ 2 000 m"]],
    use:"À installer en parallèle aux deux extrémités de la ligne DC : côté panneaux et côté régulateur ou onduleur, surtout pour les liaisons longues ou extérieures." }; };
  mk("Parafoudre DC 2P","2P",["600 V","800 V"],["2,0 kV","2,5 kV"],36,"0,24");
  mk("Parafoudre DC 3P","3P",["1 000 V","1 500 V"],["3,8 kV","5,3 kV"],54,"0,36");
})();

/* ---------- Interrupteur-sectionneur DC cadenassable ---------- */
SPECS["Interrupteur-sectionneur DC 32A 1500V cadenassable"] = {
  sub:"Interrupteur-sectionneur DC rotatif sur rail DIN pour isoler en sécurité les chaînes de panneaux avant toute intervention. Poignée cadenassable en position OFF, coupure rapide indépendante de l'opérateur.",
  hl:[["Courant","32 A"],["Tension","jusqu'à 1 500 V DC"],["Pôles","2 ou 4"],["Verrouillage","Cadenassable"]],
  s:[["#Électrique"],["Norme","IEC 60947-3, catégories DC-PV1 / DC-PV2"],["Tension d'isolement (Ui)","1 500 V"],["Courant thermique (Ith)","32 A"],["Tension de choc (Uimp)","8 000 V"],["Courant de courte durée (1 s)","1 000 A (2 et 4 pôles) · 1 700 A (4 pôles en série)"],["Pouvoir de fermeture en court-circuit","1 000 A (2 et 4 pôles) · 1 700 A (4 pôles en série)"],["Courant conditionnel de court-circuit","5 000 A"],["Fusible max. associé","gL 80 A"],["Endurance mécanique","10 000 manœuvres"],["Distance entre contacts","8 mm par pôle"],
     ["#Installation"],["Nombre de pôles","2 ou 4"],["Montage","Rail DIN 35 mm"],["Indice de protection (axe)","IP20"],["Température de fonctionnement","−25 à +70 °C (pleine performance)"],["Température de stockage","−40 à +70 °C"],["Degré de pollution","2"],["Catégorie de surtension","I à III"],["Certification","TÜV"]],
  t:{cap:"Courant assigné selon la tension (DC-21B)", h:["Câblage","500 – 700 V","800 V","900 V","1 000 V","1 200 V","1 500 V"],
     r:[["2 pôles, 1 chaîne","32 A","32 A","23 A","16 A","13 A","7 A"],["4 pôles en série, 1 chaîne","58 A","45 A","23 A","16 A","13 A","7 A"],["4 pôles, 2 chaînes","32 A","32 A","23 A","16 A","13 A","7 A"],["4 pôles en série-parallèle, 1 chaîne","32 A","32 A","32 A","32 A","32 A","23 A"]]},
  note:"Les valeurs à 1 200 et 1 500 V concernent la version 1 500 V ; la version 1 000 V s'arrête à 1 000 V.",
  use:"Coffrets DC photovoltaïques : isolement des chaînes de panneaux en amont du régulateur ou de l'onduleur." };

/* ---------- Luminaires routiers LED SMD noirs 150 → 250 W ---------- */
(() => {
  const mk = (name, x) => { SPECS[name] = {
    sub:x.sub,
    hl:[["Puissance",x.P+" W"],["Flux lumineux",x.lm+" lm"],["Efficacité",x.eff+" lm/W"],["Étanchéité",x.ip]],
    s:[["#Électrique"],["Puissance nominale",x.P+" W"],["Tension nominale","220 – 240 V AC, 50 / 60 Hz"],["Facteur de puissance","0,9"],["Gradable","Non"],["Temps d'allumage","0,1 s"],["Cycles marche / arrêt","100 000"],["Classe énergétique","A++"],
       ["#Optique"],["Flux lumineux",x.lm+" lm"],["Efficacité lumineuse",x.eff+" lm/W"],["Type de LED",x.led],["Couleur","Blanc froid"],["Indice de rendu des couleurs","IRC 80"],["Angle de rayonnement","120°"],
       ["#Mécanique"],["Matériaux",x.mat],["Indice de protection",x.ip],["Température de fonctionnement","−20 à +65 °C"],["Durée de vie","30 000 h"],["Certification","CE"]],
    use:"Éclairage routier et urbain : routes, rues, parkings, zones industrielles et cités." }; };
  mk("Luminaire LED SMD 150W noir",{P:150,lm:"19 500",eff:130,ip:"IP66",led:"SMD",mat:"Aluminium et verre",
     sub:"Luminaire routier LED SMD 150 W à corps aluminium noir et réflecteur, étanche IP66."});
  mk("Luminaire LED SMD 200W noir",{P:200,lm:"26 000",eff:130,ip:"IP66",led:"SMD",mat:"Aluminium et verre",
     sub:"Luminaire routier LED SMD 200 W à corps aluminium noir et réflecteur, étanche IP66."});
  mk("Luminaire LED SMD 200W noir (modèle 2)",{P:200,lm:"26 000",eff:130,ip:"IP65",led:"SMD",mat:"Aluminium et verre",
     sub:"Luminaire routier LED SMD 200 W à corps aluminium noir et grande surface d'émission, étanche IP65."});
  mk("Luminaire LED SMD orientable 250W",{P:250,lm:"30 000",eff:120,ip:"IP66",led:"SMD, 5 modules",mat:"Aluminium",
     sub:"Luminaire routier LED SMD 250 W à 5 modules, corps aluminium et lyre de fixation orientable pour régler l'angle d'éclairage."});
})();

/* ---------- Luminaire routier LED SMD gris 45 → 200 W ---------- */
SPECS["Luminaire LED SMD 45W – 200W gris"] = {
  sub:"Luminaire routier LED SMD à corps aluminium gris, adaptateur de fixation réglable et parafoudre intégré. Disponible de 45 à 200 W.",
  v:["45 W","60 W","100 W","150 W","200 W"],
  hl:[["Puissance","45 – 200 W"],["Efficacité","110 lm/W"],["Étanchéité","IP65"],["Durée de vie","50 000 h"]],
  s:[["#Électrique"],["Puissance",["45 W","60 W","100 W","150 W","200 W"]],["Tension d'entrée","100 – 277 V AC, 50 / 60 Hz"],["Facteur de puissance","> 0,9"],["Protection parafoudre","4 kV (option 10 kV)"],
     ["#Optique"],["Flux lumineux",["4 950 lm","6 600 lm","11 000 lm","16 500 lm","22 000 lm"]],["Efficacité lumineuse","110 lm/W"],["Température de couleur","3 000 à 7 000 K (au choix)"],["Indice de rendu des couleurs","IRC ≥ 70"],["Angle de rayonnement","70° × 140° (optique routière)"],
     ["#Mécanique"],["Dimensions (mm)",["156 × 380","156 × 380","240 × 570","240 × 684","280 × 816"]],["Corps","Aluminium"],["Fixation","Adaptateur réglable"],["Indice de protection","IP65"],["Température de fonctionnement","−50 à +70 °C"],["Durée de vie","50 000 h"],["Certification","CE, RoHS"],["Garantie","3 ans"]],
  use:"Éclairage public : routes, rues, cités, parkings et zones d'activité." };

/* ---------- Projecteurs COB 3 et 4 modules ---------- */
(() => {
  const mk = (name, P, n, lm, eff) => { SPECS[name] = {
    sub:"Projecteur extérieur LED COB "+P+" W à "+n+" modules, corps aluminium et verre, étanche IP66.",
    hl:[["Puissance",P+" W"],["Flux lumineux",lm+" lm"],["Efficacité",eff+" lm/W"],["Étanchéité","IP66"]],
    s:[["#Électrique"],["Puissance nominale",P+" W"],["Tension nominale","220 – 240 V AC, 50 / 60 Hz"],["Facteur de puissance","0,9"],["Gradable","Non"],["Temps d'allumage","0,1 s"],["Cycles marche / arrêt","100 000"],["Classe énergétique","A++"],
       ["#Optique"],["Flux lumineux",lm+" lm"],["Efficacité lumineuse",eff+" lm/W"],["Type de LED",n+" modules COB"],["Couleur","Blanc froid"],["Indice de rendu des couleurs","IRC 80"],["Angle de rayonnement","120°"],
       ["#Mécanique"],["Matériaux","Aluminium et verre"],["Indice de protection","IP66"],["Température de fonctionnement","−20 à +65 °C"],["Durée de vie","30 000 h"],["Certification","CE"]],
    use:"Stades et terrains de sport, façades, chantiers, parkings, cours d'usines et entrepôts." }; };
  mk("Projecteur LED COB 3 modules",150,3,"13 500",90);
  mk("Projecteur LED COB 4 modules",200,4,"20 000",100);
})();

/* ---------- Projecteur SMD blanc 200 W ---------- */
SPECS["Projecteur SMD 200W blanc (modèle 2)"] = {
  sub:"Projecteur extérieur LED SMD 200 W, cadre blanc en aluminium et verre, étrier de fixation orientable.",
  hl:[["Puissance","200 W"],["Flux lumineux","20 000 lm"],["Efficacité","100 lm/W"],["Étanchéité","IP65"]],
  s:[["#Électrique"],["Puissance nominale","200 W"],["Tension nominale","220 – 240 V AC, 50 / 60 Hz"],["Facteur de puissance","0,9"],["Gradable","Non"],["Temps d'allumage","0,1 s"],["Cycles marche / arrêt","100 000"],["Classe énergétique","A++"],
     ["#Optique"],["Flux lumineux","20 000 lm"],["Efficacité lumineuse","100 lm/W"],["Type de LED","SMD, 1 module"],["Couleur","Blanc froid"],["Indice de rendu des couleurs","IRC 80"],["Angle de rayonnement","120°"],
     ["#Mécanique"],["Dimensions","300 × 300 × 130 mm"],["Matériaux","Aluminium et verre"],["Indice de protection","IP65"],["Température de fonctionnement","−20 à +65 °C"],["Durée de vie","30 000 h"],["Certification","CE"]],
  use:"Façades, cours, parkings, entrepôts, terrains de sport et chantiers." };

/* ---------- Projecteur SMD modulaire 400 W ---------- */
SPECS["Projecteur LED SMD modulaire 400W"] = {
  sub:"Projecteur LED SMD 400 W à 8 modules sur cadre aluminium noir, pour l'éclairage de grandes surfaces. Driver isolé.",
  hl:[["Puissance","400 W"],["Flux lumineux","44 000 lm"],["Efficacité","110 lm/W"],["Étanchéité","IP66"]],
  s:[["#Électrique"],["Puissance nominale","400 W"],["Tension nominale","85 – 265 V AC, 50 / 60 Hz"],["Facteur de puissance","0,9"],["Driver","Isolé"],["Gradable","Non"],["Temps d'allumage","0,1 s"],["Cycles marche / arrêt","100 000"],["Classe énergétique","A++"],
     ["#Optique"],["Flux lumineux","44 000 lm"],["Efficacité lumineuse","110 lm/W"],["Type de LED","SMD, 8 modules"],["Couleur","Blanc froid 6 500 K"],["Indice de rendu des couleurs","IRC 80"],["Angle de rayonnement","110°"],
     ["#Mécanique"],["Dimensions","680 × 430 × 190 mm"],["Corps","Aluminium pur"],["Indice de protection","IP66"],["Température de fonctionnement","−20 à +65 °C"],["Durée de vie","30 000 h"],["Certification","CE"]],
  use:"Stades et terrains de sport, ports, grandes cours industrielles, parkings et chantiers." };

/* ---------- Réflecteur cloche COB 200 W ---------- */
SPECS["Réflecteur LED cloche COB 200W"] = {
  sub:"Réflecteur industriel LED (high bay) 200 W à 4 COB, cloche en aluminium et dissipateur à ailettes, visserie zinguée.",
  hl:[["Puissance","200 W"],["Flux lumineux","32 000 lm"],["Efficacité","160 lm/W"],["Durée de vie","100 000 h"]],
  s:[["#Électrique"],["Puissance nominale","200 W"],["Tension nominale","220 – 240 V AC, 50 / 60 Hz"],["Facteur de puissance","0,95"],["Gradable","Non"],["Temps d'allumage","0,1 s"],["Cycles marche / arrêt","100 000"],["Classe énergétique","A++"],
     ["#Optique"],["Flux lumineux","32 000 lm"],["Efficacité lumineuse","160 lm/W"],["Type de LED","4 COB"],["Température de couleur","6 500 K (blanc froid)"],["Indice de rendu des couleurs","IRC 80"],["Angle de rayonnement","90°"],
     ["#Mécanique"],["Dimensions","400 × 400 × 170 mm"],["Matériaux","Aluminium, visserie zinguée"],["Indice de protection","IP66"],["Température de fonctionnement","−20 à +65 °C"],["Durée de vie","100 000 h"],["Certification","CE"],["Garantie","1 an"]],
  use:"Entrepôts, ateliers, usines, hangars, salles de sport et grandes surfaces à plafond haut." };

/* ---------- Panneaux solaires ---------- */
SPECS["Panneau solaire monocristallin PERC 565W"] = {
  sub:"Module monocristallin demi-cellules (144 demi-cellules PERC multi-busbar), faibles pertes résistives et meilleure tolérance à l'ombrage. Gamme 540 à 565 W.",
  hl:[["Puissance","565 W"],["Rendement","21,9 %"],["Tension système","1 500 V DC"],["Garantie","12 ans produit · 25 ans puissance"]],
  s:[["#Électrique (STC, 565 W)"],["Puissance max. (Pmax)","565 W (tolérance 0 / +5 W)"],["Tension à vide (Voc)","50,28 V"],["Tension au point max. (Vmp)","42,42 V"],["Courant de court-circuit (Isc)","14,21 A"],["Courant au point max. (Imp)","13,32 A"],["Rendement du module","21,9 %"],["Puissance en NOCT","428 W"],
     ["#Températures"],["Coeff. de température Pmax","−0,350 %/°C"],["Coeff. de température Voc","−0,275 %/°C"],["Coeff. de température Isc","+0,045 %/°C"],["NOCT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","Monocristallines PERC, 144 demi-cellules (6 × 24)"],["Dimensions","2 278 × 1 134 × 30 mm"],["Poids","27,3 kg"],["Boîte de jonction","IP68, 3 diodes"],["Câbles","4 mm² · 300 mm (portrait) ou 1 300 mm (paysage)"],["Connecteurs","Type MC4"],["Charge statique max.","5 400 Pa (avant) · 2 400 Pa (arrière)"],
     ["#Installation"],["Tension système max.","1 000 / 1 500 V DC"],["Fusible série max.","25 A"],["Classe de sécurité","Classe II"],["Normes","IEC 61215, IEC 61730, UL 61215, UL 61730"],["Garantie","12 ans produit · 25 ans puissance linéaire (−0,55 %/an)"],["Conditionnement","36 pièces par palette"]],
  t:{cap:"Gamme disponible (STC)", h:["Puissance","Voc","Vmp","Isc","Imp","Rendement"],
     r:[["540 W","49,60 V","41,64 V","13,86 A","12,97 A","20,9 %"],["545 W","49,75 V","41,80 V","13,93 A","13,04 A","21,1 %"],["550 W","49,90 V","41,96 V","14,00 A","13,11 A","21,3 %"],["555 W","50,02 V","42,11 V","14,07 A","13,18 A","21,5 %"],["560 W","50,15 V","42,27 V","14,14 A","13,25 A","21,7 %"],["565 W","50,28 V","42,42 V","14,21 A","13,32 A","21,9 %"]], hi:5},
  note:"STC : 1 000 W/m², cellule à 25 °C, AM 1,5. NOCT : 800 W/m², air 20 °C, vent 1 m/s.",
  use:"Centrales solaires, toitures industrielles et agricoles, pompage solaire, installations résidentielles de forte puissance." };

SPECS["Panneau solaire monocristallin full black 400W"] = {
  sub:"Module monocristallin PERC 400 W entièrement noir (cellules et cadre), au design soigné pour les toitures visibles. Verre anti-reflet.",
  hl:[["Puissance","400 W"],["Rendement","20,09 %"],["Tension système","1 500 V DC"],["Garantie","20 ans produit · 30 ans puissance"]],
  s:[["#Électrique (STC)"],["Puissance max. (Pmax)","400 W (tolérance 0 / +5 W)"],["Tension au point max. (Vmp)","38,00 V"],["Courant au point max. (Imp)","10,53 A"],["Tension à vide (Voc)","45,60 V"],["Courant de court-circuit (Isc)","11,16 A"],["Rendement du module","20,09 %"],["Tension système max.","1 500 V DC"],["Fusible série max.","15 A"],["Classe de protection","Classe II"],
     ["#Températures"],["Coeff. de température Pmax","−0,37 %/°C"],["Coeff. de température Voc","−0,28 %/°C"],["Coeff. de température Isc","+0,042 %/°C"],["NMOT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","66 (6 × 11) monocristallines PERC M6, 166 × 166 mm, 9 busbars"],["Verre","Trempé anti-reflet 3,2 mm"],["Face arrière","TPT blanc"],["Encapsulant","EVA"],["Cadre","Aluminium anodisé noir, 40 mm"],["Boîte de jonction","IP67, 3 diodes bypass"],["Câbles","4 mm², 1 100 mm"],["Connecteurs","MC4 ou compatibles"],["Dimensions","1 900 × 1 048 × 40 mm"],["Poids","22 kg"],["Charge max. (test)","5 400 Pa"],["Réaction au feu","Classe 1"]],
  note:"Tolérance de mesure Pmax, Voc, Isc : ± 3 %. STC : 1 000 W/m², 25 °C, AM 1,5.",
  use:"Toitures résidentielles et commerciales, surfaces réduites, installations où l'esthétique compte." };

SPECS["Panneau solaire monocristallin 150W"] = {
  sub:"Module 150 W à 36 cellules pour systèmes 12 V : kits solaires, éclairage autonome et petits sites isolés. Puissance contrôlée TÜV.",
  hl:[["Puissance","150 W"],["Tension Vmp","18 V"],["Système","12 V"],["Garantie","10 ans produit · 25 ans puissance"]],
  s:[["#Électrique (STC)"],["Puissance max. (Pmax)","150 W"],["Tension à vide (Voc)","22 V"],["Tension au point max. (Vmp)","18 V"],["Courant de court-circuit (Isc)","9 A"],["Courant au point max. (Imp)","8,3 A"],["Tolérance de puissance","± 2 % (contrôle TÜV)"],
     ["#Électrique (NOCT, 800 W/m²)"],["Puissance max.","110,1 W"],["Tension à vide","20,5 V"],["Tension au point max.","16,6 V"],["Courant de court-circuit","7,17 A"],["Courant au point max.","6,62 A"],
     ["#Températures"],["NOCT","46 °C"],["Coeff. de température Pmax","−0,45 %/K"],["Coeff. de température Voc","−0,37 %/K"],["Coeff. de température Isc","+0,081 %/K"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","36 cellules 156 × 156 mm"],["Dimensions","1 508 × 680 × 34 mm"],["Poids","11,8 kg"],["Cadre","Aluminium"],["Verre","Trempé (EN 12150)"],["Diodes bypass","2"],["Charge statique / dynamique","5,4 / 2,4 kN/m²"],["Tension système max.","1 000 V (classe II)"],["Courant inverse max.","15 A"],["Garantie","10 ans produit · 25 ans puissance linéaire (−0,7 %/an max.)"]],
  use:"Kits solaires 12 V, lampadaires et éclairage autonome, pompage de faible puissance, camping-cars, bergeries et sites isolés." };

SPECS["Panneau solaire portable USB 1,8W / 3,5W"] = {
  sub:"Petit panneau solaire étanche avec sortie USB, pour recharger directement téléphones, power banks, lampes, ventilateurs et radios solaires, partout où il y a du soleil.",
  v:["1,8 W","3,5 W"],
  hl:[["Puissance","1,8 W / 3,5 W"],["Sortie","USB 5 – 6 V"],["Étanchéité","IP65"],["Cadre","ABS / PC"]],
  s:[["#Électrique (STC)"],["Puissance",["1,8 W","3,5 W"]],["Tension max.",["5 V","6 V"]],["Courant max.",["0,36 A","0,63 A"]],["Conditions de test","1 000 W/m², 25 °C, AM 1,5"],
     ["#Construction"],["Matériau du cadre","ABS / PC"],["Indice de protection","IP65"],["Raccordement","Câble USB multi-embouts (téléphone, power bank, lampe, ventilateur, radio)"],
     ["#Utilisation"],["Orientation","Face au soleil, inclinaison 45 à 90°"],["Branchement","Directement sur l'appareil, sans régulateur"]],
  use:"Recharge de téléphones et power banks, lampes et radios solaires, camping, bergeries, chantiers et dépannage en coupure de courant.",
  note:"Le courant fourni dépend de l'ensoleillement : à l'ombre ou par temps couvert, la recharge est beaucoup plus lente." };

/* ---------- Convertisseur pur sinus ---------- */
SPECS["Convertisseur pur sinus 300W – 8000W"] = {
  sub:"Convertisseur DC/AC à onde sinusoïdale pure avec afficheur numérique intelligent, démarrage progressif et forte capacité de surcharge pour les appareils difficiles à démarrer. De 300 à 8 000 W.",
  hl:[["Puissance","300 – 8 000 W"],["Entrée","12 / 24 / 48 V DC"],["Sortie","220 V AC sinus pur"],["Pointe","2 × la puissance nominale"]],
  s:[["#Électrique"],["Tension d'entrée","12, 24 ou 48 V DC (selon modèle)"],["Tension de sortie","220 V AC ± 5 % (110 V AC en option)"],["Fréquence","50 / 60 Hz"],["Forme d'onde","Sinusoïdale pure"],["Distorsion (THD)","≤ 3 % (charge linéaire)"],["Rendement","88 à 94 %"],["Démarrage progressif","Oui"],["Port USB","5 V / 0,5 A"],
     ["#Protections"],["Protections","Batterie faible et surtension batterie, surcharge, surchauffe, court-circuit · fusibles internes"],
     ["#Mécanique"],["Afficheur","Numérique : tension batterie, puissance de sortie, état"],["Refroidissement","Ventilateur intelligent"],["Prises de sortie","Prises AC universelles"],["Température de fonctionnement","−10 à +50 °C"]],
  t:{cap:"Gamme disponible", h:["Puissance nominale","Puissance de pointe"],
     r:[["300 W","600 W"],["500 W","1 000 W"],["1 000 W","2 000 W"],["1 500 W","3 000 W"],["2 000 W","4 000 W"],["2 500 W","5 000 W"],["3 000 W","6 000 W"],["4 000 W","8 000 W"],["5 000 W","10 000 W"],["6 000 W","12 000 W"],["8 000 W","16 000 W"]], hi:4},
  note:"Pour les fortes puissances, préférer une batterie en 24 V ou 48 V : le courant côté batterie est 2 à 4 fois plus faible qu'en 12 V.",
  use:"Installations solaires autonomes, véhicules et bateaux, secours en cas de coupure ; réfrigérateurs, télévision, ventilateurs, machines à laver et outillage." };

/* ---------- Compteur intelligent triphasé ---------- */
SPECS["Compteur intelligent triphasé 3×220/380V"] = {
  sub:"Compteur d'énergie électronique triphasé sur rail DIN pour installations photovoltaïques : mesure tension, courant, puissance, fréquence, facteur de puissance et énergie active. Communique avec l'onduleur par RS485 (gestion de l'injection).",
  hl:[["Réseau","Triphasé 3 × 220 / 380 V"],["Courant max.","80 A (direct)"],["Communication","RS485"],["Montage","Rail DIN 35 mm"]],
  s:[["#Électrique"],["Application","Triphasé 4 fils"],["Tension nominale","3 × 220 / 380 V"],["Plage de fonctionnement","0,7 à 1,2 Un"],["Courant max.","80 A en raccordement direct (version à transformateurs de courant pour plus fort courant)"],["Fréquence","50 / 60 Hz ± 5 %"],["Consommation propre","≤ 1 W · ≤ 5 VA en pointe"],
     ["#Fonctions"],["Affichage","LCD avec touches de réglage"],["Grandeurs mesurées","Tension, courant, puissance, fréquence, facteur de puissance, énergie active"],["Communication","RS485 (adresse, débit et parité réglables)"],["Sortie impulsions","Oui"],
     ["#Mécanique"],["Dimensions (H × L × P)","98 × 72 × 65 mm"],["Poids","0,4 kg"],["Montage","Rail DIN 35 mm, modulaire"],["Indice de protection","IP54"],["Température de fonctionnement","−40 à +60 °C"],["Humidité","0 à 95 % sans condensation"],["Conformité","CE, RoHS"]],
  use:"Installations solaires raccordées au réseau : suivi de la consommation et de la production, limitation de l'injection (zéro injection) avec l'onduleur." };

/* ---------- Chauffe-eau solaire ---------- */
SPECS["Chauffe-eau solaire 200 L"] = {
  sub:"Chauffe-eau solaire thermosiphon à circulation naturelle : capteur plan de 2 m² et ballon horizontal émaillé ciment de 185 L avec échangeur intégré et appoint électrique 1 800 W.",
  hl:[["Ballon","185 L"],["Capteur","2,01 m²"],["Appoint électrique","1 800 W"],["Pression max.","10 bar"]],
  s:[["#Capteur plan"],["Surface brute / absorbeur","2,01 m² / 1,855 m²"],["Dimensions","1 870 × 1 150 × 75 mm"],["Poids à vide","32 kg"],["Absorbeur","Aluminium, revêtement hautement sélectif, soudure laser"],["Grille","Cuivre, 6 tubes Ø 12 mm, collecteur Ø 18 mm"],["Contenance","1,6 L"],["Vitrage","Verre solaire trempé extra-clair, 3 mm"],["Isolation","Laine minérale 40 mm"],["Cadre","Aluminium anodisé d'une pièce, profil 95 mm"],["Pression max. d'utilisation","10 bar"],
     ["#Ballon de stockage"],["Capacité","185 L"],["Disposition","Horizontale"],["Dimensions","Ø 0,55 m × 1,5 m"],["Poids","90 kg à vide · 275 kg en charge"],["Cuve","Acier grenaillé, revêtement intérieur ciment minéral"],["Anticorrosion","3 couches de ciment minéral et anode en magnésium"],["Raccords","4 embouts inox 304L"],["Isolation","Mousse polyuréthane 50 mm (37 – 40 kg/m³)"],["Jaquette","Tôle galvanisée prélaquée 0,55 mm"],["Couleurs","Blanc, gris, bleu, beige, rouge"],["Température / pression max.","120 °C · 14 bar"],
     ["#Équipements"],["Échangeur","Tubulaire inox 304L intégré, 0,41 m², 1,35 L"],["Appoint électrique","Résistance céramique 1 800 W avec thermostat"],["Groupe de sécurité","Soupape tarée à 7 bar"],["Liaison capteur / ballon","Tube cuivre Ø 18 mm isolé"],["Support","Tôle galvanisée 1,5 – 2 mm, inclinaison 30° (autres sur demande)"]],
  note:"Le nom « 200 L » désigne la classe du produit ; la contenance réelle du ballon est de 185 L.",
  use:"Eau chaude sanitaire pour maisons et villas, hammams, petits hôtels et restaurants, centres de santé." };


/* ---------- Onduleur hybride triphasé 15 → 30 kW (batterie haute tension) ---------- */
SPECS["Onduleur hybride triphasé 15KW – 30KW 380V"] = {
  sub:"Onduleur hybride triphasé pour commerces, industries et grandes villas : batteries lithium haute tension, sortie secours (EPS) avec basculement de moins de 10 ms, jusqu'à 200 % de surdimensionnement PV.",
  v:["15 kW","20 kW","25 kW","30 kW"],
  hl:[["Puissance","15 / 20 / 25 / 30 kW"],["Réseau","Triphasé 220 / 380 V"],["Rendement max.","98 %"],["Étanchéité","IP66"]],
  s:[["#Entrée PV"],["Puissance PV max. recommandée",["30 000 Wc","40 000 Wc","50 000 Wc","60 000 Wc"]],["Tension PV max.","1 000 V DC"],["Tension nominale","600 V DC"],["Plage de fonctionnement MPPT","120 – 950 V DC"],["Tension de démarrage","200 V DC"],["Nombre de MPPT (2 chaînes chacun)",["2 ou 3","2 ou 3","3","3"]],["Courant max. par MPPT","36 A"],["Courant de court-circuit max. par MPPT","45 A"],
     ["#Sortie réseau (On-Grid)"],["Puissance apparente nominale",["15 000 VA","20 000 VA","25 000 VA","30 000 VA"]],["Puissance apparente max.",["16 500 VA","22 000 VA","27 500 VA","30 000 VA"]],["Courant nominal",["21,8 A","29,0 A","36,3 A","43,5 A"]],["Tension","3 phases + N + PE, 220 / 380 V ou 230 / 400 V"],["Fréquence","50 / 60 Hz"],["Facteur de puissance","Réglable de 0,8 avance à 0,8 retard"],["Courant d'entrée AC max.","50 A"],
     ["#Batterie"],["Type","Lithium haute tension"],["Plage de tension","120 – 800 V DC"],["Courant de charge / décharge max.","60 A (2 × 30 A)"],
     ["#Sortie secours (EPS)"],["Puissance nominale",["15 000 VA","20 000 VA","25 000 VA","30 000 VA"]],["Puissance de pointe","2 × la puissance nominale pendant 10 s"],["Tension","230 / 400 V, 50 / 60 Hz"],["Temps de basculement","< 10 ms"],
     ["#Rendement"],["Rendement max.","98,0 %"],["Rendement européen","97,7 %"],
     ["#Général"],["Dimensions (L × H × P)","696 × 526 × 240 mm"],["Poids",["46 / 47,5 kg","46 / 47,5 kg","48,5 kg","48,5 kg"]],["Indice de protection","IP66"],["Température de fonctionnement","−35 à +60 °C (déclassement au-delà de 45 °C)"],["Altitude max.","3 000 m"],["Refroidissement","Ventilation intelligente"],["Consommation de nuit","< 5 W"],["Communication","RS485, CAN, DRM, DI/DO"],["Mise en parallèle","Jusqu'à 10 onduleurs (réseau et hors réseau)"],["Fonctions","Gestion des charges, groupe électrogène, micro-réseau"],["Protections","Surtension / sous-tension, isolement DC, inversion de polarité DC, courant résiduel, surchauffe, surintensité et court-circuit AC, anti-îlotage · parafoudres type II AC et DC"]],
  note:"Les modèles 15 et 20 kW existent en 2 MPPT (46 kg) ou 3 MPPT (47,5 kg). Fonctionne avec des batteries lithium haute tension (au moins 3 modules en série).",
  use:"Commerces, ateliers, usines, fermes, hôtels et grandes villas en triphasé ; autoconsommation avec stockage et secours." };

/* ---------- Onduleur hybride monophasé 8 → 12 kW ---------- */
SPECS["Onduleur hybride monophasé 8KW – 12KW"] = {
  sub:"Onduleur hybride monophasé 48 V à 2 MPPT pour la maison et le petit tertiaire : batteries lithium ou plomb, gestion du groupe électrogène, secours avec basculement de moins de 10 ms et jusqu'à 200 % de surdimensionnement PV.",
  v:["8 kW","10 kW","12 kW"],
  hl:[["Puissance","8 – 12 kW"],["Batterie","48 V lithium ou plomb"],["Tension PV max.","600 V"],["Étanchéité","IP66"]],
  s:[["#Batterie"],["Type","Lithium-ion ou plomb"],["Tension nominale","48 V (plage 40 – 60 V)"],["Courant de charge max.",["160 A","200 A","240 A"]],["Courant de décharge max.",["160 A (176 A pendant 10 min)","200 A (220 A pendant 10 min)","240 A (264 A pendant 10 min)"]],["Puissance de charge max.",["8 000 W","10 000 W","12 000 W"]],["Puissance de décharge max.",["8 800 W","11 000 W","13 200 W"]],
     ["#Entrée PV"],["Puissance PV max.",["16 000 W","20 000 W","24 000 W"]],["Tension max.","600 V"],["Plage MPPT","60 – 550 V"],["Tension de démarrage","58 V"],["Tension nominale","360 V"],["Nombre de MPPT","2"],["Courant max. par MPPT",["32 / 16 A","32 / 32 A","32 / 32 A"]],["Chaînes par MPPT",["2 / 1","2 / 2","2 / 2"]],
     ["#Sortie réseau et secours"],["Puissance nominale",["8 000 W","10 000 W","12 000 W"]],["Puissance max.",["8 800 W","11 000 W","13 200 W"]],["Puissance de pointe (secours, 10 s)",["16 000 VA","20 000 VA","24 000 VA"]],["Courant de sortie max.",["40 A","50 A","60 A"]],["Tension","220 / 230 / 240 V (plage 170 – 280 V)"],["Fréquence","50 / 60 Hz"],["Distorsion (THD)","< 3 %"],["Basculement secours","< 10 ms"],
     ["#Groupe électrogène"],["Puissance nominale admise",["8 000 VA","10 000 VA","12 000 VA"]],["Puissance max. admise",["11 000 VA","12 000 VA","12 000 VA"]],
     ["#Rendement"],["Rendement max.","97,6 %"],["Rendement européen","96,2 %"],["Batterie → AC max.","95,5 %"],["MPPT","99,9 %"],
     ["#Général"],["Dimensions (L × H × P)","560 × 444,5 × 226 mm"],["Poids",["27 kg","29 kg","29 kg"]],["Indice de protection","IP66"],["Température de fonctionnement","−35 à +60 °C"],["Altitude max.","3 000 m"],["Refroidissement","Ventilation intelligente"],["Consommation de nuit","< 10 W"],["Communication","CAN (BMS), RS485 (compteur), LAN / Wi-Fi + application"],["Mise en parallèle","Jusqu'à 16 onduleurs (réseau et hors réseau)"],["Protections","Surveillance des chaînes et de l'isolement PV, courant résiduel, inversion de polarité PV, anti-îlotage, surintensité, court-circuit et surtension AC, sectionneur DC intégré, parafoudres type III AC et DC · AFCI en option"]],
  use:"Maisons, villas, commerces et petites entreprises en monophasé ; stockage, secours et gestion du groupe électrogène." };

/* ---------- Onduleur off-grid 3,5 / 5,5 kW ---------- */
SPECS["Onduleur off-grid 3.5KW / 5.5KW MPPT 500V"] = {
  sub:"Onduleur-chargeur off-grid à onde sinusoïdale pure avec régulateur MPPT intégré : charge solaire, réseau ou groupe, double sortie, fonctionnement avec ou sans batterie et mise en parallèle mono ou triphasée.",
  v:["3,5 kW (24 V)","3,5 kW (48 V)","5,5 kW (48 V)"],
  hl:[["Puissance","3,5 / 5,5 kW"],["Batterie","24 ou 48 V"],["Tension PV max.","500 V"],["Charge max.","jusqu'à 120 A"]],
  s:[["#Sortie onduleur"],["Puissance nominale (30 °C)",["3 500 W","3 500 W","5 500 W"]],["Puissance de pointe (3 s)",["7 000 W","7 000 W","8 500 W"]],["Tension de sortie","220 / 230 V AC, 50 / 60 Hz"],["Forme d'onde","Sinusoïdale pure"],["Distorsion (THD)","≤ 3 %"],["Rendement max. onduleur","94 %"],["Double sortie","Sortie principale et seconde sortie délestable"],["Temps de basculement","Onduleur → réseau 10 ms · réseau → onduleur 20 ms"],
     ["#Entrée PV"],["Tension à vide max.","500 V"],["Plage MPPT","85 – 450 V"],["Nombre de MPPT",["1","1","2"]],["Courant d'entrée max.",["20 A","20 A","20 A + 20 A"]],["Puissance PV max.",["4 200 W","4 200 W","6 600 W"]],["Rendement MPPT","≥ 99,5 %"],
     ["#Batterie et charge"],["Tension nominale",["24 V","48 V","48 V"]],["Plage de tension",["20,4 – 32 V","40,8 – 64 V","40,8 – 64 V"]],["Courant de charge solaire max.",["120 A","60 A","100 A"]],["Courant de charge réseau max.",["110 A","60 A","100 A"]],["Entrée réseau / groupe","176 – 264 V AC (réglable 90 – 285 V), 45 – 65 Hz"],["Fonctionnement sans batterie","Oui"],
     ["#Général"],["Dimensions (L × l × H)",["590 × 300 × 163 mm","534 × 300 × 163 mm","590 × 300 × 163 mm"]],["Poids net",["13,8 kg","12,7 kg","15,5 kg"]],["Écran","LCD couleur 320 × 480 ou monochrome (en option)"],["Communication","RS485 isolé (Wi-Fi, 4G, Bluetooth), BMS RS485"],["Mise en parallèle","12 unités en standard, jusqu'à 16 (mono ou triphasé)"],["Historique","25 000 enregistrements"],["Indice de protection","IP20 (kit anti-poussière fourni)"],["Température de fonctionnement","−20 à +50 °C (déclassement au-delà de 30 °C)"],["Altitude","4 000 m (déclassement au-delà de 2 000 m)"],["Normes","IEC 62109-1, IEC 62109-2, IEC 61683, IEC 62368"]],
  use:"Sites isolés, maisons, écoles, centres de santé, administrations et zones à réseau instable." };

/* ---------- Onduleur réseau triphasé 4 → 6 kW ---------- */
SPECS["Onduleur réseau (On-Grid) triphasé 4KW – 6KW"] = {
  sub:"Onduleur photovoltaïque raccordé au réseau, sans batterie : convertit la production des panneaux et l'injecte en triphasé. Large plage d'entrée, 2 MPPT, sectionneur DC intégré et suivi Wi-Fi.",
  v:["4 kW","5 kW","6 kW"],
  hl:[["Puissance","4 – 6 kW"],["Réseau","Triphasé 230 / 400 V"],["Rendement max.","98,4 %"],["Étanchéité","IP65"]],
  s:[["#Entrée PV"],["Puissance PV max. recommandée",["4 800 W","6 000 W","7 200 W"]],["Tension DC max.","1 000 V"],["Tension de démarrage","160 V"],["Tension nominale","600 V"],["Plage MPPT","200 – 1 000 V"],["Courant d'entrée max.","12,5 A / 12,5 A"],["MPPT / chaînes par MPPT","2 / 1"],["Connecteurs","H4 / MC4"],
     ["#Sortie AC"],["Puissance nominale",["4 000 W","5 000 W","6 000 W"]],["Puissance apparente max.",["4 400 VA","5 500 VA","6 600 VA"]],["Courant de sortie max.",["6,4 A","8 A","9,6 A"]],["Tension nominale","230 / 400 V (plage 320 – 478 V)"],["Fréquence","50 / 60 Hz ± 5 Hz"],["Facteur de puissance","1 (réglable 0,8 avance à 0,8 retard)"],["Distorsion (THDi)","< 3 %"],["Raccordement","3 phases + N + PE"],
     ["#Rendement"],["Rendement max.","98,4 %"],["Rendement européen","97,6 %"],["MPPT","99,5 %"],
     ["#Général"],["Dimensions (L × H × P)","500 × 428 × 200 mm"],["Poids","21 kg"],["Topologie","Sans transformateur"],["Refroidissement","Naturel"],["Bruit","≤ 35 dB(A)"],["Indice de protection","IP65"],["Température de fonctionnement","−25 à +60 °C (déclassement au-delà de 45 °C)"],["Altitude","3 000 m"],["Consommation de nuit","< 1 W"],["Affichage","LED"],["Interfaces","USB, Wi-Fi, RS485 · GPRS en option"],["Protections","Inversion de polarité DC, surintensité et surtension de sortie, sectionneur DC intégré, défaut de terre, courant de fuite"],["Garantie","5 ans (10 ans en option)"],["Certifications","CE, IEC 62109, EN 50549-1"]],
  note:"Sans batterie, l'onduleur s'arrête pendant les coupures du réseau (protection anti-îlotage).",
  use:"Toitures de maisons, commerces et bâtiments raccordés au réseau triphasé : réduction de la facture d'électricité." };

/* ---------- Onduleur de pompage solaire + réseau (0,55 → 55 kW) ---------- */
SPECS["Onduleur de pompage solaire + réseau 0.55KW – 55KW"] = {
  sub:"Onduleur de pompage solaire hybride : alimente la pompe par les panneaux et complète automatiquement par le réseau ou un groupe (priorité au solaire) pour un pompage 24 h / 24. MPPT, démarrage et arrêt progressifs, fonctionnement sans surveillance.",
  hl:[["Puissance","0,55 – 55 kW"],["Entrées","Solaire + réseau / groupe"],["Rendement MPPT","> 99 %"],["Étanchéité","IP65"]],
  s:[["#Fonctionnement"],["Alimentation","Panneaux solaires et réseau / groupe simultanément, basculement automatique, priorité au solaire"],["Pompes compatibles","Pompes AC monophasées ou triphasées de même puissance"],["Rendement MPPT","> 99 %"],["Fréquence de sortie","0 à 50 / 60 Hz"],["Commande","Démarrage et arrêt progressifs, automatique, sans surveillance"],["Protections","Sous-tension, surtension, surcharge, surintensité, perte de phase réseau, marche à sec, perte de phase, court-circuit, surchauffe"],["Communication","RS485 / GPRS, suivi et marche-arrêt à distance par application"],
     ["#Général"],["Indice de protection","IP65 (usage extérieur)"],["Température de fonctionnement","−25 à +60 °C"],["Affichage","LED / LCD"],["Altitude","3 000 m (déclassement au-delà)"],["Bruit","< 50 dB"],["Normes","EN 50178, IEC/EN 62109-1, IEC 61800"],["Garantie","3 ans"]],
  t:{cap:"Gamme disponible", h:["Puissance pompe","Tension PV max.","Plage MPPT","Courant PV max.","Entrée réseau","Sortie","Courant de sortie"],
     r:[["0,55 kW","450 V","80 – 400 V","20 A","220 V mono","220 / 230 V mono ou tri","5 A"],["0,75 kW","450 V","105 – 400 V","20 A","220 V mono","220 / 230 V mono ou tri","6 A"],["1,1 kW","450 V","130 – 400 V","20 A","220 V mono","220 / 230 V mono ou tri","9 A"],["1,5 kW","450 V","150 – 400 V","20 A","220 V mono","220 / 230 V mono ou tri","11 A"],["2,2 kW","540 V","280 – 400 V","20 A","220 V mono","220 / 230 V mono ou tri","15 A"],
        ["2,2 kW","880 V","460 – 850 V","15 A","380 V tri","380 – 460 V tri","6 A"],["3 kW","880 V","460 – 850 V","15 A","380 V tri","380 – 460 V tri","7 A"],["3,7 kW","880 V","460 – 850 V","15 A","380 V tri","380 – 460 V tri","9 A"],["4 kW","880 V","460 – 850 V","15 A","380 V tri","380 – 460 V tri","10 A"],["5,5 kW","880 V","460 – 850 V","30 A","380 V tri","380 – 460 V tri","13 A"],["7,5 kW","880 V","460 – 850 V","30 A","380 V tri","380 – 460 V tri","18 A"],
        ["11 kW","880 V","460 – 850 V","45 A","380 V tri","380 – 460 V tri","21 A"],["15 kW","880 V","460 – 850 V","60 A","380 V tri","380 – 460 V tri","29 A"],["18,5 kW","880 V","460 – 850 V","75 A","380 V tri","380 – 460 V tri","36 A"],
        ["22 kW","880 V","460 – 850 V","49 A","380 V tri","380 – 460 V tri","42 A"],["30 kW","880 V","460 – 850 V","67 A","380 V tri","380 – 460 V tri","57 A"],["37 kW","880 V","460 – 850 V","82 A","380 V tri","380 – 460 V tri","71 A"],["45 kW","880 V","460 – 850 V","100 A","380 V tri","380 – 460 V tri","86 A"],["55 kW","880 V","460 – 850 V","122 A","380 V tri","380 – 460 V tri","104 A"]]},
  note:"Dimensions et poids : 265 × 330 × 150 mm, 5,5 à 6,5 kg jusqu'à 7,5 kW ; 325 × 445 × 165 mm, 13 kg de 11 à 18,5 kW (ventilation forcée) ; 460 × 715 × 260 mm, 35 kg de 22 à 55 kW.",
  use:"Irrigation agricole, élevage, eau domestique, bassins et fontaines, piscines." };

/* ---------- Variateurs de pompage solaire (gammes 380 V et 220 V) ---------- */
SPECS["Variateur de pompe solaire 4KW – 37KW 380V"] = {
  sub:"Variateur de pompage solaire triphasé 380 V : alimente directement une pompe AC triphasée à partir des panneaux, avec suivi MPPT, démarrage et arrêt progressifs, arrêt automatique par faible ensoleillement et protection de la pompe.",
  hl:[["Puissance pompe","4 – 37 kW"],["Tension PV max.","800 V DC"],["Plage PV conseillée","300 – 750 V"],["Sortie","380 V triphasé"]],
  s:[["#Entrée PV"],["Tension DC max.","800 V"],["Tension de démarrage","300 V"],["Tension de fonctionnement min.","250 V"],["Plage de tension conseillée","300 – 750 V DC"],["Tension MPP conseillée","550 V"],["Suivi du point de puissance max.","MPPT intégré"],
     ["#Entrée AC (secours)"],["Tension","380 V triphasé (−15 % / +10 %) · réseau ou groupe électrogène, basculement par entrée dédiée"],
     ["#Sortie"],["Tension","380 V triphasé"],["Pompes","Pompes AC triphasées 380 V (immergées ou de surface)"],
     ["#Pompe et forage"],["Entrées niveau d'eau","Flotteur réservoir plein · sonde forage vide (arrêt et redémarrage automatiques)"],["Protections pompe","Marche à sec / sous-charge, surintensité, surtension, sous-tension, manque de phase, surchauffe"],["Faible ensoleillement","Mise en veille et redémarrage automatique"],
     ["#Système"],["Communication","RS485 (Modbus)"],["Indice de protection","IP20 (à installer à l'intérieur, à l'abri du soleil)"],["Température de fonctionnement","−10 à +50 °C (déclassement au-delà de 40 °C)"],["Humidité","≤ 90 % sans condensation"],["Altitude","1 000 m (déclassement de 1 % par 100 m au-delà)"]],
  t:{cap:"Gamme disponible", h:["Puissance pompe","Courant de sortie","Courant DC max.","Panneaux 600 W conseillés"],
     r:[["4 kW","9,5 A","16,5 A","12 (1 × 12)"],["5,5 kW","14 A","23,9 A","13 (1 × 13)"],["7,5 kW","18,5 A","30,6 A","24 (2 × 12)"],["11 kW","25 A","39,2 A","26 (2 × 13)"],["15 kW","32 A","49 A","36 (3 × 12)"],["18,5 kW","38 A","50 A","39 (3 × 13)"],["22 kW","45 A","60 A","52 (4 × 13)"],["30 kW","60 A","81 A","72 (6 × 12)"],["37 kW","75 A","90 A","78 (6 × 13)"]]},
  note:"Panneaux en série : la tension à vide de la chaîne par grand froid doit rester sous 800 V (13 panneaux de 600 W au maximum). Puissance des panneaux ≈ 1,3 à 1,5 × la puissance de la pompe.",
  use:"Forages et puits agricoles, irrigation, alimentation en eau des villages et des élevages." };

SPECS["Variateur de pompe solaire 0.75KW – 4KW"] = {
  sub:"Variateur de pompage solaire compact pour petites et moyennes pompes : version 220 V (pompe monophasée ou triphasée 220 V) ou 380 V (pompe triphasée), suivi MPPT, démarrage et arrêt progressifs, entrée réseau en secours.",
  hl:[["Puissance pompe","0,75 – 4 kW"],["Versions","220 V ou 380 V"],["Tension PV max.","440 / 800 V"],["Démarrage PV","200 / 300 V"]],
  s:[["#Entrée PV"],["Tension DC max.","440 V (version 220 V) · 800 V (version 380 V)"],["Tension de démarrage","200 V (220 V) · 300 V (380 V)"],["Tension de fonctionnement min.","150 V (220 V) · 250 V (380 V)"],["Plage de tension conseillée","200 – 400 V DC (220 V) · 300 – 750 V DC (380 V)"],["Tension MPP conseillée","330 V (220 V) · 550 V (380 V)"],["Suivi du point de puissance max.","MPPT intégré"],
     ["#Entrée AC (secours)"],["Tension","220 – 240 V monophasé (version 220 V) · 380 V triphasé (version 380 V)"],
     ["#Sortie"],["Version 220 V","Sortie monophasée 220 V (pompes monophasées jusqu'à 2,2 kW) ou triphasée 220 V (jusqu'à 4 kW)"],["Version 380 V","Sortie triphasée 380 V"],
     ["#Pompe et forage"],["Entrées niveau d'eau","Flotteur réservoir plein · sonde forage vide (arrêt et redémarrage automatiques)"],["Protections pompe","Marche à sec / sous-charge, surintensité, surtension, sous-tension, manque de phase, surchauffe"],["Faible ensoleillement","Mise en veille et redémarrage automatique"],
     ["#Système"],["Communication","RS485 (Modbus)"],["Montage","Mural ou sur rail (jusqu'à 2,2 kW)"],["Indice de protection","IP20 (à installer à l'intérieur, à l'abri du soleil)"],["Température de fonctionnement","−10 à +50 °C (déclassement au-delà de 40 °C)"],["Humidité","≤ 90 % sans condensation"]],
  t:{cap:"Gamme disponible", h:["Version","Puissance pompe","Courant de sortie","Courant DC max.","Panneaux conseillés"],
     r:[["220 V mono","0,75 kW","7,2 A","9 A","8 × 400 W"],["220 V mono","1,5 kW","10,2 A","12 A","8 × 400 W"],["220 V mono","2,2 kW","14 A","12 A","7 × 600 W ou 8 × 400 W"],
        ["220 V tri","0,75 kW","4,2 A","9 A","8 × 400 W"],["220 V tri","1,5 kW","7,5 A","12 A","8 × 400 W"],["220 V tri","2,2 kW","10 A","12 A","7 × 600 W ou 8 × 400 W"],["220 V tri","4 kW","16 A","20 A","7 × 600 W ou 2 × 8 × 400 W"],
        ["380 V tri","0,75 kW","2,5 A","9 A","12 × 400 W"],["380 V tri","1,5 kW","4,2 A","9 A","12 × 400 W"],["380 V tri","2,2 kW","5,5 A","12 A","12 × 400 W ou 8 × 600 W"],["380 V tri","4 kW","9,5 A","16,5 A","12 × 600 W"]]},
  note:"Le variateur démarre à 200 V (220 V) ou 300 V (380 V) : même pour une petite pompe, il faut assez de panneaux en série. La tension à vide de la chaîne par grand froid doit rester sous 440 V (220 V) ou 800 V (380 V). Si le courant des panneaux dépasse le courant DC max., le variateur le limite lui-même.",
  use:"Puits et forages domestiques, jardins, petites exploitations agricoles, abreuvement du bétail." };

/* ---------- Pompe solaire immergée DC 48 V + contrôleur ---------- */
SPECS["Pompe solaire immergée DC 48V 500W / 600W avec contrôleur"] = {
  sub:"Kit de pompage solaire en courant continu : pompe immergée en inox (roue SS304, moteur brushless) et contrôleur MPPT étanche, branché directement sur les panneaux, sans batterie ni onduleur.",
  v:["500 W","600 W"],
  hl:[["Tension","48 V DC"],["Hauteur max.","45 / 80 m"],["Débit max.","5,2 / 4 m³/h"],["Contrôleur","MPPT, IP65"]],
  s:[["#Pompe"],["Puissance",["500 W","600 W"]],["Tension","48 V DC"],["Type",["Pompe de forage 4\"","Pompe de forage 3\""]],["Débit max.",["5,2 m³/h","4 m³/h"]],["Débit nominal",["2,9 m³/h","2,2 m³/h"]],["Hauteur manométrique max.",["45 m","80 m"]],["Refoulement","1,25\""],["Câble","2 m"],["Corps et roue","Acier inoxydable SS304, cylindre d'huile inox, roulements NSK"],["Puissance de panneaux conseillée","≥ 1,3 × la puissance de la pompe"],
     ["#Contrôleur MPPT"],["Tension PV max.","96 V"],["Plage MPPT recommandée","60 – 90 V"],["Courant d'entrée max.","15 A"],["Puissance moteur max.","750 W (moteur brushless BLDC)"],["Rendement MPPT","> 99 %"],["Affichage","LED : puissance, tension, courant, vitesse"],["Protections","Haute et basse tension, surintensité, surchauffe · démarrage progressif"],["Indice de protection","IP65 (double joint)"],["Température de fonctionnement","−15 à +60 °C"],["Refroidissement","Naturel"],["Normes","EN 50178, IEC/EN 62109-1, IEC 61800"]],
  note:"Pour 600 W de pompe, comptez au moins 800 W de panneaux, câblés pour travailler dans la plage 60 – 90 V du contrôleur sans jamais dépasser 96 V à vide, même par temps froid.",
  use:"Puits et forages agricoles, irrigation goutte-à-goutte, abreuvement du bétail, eau domestique en site isolé." };

/* ---------- Contrôleur de pompe AC/DC + pompes compatibles ---------- */
SPECS["Contrôleur de pompe solaire AC/DC 1.8KW / 2.5KW"] = {
  sub:"Contrôleur de pompe solaire hybride AC/DC : fonctionne sur les panneaux le jour et bascule sur le réseau ou un groupe électrogène au besoin. Pour pompes immergées inox AC/DC de 1,5 et 2,2 kW.",
  v:["1,8 kW","2,5 kW"],
  hl:[["Entrées","Solaire DC + réseau / groupe AC"],["Puissance","1,8 / 2,5 kW"],["Courant max.","17 A"],["Étanchéité","IP65"]],
  s:[["#Contrôleur"],["Pompe associée",["Pompe 200 V","Pompe 300 V"]],["Puissance d'entrée nominale",["1,8 kW","2,5 kW"]],["Courant d'entrée max.","17 A"],["Tension d'entrée max.","420 V DC / 280 V AC"],["Tension d'entrée min.","80 V DC / 85 V AC"],["Plage MPPT",["200 – 400 V","300 – 400 V"]],["Indice de protection","IP65"],["Température de fonctionnement","−15 à +60 °C"],["Protections","Plus de 10 protections du système"],["Durée de vie (pompe et contrôleur)","5 ans (conception)"],
     ["#Pompe immergée AC/DC associée"],["Puissance",["1 500 W","2 200 W"]],["Type","Pompe de forage 4\" inox, roue SS304"],["Alimentation","85 – 280 V AC ou 80 – 420 V DC"],["Débit max.","11 m³/h"],["Débit nominal","6,1 m³/h"],["Hauteur manométrique max.",["60 m","120 m"]],["Refoulement","2\""],["Câble","2 m"],["Puissance de panneaux conseillée","≥ 1,3 × la puissance de la pompe"]],
  use:"Irrigation, forages agricoles, châteaux d'eau et réservoirs ; pompage jour et nuit avec appoint réseau ou groupe." };

/* ---------- Panneaux solaires N-type et 420 W ---------- */
SPECS["Panneau solaire bifacial N-type 600W"] = {
  sub:"Module bifacial N-type demi-cellules 16 busbars, 580 à 600 W : la face arrière produit 5 à 25 % d'énergie en plus selon le sol. Excellente résistance au PID et faibles pertes en température.",
  hl:[["Puissance","600 W"],["Rendement","23,23 %"],["Bifacialité","80 % ± 5"],["Garantie","12 ans produit · 30 ans puissance"]],
  s:[["#Électrique (STC, 600 W)"],["Puissance max. (Pmax)","600 W (tolérance 0 / +3 %)"],["Tension à vide (Voc)","52,21 V"],["Tension au point max. (Vmp)","44,57 V"],["Courant de court-circuit (Isc)","14,26 A"],["Courant au point max. (Imp)","13,47 A"],["Rendement du module","23,23 %"],["Bifacialité","80 % ± 5 %"],
     ["#Températures"],["Coeff. de température Pmax","−0,29 %/°C"],["Coeff. de température Voc","−0,25 %/°C"],["Coeff. de température Isc","+0,045 %/°C"],["NOCT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","144 demi-cellules monocristallines N-type (72 × 2)"],["Verre avant","Trempé anti-reflet 3,2 mm"],["Face arrière","Transparente"],["Cadre","Aluminium anodisé"],["Boîte de jonction","IP68, connecteurs MC4"],["Câbles","1 200 mm"],["Dimensions","2 278 × 1 134 × 30 mm"],["Poids","27 ± 1 kg"],["Charge statique max.","5 400 Pa (avant) · 2 400 Pa (arrière)"],["Réaction au feu","Type 1"],
     ["#Installation"],["Tension système max.","1 500 V DC"],["Fusible série max.","30 A"],["Normes","IEC 61215, IEC 61730, UL 61215, UL 61730 · brouillard salin, ammoniac, sable et poussière, PID"],["Garantie","12 ans produit · 30 ans puissance (−0,4 %/an, 87,4 % à 30 ans)"],["Conditionnement","36 pièces par palette"]],
  t:{cap:"Gamme disponible (STC)", h:["Puissance","Voc","Vmp","Isc","Imp","Rendement"],
     r:[["580 W","51,65 V","43,64 V","14,10 A","13,33 A","22,45 %"],["585 W","51,79 V","43,89 V","14,14 A","13,37 A","22,65 %"],["590 W","51,93 V","44,14 V","14,18 A","13,41 A","22,84 %"],["595 W","52,07 V","44,34 V","14,22 A","13,44 A","23,03 %"],["600 W","52,21 V","44,57 V","14,26 A","13,47 A","23,23 %"]], hi:4},
  use:"Centrales au sol, toitures industrielles et agricoles, ombrières, pompage solaire ; idéal sur sol clair ou surélevé pour profiter de la face arrière." };

SPECS["Panneau solaire bifacial N-type 620W"] = {
  sub:"Module bifacial N-type à 144 demi-cellules, gamme 580 à 620 W : la face arrière capte aussi la lumière réfléchie par le sol et augmente la production.",
  hl:[["Puissance","620 W"],["Rendement","≈ 24 %"],["Bifacialité","80 % ± 5"],["Tension système","1 500 V DC"]],
  s:[["#Électrique (STC, 620 W)"],["Puissance max. (Pmax)","620 W"],["Tension à vide (Voc)","49,03 V"],["Tension au point max. (Vmp)","42,22 V"],["Courant de court-circuit (Isc)","15,41 A"],["Courant au point max. (Imp)","14,69 A"],["Rendement du module","≈ 24 %"],["Bifacialité","80 % ± 5 %"],
     ["#Températures"],["Coeff. de température Pmax","−0,30 %/°C"],["Coeff. de température Voc","−0,25 %/°C"],["Coeff. de température Isc","+0,045 %/°C"],["NOCT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique et installation"],["Cellules","144 demi-cellules N-type"],["Charge statique max.","5 400 Pa (avant, neige) · 2 400 Pa (arrière, vent)"],["Tension système max.","1 500 V DC (IEC)"],["Fusible série max.","25 A"]],
  t:{cap:"Gamme disponible (STC)", h:["Puissance","Voc","Vmp","Isc","Imp"],
     r:[["580 W","52,65 V","44,52 V","13,62 A","13,03 A"],["590 W","49,03 V","42,22 V","14,66 A","13,97 A"],["600 W","49,03 V","42,22 V","14,91 A","14,21 A"],["610 W","49,03 V","42,22 V","15,16 A","14,45 A"],["620 W","49,03 V","42,22 V","15,41 A","14,69 A"]], hi:4},
  use:"Centrales au sol, toitures industrielles et agricoles, ombrières, pompage solaire ; idéal sur sol clair ou surélevé pour profiter de la face arrière." };

SPECS["Panneau solaire bifacial N-type 460W"] = {
  sub:"Module bifacial N-type double verre, demi-cellules 16 busbars, cadre et cellules noirs : format compact de 1,76 m pour les toitures, avec un gain de production par la face arrière.",
  hl:[["Puissance","460 W"],["Rendement","23,0 %"],["Bifacialité","80 % ± 5"],["Garantie","12 ans produit · 30 ans puissance"]],
  s:[["#Électrique (STC, 460 W)"],["Puissance max. (Pmax)","460 W (tolérance 0 / +3 %)"],["Tension à vide (Voc)","39,70 V"],["Tension au point max. (Vmp)","33,17 V"],["Courant de court-circuit (Isc)","14,64 A"],["Courant au point max. (Imp)","13,87 A"],["Rendement du module","23,0 %"],["Avec 10 % de gain face arrière","497 W · Isc 15,81 A · Imp 14,98 A"],
     ["#Températures"],["Coeff. de température Pmax","−0,29 %/°C"],["Coeff. de température Voc","−0,25 %/°C"],["Coeff. de température Isc","+0,045 %/°C"],["NOCT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","108 demi-cellules monocristallines N-type (6 × 18)"],["Verre","Double verre 1,6 mm + 1,6 mm"],["Dimensions","1 762 × 1 134 × 30 mm"],["Poids","22 kg"],["Boîte de jonction","IP68, 3 diodes"],["Câbles","4 mm² · 300 / 400 mm (portrait) ou 1 200 mm (paysage)"],["Connecteurs","Type MC4"],["Charge statique max.","5 400 Pa (avant) · 2 400 Pa (arrière)"],
     ["#Installation"],["Tension système max.","1 500 V DC"],["Fusible série max.","30 A"],["Classe de sécurité","Classe II"],["Normes","IEC 61215, IEC 61730, UL 61215, UL 61730"],["Garantie","12 ans produit · 30 ans puissance (−1 % la 1re année puis −0,4 %/an)"],["Conditionnement","36 pièces par palette"]],
  t:{cap:"Gamme disponible (STC)", h:["Puissance","Voc","Vmp","Isc","Imp","Rendement"],
     r:[["435 W","38,70 V","32,29 V","14,23 A","13,47 A","21,8 %"],["440 W","38,90 V","32,47 V","14,31 A","13,55 A","22,0 %"],["445 W","39,10 V","32,65 V","14,40 A","13,63 A","22,3 %"],["450 W","39,30 V","32,82 V","14,48 A","13,71 A","22,5 %"],["455 W","39,50 V","33,00 V","14,56 A","13,79 A","22,8 %"],["460 W","39,70 V","33,17 V","14,64 A","13,87 A","23,0 %"]], hi:5},
  use:"Toitures résidentielles et commerciales, ombrières de parking, petites et moyennes installations." };

SPECS["Panneau solaire monocristallin 420W"] = {
  sub:"Module monocristallin demi-cellules (108 demi-cellules), cadre aluminium argenté : un format compact de 1,72 m, polyvalent pour les maisons et les kits solaires. Gamme 385 à 420 W.",
  hl:[["Puissance","420 W"],["Rendement","21,5 %"],["Tension système","1 500 V DC"],["Garantie","12 ans produit · 25 ans puissance"]],
  s:[["#Électrique (STC, 420 W)"],["Puissance max. (Pmax)","420 W (tolérance 0 / +5 W)"],["Tension à vide (Voc)","37,38 V"],["Tension au point max. (Vmp)","31,61 V"],["Courant de court-circuit (Isc)","13,89 A"],["Courant au point max. (Imp)","13,29 A"],["Rendement du module","21,5 %"],["Puissance en NMOT","317,9 W"],
     ["#Températures"],["Coeff. de température Pmax","−0,35 %/°C"],["Coeff. de température Voc","−0,28 %/°C"],["Coeff. de température Isc","+0,05 %/°C"],["NMOT","45 ± 2 °C"],["Température de fonctionnement","−40 à +85 °C"],
     ["#Mécanique"],["Cellules","108 demi-cellules monocristallines (6 × 18)"],["Verre","Trempé haute transparence 3,2 mm"],["Face arrière","Blanche"],["Cadre","Aluminium anodisé argenté"],["Boîte de jonction","IP68, 3 diodes"],["Câbles","4 mm², 280 mm (portrait)"],["Connecteurs","Compatibles MC4"],["Dimensions","1 722 × 1 134 × 30 mm"],["Poids","20,5 kg"],["Charge vent / neige","2 400 / 5 400 Pa"],
     ["#Installation"],["Tension système max.","1 500 V DC"],["Fusible série max.","25 A"],["Garantie","12 ans produit · 25 ans puissance linéaire"],["Conditionnement","36 pièces par palette"]],
  t:{cap:"Gamme disponible (STC)", h:["Puissance","Voc","Vmp","Isc","Imp","Rendement"],
     r:[["385 W","36,33 V","30,56 V","13,24 A","12,60 A","19,7 %"],["390 W","36,48 V","30,71 V","13,33 A","12,70 A","20,0 %"],["395 W","36,63 V","30,86 V","13,42 A","12,80 A","20,2 %"],["400 W","36,78 V","31,01 V","13,52 A","12,90 A","20,5 %"],["405 W","36,93 V","31,16 V","13,61 A","13,00 A","20,7 %"],["410 W","37,08 V","31,31 V","13,70 A","13,09 A","21,0 %"],["415 W","37,23 V","31,46 V","13,80 A","13,19 A","21,3 %"],["420 W","37,38 V","31,61 V","13,89 A","13,29 A","21,5 %"]], hi:7},
  use:"Maisons, toitures, kits solaires autonomes, pompage, petites installations commerciales." };

/* ---------- Appareils solaires portables ---------- */
SPECS["Power bank solaire pliable 10W"] = {
  sub:"Batterie externe avec panneau solaire pliable de 10 W : elle se recharge au soleil ou par câble Type-C, et recharge à son tour téléphones et petits appareils en USB.",
  hl:[["Panneau","10 W pliable"],["Batterie","3 000 mAh"],["Entrée","Type-C"],["Sortie","USB"]],
  s:[["#Énergie"],["Panneau solaire","10 W, pliable"],["Batterie","Lithium-polymère 3 000 mAh, intégrée"],["Entrée Type-C","5 – 6 V · 3 à 5 A"],["Sortie USB","5 – 6 V · 2 à 5 A"],
     ["#Utilisation"],["Recharge","Au soleil (panneau déplié, face au soleil) ou par câble Type-C"],["Usages","Téléphones, lampes et petits appareils USB"]],
  use:"Camping, randonnée, bergeries, chantiers, voyages et secours en coupure de courant." };

SPECS["Radio solaire portable Bluetooth FM"] = {
  sub:"Enceinte portable robuste avec radio FM, Bluetooth et petit panneau solaire intégré pour une recharge d'appoint, avec poignée et dragonne.",
  hl:[["Puissance audio","8 W"],["Bluetooth","5.0"],["Radio","FM 87 – 108 MHz"],["Batterie","1 500 mAh"]],
  s:[["#Audio"],["Haut-parleur","8 W · 4 Ω"],["Puissance de sortie","8 W × 1"],["Réponse en fréquence","100 Hz – 20 kHz"],["Bluetooth","Version 5.0, portée jusqu'à 10 m"],["Radio","FM 87 – 108 MHz, antenne télescopique"],
     ["#Énergie"],["Batterie","Rechargeable 1 500 mAh"],["Tension de charge","5 V DC"],["Autonomie","3 à 5 h (3 à 4 h de musique à volume élevé)"],["Panneau solaire intégré","6 V · 1 W"],
     ["#Dimensions"],["Emballage","265 × 159 × 110 mm"]],
  use:"Maison, jardin, camping, bergeries, chantiers et coupures de courant.",
  note:"Le panneau de 1 W sert de recharge d'appoint : une charge complète au soleil demande une longue journée d'ensoleillement. Pour une recharge rapide, utilisez un chargeur USB 5 V." };

/* ---------- Stabilisateurs de tension muraux (relais) 1 → 10 kVA ---------- */
(() => {
  const R = [["1 000 VA","800 W","200 × 160 × 190","3,6 kg","8 A","Prise FR"],
             ["2 000 VA","1 400 W","350 × 280 × 130","5,9 kg","12 A","Bornier + prise FR"],
             ["3 000 VA","2 000 W","420 × 300 × 170","8,04 kg","16 A","Bornier + prise FR"],
             ["5 000 VA","3 400 W","420 × 300 × 170","9,9 kg","25 A","Bornier + prise FR"],
             ["8 000 VA","5 500 W","470 × 335 × 225","14,5 kg","40 A","Bornier + prise FR"],
             ["10 000 VA","6 800 W","470 × 335 × 225","17,92 kg","50 A","Bornier + prise FR"]];
  const mk = (name, k) => { const r = R[k]; SPECS[name] = {
    sub:"Stabilisateur automatique de tension monophasé à relais piloté par microprocesseur : il corrige en continu les baisses et hausses du réseau et protège vos appareils sensibles.",
    hl:[["Puissance",r[0]+" / "+r[1]],["Entrée","90 – 290 V AC"],["Sortie","220 – 230 V ± 10 %"],["Garantie","1 an"]],
    s:[["#Entrée"],["Plage de fonctionnement","90 – 290 V AC"],["Plage de régulation","110 – 280 V AC"],["Fréquence","50 / 60 Hz"],
       ["#Sortie"],["Tension de sortie","220 – 230 V AC, 50 / 60 Hz"],["Précision de régulation","± 10 % (8 paliers)"],["Raccordement",r[5]],["Temporisation de redémarrage","5 s ou 180 s (bouton délai)"],
       ["#Protections"],["Surtension / sous-tension","Coupure à 290 V et à 88 V"],["Surchauffe","Arrêt automatique à 120 °C"],["Court-circuit et surcharge","Arrêt automatique"],["Fusible / disjoncteur",r[4]+" / 250 V AC"],
       ["#Général"],["Technologie","Relais commandés par microprocesseur"],["Affichage","Écran LCD : tension d'entrée et de sortie"],["Montage","Mural"],["Dimensions",r[2]+" mm"],["Poids",r[3]],["Normes","CE, RoHS, CEM"],["Garantie","1 an (12 mois)"]],
    t:{cap:"Gamme disponible", h:["Capacité","Puissance","Dimensions (mm)","Poids","Protection"], r:R.map(x=>[x[0],x[1],x[2],x[3],x[4]]), hi:k},
    use:"Réfrigérateurs, congélateurs, climatiseurs, compresseurs, TV, informatique et électroménager dans les zones à tension instable.",
    note:"Choisissez une capacité au moins 1,5 fois supérieure à la puissance totale des appareils (3 fois pour les moteurs et compresseurs au démarrage)." }; };
  mk("Stabilisateur de tension mural 1000VA",0);
  mk("Stabilisateur de tension mural 3000VA",2);
  mk("Stabilisateur de tension mural 5000VA",3);
  mk("Stabilisateur de tension mural 10000VA",5);
})();

/* ---------- Stabilisateurs de tension servomoteur 5 → 15 kVA ---------- */
(() => {
  const R = [["5 000 VA","200 × 150 × 140","18,5 kg","25 A"],
             ["8 000 VA","200 × 150 × 140","20 kg","50 A"],
             ["10 000 VA","430 × 395 × 255","25,68 kg","50 A"],
             ["15 000 VA","500 × 410 × 305","45,48 kg","63 A"]];
  const mk = (name, k) => { const r = R[k]; SPECS[name] = {
    sub:"Stabilisateur automatique de tension monophasé à servomoteur : régulation continue et précise (± 3 %), pour les installations exigeantes et les appareils sensibles.",
    hl:[["Puissance",r[0]],["Entrée","90 – 280 V AC"],["Précision","± 3 %"],["Garantie","1 an"]],
    s:[["#Entrée"],["Plage de fonctionnement","90 – 280 V AC"],["Plage de régulation","100 – 250 V AC"],["Fréquence","50 / 60 Hz"],
       ["#Sortie"],["Tension de sortie","220 – 230 V AC, 50 / 60 Hz"],["Précision de régulation","± 3 %"],["Raccordement","Bornier + prise FR"+(k===2?" (en option)":"")],["Temporisation de redémarrage","5 s ou 180 s (bouton délai)"],
       ["#Protections"],["Surtension / sous-tension","Coupure à 290 V et à 88 V"],["Surchauffe","Arrêt automatique à 120 °C"],["Court-circuit et surcharge","Arrêt automatique"],["Disjoncteur",r[3]+" / 250 V AC"],["Bypass","Disjoncteur de bypass intégré"],
       ["#Général"],["Technologie","Servomoteur (autotransformateur à balai)"],["Affichage","Écran LCD : tension d'entrée et de sortie"],["Montage","Mural"],["Dimensions",r[1]+" mm"],["Poids",r[2]],["Normes","CE, RoHS"],["Garantie","1 an (12 mois)"]],
    t:{cap:"Gamme disponible", h:["Capacité","Dimensions (mm)","Poids","Disjoncteur"], r:R, hi:k},
    use:"Maisons entières, bureaux, commerces, cabinets médicaux, climatisation et équipements électroniques sensibles.",
    note:"Le servomoteur assure une tension de sortie plus stable que les modèles à relais, sans à-coups : idéal pour le matériel électronique." }; };
  mk("Stabilisateur de tension servomoteur 10KVA",2);
  mk("Stabilisateur de tension servomoteur 15KVA",3);
})();

/* ---------- Stabilisateurs de tension triphasés 10 → 100 kVA ---------- */
(() => {
  const R = [["10 kVA","43 × 38 × 84","64 / 72 kg"],["15 kVA","43 × 38 × 84","70 / 78 kg"],["20 kVA","46 × 39,5 × 87,5","81,5 / 90 kg"],
             ["30 kVA","46 × 42 × 87,5","90 / 99 kg"],["40 kVA","59 × 45 × 116","130 / 140 kg"],["60 kVA","59 × 45 × 116","230 / 240 kg"]];
  const mk = (name, k) => { const r = R[k]; SPECS[name] = {
    sub:"Stabilisateur automatique de tension triphasé à servomoteur, fabriqué en Algérie : il maintient un 380 V stable pour les ateliers, entreprises et bâtiments, avec système bypass.",
    hl:[["Puissance",r[0]],["Entrée","3 ~ 280 – 430 V"],["Sortie","380 V ± 3 %"],["Rendement","96 %"]],
    s:[["#Entrée"],["Phases","Triphasé"],["Plage de tension","280 – 430 V"],["Fréquence","50 / 60 Hz"],
       ["#Sortie"],["Tension de sortie","380 V AC, 50 / 60 Hz"],["Précision de régulation","± 3 %"],["Facteur de puissance","0,8"],["Temporisation de redémarrage","6 s (courte) ou 180 s (longue)"],
       ["#Protections"],["Surtension / sous-tension","Oui"],["Court-circuit et surcharge","Disjoncteur (MCB)"],["Bypass","Système bypass intégré"],
       ["#Général"],["Technologie","Servomoteur, bobines de filtrage (3 colonnes)"],["Affichage","Voltmètres analogiques ou numériques (LED)"],["Rendement AC-AC","0,96"],["Bruit","≤ 50 dB"],["Température de fonctionnement","−5 à 60 °C"],["Humidité","20 – 90 %"],["Dimensions (L × P × H)",r[1]+" cm"],["Poids net / brut",r[2]],["Fabrication","Algérie"],["Garantie","12 mois, avec service après-vente"]],
    t:{cap:"Gamme disponible", h:["Capacité","Dimensions (cm)","Poids net / brut"], r:R, hi:k},
    use:"Ateliers, usines, chambres froides, hôpitaux, administrations, immeubles et pompage triphasé sur réseau instable.",
    note:"Modèles 75 et 100 kVA disponibles sur demande." }; };
  mk("Stabilisateur de tension triphasé 10KVA",0);
  mk("Stabilisateur de tension triphasé 15KVA",1);
  mk("Stabilisateur de tension triphasé 30KVA",3);
  mk("Stabilisateur de tension triphasé 60KVA",5);
})();

/* ---------- Onduleur hybride 3 kVA 24 V / 5 kVA 48 V ---------- */
SPECS["Onduleur hybride 3KVA 24V / 5KVA 48V MPPT 500V"] = {
  sub:"Onduleur-chargeur hybride à onde sinusoïdale pure avec régulateur MPPT intégré : il fonctionne avec ou sans batterie, charge depuis les panneaux, le réseau ou un groupe électrogène.",
  v:["3 kVA (24 V)","5 kVA (48 V)"],
  hl:[["Puissance","3 / 5 kVA"],["Batterie","24 ou 48 V"],["Tension PV max.","500 V"],["Charge max.","80 A solaire + 60 A réseau"]],
  s:[["#Sortie onduleur"],["Puissance continue",["3 000 VA / 3 000 W","5 000 VA / 5 000 W"]],["Puissance de pointe (5 s)",["6 000 VA","10 000 VA"]],["Tension de sortie","230 V AC ± 3 %, 50 / 60 Hz"],["Forme d'onde","Sinusoïdale pure"],["Facteur de puissance","1"],["Rendement max.",["93 %","90 %"]],["Temps de transfert","10 – 20 ms"],["Consommation à vide",["12 W","15 W"]],
     ["#Entrée AC (réseau / groupe)"],["Tension nominale","230 V AC"],["Plage de tension","170 – 280 V (appareils sensibles : PC, caméras) ou 90 – 280 V (électroménager)"],["Fréquence","50 / 60 Hz (détection automatique)"],
     ["#Entrée PV"],["Tension à vide max.","500 V DC"],["Plage MPPT","120 – 450 V DC"],["Puissance PV max.",["4 000 Wc","5 000 Wc"]],["Courant de charge solaire max.","80 A"],
     ["#Batterie et charge"],["Tension nominale",["24 V","48 V"]],["Tension de floating",["27 V DC","54 V DC"]],["Protection surcharge",["33 V DC","63 V DC"]],["Courant de charge réseau max.","60 A"],["Types de batterie","Plomb ouvert, AGM, GEL (programmable)"],
     ["#Protections"],["Protections","Surcharge, court-circuit, surchauffe, décharge profonde, inversion de polarité panneaux et batteries"],
     ["#Général"],["Affichage","Écran LCD graphique + 3 voyants"],["Communication","USB / RS232 (logiciel fourni)"],["Mise en parallèle",["—","Carte parallèle : jusqu'à 6 onduleurs, jusqu'à 30 kW"]],["Contact sec","3 A / 250 V AC, démarrage automatique d'un groupe"],["Section des câbles","AC 6 / 8 mm² · PV 8 / 12 mm² · batterie 28 – 32 / 35 – 50 mm²"],["Indice de protection","IP21"],["Refroidissement","2 ventilateurs"],["Température de fonctionnement","−10 à +50 °C"],["Humidité","5 – 95 % sans condensation"],["Dimensions","295 × 468 × 120 mm"],["Poids net",["9 kg","10 kg"]],["Normes","CE, RoHS, ISO 9001 / 14001"]],
  note:"Le modèle 5 kW est équipé d'une carte parallèle : jusqu'à 6 onduleurs raccordés ensemble pour atteindre 30 kW.",
  use:"Maisons, commerces, écoles, fermes et sites isolés ; secours en cas de coupure du réseau." };

/* ---------- Variateur de pompage solaire 0,75 kW ---------- */
SPECS["Variateur de vitesse 0.75KW"] = {
  sub:"Variateur de pompage solaire 0,75 kW (1 CV) : alimente une petite pompe AC directement par les panneaux, avec suivi MPPT, démarrage et arrêt progressifs et protection de la pompe. Existe en version 220 V et 380 V.",
  hl:[["Puissance pompe","0,75 kW · 1 CV"],["Versions","220 V ou 380 V"],["Rendement MPPT","99 %"],["Tension PV max.","500 / 900 V"]],
  s:[["#Entrée PV"],["Tension DC max.","440 – 500 V (version 220 V) · 800 – 900 V (version 380 V)"],["Tension de démarrage","200 V (220 V) · 300 V (380 V)"],["Tension de fonctionnement min.","150 V (220 V) · 250 V (380 V)"],["Plage de tension conseillée","200 – 400 V DC (220 V) · 300 – 750 V DC (380 V)"],["Tension MPP conseillée","330 V (220 V) · 550 V (380 V)"],["Rendement MPPT","99 %"],
     ["#Entrée AC (secours)"],["Tension","220 – 240 V monophasé (version 220 V) · 380 – 440 V triphasé (version 380 V) · réseau ou groupe, fonctionnement hybride possible"],
     ["#Sortie"],["Puissance","0,75 kW (1 CV) · 1,6 kVA"],["Version 220 V","Pompe triphasée 220 V : 4,2 A · pompe monophasée 220 V (avec ou sans condensateur) : 7,2 A"],["Version 380 V","Pompe triphasée 380 V : 2,5 A"],["Fréquence de sortie","0 – 400 Hz"],
     ["#Pompe et forage"],["Entrées niveau d'eau","Flotteur réservoir plein · sonde forage vide"],["Protections","Marche à sec (sous-charge), surtension / sous-tension, surcharge, foudre et surtensions, surchauffe, perte de phase"],
     ["#Système"],["Montage","Mural, sur rail ou par bride"],["Refroidissement","Ventilateur"],["Indice de protection","IP20 (IP54 en coffret, en option)"],["Température de fonctionnement","−10 à +50 °C (déclassement de 1 % par °C au-delà de 40 °C)"],["Altitude","1 000 m sans déclassement"],["Suivi à distance","Module 4G / Wi-Fi en option (application et navigateur)"]],
  t:{cap:"Panneaux conseillés (sans module élévateur)", h:["Version","Courant de sortie","Panneaux 540 W"],
     r:[["220 V","4,2 A (tri) · 7,2 A (mono)","8 en série"],["380 V","2,5 A","14 en série"]]},
  note:"Avec le module élévateur de tension en option, 2 panneaux de 540 W suffisent pour démarrer (220 V ou 380 V).",
  use:"Petits forages et puits, arrosage de jardins et de serres, abreuvement du bétail, remplissage de réservoirs." };
