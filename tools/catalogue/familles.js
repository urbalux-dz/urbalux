/* Regroupement des produits en familles pour le catalogue PDF.
   Règles automatiques (aucune action nécessaire quand on ajoute un produit) :
   1. Les produits SANS fiche dont le nom est identique une fois retirées les puissances
      (« Projecteur SMD 30W blanc », « Projecteur SMD 100W blanc (modèle 2) ») forment une seule famille.
   2. Les produits AVEC fiche ne sont regroupés que si leurs fiches ont le même sous-titre (même gamme),
      ou s'ils sont listés ci-dessous.
   3. Un produit sans fiche rejoint la famille à fiches qui a le même nom de base.
   Ci-dessous : familles imposées (regex sur le nom exact du produit, dans le même groupe). */
module.exports = [
  {title:"Batteries solaires GEL 12V", re:/^Batterie (solaire )?GEL 12V/},
  {title:"Luminaires LED SMD noirs", re:/^Luminaire LED SMD \d+W noir/},
  {title:"Luminaires LED COB", re:/^Luminaire LED COB \d+W$/},
  {title:"Câbles solaires", re:/^Câble solaire/},
  {title:"Connecteurs MC4", re:/^Connecteur MC4/},
  {title:"Fusibles et porte-fusibles DC", re:/^(Fusible DC|Porte-fusible)/},
  {title:"Parafoudres DC", re:/^Parafoudre DC/},
  {title:"Disjoncteurs DC modulaires", re:/^Disjoncteur DC (1P|2P|2P double|4P 25A)$/},
  {title:"Interrupteurs-sectionneurs DC", re:/^(Interrupteur-sectionneur DC|Sectionneur DC)/},
  {title:"Protecteurs de tension", re:/^Protecteur de tension/},
  {title:"Compteurs d'énergie rail DIN", re:/^Compteur d'énergie rail DIN/},
  {title:"Hublots LED 20W", re:/^Hublot LED 20W/},
  {title:"Diffuseurs LED étanches", re:/^Diffuseur LED étanche/},
  {title:"Appliques solaires caméra", re:/^Applique solaire caméra/},
  {title:"Balises solaires de jardin RGB", re:/^Balise solaire de jardin/},
  {title:"Détecteurs de mouvement", re:/^Détecteur de mouvement/},
  {title:"Crosses de poteau", re:/^Crosse/},
  {title:"Lampes sodium", re:/^Lampe sodium/},
  {title:"Lampes LED E14", re:/^Lampe LED (flamme )?E14/}
];
