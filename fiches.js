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
  s:[["#Électrique"],["Tension nominale","12 V"],["Capacité nominale","150 Ah (décharge 10 h, 1,80 V/élément, 25 °C)"],["Capacités de référence","C20 154,6 Ah · C10 150 Ah · C5 127,5 Ah · C3 110,7 Ah · C1 89,6 Ah"],["Résistance interne","≈ 3,7 mΩ"],["Courant de décharge max.","1 500 A (5 s)"],["Courant de charge initial max.","45 A (usage cyclique)"],["Tension de charge (cyclage)","14,4 – 15,0 V à 25 °C (−30 mV/°C)"],["Tension de floating","13,5 – 13,8 V à 25 °C (−20 mV/°C)"],["Capacité selon température","40 °C : 103 % · 25 °C : 100 % · 0 °C : 86 %"],
     ["#Mécanique"],["Technologie","GEL hybride, plomb étanche VRLA, sans entretien"],["Dimensions","483 × 170 × 238,5 mm"],["Poids","≈ 43,6 kg"],["Bornes","T11 (M8)"],["Bac","ABS"],
     ["#Environnement"],["Température de fonctionnement","Décharge −15 à +50 °C · charge 0 à +40 °C"],["Stockage","Jusqu'à 9 mois à 25 °C avant recharge d'entretien"]],
  use:"Stockage d'énergie solaire, onduleurs et UPS, alimentation de secours, télécoms, signalisation, alarme et sécurité." };

/* ---------- Régulateur PWM ---------- */
SPECS["Régulateur de charge PWM"] = {
  sub:"Régulateur de charge solaire PWM avec écran LCD rétroéclairé et double port USB. Plusieurs modes de commande de la charge, statistiques d'énergie.",
  v:["10 A","20 A"],
  hl:[["Tension système","12 / 24 V auto"],["Écran","LCD + 2 × USB"],["Tension PV max.","50 V"],["Plage de travail","−25 à +55 °C"]],
  s:[["#Électrique"],["Courant de charge / décharge",["10 A","20 A"]],["Tension système","12 / 24 V (détection automatique)"],["Plage de tension batterie","9 – 32 V"],["Tension PV max. (circuit ouvert)","50 V"],["Type de charge","PWM"],["Types de batterie","Étanche (défaut), GEL, ouverte"],["Charge d'égalisation","Étanche 14,6 V · GEL non · ouverte 14,8 V"],["Charge boost","Étanche 14,4 V · GEL 14,2 V · ouverte 14,6 V"],["Charge floating","13,8 V"],["Reconnexion basse tension","12,6 V"],["Déconnexion basse tension","11,1 V"],["Compensation de température","−3 mV/°C/2 V"],["Sortie USB","2 ports, 5 V DC / 2,4 A"],["Autoconsommation","≤ 10 mA (12 V) · ≤ 18 mA (24 V)"],["Masse","Positif commun"],
     ["#Protections"],["Protections électroniques","Inversion de polarité PV et batterie · surtension et décharge profonde batterie · surchauffe batterie et régulateur · court-circuit et surcharge de la sortie"],
     ["#Mécanique"],["Dimensions",["142 × 85 × 41,5 mm","160 × 94,9 × 49,3 mm"]],["Bornes",["4 mm² (12 AWG)","10 mm² (8 AWG)"]],["Poids net",["0,22 kg","0,35 kg"]],["Indice de protection","IP30"],["Température de fonctionnement","−25 à +55 °C (pleine charge en continu)"],["Humidité","≤ 95 % sans condensation"],["Conformité","CE, RoHS"]],
  note:"Valeurs de tension données pour un système 12 V à 25 °C ; à multiplier par 2 en 24 V.",
  use:"Kits solaires domestiques, éclairage public et lampadaires solaires, éclairage de jardin, signalisation." };

/* ---------- Variateur de pompe solaire ---------- */
SPECS["Variateur de pompe 4KW / 5.5KW"] = {
  sub:"Variateur de fréquence pour pompage solaire, alimentation directe par champ photovoltaïque, sortie triphasée 380 V.",
  v:["4 kW","5,5 kW"],
  hl:[["Puissance","4 / 5,5 kW"],["Sortie","3 ph 380 V"],["Fréquence","50 / 60 Hz"],["Classe","IE2"]],
  s:[["#Électrique"],["Puissance moteur",["4 kW","5,5 kW"]],["Puissance apparente",["6,2 kVA","9,2 kVA"]],["Courant de sortie nominal",["9,5 A","14 A"]],["Tension de sortie","Triphasé 380 V"],["Fréquence","50 / 60 Hz (plage 47 – 63 Hz)"],["Pertes en veille","9 W"],["Classe d'efficacité","IE2"],
     ["#Environnement"],["Température max. de fonctionnement","50 °C (déclassement de 1 % par °C au-delà de 40 °C)"]],
  use:"Pompage solaire immergé ou de surface : forages, irrigation agricole, alimentation en eau." };
