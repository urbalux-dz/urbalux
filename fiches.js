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

SPECS["Luminaire solaire All-in-One 150W"] = {
  sub:"Luminaire solaire tout-en-un 3 modules LED, batterie lithium LiFePO4, sans câblage.",
  hl:[["Flux lumineux","≈ 15 000 lm"],["Autonomie","20 à 24 h"],["Étanchéité","IP65"],["Garantie","2 ans"]],
  s:[["#Optique"],["Puissance","150 W"],["Source lumineuse","LED SMD 5050"],["Flux lumineux","≈ 15 000 lm"],["Efficacité lumineuse","100 lm/W"],["Température de couleur","8 000 K"],["Angle d'éclairage","120°"],["Dégradation lumineuse","≤ 30 % après 25 000 h"],
     ["#Alimentation solaire"],["Panneau solaire","6 V / 45 W monocristallin"],["Batterie","Lithium LiFePO4 3,2 V / 50 Ah"],["Temps de charge","8 à 10 h"],["Autonomie","20 à 24 h"],
     ["#Fonctionnement"],["Mode","100 % en présence · 30 % sans présence (12 h)"],
     ["#Installation"],["Hauteur d'installation","8 à 10 m"],["Dimensions","1 100 × 280 × 50 mm"],["Matériau","Alliage d'aluminium"],["Indice de protection","IP65"],["Durée de vie","50 000 h"]],
  use:"Routes, rues, parkings, sites industriels, chantiers, écoles, espaces publics." };

SPECS["Luminaire solaire All-in-One 200W"] = {
  sub:"Luminaire solaire tout-en-un 4 modules LED, batterie lithium LiFePO4, sans câblage.",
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

/* ---------- Candélabres ---------- */
SPECS["Candélabre double crosse pour luminaire solaire avec support panneau"] = {
  sub:"Candélabre conique H 8 m galvanisé à chaud et thermolaqué, double crosse décalée (5 m et 8 m, côtés opposés) et support de panneau solaire en tête. Conçu pour les luminaires solaires All-in-Two.",
  hl:[["Hauteur","8 m"],["Acier","S235JR · 2,8 mm"],["Crosses","5 m / 8 m"],["Finition","Galva + thermolaquage"]],
  s:[["#Mât et fixation"],["Hauteur totale","8 m (8 000 mm)"],["Forme du fût","Conique, section ronde, soudure longitudinale"],["Diamètres","Bas Ø 170 mm / haut Ø 90 mm"],["Épaisseur acier","2,8 mm"],["Matière","Acier S235JR"],["Platine de base","400 × 400 mm, ép. 10 mm"],["Entraxe de fixation","300 × 300 mm, 4 trous"],["Ancrages","4 tiges M20"],
     ["#Double crosse et support solaire"],["Crosse basse","Fixée à 5 m du sol, côté A"],["Crosse haute","Fixée à 8 m, côté B opposé (180°)"],["Support panneau","En tête de mât, orientation et inclinaison réglables"],
     ["#Finition duplex"],["Traitement","Galvanisation à chaud (NF EN ISO 1461) + thermolaquage poudre polyester 60 à 80 µm"],["Zinc","Objectif ≥ 70 µm (≈ 500 g/m²)"],["Couleur","Au choix · par défaut RAL 9006 (gris aluminium) ou RAL 7016 (gris anthracite)"],["Durabilité visée","25 à 30 ans et plus selon le milieu"]],
  note:"Platine, ancrages et portée des crosses à confirmer selon le site (vent, fondations) et les équipements.",
  use:"Éclairage public solaire : routes, voies à deux sens, entrées de ville, lotissements." };

SPECS["Candélabre simple crosse"] = {
  sub:"Candélabre en deux parties d'acier (Ø 139 / Ø 90 mm) avec console simple, galvanisé à chaud et thermolaqué. Disponible de 5 à 8 m.",
  hl:[["Hauteurs","5 · 6 · 7 · 8 m"],["Console","Ø 60 mm · saillie 1,5 m"],["Portillon","Fonderie alu"],["Finition","Galva + thermolaquage"]],
  s:[["#Candélabre"],["1re partie","Acier Ø 139 mm, ép. 2,9 mm"],["2e partie","Acier Ø 90 mm, ép. 2,4 mm"],["Portillon","Fonderie d'aluminium 120 × 220 mm"],["Fixation","Semelle sur 4 tiges d'ancrage avec 2 écrous"],
     ["#Console"],["Tube","Acier Ø 60 mm, saillie 1 500 mm"],["Jonction mât / console","Brides d'assemblage en fonderie d'aluminium"],
     ["#Traitement de surface"],["Finition","Galvanisation à chaud + thermolaquage, coloris sur demande"]],
  t:{cap:"Dimensions par hauteur", h:["Hauteur","Semelle (A)","1re partie (B)","2e partie (C)","Crosse (D)","Platine","Ép. platine"],
     r:[["5 m","32 cm","1 m","4 m","75 cm","22 cm","6 mm"],["6 m","32 cm","1,5 m","4,5 m","144 cm","22 cm","6 mm"],["7 m","32 cm","2 m","5 m","144 cm","22 cm","6 mm"],["8 m","37 cm","2,5 m","5,5 m","144 cm","27 cm","8 mm"]]},
  use:"Rues, cités, lotissements, voies communales." };

SPECS["Candélabre conique"] = {
  sub:"Candélabre cylindro-conique en tôle d'acier S235JR (E24), de 3 à 12 m, galvanisé à chaud et thermolaqué. Supporte un ou plusieurs luminaires ou projecteurs.",
  hl:[["Hauteurs","3 à 12 m"],["Acier","S235JR (E24)"],["Galvanisation","≥ 80 µm"],["Normes","NF EN 40"]],
  s:[["#Description"],["Matière","Tôle d'acier S235JR (E24)"],["Forme","Cylindro-conique"],["Hauteurs","3 à 12 m"],["Traitement","Galvanisation à chaud (épaisseur minimale 80 µm) + thermolaquage"],["Couleur","Au choix du client"],["Ancrage","Tiges avec 2 rondelles et 2 écrous de même diamètre"],["Crosse (option)","Saillie 1 m, emmanchement 40 cm"],
     ["#Référentiels"],["Normes","NF EN 40 (candélabres d'éclairage public) · NF EN 10027 (désignation des aciers)"]],
  t:{cap:"Dimensions par hauteur", h:["Hauteur","Ép. tôle","Ø sommet","Ø base","Platine","Entraxe","Tiges","Portillon","Poids"],
     r:[["3 m","2,8","70","120","250×250×6","200×200","M18×400","350×100","17 kg"],
        ["4 m","2,8","70","120","300×300×6","220×220","M18×400","350×100","21 kg"],
        ["5 m","2,8","60","125","315×315×6","220×220","M20×450","350×100","40 kg"],
        ["6 m","2,8","70","136","320×320×8","220×220","M20×450","350×100","49 kg"],
        ["7 m","2,8","70","150","335×335×8","220×220","M22×450","350×100","80 kg"],
        ["8 m","4","70","160","335×335×8","220×220","M22×500","350×100","76 kg"],
        ["9 m","4","70","165","400×400×8","300×300","M24×500","350×100","76 kg"],
        ["10 m","4","72","184","400×400×8","300×300","M24×500","350×80","82 kg"],
        ["12 m","4","65","196","400×400×10","300×300","M24×500","350×80","160 kg"]]},
  note:"Cotes en mm sauf indication.",
  use:"Routes, avenues, places publiques, zones industrielles ; support de luminaires ou de projecteurs." };

/* ---------- Divers ---------- */
SPECS["Dispositif d'extinction automatique par aérosol"] = {
  sub:"Dispositif compact d'extinction automatique à aérosol thermique, pour espaces techniques confinés. Déclenchement automatique, sans pression, sans alimentation.",
  hl:[["Activation","175 ± 15 °C"],["Volume protégé","≤ 100 litres"],["Durée de vie","10 ans"],["Dimensions","76,5 × 65,5 × 19,5 mm"]],
  s:[["#Caractéristiques"],["Technologie","Aérosol thermique de type S"],["Masse de l'agent générateur","10 ± 1 g"],["Densité d'extinction","100 g/m³"],["Volume de protection","≤ 0,1 m³ (100 litres)"],["Mode de déclenchement","Thermique automatique (fils thermosensibles)"],["Température d'activation","175 ± 15 °C"],["Délai de diffusion","≤ 2 s"],["Temps de diffusion","≤ 20 s"],
     ["#Mécanique"],["Dimensions","76,5 × 65,5 × 19,5 mm"],["Poids net","71,6 ± 1 g"],["Boîtier","Plastique ignifugé PA66"],["Fixation","Adhésif 3M ou montage encastré / rail"],["Température de fonctionnement","−50 °C à +90 °C"],["Température de surface du boîtier","≤ 200 °C"],["Humidité admissible","≤ 95 % HR"],["Durée de vie","10 ans"],
     ["#Classes de feux"],["Efficace sur","Classe A (solides), B (liquides inflammables), C (gaz) · équipements électriques (catégorie E)"]],
  note:"Utilisation sur équipements électriques sous tension selon essais et validation du fabricant.",
  use:"Coffrets et armoires électriques, tableaux, onduleurs et parcs batteries, compteurs." };
