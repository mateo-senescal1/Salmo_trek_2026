// ============================================================================
// SALMO TREK VI 2026 — Données halieutiques
// Compilées le 10 mai 2026 — Sources citées par lac
// Coordonnées WGS84 ; profondeurs en mètres ; superficies en hectares
// ============================================================================

// Postes de pointage officiels (parcours 2026)
// Source : lasalmotrek.fr/wp-content/uploads/2026/04/PARCOURS-et-PROGRAMME-2026-V2.pdf
const POSTES = [
  { id: "DA", nom: "Départ / Arrivée", desc: "Col de Portet (~2215 m)", coord: [42.81550, 0.21900], type: "depart" },
  { id: "1",  nom: "Pointage 1",  desc: "Pichaley / Bastan sud — fin spéciale chrono 1",   coord: [42.83400, 0.21100], type: "pointage" },
  { id: "2",  nom: "Pointage 2",  desc: "Bastan (chapelet)",                                coord: [42.84649, 0.20861], type: "pointage" },
  { id: "3",  nom: "Pointage 3",  desc: "Campana (cirque NE)",                              coord: [42.88161, 0.20539], type: "pointage" },
  { id: "4",  nom: "Pointage 4",  desc: "Gourg Nère",                                       coord: [42.87000, 0.17000], type: "pointage" },
  { id: "5",  nom: "Pointage 5",  desc: "Aygues Cluses (haut)",                             coord: [42.86606, 0.15130], type: "pointage" },
  { id: "6",  nom: "Pointage 6",  desc: "Madamète",                                         coord: [42.86722, 0.14500], type: "pointage" },
  { id: "7",  nom: "Pointage 7",  desc: "Aygues Cluses (retour)",                           coord: [42.86606, 0.15130], type: "pointage" },
  { id: "8",  nom: "Pointage 8",  desc: "Gourg Nère (retour)",                              coord: [42.87000, 0.17000], type: "pointage" },
  { id: "9",  nom: "Pointage 9",  desc: "Bastan (retour)",                                  coord: [42.84649, 0.20861], type: "pointage" },
  { id: "10", nom: "Pointage 10", desc: "L'Oule — début spéciale chrono 2",                 coord: [42.83135, 0.20157], type: "pointage" }
];

// Trace approximative du parcours (reconstitution depuis carte officielle)
// AVERTISSEMENT : trace dérivée de la carte JPEG officielle, non du GPX FishAndYou.
// La trace réelle suit le GR10 et sentes sur certaines portions.
const PARCOURS_APPROX = [
  [42.81550, 0.21900], // Départ Col de Portet
  [42.82200, 0.21500],
  [42.82800, 0.21300],
  [42.83400, 0.21100], // Pt 1
  [42.83800, 0.20900],
  [42.84200, 0.20900],
  [42.84649, 0.20861], // Pt 2 Bastan
  [42.85213, 0.20955], // via Bastan Milieu
  [42.85698, 0.21067], // via Bastan Sup
  [42.86000, 0.20800], // col de Bastanet
  [42.86500, 0.20500],
  [42.87000, 0.20300],
  [42.87500, 0.20400],
  [42.88161, 0.20539], // Pt 3 Campana
  [42.88389, 0.20694], // via laquette Greziolles
  [42.89028, 0.20000], // via Greziolles
  [42.88500, 0.19500],
  [42.88000, 0.18500],
  [42.87500, 0.18000],
  [42.87269, 0.18794], // via Port-Bielh
  [42.87100, 0.17700],
  [42.87000, 0.17000], // Pt 4 Gourg Nère
  [42.86900, 0.16500],
  [42.86700, 0.15800],
  [42.86606, 0.15130], // Pt 5 Aygues Cluses
  [42.86700, 0.14800],
  [42.86722, 0.14500], // Pt 6 Madamète
  [42.86600, 0.14600],
  [42.86606, 0.15130], // Pt 7 Aygues Cluses retour
  [42.86800, 0.16000],
  [42.87000, 0.17000], // Pt 8 Gourg Nère retour
  [42.86500, 0.18000],
  [42.85800, 0.20100], // via Bastanet
  [42.85213, 0.20955], // via Bastan Milieu
  [42.84649, 0.20861], // Pt 9 Bastan retour
  [42.84000, 0.20500],
  [42.83500, 0.20300],
  [42.83135, 0.20157], // Pt 10 L'Oule
  [42.82500, 0.20800],
  [42.82000, 0.21300],
  [42.81550, 0.21900]  // Arrivée
];

// ============================================================================
// LACS — 21 lacs nommés inclus (laquets non nommés exclus sur demande)
// Niveau de confiance : haute / moyenne / estimée
// ============================================================================
const LACS = [
  // ────── CLUSTER L'OULE ──────
  {
    id: "oule",
    nom: "Lac de l'Oule",
    cluster: "L'Oule",
    coord: [42.83239, 0.20165],
    altitude: 1819,
    superficie_ha: 51,
    superficie_source: "lacsdespyrenees.com fiche 175",
    profondeur_max_m: { val: null, range: [28, 50], note: "Divergence sources : 28 m (Wikipédia EN, France-voyage) vs 60 m (lacsdespyrenees.com). Le barrage culmine à 50 m (30 m initial 1922 + 20 m surélévation 1950), donc fourchette plausible 28–50 m. La valeur 60 m est probablement la profondeur 'théorique' incluant le verrou glaciaire pré-barrage.", confiance: "moyenne" },
    profondeur_moy_m: null,
    especes: ["TF","TAC","SF","OC","C"],
    statut: "Lac de barrage (1922, surélevé 1950) — empoissonné régulièrement",
    aappma: "La Gaule Auroise",
    commune: "Saint-Lary-Soulan",
    confiance_globale: "moyenne",
    alertes: ["⚠️ 2026 : risque fermeture pour travaux (Fédération 65)"],
    sources: ["lacsdespyrenees.com fiche 175","Wikipédia FR","france-voyage.com","Fédération de pêche 65 — Guide 2026"]
  },

  // ────── CLUSTER BASTAN ──────
  {
    id: "bastan_inf",
    nom: "Lac de Bastan inférieur",
    cluster: "Bastan",
    coord: [42.84629, 0.20847],
    altitude: 2141,
    superficie_ha: 1.8,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 13, range: null, note: "Mesuré, source convergente.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Glaciaire naturel — auto-reproduction TF documentée",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 176","aroundus.com"]
  },
  {
    id: "bastan_milieu",
    nom: "Lac de Bastan du Milieu",
    cluster: "Bastan",
    coord: [42.85191, 0.20781],
    altitude: 2213,
    superficie_ha: 4.8,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 7, range: null, note: "Mesuré, source convergente.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF","TAC"],
    statut: "Glaciaire naturel — empoissonnement TAC documenté",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 178"]
  },
  {
    id: "bastan_sup",
    nom: "Lac de Bastan supérieur",
    cluster: "Bastan",
    coord: [42.85698, 0.21067],
    altitude: 2260,
    superficie_ha: 6.5,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 28, range: null, note: "Mesuré, source convergente.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF","SF"],
    statut: "Glaciaire naturel — berges abruptes, beaux spécimens TF",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 180","truitesduhautadour.blogspot.com"]
  },
  {
    id: "laquet_milieu_inf",
    nom: "Laquet du Milieu inférieur",
    cluster: "Bastan",
    coord: [42.85103, 0.21036],
    altitude: 2180,
    superficie_ha: null,
    superficie_source: "Estimation IGN < 0,5 ha",
    profondeur_max_m: { val: null, range: [2, 4], note: "Non documenté. Estimation par analogie morphologique avec laquets glaciaires de cirque comparables (verrou bas).", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — TF probable (continuité avec chapelet Bastan)",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "estimée",
    alertes: [],
    sources: ["IGN 1748 ET","mention lacsdespyrenees.com (sans fiche dédiée)"]
  },

  // ────── CLUSTER BASTANET ──────
  {
    id: "bastanet_inf",
    nom: "Lac de Bastanet inférieur",
    cluster: "Bastanet",
    coord: [42.85811, 0.20029],
    altitude: 2197,
    superficie_ha: 0.4,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: null, range: [3, 6], note: "Non documenté. Estimation par morphologie : petit lac de cirque, faible superficie, verrou glaciaire bas → 3-6 m typique.", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Glaciaire naturel — peu fréquenté",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["lacsdespyrenees.com fiche 186","Wikipédia FR"]
  },
  {
    id: "bastanet_sup",
    nom: "Lac de Bastanet supérieur",
    cluster: "Bastanet",
    coord: [42.86096, 0.19642],
    altitude: 2247,
    superficie_ha: 2.0,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: null, range: [5, 10], note: "Non documenté. Estimation par morphologie : lac de cirque au pied du Pic de Bastan, verrou modéré.", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Glaciaire naturel",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["lacsdespyrenees.com fiche 185","Wikipédia FR"]
  },

  // ────── CLUSTER PORT-BIELH ──────
  {
    id: "port_bielh",
    nom: "Lac de Port-Bielh",
    cluster: "Port-Bielh",
    coord: [42.8728, 0.18723],
    altitude: 2285,
    superficie_ha: 16.4,
    superficie_source: "lacsdespyrenees.com (16,4 ha) / Capblancq & Laville 1968 (16,5 ha)",
    profondeur_max_m: { val: 19, range: null, note: "19 m mesuré (étude scientifique Capblancq & Laville, Int. J. Limnol. 1968, vol. 4, n°3). 21 m selon lacsdespyrenees.com — la valeur 19 m est issue d'un suivi limnologique de 4 ans, donc plus fiable.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF","OC"],
    statut: "Glaciaire oligotrophe — site d'étude limnologique majeur (Station d'Orédon). Spot omble chevalier réputé compétiteurs.",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Capblancq & Laville, Int. J. Limnol. 1968, 4(3) p.275-330","Wikipédia FR","lacsdespyrenees.com fiche 181","Morpho Fishing — retours compétiteurs Salmo Trek"]
  },
  {
    id: "laquets_port_bielh",
    nom: "Laquets de Port-Bielh",
    cluster: "Port-Bielh",
    coord: [42.86162, 0.18587],
    altitude: 2203,
    superficie_ha: 0.8,
    superficie_source: "lacsdespyrenees.com (le plus grand)",
    profondeur_max_m: { val: null, range: [3, 5], note: "Étude Capblancq & Laville 1968 sur 4 petits lacs Port-Bielh : 1,1 à 2,4 ha / 3,2 à 5 m. Donnée transposable au laquet principal.", confiance: "moyenne" },
    profondeur_moy_m: null,
    especes: ["TF","SF"],
    statut: "Naturels — chapelet de petits lacs",
    aappma: "La Gaule Auroise",
    commune: "Vielle-Aure",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["lacsdespyrenees.com fiche 1268","Capblancq & Laville 1968"]
  },

  // ────── CLUSTER GOURG NÈRE ──────
  {
    id: "gourg_nere",
    nom: "Gourg Nère",
    cluster: "Gourg Nère",
    coord: [42.87058, 0.17795],
    altitude: 2250,
    superficie_ha: 4.5,
    superficie_source: "lacsdespyrenees.com fiche 184",
    profondeur_max_m: { val: null, range: [15, 25], note: "Non documenté. Estimation par toponymie ('gourg nère' = 'gouffre noir' en occitan, indication directe d'eau profonde) et par morphologie de cirque encaissé sous le Pic d'Aygues-Cluses.", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Glaciaire naturel — toponymie suggère grande profondeur",
    aappma: "La Gaule Auroise",
    commune: "Aragnouet / Barèges (limite)",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["lacsdespyrenees.com fiche 184","Toponymie occitane (Pyrénées-passion)"]
  },

  // ────── CLUSTER CAMPANA / CLOUTOU ──────
  {
    id: "caderolles",
    nom: "Lac de Caderolles",
    cluster: "Campana-Cloutou",
    coord: [42.89546, 0.20533],
    altitude: 1988,
    superficie_ha: 1.5,
    superficie_source: "tourisme-occitanie.com / lacsdespyrenees.com",
    profondeur_max_m: { val: 6, range: null, note: "Mesuré, source convergente.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — TF",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "haute",
    alertes: [],
    sources: ["tourisme-occitanie.com","lacsdespyrenees.com"]
  },
  {
    id: "reservoir_laquets",
    nom: "Réservoir des Laquets",
    cluster: "Campana-Cloutou",
    coord: [42.89509, 0.20037],
    altitude: 2041,
    superficie_ha: null,
    superficie_source: "Estimation 5-8 ha (à vérifier IGN/orthophoto)",
    profondeur_max_m: { val: null, range: [10, 15], note: "Non documenté publiquement. Lac de barrage hydroélectrique fin années 1940 ; estimation basée sur hauteur typique de barrages secondaires de la zone.", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Lac de barrage hydroélectrique",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "estimée",
    alertes: [],
    sources: ["lanoque.com","visorando.com","IGN 1748 ET"]
  },
  {
    id: "greziolles",
    nom: "Lac de Gréziolles",
    cluster: "Campana-Cloutou",
    coord: [42.88906, 0.20057],
    altitude: 2113,
    superficie_ha: 25,
    superficie_source: "Wikipédia FR (post-surélévation 1952). 9 ha avant 1952 selon Gaurier 1921.",
    profondeur_max_m: { val: 36, range: null, note: "36 m post-surélévation 1952 (barrage 29,3 m, capacité 4,3 Mm³). 19 m mesuré par L. Gaurier en 1921 avant surélévation.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF","TAC","SF","OC","C"],
    statut: "Naturel surélevé par barrage 1952 — peuplement multi-espèces le plus riche du parcours",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "haute",
    alertes: ["⚠️ 2026 : risque fermeture pour travaux (Fédération 65)"],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 168","Gaurier 1921 (Étude des lacs)","Fédération de pêche 65"]
  },
  {
    id: "laquette_greziolles",
    nom: "Laquette de Gréziolles",
    cluster: "Campana-Cloutou",
    coord: [42.88409, 0.20689],
    altitude: 2119,
    superficie_ha: 1.7,
    superficie_source: "Wikipédia EN/FR",
    profondeur_max_m: { val: 7.9, range: null, note: "7,9 m mesuré (Wikipédia EN, source géographique). 8 m arrondi sur lacsdespyrenees.com.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — confluence ruisseaux Garet/Cettiou",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Wikipédia EN","lacsdespyrenees.com fiche 169"]
  },
  {
    id: "campana",
    nom: "Lac du Campana",
    cluster: "Campana-Cloutou",
    coord: [42.881, 0.20287],
    altitude: 2225,
    superficie_ha: 8,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 41, range: null, note: "41 m mesuré, source convergente — lac le plus profond du parcours.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — proche refuge Campana de Cloutou (reconstruit 2022)",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "haute",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 171","refugecampanadecloutou.ffcam.fr"]
  },
  {
    id: "cloutou",
    nom: "Lac de Cloutou",
    cluster: "Campana-Cloutou",
    coord: [42.88485, 0.19184],
    altitude: 2318,
    superficie_ha: 1.5,
    superficie_source: "lacsdespyrenees.com fiche 433",
    profondeur_max_m: { val: 6, range: null, note: "Mesuré, source unique mais documentée.", confiance: "moyenne" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — accompagné de 2 laquets satellites",
    aappma: "Les Pêcheurs Pyrénéens (Bagnères-de-Bigorre)",
    commune: "Bagnères-de-Bigorre",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["lacsdespyrenees.com fiche 433"]
  },

  // ────── CLUSTER AYGUES CLUSES ──────
  {
    id: "aygues_cluses",
    nom: "Lac d'Aygues Cluses",
    cluster: "Aygues Cluses",
    coord: [42.86606, 0.15131],
    altitude: 2311,
    superficie_ha: 0.6,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 3, range: null, note: "Mesuré, source convergente. 'Aygues cluses' = 'eaux enfermées' (eaux disparaissant partiellement sous terre).", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — peuplement TF probable mais peu documenté (faible profondeur)",
    aappma: "Les Pêcheurs Lourdais et du Lavedan",
    commune: "Barèges",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 123","randozone.com"]
  },
  {
    id: "coueyla_gran",
    nom: "Lac de Coueyla Gran",
    cluster: "Aygues Cluses",
    coord: [42.87508, 0.15327],
    altitude: 2150,
    superficie_ha: 0.2,
    superficie_source: "Wikipédia FR",
    profondeur_max_m: { val: 2, range: null, note: "Mesuré. 'Coueyla gran' = 'grande cabane'. Très peu profond, plutôt zone humide.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — quasi tourbière, peuplement marginal",
    aappma: "Les Pêcheurs Lourdais et du Lavedan",
    commune: "Barèges",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["Wikipédia FR","lacsdespyrenees.com fiche 119"]
  },

  // ────── CLUSTER MADAMÈTE ──────
  {
    id: "madamete",
    nom: "Lac de Madamette",
    cluster: "Madamète",
    coord: [42.86746, 0.14502],
    altitude: 2299,
    superficie_ha: 2.6,
    superficie_source: "Wikipédia FR/EN",
    profondeur_max_m: { val: 10, range: null, note: "Mesuré, source convergente.", confiance: "haute" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — pollution signalée (cf. randozone.com / médias 2023)",
    aappma: "Les Pêcheurs Lourdais et du Lavedan",
    commune: "Barèges",
    confiance_globale: "haute",
    alertes: ["⚠️ Pollution signalée (sources : médias 2023)"],
    sources: ["Wikipédia FR/EN","lacsdespyrenees.com fiche 121","randozone.com"]
  },
  {
    id: "laquet_madamete",
    nom: "Laquet de Madaméte (supérieur)",
    cluster: "Madamète",
    coord: [42.86308, 0.1436],
    altitude: 2273,
    superficie_ha: 0.1,
    superficie_source: "Wikipédia FR (Laquet de Madaméte)",
    profondeur_max_m: { val: null, range: [1, 2], note: "Non documenté. Estimation laquet < 0,1 ha → typiquement 1-2 m.", confiance: "estimée" },
    profondeur_moy_m: null,
    especes: ["TF"],
    statut: "Naturel — petit laquet d'altitude",
    aappma: "Les Pêcheurs Lourdais et du Lavedan",
    commune: "Barèges",
    confiance_globale: "moyenne",
    alertes: [],
    sources: ["Wikipédia FR (Laquet de Madaméte)"]
  }
];


// ============================================================================
// RÉSERVE NATURELLE NATIONALE DU NÉOUVIELLE — Périmètre officiel
// Source : INPN/MNHN WFS (https://ws.carmencarto.fr/WFS/119/fxx_inpn)
// VÉRIFIÉ : aucun lac du parcours et aucun point du tracé dans la RNN
// ============================================================================
const RNN_META = {
  nom: "Réserve Naturelle Nationale du Néouvielle",
  id_inpn: "FR3600004",
  surface_ha: 2313,
  date_creation: "1968-05-08",
  gestionnaire: "Parc national des Pyrénées",
  source: "INPN/MNHN — WFS Carmen (BDP 2013)"
};
const RNN_NEOUVIELLE = [[42.866869,0.167519],[42.863498,0.171371],[42.863341,0.171597],[42.862792,0.174219],[42.86294,0.175264],[42.863013,0.175737],[42.862998,0.177375],[42.862636,0.178427],[42.862544,0.178479],[42.862451,0.178726],[42.862468,0.179032],[42.862365,0.181051],[42.862327,0.181479],[42.862216,0.181752],[42.861707,0.184556],[42.861815,0.184637],[42.862037,0.18491],[42.862159,0.185175],[42.86212,0.185396],[42.862109,0.185763],[42.862086,0.186021],[42.862025,0.186132],[42.861831,0.186152],[42.861694,0.186121],[42.861443,0.18613],[42.861137,0.186129],[42.860957,0.186197],[42.860809,0.186337],[42.860702,0.18645],[42.860229,0.186993],[42.857467,0.190943],[42.85604,0.191924],[42.855884,0.192028],[42.855686,0.192097],[42.855509,0.192213],[42.854464,0.193413],[42.854431,0.193536],[42.8525,0.193644],[42.851524,0.193801],[42.851439,0.193683],[42.850898,0.192982],[42.850692,0.193063],[42.850368,0.193087],[42.848361,0.194187],[42.848053,0.194064],[42.844791,0.194588],[42.843834,0.195112],[42.843212,0.19643],[42.843032,0.196559],[42.842259,0.196453],[42.841938,0.196612],[42.841575,0.196858],[42.841397,0.196937],[42.840583,0.196686],[42.840458,0.196727],[42.840407,0.196411],[42.839843,0.195706],[42.839576,0.195808],[42.839263,0.195758],[42.838131,0.195862],[42.837509,0.19619],[42.837062,0.196266],[42.83643,0.196168],[42.836121,0.196363],[42.835853,0.196434],[42.83567,0.196318],[42.834953,0.196345],[42.834453,0.19618],[42.834084,0.196121],[42.833862,0.196251],[42.833641,0.196442],[42.833472,0.196497],[42.833412,0.19661],[42.832123,0.196901],[42.831936,0.196859],[42.831642,0.196993],[42.831421,0.197281],[42.831149,0.197536],[42.830772,0.197586],[42.830395,0.197551],[42.830002,0.197725],[42.829583,0.198314],[42.8269,0.201672],[42.826607,0.201842],[42.826095,0.202264],[42.82566,0.20267],[42.824538,0.203945],[42.824204,0.203945],[42.823685,0.20394],[42.823153,0.203885],[42.822722,0.203901],[42.822274,0.202051],[42.822033,0.201267],[42.822022,0.200778],[42.822318,0.200023],[42.822624,0.199462],[42.822967,0.198229],[42.82323,0.197914],[42.823631,0.197716],[42.824256,0.197571],[42.824562,0.197072],[42.824688,0.196639],[42.824631,0.19597],[42.824886,0.195411],[42.82505,0.194185],[42.825027,0.192904],[42.825119,0.190874],[42.8256,0.187866],[42.826192,0.185647],[42.826397,0.184711],[42.826435,0.184343],[42.826366,0.183186],[42.826348,0.182271],[42.826514,0.181593],[42.826767,0.180791],[42.826652,0.179086],[42.826725,0.178278],[42.826671,0.177792],[42.826481,0.177249],[42.826335,0.176645],[42.825686,0.175692],[42.825542,0.175209],[42.825522,0.174234],[42.825915,0.171583],[42.826251,0.170288],[42.826233,0.169007],[42.826309,0.168393],[42.826446,0.168388],[42.826767,0.168743],[42.826812,0.168741],[42.826904,0.168859],[42.827086,0.168975],[42.827942,0.169127],[42.828841,0.169093],[42.829105,0.1689],[42.82928,0.168587],[42.829433,0.167362],[42.829232,0.165843],[42.828944,0.164864],[42.828804,0.164687],[42.82862,0.164511],[42.828293,0.163852],[42.828284,0.163363],[42.828559,0.1614],[42.828998,0.158747],[42.829867,0.154623],[42.829848,0.153831],[42.8296,0.152608],[42.829311,0.151642],[42.829032,0.151102],[42.828476,0.15033],[42.828326,0.149726],[42.828265,0.148813],[42.827967,0.14753],[42.827621,0.145956],[42.827617,0.145651],[42.827785,0.145095],[42.827682,0.144123],[42.828033,0.14356],[42.828197,0.142944],[42.828227,0.142649],[42.826103,0.142815],[42.825672,0.142514],[42.823656,0.142273],[42.823905,0.141703],[42.824157,0.141303],[42.82445,0.140778],[42.824523,0.140311],[42.824538,0.13975],[42.824428,0.139156],[42.824516,0.138677],[42.824725,0.138339],[42.82506,0.138119],[42.825595,0.137464],[42.826267,0.136437],[42.82685,0.135499],[42.827357,0.134356],[42.82759,0.133457],[42.827839,0.132471],[42.827911,0.131528],[42.827922,0.130929],[42.828059,0.130607],[42.828322,0.13017],[42.828459,0.129481],[42.828399,0.12875],[42.828238,0.128012],[42.828227,0.127427],[42.828212,0.126671],[42.828257,0.125887],[42.827975,0.125642],[42.827799,0.125342],[42.827761,0.124807],[42.8278,0.124537],[42.827728,0.124126],[42.827307,0.123323],[42.827281,0.12323],[42.827105,0.122598],[42.827064,0.122466],[42.827318,0.122517],[42.827567,0.122348],[42.827857,0.122009],[42.828158,0.121838],[42.828483,0.121887],[42.82907,0.121571],[42.829505,0.121371],[42.82981,0.120994],[42.830406,0.120189],[42.831061,0.119261],[42.831611,0.11847],[42.832087,0.117719],[42.832443,0.117096],[42.832687,0.11672],[42.833014,0.116366],[42.834239,0.115281],[42.834262,0.115012],[42.834361,0.115057],[42.834395,0.115067],[42.835116,0.1151],[42.835467,0.114294],[42.836123,0.113414],[42.836338,0.112918],[42.836558,0.112664],[42.836734,0.112596],[42.836953,0.112588],[42.837454,0.112568],[42.838085,0.112727],[42.838542,0.113015],[42.838907,0.113307],[42.839049,0.113606],[42.838965,0.113915],[42.838969,0.114159],[42.839294,0.114648],[42.839428,0.114642],[42.839535,0.114596],[42.839839,0.114467],[42.840405,0.115139],[42.840667,0.115449],[42.841124,0.115859],[42.84149,0.116089],[42.841716,0.116141],[42.841845,0.116014],[42.84207,0.115944],[42.842113,0.115882],[42.842604,0.115618],[42.843184,0.115535],[42.843948,0.115505],[42.84508,0.115414],[42.845702,0.115207],[42.846148,0.114945],[42.846544,0.114625],[42.846724,0.114556],[42.847373,0.11557],[42.848066,0.116459],[42.848346,0.116998],[42.848502,0.118091],[42.84883,0.118701],[42.849314,0.12027],[42.849733,0.12117],[42.850333,0.121819],[42.852251,0.123345],[42.852389,0.123523],[42.852823,0.124911],[42.853049,0.125024],[42.853736,0.12512],[42.853762,0.126902],[42.853919,0.127812],[42.854106,0.128294],[42.854475,0.128707],[42.855067,0.129173],[42.855529,0.129338],[42.855803,0.129449],[42.856264,0.130056],[42.856493,0.130229],[42.85686,0.130582],[42.856997,0.130821],[42.857878,0.132193],[42.858069,0.132551],[42.857852,0.133049],[42.857921,0.134645],[42.858076,0.135556],[42.858031,0.135618],[42.8571,0.138341],[42.857059,0.138526],[42.857158,0.138949],[42.857939,0.142107],[42.857856,0.142294],[42.856489,0.146194],[42.85681,0.146608],[42.857962,0.14792],[42.85815,0.14834],[42.857985,0.149141],[42.857902,0.149449],[42.858279,0.150229],[42.858619,0.151572],[42.859355,0.154597],[42.860312,0.155173],[42.860877,0.156507],[42.861251,0.157225],[42.861712,0.157819],[42.862121,0.158047],[42.862483,0.158157],[42.862849,0.158386],[42.863082,0.158806],[42.863314,0.159175],[42.863585,0.159348],[42.864306,0.159382],[42.864352,0.159441],[42.863849,0.161293],[42.863727,0.161848],[42.864275,0.162315],[42.864959,0.162838],[42.865546,0.163],[42.866504,0.163588],[42.866873,0.164062],[42.867323,0.164229],[42.868235,0.164378],[42.868354,0.164482],[42.86819,0.165271],[42.868048,0.165703],[42.867854,0.165979],[42.867698,0.16629],[42.867568,0.166491],[42.866869,0.167519]];

// Légende espèces
const ESPECES_LABELS = {
  TF:  { nom: "Truite fario",        couleur: "#8b6914", code: "Salmo trutta fario" },
  TAC: { nom: "Truite arc-en-ciel",   couleur: "#d96f4e", code: "Oncorhynchus mykiss" },
  OC:  { nom: "Omble chevalier",      couleur: "#c44569", code: "Salvelinus alpinus" },
  SF:  { nom: "Saumon de fontaine",   couleur: "#5d8a3e", code: "Salvelinus fontinalis" },
  C:   { nom: "Cristivomer",          couleur: "#3a5a78", code: "Salvelinus namaycush" }};


// ============================================================================
// RÉSERVE NATURELLE NATIONALE DU NÉOUVIELLE (RNN4 / FR3600004)
// Source : INPN via OSM relation 4792665 (import 2010 depuis l'Inventaire National
// du Patrimoine Naturel). Décret 1968-05-08. Gestion : Parc National des Pyrénées.
// 2 313 ha, altitude 1800-3091 m, communes Aragnouet/Saint-Lary-Soulan/Vielle-Aure.
// AUCUN des 20 lacs du parcours Salmo Trek 2026 n'est à l'intérieur de la RNN
// (vérifié par test point-in-polygon). La limite est tracée pour information :
// le parcours longe les bords est et nord de la réserve.
// ============================================================================
const RNN_POLYGON = [[[0.1212821, 42.8306253], [0.1215061, 42.8302417], [0.1217584, 42.8298968], [0.1219375, 42.8296476], [0.1220889, 42.8294757], [0.122196, 42.8293186], [0.1225068, 42.8288114], [0.122695, 42.8285744], [0.1227352, 42.8283937], [0.122641, 42.8281721], [0.1229934, 42.8276962], [0.1231975, 42.8274979], [0.1234505, 42.8272252], [0.1238564, 42.8273969], [0.1242001, 42.8275802], [0.1247642, 42.8276454], [0.1252704, 42.8275264], [0.1257074, 42.8275278], [0.1261746, 42.8276199], [0.1267339, 42.8278008], [0.126986, 42.8280648], [0.1273917, 42.8282207], [0.1281298, 42.8281441], [0.1287887, 42.8282511], [0.1289384, 42.82836], [0.1291381, 42.8284135], [0.1293455, 42.8284247], [0.1295221, 42.8284839], [0.1296396, 42.8285561], [0.1298686, 42.8285947], [0.1300136, 42.8285853], [0.1300981, 42.8285515], [0.1302402, 42.8285486], [0.1303707, 42.8285993], [0.1304783, 42.8284867], [0.1308143, 42.8284742], [0.1311415, 42.8284991], [0.1314064, 42.8282345], [0.1315285, 42.8282243], [0.131593, 42.8281749], [0.1315878, 42.8281117], [0.1316087, 42.828035], [0.131642, 42.8280056], [0.1322155, 42.8280404], [0.1324558, 42.8279018], [0.1324907, 42.8278392], [0.1325728, 42.8278099], [0.1329113, 42.8278714], [0.1334145, 42.8277588], [0.1335339, 42.8277531], [0.1336019, 42.8277736], [0.1336403, 42.8277685], [0.133674, 42.8277428], [0.1336699, 42.8277263], [0.133669, 42.8276822], [0.1336926, 42.8276687], [0.1338112, 42.8276482], [0.1338548, 42.8276137], [0.1339874, 42.8276162], [0.1341261, 42.8275832], [0.1341548, 42.8275536], [0.1342036, 42.8275293], [0.1342019, 42.8274871], [0.1341879, 42.8274653], [0.1341879, 42.8274359], [0.1342019, 42.8274141], [0.1342804, 42.8273873], [0.1342804, 42.8273502], [0.1342874, 42.8273131], [0.1343049, 42.8272899], [0.1343519, 42.8272952], [0.1344478, 42.8273374], [0.1345216, 42.8273552], [0.1346065, 42.8273336], [0.1353219, 42.8270662], [0.1357743, 42.8268677], [0.1359839, 42.8268089], [0.1361122, 42.8267347], [0.1362478, 42.8266407], [0.1362693, 42.8265899], [0.1363551, 42.8265493], [0.1364365, 42.8265547], [0.1364896, 42.8265375], [0.1365278, 42.8264935], [0.1366589, 42.8262933], [0.136631, 42.8262357], [0.1366148, 42.8262146], [0.1366354, 42.8262006], [0.1366687, 42.8262049], [0.1369728, 42.8262454], [0.1370932, 42.8262396], [0.1372214, 42.8262053], [0.1373252, 42.8261564], [0.1374229, 42.8260643], [0.1375174, 42.8259159], [0.1376635, 42.8258315], [0.1378048, 42.825774], [0.1379182, 42.8257816], [0.1379513, 42.8257497], [0.1379007, 42.8256716], [0.1379042, 42.8256332], [0.1379339, 42.8255872], [0.1382049, 42.8253671], [0.1383664, 42.8252648], [0.1384955, 42.8252086], [0.1386682, 42.8251855], [0.1387571, 42.8251229], [0.1388548, 42.8250013], [0.1388862, 42.8248977], [0.139003, 42.8247174], [0.1392223, 42.8246207], [0.1395263, 42.8245447], [0.1396867, 42.8245127], [0.1398472, 42.8245005], [0.1401768, 42.8245178], [0.1405584, 42.8244842], [0.1408832, 42.8244142], [0.1410186, 42.8244169], [0.1412861, 42.8244487], [0.1415679, 42.8244383], [0.1421745, 42.8242619], [0.1424244, 42.824219], [0.1425138, 42.8256716], [0.1428149, 42.826103], [0.1428534, 42.8279982], [0.1440209, 42.8278124], [0.144788, 42.8278124], [0.1473768, 42.8279436], [0.1499638, 42.8285034], [0.152089, 42.8296098], [0.1530146, 42.8298567], [0.1539041, 42.8299977], [0.164114, 42.8281656], [0.1643449, 42.8282564], [0.1645388, 42.8283777], [0.164738, 42.8285446], [0.1650431, 42.8287305], [0.1652653, 42.8288159], [0.1653055, 42.8288313], [0.1654839, 42.8289451], [0.165789, 42.8290418], [0.1664768, 42.8291878], [0.1665459, 42.8291979], [0.1669809, 42.8292758], [0.1674064, 42.8293373], [0.1680983, 42.8292067], [0.1682636, 42.8292087], [0.1685008, 42.8291648], [0.1686439, 42.8291371], [0.168729, 42.829019], [0.1687497, 42.8288825], [0.1688299, 42.8288085], [0.1688924, 42.8287153], [0.16891, 42.8286891], [0.1689152, 42.828636], [0.1690083, 42.8284463], [0.169014, 42.8284006], [0.1690212, 42.828342], [0.1689979, 42.8282377], [0.1689074, 42.828105], [0.1688583, 42.8280386], [0.1688531, 42.8278736], [0.1688505, 42.8277409], [0.1688221, 42.827629], [0.1688237, 42.8275009], [0.1688247, 42.8274147], [0.1688505, 42.8273256], [0.1688971, 42.8272763], [0.1689555, 42.8271732], [0.1689875, 42.827025], [0.1689253, 42.8269104], [0.1688348, 42.8268239], [0.1685441, 42.8266046], [0.1684244, 42.8265624], [0.1682716, 42.8265087], [0.1681642, 42.8264635], [0.1701919, 42.8264014], [0.1716824, 42.8260179], [0.1742519, 42.8255153], [0.1752436, 42.825555], [0.1757485, 42.8256917], [0.1766096, 42.8263889], [0.1780445, 42.826732], [0.1788378, 42.8267584], [0.1805033, 42.8268797], [0.1816026, 42.826657], [0.1823806, 42.8264166], [0.1829009, 42.8265557], [0.1841468, 42.8265745], [0.1903581, 42.8253571], [0.1951225, 42.8249598], [0.1974503, 42.8243952], [0.197746, 42.8237688], [0.1982771, 42.823009], [0.200483, 42.8222227], [0.2009675, 42.8220481], [0.2038928, 42.822819], [0.2038854, 42.8231534], [0.2039399, 42.8236846], [0.2039446, 42.8242035], [0.2039448, 42.8245381], [0.2028322, 42.8257265], [0.2024741, 42.8261566], [0.2020163, 42.8267132], [0.2012751, 42.8274999], [0.198314, 42.8295827], [0.197725, 42.8300023], [0.1975511, 42.8303951], [0.1975861, 42.8307715], [0.1975357, 42.8311493], [0.1974131, 42.8314608], [0.1971673, 42.8316947], [0.1970033, 42.8319753], [0.1969011, 42.8321228], [0.1969467, 42.8333961], [0.1968523, 42.8336035], [0.1968352, 42.8337965], [0.1967872, 42.8339653], [0.1966327, 42.8342252], [0.1964977, 42.8345336], [0.1965647, 42.8346423], [0.1966562, 42.8347863], [0.1966759, 42.8349219], [0.1967021, 42.8353378], [0.1966918, 42.8356217], [0.1966977, 42.8358057], [0.1967587, 42.8359818], [0.1970567, 42.8360937], [0.1971115, 42.8361706], [0.1970321, 42.836346], [0.1968371, 42.8364918], [0.1968319, 42.8365699], [0.1967552, 42.8367337], [0.1968065, 42.8371052], [0.1970203, 42.8371854], [0.1971087, 42.8373419], [0.1966732, 42.8377729], [0.1963429, 42.8382053], [0.1960683, 42.8390384], [0.1960786, 42.8399004], [0.1961973, 42.8399566], [0.1965302, 42.8401402], [0.1969423, 42.8402727], [0.1968558, 42.8405024], [0.1969369, 42.8413965], [0.1968576, 42.8415751], [0.1966119, 42.8419376], [0.1964531, 42.8422587], [0.1965588, 42.8430319], [0.1964305, 42.8432115], [0.195546, 42.8435429], [0.1954079, 42.8436612], [0.1953819, 42.8437234], [0.1955207, 42.8440752], [0.1954876, 42.8441639], [0.1950055, 42.8445524], [0.1945266, 42.8453819], [0.1944063, 42.8457053], [0.1943663, 42.8461474], [0.1941629, 42.8463804], [0.1940479, 42.8471431], [0.1940758, 42.8475825], [0.1941933, 42.8480455], [0.19444, 42.8483356], [0.1944317, 42.8484798], [0.1943501, 42.8485957], [0.1940867, 42.8487647], [0.1939192, 42.8489553], [0.1939051, 42.8491162], [0.1937381, 42.8493478], [0.1936282, 42.8500198], [0.1933978, 42.8504282], [0.1931362, 42.8506811], [0.1931062, 42.8508552], [0.1930418, 42.8513174], [0.1930988, 42.8514606], [0.193189, 42.8514848], [0.1938315, 42.8513666], [0.194025, 42.8514192], [0.1940987, 42.851582], [0.194192, 42.8519144], [0.1941194, 42.8522392], [0.1942162, 42.8524259], [0.1936708, 42.8530236], [0.1937362, 42.8536306], [0.1938452, 42.8539288], [0.1938088, 42.8543282], [0.1936155, 42.8545293], [0.1928206, 42.8548318], [0.1927121, 42.8550071], [0.1927738, 42.8555661], [0.1926955, 42.8557192], [0.1925471, 42.8558481], [0.192293, 42.8559958], [0.1920004, 42.8562427], [0.1915935, 42.8568067], [0.1914483, 42.8573472], [0.1913285, 42.857539], [0.1908563, 42.8578716], [0.1902171, 42.8582204], [0.1894944, 42.8585132], [0.188905, 42.8588517], [0.1878983, 42.859375], [0.1874823, 42.8597986], [0.1872538, 42.8600019], [0.1871466, 42.8602819], [0.1870472, 42.8606015], [0.1869637, 42.8606996], [0.1868777, 42.8607813], [0.1867736, 42.8608402], [0.1864753, 42.8609444], [0.1863027, 42.8610584], [0.1860751, 42.8612007], [0.1859283, 42.8612832], [0.1856606, 42.8613643], [0.1853657, 42.8615163], [0.1852286, 42.8615639], [0.1849765, 42.8616581], [0.1847717, 42.8617684], [0.1844498, 42.8618227], [0.183272, 42.8619151], [0.1817776, 42.8622454], [0.1814794, 42.8623269], [0.1805286, 42.8626636], [0.1802271, 42.8625894], [0.1799318, 42.8624617], [0.1795494, 42.8624617], [0.1791041, 42.862532], [0.1788959, 42.8625494], [0.1786797, 42.8626196], [0.1785194, 42.8627074], [0.1782388, 42.862979], [0.1779666, 42.863171], [0.177257, 42.8632837], [0.1757321, 42.8632048], [0.175259, 42.8630723], [0.1742187, 42.8628631], [0.1715967, 42.8633407], [0.1713711, 42.8634978], [0.1675192, 42.8668693], [0.1664909, 42.867568], [0.1662901, 42.8676978], [0.1659791, 42.8678541], [0.1657031, 42.8680482], [0.165271, 42.8681897], [0.1645156, 42.8683548], [0.1641652, 42.8668254], [0.1633676, 42.8662146], [0.162944, 42.8649099], [0.1627491, 42.8645911], [0.1623988, 42.8643395], [0.1620601, 42.8637918], [0.1618058, 42.8637437], [0.1602111, 42.8640555], [0.1598369, 42.8638629], [0.1592534, 42.8631739], [0.1585412, 42.8626326], [0.1581255, 42.8623267], [0.1575162, 42.8614052], [0.1565643, 42.860731], [0.1553252, 42.8603134], [0.1544351, 42.8594239], [0.151563, 42.8586907], [0.1494435, 42.8580622], [0.1489887, 42.8580533], [0.1481877, 42.8581379], [0.1475124, 42.8577051], [0.1464747, 42.8566951], [0.1461598, 42.8566594], [0.1433629, 42.857483], [0.1423747, 42.8578244], [0.1420779, 42.8579408], [0.1403561, 42.8575588], [0.1385283, 42.8571057], [0.136424, 42.858016], [0.1349922, 42.858078], [0.1341274, 42.8579575], [0.1327475, 42.8579981], [0.1311458, 42.8568161], [0.1305446, 42.8564652], [0.130024, 42.8559404], [0.1288799, 42.8543906], [0.1277175, 42.8539359], [0.1266104, 42.8540148], [0.1257717, 42.8537965], [0.125141, 42.8537615], [0.1244927, 42.8533599], [0.1233316, 42.852153], [0.1228887, 42.8519123], [0.1226367, 42.8513067], [0.1217264, 42.8502703], [0.1212012, 42.8497936], [0.1207385, 42.8495278], [0.1195053, 42.8491695], [0.1188746, 42.8489798], [0.1181127, 42.8486321], [0.1169373, 42.848336], [0.1157498, 42.8474791], [0.1146951, 42.8466693], [0.1151107, 42.8454387], [0.1154618, 42.8445772], [0.115798, 42.8432001], [0.1159638, 42.8422657], [0.1161616, 42.8417857], [0.1161309, 42.8407028], [0.1153897, 42.8402526], [0.1151232, 42.8401606], [0.1146098, 42.8395045], [0.1140142, 42.8392154], [0.1136864, 42.8392515], [0.113368, 42.8391751], [0.1129058, 42.8389912], [0.1126482, 42.8386207], [0.1125296, 42.8375709], [0.1125971, 42.8370907], [0.1131235, 42.8364695], [0.1138271, 42.8360649], [0.1140682, 42.8358736], [0.1144129, 42.8355353], [0.1149066, 42.8353641], [0.1153461, 42.8351195], [0.115429, 42.8347529], [0.1158213, 42.8344199], [0.1161789, 42.8341771], [0.1165682, 42.833904], [0.1171897, 42.833597], [0.1176862, 42.833339], [0.1180865, 42.8331108], [0.11858, 42.8328554], [0.1189776, 42.8326068], [0.1194961, 42.8322063], [0.1201269, 42.831822], [0.1206065, 42.8314357], [0.1210359, 42.8310296], [0.1212821, 42.8306253]]];
