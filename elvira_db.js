/* ============================================================
   ELVIRA — Base de données scientifique (source unique)
   83 maladies, 13 cultures — ICRISAT / IRAD / FAO
   Mis à jour 2026 — CTO ELVIRA
   ============================================================ */
var ELVIRA_DB = {
  "sorgho": [
    {
      "fr": "Anthracnose du Sorgho",
      "en": "Sorghum Anthracnose",
      "agent": "Colletotrichum sublineolum",
      "symptoms": [
        "taches_brunes",
        "lesions_angulaires",
        "necrose",
        "chancres",
        "defoliation"
      ],
      "prevalence": 0.81,
      "descFr": "L'anthracnose est la maladie foliaire la plus répandue en Afrique de l'Ouest et Centrale (81% des champs enquêtés au Niger en 2022). Elle provoque des lésions rouges à tan circulaires sur les feuilles, les tiges et les panicules.",
      "descEn": "Anthracnose is the most prevalent foliar disease in West and Central Africa (81% of fields surveyed in Niger in 2022). It causes circular red to tan lesions on leaves, stalks and panicles.",
      "advFr": "Variétés résistantes en priorité. Fongicide triazole (tébuconazole) en début de saison. Rotation des cultures. Destruction des résidus après récolte.",
      "advEn": "Prioritise resistant varieties. Triazole fungicide (tebuconazole) at season start. Crop rotation. Destroy crop residues after harvest."
    },
    {
      "fr": "Brûlure des Feuilles",
      "en": "Sorghum Leaf Blight",
      "agent": "Exserohilum turcicum",
      "symptoms": [
        "stries_sombres",
        "taches_brunes",
        "necrose",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.75,
      "descFr": "La brûlure des feuilles est parmi les maladies les plus prévalentes du Sahel (100% des champs au Niger). Elle forme de longues lésions elliptiques gris-vert à brun sur les feuilles du sorgho.",
      "descEn": "Leaf blight is among the most prevalent diseases in the Sahel (100% of fields in Niger). It forms long elliptical grey-green to brown lesions on sorghum leaves.",
      "advFr": "Variétés résistantes. Fongicide strobilurine. Rotation avec légumineuses. Éviter les densités de semis élevées.",
      "advEn": "Resistant varieties. Strobilurin fungicide. Rotation with legumes. Avoid high sowing densities."
    },
    {
      "fr": "Moisissure des Grains",
      "en": "Grain Mold",
      "agent": "Fusarium spp. / Curvularia lunata",
      "symptoms": [
        "moisissure_grain",
        "grain_ride",
        "taches_brunes",
        "brunissement"
      ],
      "prevalence": 0.6,
      "descFr": "La moisissure des grains (18% de sévérité dans les enquêtes) est causée par un complexe de champignons opportunistes. Elle se développe lors de la maturation en conditions humides, réduisant la qualité et la valeur marchande.",
      "descEn": "Grain mold (18% mean severity in surveys) is caused by a complex of opportunistic fungi. It develops during maturation under humid conditions, reducing quality and market value.",
      "advFr": "Récolter dès maturité. Séchage immédiat (< 13% humidité). Variétés à épi ouvert. Fongicide préventif à la floraison.",
      "advEn": "Harvest at maturity. Immediate drying (< 13% moisture). Open-panicle varieties. Preventive fungicide at flowering."
    },
    {
      "fr": "Mildiou du Sorgho",
      "en": "Sorghum Downy Mildew",
      "agent": "Peronosclerospora sorghi",
      "symptoms": [
        "duvet_blanc",
        "jaunissement",
        "fletrissement",
        "croissance_inegale",
        "chlorose_generalisee"
      ],
      "prevalence": 0.55,
      "descFr": "Le mildiou est signalé dans plus de 44 pays. Il provoque une chlorose systémique et un duvet blanc caractéristique sous les feuilles. Les plants infectés restent chétifs et ne produisent généralement pas de grains.",
      "descEn": "Downy mildew is reported in over 44 countries. It causes systemic chlorosis and characteristic white downy growth under leaves. Infected plants remain stunted and generally produce no grain.",
      "advFr": "Traitement obligatoire des semences au métalaxyl. Variétés résistantes certifiées. Détruire immédiatement les plants infectés.",
      "advEn": "Mandatory metalaxyl seed treatment. Certified resistant varieties. Immediately destroy infected plants."
    },
    {
      "fr": "Pourriture Charbonneuse",
      "en": "Charcoal Rot",
      "agent": "Macrophomina phaseolina",
      "symptoms": [
        "decoloration_tige",
        "fletrissement_total",
        "etranglement",
        "mort_plante",
        "malgre_irrigation",
        "fragilite"
      ],
      "prevalence": 0.45,
      "descFr": "La pourriture charbonneuse provoque un effondrement soudain des tiges malgré l'irrigation. La coupe de la tige révèle un noircissement interne avec des sclérotes noirs visibles. Aggravée par le stress hydrique.",
      "descEn": "Charcoal rot causes sudden stalk collapse despite irrigation. Cutting the stalk reveals internal blackening with visible black sclerotia. Worsened by water stress.",
      "advFr": "Rotation des cultures sur 3 ans minimum. Éviter tout stress hydrique en fin de cycle. Traitement des semences au carboxine.",
      "advEn": "Minimum 3-year crop rotation. Avoid any water stress at end of cycle. Carboxin seed treatment."
    },
    {
      "fr": "Ergot du Sorgho",
      "en": "Sorghum Ergot",
      "agent": "Claviceps africana",
      "symptoms": [
        "exsudat_mielat",
        "grain_noir",
        "epi_deformi"
      ],
      "prevalence": 0.3,
      "descFr": "L'ergot du sorgho (Claviceps africana) est documenté au Nord Cameroun depuis le début du XXe siècle. Il produit un exsudat sucré (miellat) puis des sclérotes noirs toxiques à la place des grains. Touche surtout les variétés hybrides mâles-stériles.",
      "descEn": "Sorghum ergot (Claviceps africana) has been documented in North Cameroon since the early 20th century. It produces honeydew then toxic black sclerotia replacing grains. Mainly affects male-sterile hybrid varieties.",
      "advFr": "Semis précoce avant les périodes fraîches. Fongicide préventif à la floraison. Éviter les variétés mâles-stériles sensibles.",
      "advEn": "Early planting before cool periods. Preventive fungicide at flowering. Avoid sensitive male-sterile varieties."
    },
    {
      "fr": "Fusariose du Sorgho",
      "en": "Sorghum Fusarium Stalk Rot",
      "agent": "Fusarium spp. (F. thapsinum / F. proliferatum)",
      "symptoms": [
        "decoloration_tige",
        "etranglement",
        "fletrissement_total",
        "mort_plante",
        "fragilite"
      ],
      "prevalence": 0.48,
      "descFr": "La fusariose du sorgho attaque les racines et la tige, provoquant une pourriture interne brun-rose et un effondrement prématuré. Favorisée par les stress hydriques répétés et les blessures mécaniques, elle réduit les rendements de 20 à 40% dans les zones sahéliennes (ICRISAT 2022).",
      "descEn": "Sorghum fusarium rot attacks roots and stalk, causing internal pink-brown rot and premature collapse. Favoured by water stress and mechanical injury, reduces yields 20–40% in Sahelian zones (ICRISAT 2022).",
      "advFr": "Rotation des cultures 3 ans minimum. Traitement des semences au carboxine ou thirame. Éviter les blessures mécaniques. Variétés résistantes.",
      "advEn": "Minimum 3-year rotation. Carboxin or thiram seed treatment. Avoid mechanical injury. Resistant varieties."
    },
    {
      "fr": "Oïdium du Sorgho (Tête Charbonneuse)",
      "en": "Sorghum Head Smut",
      "agent": "Sphacelotheca reiliana",
      "symptoms": [
        "epi_deformi",
        "grain_noir",
        "moisissure_grain",
        "defoliation"
      ],
      "prevalence": 0.35,
      "descFr": "Sphacelotheca reiliana transforme l'épi en une masse poudreuse noire. Les grains sont totalement remplacés par des spores. Provoque une déformation complète de l'inflorescence et une perte totale sur les épis atteints. Documenté en zone sahélienne par l'ICRISAT.",
      "descEn": "Sphacelotheca reiliana converts the head into a powdery black mass. Grains fully replaced by spores. Complete inflorescence deformation. Total yield loss on affected heads. Documented in Sahelian zone by ICRISAT.",
      "advFr": "Semences certifiées traitées au carboxine. Rotation obligatoire. Destruction des épis avant sporulation. Variétés résistantes ICRISAT.",
      "advEn": "Certified carboxin-treated seeds. Mandatory rotation. Destroy heads before sporulation. ICRISAT-resistant varieties."
    },
    {
      "fr": "Rouille du Sorgho",
      "en": "Sorghum Rust",
      "agent": "Puccinia purpurea",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "taches_rouilles",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.42,
      "descFr": "La rouille du sorgho forme des pustules poudreuses orange-brun sur les deux faces des feuilles. Elle se développe rapidement en conditions humides et fraîches. Pertes de 15–35% selon l'ICRISAT. Favorisée par l'humidité nocturne et les fortes rosées.",
      "descEn": "Sorghum rust forms powdery orange-brown pustules on both leaf surfaces. Develops rapidly in cool, humid conditions. ICRISAT-estimated 15–35% losses. Favoured by night humidity and heavy dew.",
      "advFr": "Variétés résistantes. Fongicide triazole préventif. Semis précoce pour éviter les pics d'humidité.",
      "advEn": "Resistant varieties. Preventive triazole fungicide. Early planting to avoid humidity peaks."
    },
    {
      "fr": "Tache Noire du Sorgho",
      "en": "Sorghum Alternaria Leaf Blight",
      "agent": "Alternaria alternata",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "brunissement",
        "stries_sombres"
      ],
      "prevalence": 0.3,
      "descFr": "L'alternariose du sorgho provoque des taches sombres irrégulières à bords nécrotiques sur les feuilles. Elle se développe en conditions chaudes et humides, réduisant la productivité de 10 à 25%. Souvent associée à d'autres champignons foliaires.",
      "descEn": "Sorghum alternaria blight causes dark irregular spots with necrotic edges on leaves. Develops in warm, humid conditions, reducing productivity 10–25%. Often associated with other foliar fungi.",
      "advFr": "Fongicide mancozèbe ou iprodione. Éviter l'irrigation aspersion en soirée. Rotation cultures.",
      "advEn": "Mancozeb or iprodione fungicide. Avoid evening overhead irrigation. Crop rotation."
    }
  ],
  "mil": [
    {
      "fr": "Mildiou du Mil",
      "en": "Pearl Millet Downy Mildew",
      "agent": "Sclerospora graminicola",
      "symptoms": [
        "duvet_blanc",
        "jaunissement",
        "epi_deformi",
        "croissance_inegale",
        "chlorose_generalisee"
      ],
      "prevalence": 0.7,
      "descFr": "Le mildiou reste la maladie la plus dévastatrice du mil en zone sahélienne. L'épi prend une apparence de touffe de feuilles vertes (green ear) caractéristique. La maladie est systémique — le champignon infecte toute la plante dès la germination.",
      "descEn": "Downy mildew remains the most devastating pearl millet disease in the Sahelian zone. The ear develops characteristic 'green ear' (witches broom) deformation. The disease is systemic — the fungus infects the entire plant from germination.",
      "advFr": "Traitement des semences au métalaxyl (méthode la plus efficace). Variétés résistantes certifiées ICRISAT. Rotation avec sorgho ou légumineuses.",
      "advEn": "Metalaxyl seed treatment (most effective). ICRISAT-certified resistant varieties. Rotation with sorghum or legumes."
    },
    {
      "fr": "Charbon du Mil",
      "en": "Pearl Millet Smut",
      "agent": "Moesziomyces penicillariae",
      "symptoms": [
        "grain_noir",
        "epi_deformi",
        "moisissure_grain"
      ],
      "prevalence": 0.45,
      "descFr": "Le charbon du mil remplace les grains par des masses poudreuses noires. Les spores se dispersent au vent à la récolte et contaminent le sol pour plusieurs années. Perte totale de la récolte sur les épis atteints.",
      "descEn": "Pearl millet smut replaces grains with powdery black spore masses. Spores disperse in the wind at harvest and contaminate the soil for years. Total yield loss on affected heads.",
      "advFr": "Traitement des semences au thirame ou carboxine. Destruction des épis infectés avant sporulation. Ne jamais réutiliser les semences d'un champ infecté.",
      "advEn": "Thiram or carboxin seed treatment. Destroy infected heads before sporulation. Never reuse seeds from an infected field."
    },
    {
      "fr": "Ergot du Mil",
      "en": "Pearl Millet Ergot",
      "agent": "Claviceps fusiformis",
      "symptoms": [
        "exsudat_mielat",
        "grain_noir",
        "epi_deformi"
      ],
      "prevalence": 0.4,
      "descFr": "L'ergot du mil produit d'abord un miellat sucré puis des sclérotes noirs toxiques pour l'homme et le bétail. Très fréquent dans les zones sahéliennes lors des années fraîches et humides.",
      "descEn": "Pearl millet ergot first produces sweet honeydew then toxic black sclerotia poisonous to humans and livestock. Very common in Sahelian zones during cool, wet years.",
      "advFr": "Semences certifiées saines. Semis précoce. Fongicide au thirame à la floraison. Nettoyer le grain des sclérotes avant consommation.",
      "advEn": "Certified healthy seeds. Early planting. Thiram fungicide at flowering. Clean grain of sclerotia before consumption."
    },
    {
      "fr": "Rouille du Mil",
      "en": "Pearl Millet Rust",
      "agent": "Puccinia substriata var. indica",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "defoliation",
        "taches_rouilles"
      ],
      "prevalence": 0.35,
      "descFr": "La rouille forme des pustules orangées sur les feuilles qui évoluent en masses poudreuses brun-rouille. Perte de 10 à 30% de rendement dans les études sahéliennes. Favorisée par l'humidité nocturne.",
      "descEn": "Rust forms orange pustules on leaves that develop into powdery rust-brown masses. 10–30% yield losses in Sahelian studies. Favoured by night-time humidity.",
      "advFr": "Variétés résistantes. Fongicide triazole préventif. Semis précoce pour éviter les pics d'humidité.",
      "advEn": "Resistant varieties. Preventive triazole fungicide. Early planting to avoid humidity peaks."
    },
    {
      "fr": "Fusariose du Mil",
      "en": "Pearl Millet Fusarium Root Rot",
      "agent": "Fusarium spp. (F. moniliforme / F. graminearum)",
      "symptoms": [
        "decoloration_tige",
        "etranglement",
        "fletrissement_total",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.4,
      "descFr": "La fusariose du mil provoque une pourriture brun-rose des racines et de la base de la tige. Les plants s'effondrent malgré l'irrigation en fin de cycle. Aggravée par le stress hydrique et les densités élevées. Documentée en zone sahélienne par l'ICRISAT.",
      "descEn": "Pearl millet fusarium rot causes pink-brown rotting of roots and stalk base. Plants collapse despite irrigation at end of cycle. Worsened by water stress and high densities. Documented in Sahelian zone by ICRISAT.",
      "advFr": "Rotation 3 ans. Traitement carboxine ou thirame. Éviter l'excès d'humidité au semis. Variétés résistantes.",
      "advEn": "3-year rotation. Carboxin or thiram treatment. Avoid excess moisture at sowing. Resistant varieties."
    },
    {
      "fr": "Brûlure des Feuilles du Mil",
      "en": "Pearl Millet Cercospora Leaf Spot",
      "agent": "Cercospora sorghi var. milii",
      "symptoms": [
        "taches_brunes",
        "stries_sombres",
        "defoliation",
        "brunissement",
        "necrose"
      ],
      "prevalence": 0.38,
      "descFr": "Cercospora sorghi var. milii provoque des taches rectangulaires brun-gris à bords sombres sur les feuilles du mil. Réduction de la photosynthèse et défoliation précoce en conditions humides. Signalée en Afrique de l'Ouest et Centrale (ICRISAT).",
      "descEn": "Cercospora sorghi var. milii causes rectangular grey-brown spots with dark borders on pearl millet leaves. Reduces photosynthesis and causes early defoliation in humid conditions. Reported in West and Central Africa (ICRISAT).",
      "advFr": "Fongicide mancozèbe ou chlorothalonil. Semis précoce. Éviter les densités élevées.",
      "advEn": "Mancozeb or chlorothalonil fungicide. Early sowing. Avoid high plant densities."
    },
    {
      "fr": "Sclérotiniose du Mil",
      "en": "Pearl Millet Sclerotinia Wilt",
      "agent": "Sclerotinia sclerotiorum",
      "symptoms": [
        "pourriture_collet",
        "fletrissement_total",
        "mort_plante",
        "pourriture_molle",
        "etranglement"
      ],
      "prevalence": 0.25,
      "descFr": "Sclerotinia sclerotiorum provoque une pourriture blanche molle à la base de la tige avec mycélium blanc cotonneux et sclérotes noirs. Flétrissement rapide et irréversible. Favorisé par les sols lourds et engorgés en début de saison.",
      "descEn": "Sclerotinia sclerotiorum causes soft white rot at stem base with cottony white mycelium and black sclerotia. Rapid, irreversible wilting. Favoured by heavy, waterlogged soils at season start.",
      "advFr": "Drainage impératif. Rotation 3 ans minimum. Biofongicide Trichoderma. Éviter les zones inondables.",
      "advEn": "Essential drainage. Minimum 3-year rotation. Trichoderma biofungicide. Avoid flood-prone areas."
    },
    {
      "fr": "Taches Foliaires du Mil",
      "en": "Pearl Millet Helminthosporium Leaf Blight",
      "agent": "Bipolaris spp. (Helminthosporium spp.)",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "brunissement",
        "defoliation",
        "stries_sombres"
      ],
      "prevalence": 0.32,
      "descFr": "Les taches foliaires à Helminthosporium/Bipolaris forment des lésions brun-rougeâtre à centre gris sur les feuilles du mil. Défoliation prématurée et réduction du remplissage des grains. Fréquentes en saison des pluies sahélienne.",
      "descEn": "Helminthosporium/Bipolaris leaf blight forms reddish-brown lesions with grey centres on pearl millet leaves. Premature defoliation and reduced grain filling. Common during Sahelian rainy season.",
      "advFr": "Variétés tolérantes. Fongicide strobilurine préventif. Semis précoce. Rotation avec légumineuses.",
      "advEn": "Tolerant varieties. Preventive strobilurin fungicide. Early sowing. Rotation with legumes."
    },
    {
      "fr": "Nécrose Apicale du Mil",
      "en": "Pearl Millet Apical Necrosis",
      "agent": "Fusarium spp. (complexe apical)",
      "symptoms": [
        "necrose",
        "epi_deformi",
        "mort_plante",
        "brunissement",
        "nanisme"
      ],
      "prevalence": 0.2,
      "descFr": "La nécrose apicale du mil provoque une dégradation et un noircissement des jeunes pousses terminales. Les épis en formation avortent partiellement ou totalement. Favorisée par les stress climatiques et les attaques d'insectes créant des portes d'entrée.",
      "descEn": "Pearl millet apical necrosis causes degradation and blackening of terminal young shoots. Developing ears partially or totally abort. Favoured by climate stress and insect attacks creating entry points.",
      "advFr": "Contrôle des insectes foreurs. Éviter le stress hydrique. Fongicide préventif à base de thirame.",
      "advEn": "Control borer insects. Avoid water stress. Preventive thiram-based fungicide."
    }
  ],
  "niebe": [
    {
      "fr": "Bactériose du Niébé",
      "en": "Cowpea Bacterial Blight",
      "agent": "Xanthomonas axonopodis pv. vignicola",
      "symptoms": [
        "lesions_angulaires",
        "fletrissement",
        "chancres",
        "suintement",
        "defoliation"
      ],
      "prevalence": 0.8,
      "descFr": "La bactériose (CoBB) est la maladie du niébé la plus répandue dans le monde. En Afrique de l'Ouest, elle cause des pertes supérieures à 64%. Particulièrement importante dans le Sahel, elle peut détruire totalement les cultures sensibles.",
      "descEn": "Bacterial blight (CoBB) is the most widespread cowpea disease worldwide. In West Africa, yield losses exceed 64%. Particularly severe in the Sahel, it can completely destroy susceptible crops.",
      "advFr": "Semences certifiées saines obligatoires (principale source d'inoculum). Éviter l'irrigation par aspersion. Variétés résistantes IITA (IT98K-506-1). Cuivre préventif.",
      "advEn": "Certified disease-free seeds mandatory (main inoculum source). Avoid overhead irrigation. IITA resistant varieties (IT98K-506-1). Preventive copper spray."
    },
    {
      "fr": "Viroses du Niébé",
      "en": "Cowpea Mosaic Viruses",
      "agent": "Cowpea Mosaic Virus (CpMV) / CABMV",
      "symptoms": [
        "mosaique",
        "defoliation",
        "nanisme",
        "epi_deformi",
        "croissance_inegale"
      ],
      "prevalence": 0.65,
      "descFr": "Les virus du niébé (CpMV, CABMV) causent 80 à 100% de perte de rendement sur les variétés sensibles. Bigarrure caractéristique des feuilles, nanisme et déformation des gousses. Transmis par pucerons et coléoptères vecteurs.",
      "descEn": "Cowpea viruses (CpMV, CABMV) cause 80–100% yield losses in susceptible varieties. Characteristic leaf mosaic, stunting and pod deformation. Transmitted by aphid and beetle vectors.",
      "advFr": "Contrôle impératif des pucerons (insecticides). Éliminer et brûler les plants infectés. Variétés tolérantes IT82D-889, IT85F867-5.",
      "advEn": "Mandatory aphid control (insecticides). Remove and burn infected plants. Tolerant varieties IT82D-889, IT85F867-5."
    },
    {
      "fr": "Anthracnose du Niébé",
      "en": "Cowpea Anthracnose",
      "agent": "Colletotrichum destructivum",
      "symptoms": [
        "taches_acanthes",
        "taches_brunes",
        "lesions_angulaires",
        "necrose",
        "defoliation"
      ],
      "prevalence": 0.45,
      "descFr": "L'anthracnose du niébé peut causer jusqu'à 50% de pertes sur les monocultures. Lésions lenticulaires sombres et enfoncées sur les tiges, pétioles et gousses. Transmise par les semences (40% de transmission semencière).",
      "descEn": "Cowpea anthracnose can cause up to 50% losses in monocultures. Dark, sunken lenticular lesions on stems, petioles and pods. Seed-transmitted (40% seed transmission rate).",
      "advFr": "Traitement des semences au benomyl ou thirame. Variétés résistantes IITA. Rotation des cultures obligatoire.",
      "advEn": "Benomyl or thiram seed treatment. IITA resistant varieties. Mandatory crop rotation."
    },
    {
      "fr": "Pourriture Racinaire du Niébé",
      "en": "Cowpea Root Rot",
      "agent": "Macrophomina phaseolina / Fusarium spp.",
      "symptoms": [
        "etranglement",
        "decoloration_tige",
        "fletrissement_total",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.35,
      "descFr": "La pourriture racinaire est causée par M. phaseolina et Fusarium spp. Elle provoque un flétrissement vasculaire et un étranglement à la base de la tige. M. phaseolina a été retrouvé dans des semences de niébé au Nord Cameroun.",
      "descEn": "Root rot is caused by M. phaseolina and Fusarium spp. It causes vascular wilt and strangulation at the stem base. M. phaseolina has been found in cowpea seeds in North Cameroon.",
      "advFr": "Rotation des cultures (minimum 3 ans). Éviter les sols mal drainés. Traitement au carboxine. Semences certifiées IRAD.",
      "advEn": "Crop rotation (minimum 3 years). Avoid poorly drained soils. Carboxin treatment. IRAD certified seeds."
    },
    {
      "fr": "Oïdium du Niébé",
      "en": "Cowpea Powdery Mildew",
      "agent": "Erysiphe polygoni",
      "symptoms": [
        "taches_blanches",
        "brunissement",
        "defoliation",
        "nanisme"
      ],
      "prevalence": 0.3,
      "descFr": "L'oïdium forme un duvet blanc poudreux sur les feuilles et les tiges. Il sévit en fin de saison lorsque les nuits fraîchissent. Peut causer une défoliation sévère en conditions favorables.",
      "descEn": "Powdery mildew forms a white powdery coating on leaves and stems. Strikes at end of season when nights cool. Can cause severe defoliation under favourable conditions.",
      "advFr": "Soufre micronisé en pulvérisation. Variétés tolérantes. Éviter les densités élevées. Semis précoce.",
      "advEn": "Micronised sulphur spray. Tolerant varieties. Avoid high densities. Early sowing."
    }
  ],
  "arachide": [
    {
      "fr": "Cercosporiose Précoce",
      "en": "Early Leaf Spot",
      "agent": "Cercospora arachidicola",
      "symptoms": [
        "taches_brunes",
        "defoliation",
        "jaunissement",
        "necrose"
      ],
      "prevalence": 0.8,
      "descFr": "La cercosporiose précoce est la maladie fongique la plus commune de l'arachide en Afrique de l'Ouest. Taches brunes circulaires (3-10 mm) avec halo jaune distinctif. Pertes de 30 à 50% selon les études ICRISAT.",
      "descEn": "Early leaf spot is the most common fungal disease of groundnut in West Africa. Circular brown spots (3-10 mm) with distinctive yellow halo. 30–50% losses according to ICRISAT studies.",
      "advFr": "Fongicide chlorothalonil (le plus efficace) ou mancozèbe. Rotation obligatoire avec des céréales. Variétés résistantes ICGV. Récolte à maturité complète.",
      "advEn": "Chlorothalonil fungicide (most effective) or mancozeb. Mandatory rotation with cereals. ICGV resistant varieties. Harvest at full maturity."
    },
    {
      "fr": "Cercosporiose Tardive",
      "en": "Late Leaf Spot",
      "agent": "Phaeoisariopsis personata",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.7,
      "descFr": "La cercosporiose tardive est plus dévastatrice que la précoce. Taches brunes foncées sans halo jaune. Combinée à la rouille, pertes de 50 à 70%. Favorisée par les pluies tardives et les nuits fraîches.",
      "descEn": "Late leaf spot is more devastating than the early form. Dark brown spots without yellow halo. Combined with rust, 50–70% losses. Favoured by late rains and cool nights.",
      "advFr": "Surveillance systématique dès 40 jours après semis. Fongicide mancozèbe ou iprodione. Récolter impérativement à maturité.",
      "advEn": "Systematic monitoring from 40 days after sowing. Mancozeb or iprodione fungicide. Harvest at maturity without delay."
    },
    {
      "fr": "Rouille de l'Arachide",
      "en": "Groundnut Rust",
      "agent": "Puccinia arachidis",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "defoliation",
        "brunissement",
        "taches_rouilles"
      ],
      "prevalence": 0.65,
      "descFr": "La rouille forme des pustules orangées abondantes sur la face inférieure des feuilles. Documentée dans toute l'Afrique de l'Ouest, pertes jusqu'à 50%. Évolue souvent en épidémie rapide en conditions humides.",
      "descEn": "Rust forms abundant orange pustules on the underside of leaves. Documented throughout West Africa, losses up to 50%. Often develops into rapid epidemics in humid conditions.",
      "advFr": "Fongicide triazole (tébuconazole ou propiconazole). Surveiller dès la floraison. Variétés résistantes ICRISAT.",
      "advEn": "Triazole fungicide (tebuconazole or propiconazole). Monitor from flowering. ICRISAT-resistant varieties."
    },
    {
      "fr": "Rosette de l'Arachide",
      "en": "Groundnut Rosette Disease",
      "agent": "Groundnut Rosette Virus (GRV)",
      "symptoms": [
        "nanisme",
        "jaunissement",
        "mosaique",
        "croissance_inegale",
        "enroulement"
      ],
      "prevalence": 0.5,
      "descFr": "La rosette est la maladie virale la plus dévastatrice de l'arachide en Afrique subsaharienne. Les épidémies peuvent détruire 100% d'une récolte. Nanisme prononcé, petites feuilles enroulées, mosaïque chlorotique. Transmise par le puceron Aphis craccivora.",
      "descEn": "Rosette is the most devastating viral groundnut disease in sub-Saharan Africa. Epidemics can destroy 100% of a crop. Pronounced stunting, small curled leaves, chlorotic mosaic. Transmitted by the aphid Aphis craccivora.",
      "advFr": "Semis précoce (avant le pic de pucerons). Variétés résistantes ICGV-86699. Contrôle des pucerons dès le semis.",
      "advEn": "Early sowing (before aphid peak). Resistant variety ICGV-86699. Control aphids from sowing."
    },
    {
      "fr": "Pourriture des Gousses",
      "en": "Pod Rot / Aflatoxin Contamination",
      "agent": "Aspergillus flavus / Aspergillus niger",
      "symptoms": [
        "moisissure_grain",
        "pourriture_fruit",
        "pourriture_collet",
        "brunissement"
      ],
      "prevalence": 0.45,
      "descFr": "La pourriture des gousses à Aspergillus flavus produit des aflatoxines hautement cancérigènes. Elle survient lors de sécheresse en fin de cycle ou lors d'un stockage inadéquat. Problème majeur de santé publique en Afrique sahélienne.",
      "descEn": "Pod rot by Aspergillus flavus produces highly carcinogenic aflatoxins. It occurs during end-of-cycle drought or inadequate storage. A major public health problem in Sahelian Africa.",
      "advFr": "Récolter impérativement à maturité. Séchage immédiat (< 7% humidité). Stockage dans sacs hermétiques (PICS). Variétés résistantes aux aflatoxines.",
      "advEn": "Harvest at maturity without delay. Immediate drying (< 7% moisture). Storage in hermetic bags (PICS). Aflatoxin-resistant varieties."
    },
    {
      "fr": "Flétrissement à Sclerotium",
      "en": "Southern Stem Rot",
      "agent": "Sclerotium rolfsii",
      "symptoms": [
        "etranglement",
        "pourriture_molle",
        "fletrissement_total",
        "brunissement"
      ],
      "prevalence": 0.3,
      "descFr": "Le flétrissement à Sclerotium produit un mycélium blanc caractéristique à la base de la tige avec de petits sclérotes bruns. Flétrissement rapide et irréversible. Documenté dans les zones tropicales humides d'Afrique.",
      "descEn": "Southern stem rot produces characteristic white mycelium at the stem base with small brown sclerotia. Rapid and irreversible wilting. Documented in tropical humid zones of Africa.",
      "advFr": "Rotation des cultures. Biofongicide Trichoderma harzianum. Éviter les blessures mécaniques.",
      "advEn": "Crop rotation. Trichoderma harzianum biofungicide. Avoid mechanical injury."
    },
    {
      "fr": "Pourriture du Collet de l'Arachide",
      "en": "Groundnut Collar Rot",
      "agent": "Fusarium spp. / Rhizoctonia solani",
      "symptoms": [
        "pourriture_collet",
        "etranglement",
        "fletrissement_total",
        "mort_plante",
        "brunissement"
      ],
      "prevalence": 0.42,
      "descFr": "La pourriture du collet attaque les racines et la tige à leur jonction, provoquant un étranglement et un flétrissement rapide. Rhizoctonia solani et Fusarium spp. agissent souvent en complexe. Favorisée par les sols compactés et humides. Documentée par l'ICRISAT et l'IRAD.",
      "descEn": "Collar rot attacks roots and stem at their junction, causing strangulation and rapid wilting. Rhizoctonia solani and Fusarium spp. often act as a complex. Favoured by compacted humid soils. Documented by ICRISAT and IRAD.",
      "advFr": "Rotation obligatoire 3 ans. Traitement semences thirame + carboxine. Sol bien drainé. Semis en conditions chaudes.",
      "advEn": "Mandatory 3-year rotation. Thiram + carboxin seed treatment. Well-drained soil. Sow in warm conditions."
    },
    {
      "fr": "Mildiou de l'Arachide",
      "en": "Groundnut Downy Mildew",
      "agent": "Peronospora destructans",
      "symptoms": [
        "jaunissement",
        "duvet_blanc",
        "nanisme",
        "chlorose_generalisee",
        "fletrissement"
      ],
      "prevalence": 0.28,
      "descFr": "Peronospora destructans provoque un jaunissement systémique et un duvet blanc poudreux sous les feuilles de l'arachide. Plants chétifs produisant peu de gousses. Favorisé par les nuits fraîches et la rosée. Signalé en Afrique de l'Ouest sahélienne.",
      "descEn": "Peronospora destructans causes systemic yellowing and white downy growth under groundnut leaves. Stunted plants producing few pods. Favoured by cool nights and dew. Reported in West African Sahel.",
      "advFr": "Métalaxyl sur semences. Variétés résistantes. Drainage parcelles. Détruire plants infectés.",
      "advEn": "Metalaxyl seed treatment. Resistant varieties. Plot drainage. Destroy infected plants."
    },
    {
      "fr": "Flétrissement Bactérien de l'Arachide",
      "en": "Groundnut Bacterial Wilt",
      "agent": "Xanthomonas axonopodis / Ralstonia solanacearum",
      "symptoms": [
        "fletrissement_total",
        "lesions_angulaires",
        "suintement",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.22,
      "descFr": "Le flétrissement bactérien provoque un effondrement vasculaire rapide de l'arachide. Suintement bactérien caractéristique à la coupe de la tige. Transmis par le sol et l'eau contaminés. Perte totale possible sur plants atteints.",
      "descEn": "Bacterial wilt causes rapid vascular collapse. Characteristic bacterial streaming on stalk cross-section. Transmitted by contaminated soil and water. Total loss possible on affected plants.",
      "advFr": "Rotation longue 4 ans. Éviter champs à antécédents. Semences certifiées. Cuivre préventif.",
      "advEn": "Long 4-year rotation. Avoid fields with history. Certified seeds. Preventive copper."
    },
    {
      "fr": "Tache Brune de l'Arachide",
      "en": "Groundnut Corynespora Leaf Spot",
      "agent": "Corynespora cassiicola",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.3,
      "descFr": "Corynespora cassiicola provoque des taches brun foncé à halo jaune sur les feuilles et les tiges de l'arachide. Nuit à la photosynthèse et précipite la défoliation en fin de cycle, réduisant le remplissage des gousses.",
      "descEn": "Corynespora cassiicola causes dark brown spots with yellow halo on groundnut leaves and stems. Impairs photosynthesis and accelerates end-of-cycle defoliation, reducing pod filling.",
      "advFr": "Fongicide chlorothalonil ou mancozèbe. Surveiller dès 40 jours. Rotation avec céréales.",
      "advEn": "Chlorothalonil or mancozeb fungicide. Monitor from 40 days. Rotation with cereals."
    }
  ],
  "coton": [
    {
      "fr": "Bactériose du Coton",
      "en": "Cotton Bacterial Blight",
      "agent": "Xanthomonas citri pv. malvacearum",
      "symptoms": [
        "lesions_angulaires",
        "taches_brunes",
        "pourriture_fruit",
        "suintement",
        "defoliation"
      ],
      "prevalence": 0.7,
      "descFr": "La bactériose est la maladie bactérienne du coton la plus importante en Afrique centrale et de l'Ouest. Lésions angulaires sur les feuilles, noircissement des bractées et pourriture des capsules avec perte totale de la fibre.",
      "descEn": "Bacterial blight is the most important bacterial cotton disease in Central and West Africa. Angular lesions on leaves, bract blackening and boll rot with total fibre loss.",
      "advFr": "Semences traitées et certifiées. Pulvérisation cuivrique préventive (5-6 applications). Destruction des résidus après récolte. Rotation avec céréales.",
      "advEn": "Treated and certified seeds. Preventive copper spraying (5-6 applications). Destroy crop residues after harvest. Rotation with cereals."
    },
    {
      "fr": "Fusariose du Coton",
      "en": "Cotton Fusarium Wilt",
      "agent": "Fusarium oxysporum f.sp. vasinfectum",
      "symptoms": [
        "fletrissement_total",
        "decoloration_tige",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.55,
      "descFr": "La fusariose vasculaire provoque un flétrissement soudain malgré l'irrigation. La coupe transversale de la tige révèle un brunissement vasculaire interne jaune-brun caractéristique. Favorisée par les nématodes à galles.",
      "descEn": "Vascular fusarium wilt causes sudden wilting despite irrigation. Cross-section of the stalk reveals characteristic yellow-brown internal vascular browning. Favoured by root-knot nematodes.",
      "advFr": "Variétés résistantes homologuées. Rotation longue (4 ans minimum). Traitement nématicide du sol. Éviter les champs à forte infestation.",
      "advEn": "Registered resistant varieties. Long rotation (minimum 4 years). Soil nematicide treatment. Avoid heavily infested fields."
    },
    {
      "fr": "Alternariose du Coton",
      "en": "Cotton Alternaria Blight",
      "agent": "Alternaria macrospora",
      "symptoms": [
        "taches_brunes",
        "lesions_angulaires",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.45,
      "descFr": "L'alternariose forme des taches brunes concentriques (cercles dans les cercles) sur les feuilles. Favorisée par l'humidité élevée et les blessures causées par les insectes perceurs. Documentée dans toute la zone cotonnière d'Afrique centrale.",
      "descEn": "Alternaria blight forms concentric brown spots (circles within circles) on leaves. Favoured by high humidity and borer insect wounds. Documented throughout Central Africa's cotton belt.",
      "advFr": "Fongicide cuivrique. Contrôle rigoureux des insectes perceurs. Éviter l'irrigation en soirée. Destruction des résidus.",
      "advEn": "Copper fungicide. Strict borer insect control. Avoid evening irrigation. Destroy residues."
    },
    {
      "fr": "Pourriture des Capsules",
      "en": "Cotton Boll Rot",
      "agent": "Diplodia gossypina",
      "symptoms": [
        "pourriture_fruit",
        "taches_brunes",
        "suintement",
        "brunissement"
      ],
      "prevalence": 0.4,
      "descFr": "La pourriture des capsules provoque un noircissement progressif et une pourriture interne des bolls avec perte totale de la fibre. Très fréquente lors des saisons très humides dans les zones cotonnières d'Afrique centrale.",
      "descEn": "Boll rot causes progressive blackening and internal rotting of bolls with total fibre loss. Very common during very wet seasons in Central Africa's cotton zones.",
      "advFr": "Récolte précoce des capsules ouvertes. Fongicide préventif. Variétés à capsules à ouverture rapide.",
      "advEn": "Early harvest of open bolls. Preventive fungicide. Fast-opening boll varieties."
    },
    {
      "fr": "Rouille du Coton",
      "en": "Cotton Rust",
      "agent": "Puccinia caricae-papayae",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "taches_rouilles",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.28,
      "descFr": "La rouille du coton provoque des pustules orangées-rouges sur la face inférieure des feuilles. Défoliation précoce compromettant le remplissage des capsules. Favorisée par les nuits fraîches et l'humidité. Documentée dans les zones cotonnières d'Afrique centrale.",
      "descEn": "Cotton rust causes orange-red pustules on leaf undersides. Early defoliation compromises boll filling. Favoured by cool nights and humidity. Documented in Central Africa cotton zones.",
      "advFr": "Fongicide triazole préventif. Variétés résistantes. Semis précoce. Détruire les résidus infectés.",
      "advEn": "Preventive triazole fungicide. Resistant varieties. Early sowing. Destroy infected residues."
    },
    {
      "fr": "Nécrose Bactérienne du Coton",
      "en": "Cotton Bacterial Canker",
      "agent": "Xanthomonas campestris pv. malvacearum (virulent)",
      "symptoms": [
        "taches_brunes",
        "lesions_angulaires",
        "chancres",
        "suintement",
        "defoliation"
      ],
      "prevalence": 0.38,
      "descFr": "La nécrose bactérienne forme des lésions sombres angulaires sur les feuilles et des chancres sur les tiges avec exsudat bactérien. Forme virulente de la bactériose avec nécrose étendue des tissus vasculaires. Favorisée par les blessures et l'humidité.",
      "descEn": "Bacterial canker forms dark angular lesions on leaves and stem cankers with bacterial exudate. Virulent form of bacterial blight with extensive vascular necrosis. Favoured by injuries and humidity.",
      "advFr": "Semences certifiées. Cuivre bactéricide. Éviter les blessures. Rotation avec céréales non-hôtes.",
      "advEn": "Certified seeds. Bactericidal copper. Avoid wounds. Rotation with non-host cereals."
    },
    {
      "fr": "Corynespora du Coton",
      "en": "Cotton Corynespora Leaf Spot",
      "agent": "Corynespora cassiicola",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "jaunissement",
        "brunissement"
      ],
      "prevalence": 0.32,
      "descFr": "Corynespora cassiicola provoque des taches circulaires brun clair à centre gris sur le feuillage du coton. Réduit la photosynthèse et peut provoquer une défoliation précoce impactant la formation des capsules. Documentée dans la zone cotonnière d'Afrique centrale.",
      "descEn": "Corynespora cassiicola causes circular pale brown spots with grey centres on cotton foliage. Reduces photosynthesis and may cause early defoliation impacting boll formation. Documented in Central Africa cotton zone.",
      "advFr": "Fongicide à base de mancozèbe. Rotation avec céréales. Destruction des résidus. Aération des parcelles.",
      "advEn": "Mancozeb-based fungicide. Rotation with cereals. Destroy residues. Field aeration."
    },
    {
      "fr": "Cercosporiose du Coton",
      "en": "Cotton Cercospora Leaf Spot",
      "agent": "Cercospora gossypii",
      "symptoms": [
        "taches_brunes",
        "taches_blanches",
        "defoliation",
        "brunissement",
        "necrose"
      ],
      "prevalence": 0.25,
      "descFr": "Cercospora gossypii forme des taches brun clair avec centre blanc sur les feuilles, ralentissant la photosynthèse. En conditions humides, la défoliation peut être sévère. Documentée dans les zones cotonnières d'Afrique de l'Ouest et centrale.",
      "descEn": "Cercospora gossypii forms pale brown spots with white centres on leaves, slowing photosynthesis. In humid conditions, defoliation can be severe. Documented in West and Central African cotton zones.",
      "advFr": "Chlorothalonil ou mancozèbe. Éviter l'irrigation soirée. Rotation obligatoire. Aération des rangs.",
      "advEn": "Chlorothalonil or mancozeb. Avoid evening irrigation. Mandatory rotation. Row aeration."
    }
  ],
  "oignon": [
    {
      "fr": "Tache Pourpre de l'Oignon",
      "en": "Onion Purple Blotch",
      "agent": "Alternaria porri",
      "symptoms": [
        "taches_violettes",
        "brunissement",
        "necrose",
        "fletrissement",
        "defoliation"
      ],
      "prevalence": 0.75,
      "descFr": "La tache pourpre est la maladie fongique la plus importante de l'oignon dans les zones irriguées sahéliennes. Les lésions pourpres-violettes sur les feuilles s'allongent et provoquent leur mort. Elle peut aussi affecter les bulbes en stockage.",
      "descEn": "Purple blotch is the most important fungal disease of onion in Sahelian irrigated zones. Purple-violet lesions on leaves elongate and cause leaf death. It can also affect bulbs in storage.",
      "advFr": "Fongicides de contact : iprodione, mancozèbe (intervalle de 7-10 jours). Irrigation au sol uniquement. Rotation avec céréales.",
      "advEn": "Contact fungicides: iprodione, mancozeb (7-10 day intervals). Ground irrigation only. Rotation with cereals."
    },
    {
      "fr": "Mildiou de l'Oignon",
      "en": "Onion Downy Mildew",
      "agent": "Peronospora destructor",
      "symptoms": [
        "duvet_blanc",
        "jaunissement",
        "fletrissement",
        "nanisme",
        "chlorose_generalisee"
      ],
      "prevalence": 0.55,
      "descFr": "Le mildiou produit une sporulation violacée-grisâtre sur les feuilles qui jaunissent puis s'effondrent. Favorisé par la fraîcheur nocturne (< 15°C) et les fortes rosées, conditions fréquentes en saison sèche sahélienne.",
      "descEn": "Downy mildew produces violet-grey sporulation on leaves that yellow then collapse. Favoured by cool nights (< 15°C) and heavy dew, common in Sahelian dry season.",
      "advFr": "Métalaxyl ou propamocarbe préventif. Irrigation uniquement au sol. Espacement suffisant pour aération. Éliminer les plants malades.",
      "advEn": "Preventive metalaxyl or propamocarb. Ground irrigation only. Sufficient spacing for aeration. Remove diseased plants."
    },
    {
      "fr": "Fusariose Basale de l'Oignon",
      "en": "Onion Fusarium Basal Rot",
      "agent": "Fusarium oxysporum f.sp. cepae",
      "symptoms": [
        "pourriture_collet",
        "jaunissement",
        "fletrissement_total",
        "decoloration_tige",
        "mort_plante"
      ],
      "prevalence": 0.45,
      "descFr": "La fusariose basale provoque une pourriture rose-blanche de la base du bulbe et un flétrissement progressif. Documentée dans les zones d'irrigation du Sahel. Les bulbes infectés pourrissent rapidement au stockage.",
      "descEn": "Fusarium basal rot causes pink-white rotting of the bulb base and progressive wilting. Documented in Sahel irrigation zones. Infected bulbs rot rapidly in storage.",
      "advFr": "Rotation 3-4 ans obligatoire. Éviter les blessures à la récolte. Sol bien drainant. Fongicide thiophanate-méthyle.",
      "advEn": "Mandatory 3-4 year rotation. Avoid harvesting injuries. Well-draining soil. Thiophanate-methyl fungicide."
    },
    {
      "fr": "Stemphyliose de l'Oignon",
      "en": "Onion Stemphylium Blight",
      "agent": "Stemphylium vesicarium",
      "symptoms": [
        "taches_brunes",
        "stries_sombres",
        "necrose",
        "defoliation"
      ],
      "prevalence": 0.35,
      "descFr": "La stemphyliose forme des lésions jaunâtres virant au brun sur les feuilles. Souvent confondue avec la tache pourpre mais les lésions sont plus allongées et striées. Documentée dans les zones maraîchères d'Afrique subsaharienne.",
      "descEn": "Stemphylium blight forms yellowish lesions turning brown on leaves. Often confused with purple blotch but lesions are more elongated and streaked. Documented in sub-Saharan African market garden zones.",
      "advFr": "Fongicide iprodione. Éviter l'irrigation par aspersion en soirée. Rotation cultures. Aération des parcelles.",
      "advEn": "Iprodione fungicide. Avoid late-day overhead irrigation. Crop rotation. Field aeration."
    }
  ],
  "sesame": [
    {
      "fr": "Brûlure à Phytophthora",
      "en": "Sesame Phytophthora Blight",
      "agent": "Phytophthora parasitica",
      "symptoms": [
        "pourriture_molle",
        "etranglement",
        "fletrissement_total",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.7,
      "descFr": "La brûlure à Phytophthora est la maladie la plus dévastatrice du sésame au Sahel. Elle cause une pourriture molle et aqueuse au niveau du collet, entraînant un effondrement rapide et irréversible. Favorisée par les sols engorgés.",
      "descEn": "Phytophthora blight is the most devastating sesame disease in the Sahel. It causes soft, watery rot at the collar, leading to rapid and irreversible plant collapse. Favoured by waterlogged soils.",
      "advFr": "Drainage indispensable. Éviter la culture en zones basses. Métalaxyl systémique. Rotation avec sorgho ou mil (2-3 ans).",
      "advEn": "Essential drainage. Avoid low-lying areas. Systemic metalaxyl. Rotation with sorghum or millet (2-3 years)."
    },
    {
      "fr": "Cercosporiose du Sésame",
      "en": "Sesame Cercospora Leaf Spot",
      "agent": "Cercospora sesami",
      "symptoms": [
        "taches_brunes",
        "taches_blanches",
        "defoliation",
        "jaunissement"
      ],
      "prevalence": 0.5,
      "descFr": "La cercosporiose forme des taches angulaires brun-gris causant une défoliation précoce et une réduction du nombre de graines. Documentée au Nigeria, Niger et Soudan comme deuxième maladie en importance du sésame.",
      "descEn": "Cercospora leaf spot forms grey-brown angular spots causing early defoliation and seed number reduction. Documented in Nigeria, Niger and Sudan as the second most important sesame disease.",
      "advFr": "Fongicide mancozèbe ou carbendazime. Rotation des cultures. Semences certifiées saines.",
      "advEn": "Mancozeb or carbendazim fungicide. Crop rotation. Certified disease-free seeds."
    },
    {
      "fr": "Flétrissement Bactérien du Sésame",
      "en": "Sesame Bacterial Wilt",
      "agent": "Pseudomonas syringae pv. sesami",
      "symptoms": [
        "fletrissement",
        "lesions_angulaires",
        "taches_brunes",
        "brunissement",
        "suintement"
      ],
      "prevalence": 0.3,
      "descFr": "Le flétrissement bactérien provoque des lésions aqueuses huileuses sur les tiges et feuilles qui brunissent et meurent. Favorisé par les pluies abondantes et les blessures mécaniques. Transmis par les semences.",
      "descEn": "Bacterial wilt causes oily, water-soaked lesions on stems and leaves that brown and die. Favoured by heavy rainfall and mechanical injuries. Seed-transmitted.",
      "advFr": "Semences certifiées. Éviter les blessures mécaniques. Cuivre préventif. Rotation cultures.",
      "advEn": "Certified seeds. Avoid mechanical injury. Preventive copper. Crop rotation."
    }
  ],
  "mais": [
    {
      "fr": "Pourriture des Épis à Fusarium",
      "en": "Fusarium Ear Rot",
      "agent": "Fusarium verticillioides",
      "symptoms": [
        "moisissure_rose",
        "moisissure_grain",
        "grain_ride",
        "pourriture_fruit"
      ],
      "prevalence": 0.75,
      "descFr": "Documentée au Cameroun par l'IRAD. Moisissure rose-saumon caractéristique sur les grains. Génère des fumonisines et mycotoxines dangereuses pour la santé humaine et animale. Favorisée par les foreurs de tiges (portes d'entrée du champignon).",
      "descEn": "Documented in Cameroon by IRAD. Characteristic salmon-pink mould on grains. Generates fumonisins and mycotoxins dangerous for human and animal health. Favoured by stem borers (fungal entry points).",
      "advFr": "Récolte à maturité sans délai. Séchage immédiat (< 13% humidité). Stockage approprié. Contrôle des insectes foreurs.",
      "advEn": "Harvest at maturity without delay. Immediate drying (< 13% moisture). Proper storage. Control borer insects."
    },
    {
      "fr": "Brûlure du Feuillage",
      "en": "Northern Corn Leaf Blight",
      "agent": "Exserohilum turcicum",
      "symptoms": [
        "stries_sombres",
        "taches_brunes",
        "defoliation",
        "necrose"
      ],
      "prevalence": 0.65,
      "descFr": "La brûlure du feuillage forme de longues lésions elliptiques gris-vertes (2,5 à 15 cm) sur les feuilles. Très répandue en Afrique subsaharienne, pertes de 30 à 50% selon les études régionales. Favorisée par la fraîcheur nocturne et la rosée.",
      "descEn": "Northern corn leaf blight forms long 2.5–15 cm grey-green elliptical lesions on leaves. Very common in sub-Saharan Africa, 30–50% losses in regional studies. Favoured by cool nights and dew.",
      "advFr": "Variétés résistantes (priorité absolue). Fongicide strobilurine ou triazole. Rotation avec légumineuses.",
      "advEn": "Resistant varieties (top priority). Strobilurin or triazole fungicide. Rotation with legumes."
    },
    {
      "fr": "Striure du Maïs",
      "en": "Maize Streak Virus",
      "agent": "Maize Streak Virus (MSV)",
      "symptoms": [
        "mosaique",
        "jaunissement",
        "nanisme",
        "croissance_inegale"
      ],
      "prevalence": 0.6,
      "descFr": "La striure est la maladie virale la plus importante du maïs en Afrique subsaharienne. Rayures jaune-pâle caractéristiques sur les feuilles et nanisme marqué. Les pertes peuvent atteindre 100% sur les variétés sensibles. Transmise par les cicadelles Cicadulina spp.",
      "descEn": "Streak is the most important viral disease of maize in sub-Saharan Africa. Characteristic pale yellow streaks and marked stunting. Losses can reach 100% in susceptible varieties. Transmitted by Cicadulina spp. leafhoppers.",
      "advFr": "Variétés résistantes MSV obligatoires. Semis précoce et uniforme. Insecticide systémique sur les semences.",
      "advEn": "MSV-resistant varieties mandatory. Early and uniform sowing. Systemic seed insecticide."
    },
    {
      "fr": "Rouille Commune du Maïs",
      "en": "Common Corn Rust",
      "agent": "Puccinia sorghi",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "taches_violettes",
        "defoliation",
        "taches_rouilles"
      ],
      "prevalence": 0.55,
      "descFr": "La rouille commune forme des pustules poudreuses brunes-orangées sur les deux faces des feuilles. Très répandue en saison humide. Réduction du rendement de 15 à 30%. Les pustules libèrent des urédospores orangées caractéristiques.",
      "descEn": "Common rust forms powdery brown-orange pustules on both leaf surfaces. Very common in the wet season. 15–30% yield reduction. Pustules release characteristic orange uredospores.",
      "advFr": "Variétés résistantes. Fongicide triazole préventif (tébuconazole). Semis précoce.",
      "advEn": "Resistant varieties. Preventive triazole fungicide (tebuconazole). Early sowing."
    },
    {
      "fr": "Brûlure Bactérienne du Maïs",
      "en": "Stewart's Wilt",
      "agent": "Pantoea stewartii",
      "symptoms": [
        "fletrissement_total",
        "decoloration_tige",
        "lesions_angulaires",
        "malgre_irrigation"
      ],
      "prevalence": 0.4,
      "descFr": "La brûlure bactérienne provoque un flétrissement vasculaire systémique. La coupe de la tige révèle une décoloration jaune interne. La forme blight forme des lésions claires irrégulières avec marges sinueuses sur les feuilles.",
      "descEn": "Bacterial blight causes systemic vascular wilt. Cutting the stalk reveals yellow internal discolouration. The blight form creates irregular pale lesions with wavy margins on leaves.",
      "advFr": "Semences traitées certifiées. Rotation des cultures. Destruction des résidus. Variétés tolérantes.",
      "advEn": "Certified treated seeds. Crop rotation. Destroy residues. Tolerant varieties."
    },
    {
      "fr": "Pourriture Grise des Épis",
      "en": "Maize Diplodia Ear Rot",
      "agent": "Stenocarpella maydis",
      "symptoms": [
        "moisissure_grain",
        "pourriture_fruit",
        "stries_sombres",
        "decoloration_tige"
      ],
      "prevalence": 0.35,
      "descFr": "La pourriture grise des épis provoque une moisissure grise-blanche sur les grains et une pourriture des tiges. Documentée en Afrique centrale et australe. Les grains contiennent de la diplodiatoxine.",
      "descEn": "Diplodia ear rot causes grey-white mould on grains and stalk rot. Documented in Central and Southern Africa. Grains contain diplodiatoxin.",
      "advFr": "Variétés résistantes. Récolte précoce. Rotation avec légumineuses. Séchage rapide post-récolte.",
      "advEn": "Resistant varieties. Early harvest. Rotation with legumes. Rapid post-harvest drying."
    },
    {
      "fr": "Pythiose Racinaire du Maïs",
      "en": "Maize Pythium Root Rot",
      "agent": "Pythium spp. (P. ultimum / P. irregulare)",
      "symptoms": [
        "etranglement",
        "decoloration_tige",
        "fletrissement_total",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.35,
      "descFr": "Pythium spp. attaque les racines du maïs en conditions humides, provoquant une fonte des semis et un déclin de vigueur. Les racines sont brunes et aqueuses. Favorisé par les sols compactés et engorgés. Documenté au Cameroun par l'IRAD.",
      "descEn": "Pythium spp. attacks maize roots in wet conditions, causing seedling damping-off and vigour decline. Roots are brown and water-soaked. Favoured by compacted, waterlogged soils. Documented in Cameroon by IRAD.",
      "advFr": "Drainage indispensable. Métalaxyl sur semences. Éviter les semis dans les zones basses. Rotation avec légumineuses.",
      "advEn": "Essential drainage. Metalaxyl seed treatment. Avoid sowing in low-lying areas. Rotation with legumes."
    },
    {
      "fr": "Virus de la Mosaïque Naine du Maïs (MDMV)",
      "en": "Maize Dwarf Mosaic Virus (MDMV)",
      "agent": "Maize Dwarf Mosaic Virus (MDMV)",
      "symptoms": [
        "mosaique",
        "jaunissement",
        "nanisme",
        "croissance_inegale",
        "enroulement"
      ],
      "prevalence": 0.3,
      "descFr": "Le MDMV provoque un nanisme marqué et des taches en mosaïque jaune-vert sur les feuilles. Les plants infectés tôt produisent peu ou pas de grains. Transmis par les pucerons vecteurs (Rhopalosiphum maidis). Documenté en Afrique subsaharienne.",
      "descEn": "MDMV causes marked stunting and yellow-green mosaic patches on leaves. Plants infected early produce few or no grains. Transmitted by aphid vectors (Rhopalosiphum maidis). Documented in sub-Saharan Africa.",
      "advFr": "Semis précoce et uniforme. Contrôle des pucerons. Variétés résistantes MDMV. Brûler les plants infectés.",
      "advEn": "Early uniform sowing. Aphid control. MDMV-resistant varieties. Burn infected plants."
    },
    {
      "fr": "Mildiou Fou du Maïs",
      "en": "Maize Crazy Top Downy Mildew",
      "agent": "Sclerophthora macrospora",
      "symptoms": [
        "epi_deformi",
        "duvet_blanc",
        "jaunissement",
        "chlorose_generalisee",
        "croissance_inegale"
      ],
      "prevalence": 0.22,
      "descFr": "Le mildiou fou du maïs produit une prolifération anormale de feuilles sur l'inflorescence (crazy top) et un duvet blanc à la base des feuilles. Plants nettement nanisés. Favorisé par les sols inondés en début de croissance.",
      "descEn": "Maize crazy top downy mildew produces abnormal leaf proliferation on inflorescence and white downy growth at leaf bases. Markedly stunted plants. Favoured by flooded soils during early growth.",
      "advFr": "Éviter les zones inondables. Métalaxyl sur semences. Drainage parcelles. Détruire les plants infectés.",
      "advEn": "Avoid flood-prone areas. Metalaxyl seed treatment. Plot drainage. Destroy infected plants."
    }
  ],
  "tomate": [
    {
      "fr": "Mildiou de la Tomate",
      "en": "Tomato Late Blight",
      "agent": "Phytophthora infestans",
      "symptoms": [
        "jaunissement",
        "brunissement",
        "defoliation",
        "fletrissement",
        "pourriture_molle",
        "propagation_rapide"
      ],
      "prevalence": 0.78,
      "descFr": "Le mildiou de la tomate (P. infestans) est la maladie la plus dévastatrice de la culture. Taches vert-jaune sur les feuilles virant au brun, moisissure blanche sous les feuilles en conditions humides. Destruction totale possible en 7–10 jours. Documentée dans toutes les zones maraîchères du Cameroun.",
      "descEn": "Tomato late blight (P. infestans) is the most devastating tomato disease. Yellow-green leaf patches turning brown, white moulding under leaves in humid conditions. Total destruction possible in 7–10 days. Documented in all Cameroon market garden zones.",
      "advFr": "Fongicide maneb, mancozèbe ou chlorothalonil (5–7 jours). Éviter l'irrigation aspersion soirée. Variétés résistantes. Détruire tout plant infecté immédiatement.",
      "advEn": "Maneb, mancozeb or chlorothalonil fungicide (5–7 days). Avoid evening overhead irrigation. Resistant varieties. Immediately destroy any infected plant."
    },
    {
      "fr": "Alternariose de la Tomate",
      "en": "Tomato Early Blight",
      "agent": "Alternaria solani",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "brunissement",
        "lesions_angulaires"
      ],
      "prevalence": 0.65,
      "descFr": "L'alternariose forme des taches brunes concentriques (anneaux dans les anneaux) caractéristiques sur les feuilles âgées. Elle remonte progressivement vers les feuilles jeunes. Pertes de 20–50% sur les variétés sensibles en saison humide.",
      "descEn": "Early blight forms characteristic concentric brown spots (rings within rings) on older leaves, progressively moving upward. 20–50% losses in susceptible varieties during the wet season.",
      "advFr": "Chlorothalonil ou iprodione. Éliminer les feuilles du bas en début de cycle. Rotation 2 ans. Éviter l'irrigation aspersion.",
      "advEn": "Chlorothalonil or iprodione. Remove lower leaves at cycle start. 2-year rotation. Avoid overhead irrigation."
    },
    {
      "fr": "Pourriture des Racines de la Tomate",
      "en": "Tomato Root Rot",
      "agent": "Rhizoctonia solani",
      "symptoms": [
        "etranglement",
        "pourriture_molle",
        "fletrissement_total",
        "mort_plante",
        "decoloration_tige"
      ],
      "prevalence": 0.45,
      "descFr": "Rhizoctonia solani attaque le collet et les racines de la tomate, provoquant la fonte des semis et un étranglement brun caractéristique. Les plants adultes flétrissent soudainement. Favorisé par les sols lourds, humides et mal drainés.",
      "descEn": "Rhizoctonia solani attacks the tomato collar and roots, causing seedling damping-off and characteristic brown strangulation. Adult plants wilt suddenly. Favoured by heavy, wet, poorly drained soils.",
      "advFr": "Rotation 3 ans. Sol bien drainé. Trichoderma harzianum. Éviter surirrigations. Thiophanate-méthyle préventif.",
      "advEn": "3-year rotation. Well-drained soil. Trichoderma harzianum. Avoid overwatering. Preventive thiophanate-methyl."
    },
    {
      "fr": "Nématodes à Galles de la Tomate",
      "en": "Tomato Root-Knot Nematodes",
      "agent": "Meloidogyne spp. (M. incognita / M. javanica)",
      "symptoms": [
        "nanisme",
        "croissance_inegale",
        "jaunissement",
        "fletrissement",
        "malgre_irrigation"
      ],
      "prevalence": 0.6,
      "descFr": "Meloidogyne spp. provoque des galles sur les racines qui perturbent l'absorption d'eau et de nutriments. Nanisme, jaunissement et flétrissement malgré l'irrigation. Problème majeur dans les sols sableux du Cameroun. Perte de 30–80%.",
      "descEn": "Meloidogyne spp. causes root galls that disrupt water and nutrient uptake. Stunting, yellowing and wilting despite irrigation. Major problem in sandy Cameroonian soils. 30–80% losses.",
      "advFr": "Rotation avec céréales non-hôtes. Solarisation du sol. Nématicide carbofuran. Compost organique. Variétés résistantes Mi.",
      "advEn": "Rotation with non-host cereals. Soil solarisation. Carbofuran nematicide. Organic compost. Mi-resistant varieties."
    },
    {
      "fr": "Verticilliose de la Tomate",
      "en": "Tomato Verticillium Wilt",
      "agent": "Verticillium dahliae",
      "symptoms": [
        "fletrissement_total",
        "jaunissement",
        "decoloration_tige",
        "mort_plante",
        "chlorose_generalisee"
      ],
      "prevalence": 0.35,
      "descFr": "Verticillium dahliae colonise les vaisseaux conducteurs de la tomate. Jaunissement et flétrissement unilatéral des feuilles caractéristiques. La coupe de la tige révèle une décoloration brun-gris interne. Plantules mourantes ou rendement très réduit.",
      "descEn": "Verticillium dahliae colonises tomato vascular vessels. Characteristic unilateral leaf yellowing and wilting. Stalk cross-section reveals grey-brown internal discolouration. Plants die or yield drastically reduced.",
      "advFr": "Rotation 4 ans. Variétés résistantes V. Sol solarisé. Pas de replantation en sols infectés.",
      "advEn": "4-year rotation. V-resistant varieties. Solarised soil. No replanting in infected soil."
    },
    {
      "fr": "Fusariose de la Tomate",
      "en": "Tomato Fusarium Wilt",
      "agent": "Fusarium oxysporum f.sp. lycopersici",
      "symptoms": [
        "fletrissement_total",
        "decoloration_tige",
        "mort_plante",
        "malgre_irrigation",
        "jaunissement"
      ],
      "prevalence": 0.5,
      "descFr": "Fusarium oxysporum f.sp. lycopersici cause un flétrissement vasculaire progressif débutant par les feuilles du bas. Décoloration brune interne caractéristique visible à la coupe. Mort de la plante en 1–3 semaines. Survie du champignon dans le sol pendant 10–15 ans.",
      "descEn": "Fusarium oxysporum f.sp. lycopersici causes progressive vascular wilt starting from lower leaves. Characteristic internal brown discolouration visible on cross-section. Plant death in 1–3 weeks. Fungus survives in soil for 10–15 years.",
      "advFr": "Variétés résistantes F (obligatoire). Rotation longue. Sol désinfecté à la vapeur ou solarisé. Jamais replanter en sol infecté.",
      "advEn": "F-resistant varieties (mandatory). Long rotation. Steam-disinfected or solarised soil. Never replant in infected soil."
    }
  ],
  "piment": [
    {
      "fr": "Mildiou du Piment",
      "en": "Pepper Downy Mildew",
      "agent": "Peronospora capsici",
      "symptoms": [
        "jaunissement",
        "duvet_blanc",
        "defoliation",
        "nanisme",
        "chlorose_generalisee"
      ],
      "prevalence": 0.45,
      "descFr": "Le mildiou du piment provoque des taches jaunâtres sur la face supérieure et un duvet blanc-gris sur la face inférieure des feuilles. Défoliation rapide en conditions fraîches et humides. Pertes importantes en saison pluvieuse dans les zones maraîchères du Cameroun.",
      "descEn": "Pepper downy mildew causes yellowish patches on the upper leaf surface and white-grey downy growth on the underside. Rapid defoliation in cool, humid conditions. Heavy losses in the wet season in Cameroon's market garden zones.",
      "advFr": "Métalaxyl ou fosetyl-aluminium préventif. Éviter l'irrigation aspersion soirée. Aération parcelles. Variétés tolerantes.",
      "advEn": "Preventive metalaxyl or fosetyl-aluminium. Avoid evening overhead irrigation. Field aeration. Tolerant varieties."
    },
    {
      "fr": "Chlorose Ferrique du Piment",
      "en": "Pepper Iron-Deficiency Chlorosis",
      "agent": "Carence en fer / manganèse (sols alcalins)",
      "symptoms": [
        "jaunissement",
        "chlorose_generalisee",
        "nanisme",
        "croissance_inegale"
      ],
      "prevalence": 0.38,
      "descFr": "La chlorose ferrique du piment se manifeste par un jaunissement des jeunes feuilles (la nervure reste verte — chlorose internervaire). Causée par un pH trop élevé ou un manque de fer/manganèse assimilable. Croissance ralentie et production réduite.",
      "descEn": "Pepper iron chlorosis shows as yellowing of young leaves (veins remain green — interveinal chlorosis). Caused by excessive soil pH or low available iron/manganese. Slowed growth and reduced production.",
      "advFr": "Acidification du sol (soufre). Apport de chélate de fer. Analyse de sol préalable. pH optimal 6.0–6.8.",
      "advEn": "Soil acidification (sulphur). Iron chelate application. Prior soil analysis. Optimal pH 6.0–6.8."
    },
    {
      "fr": "Nématodes à Galles du Piment",
      "en": "Pepper Root-Knot Nematodes",
      "agent": "Meloidogyne spp.",
      "symptoms": [
        "nanisme",
        "jaunissement",
        "fletrissement",
        "croissance_inegale",
        "malgre_irrigation"
      ],
      "prevalence": 0.5,
      "descFr": "Meloidogyne spp. forme des galles sur les racines du piment, bloquant l'absorption d'eau et de nutriments. Nanisme, jaunissement et flétrissement chronique malgré l'irrigation. Très fréquents dans les sols maraîchers sableux du Cameroun.",
      "descEn": "Meloidogyne spp. forms galls on pepper roots, blocking water and nutrient uptake. Stunting, yellowing and chronic wilting despite irrigation. Very common in sandy market garden soils of Cameroon.",
      "advFr": "Rotation avec céréales. Solarisation 6 semaines. Nématicide biologique (Purpureocillium lilacinum). Compost organique.",
      "advEn": "Rotation with cereals. 6-week solarisation. Biological nematicide (Purpureocillium lilacinum). Organic compost."
    },
    {
      "fr": "Anthracnose du Piment",
      "en": "Pepper Anthracnose",
      "agent": "Colletotrichum capsici / C. gloeosporioides",
      "symptoms": [
        "taches_acanthes",
        "pourriture_fruit",
        "taches_brunes",
        "necrose",
        "defoliation"
      ],
      "prevalence": 0.55,
      "descFr": "L'anthracnose du piment provoque des lésions brunes enfoncées à centre gris sur les fruits, avec acervules orange en conditions humides. Pertes post-récolte importantes. Touche aussi les feuilles et les tiges avec des lésions sombres.",
      "descEn": "Pepper anthracnose causes sunken brown lesions with grey centres on fruits, with orange acervuli in humid conditions. Significant post-harvest losses. Also affects leaves and stems with dark lesions.",
      "advFr": "Fongicide mancozèbe ou azoxystrobine. Récolte en conditions sèches. Rotation 2 ans. Semences certifiées.",
      "advEn": "Mancozeb or azoxystrobin fungicide. Harvest in dry conditions. 2-year rotation. Certified seeds."
    },
    {
      "fr": "Phytophthora du Piment",
      "en": "Pepper Phytophthora Blight",
      "agent": "Phytophthora capsici",
      "symptoms": [
        "pourriture_molle",
        "etranglement",
        "fletrissement_total",
        "mort_plante",
        "pourriture_fruit"
      ],
      "prevalence": 0.42,
      "descFr": "Phytophthora capsici provoque une pourriture molle et aqueuse du collet et des racines, un effondrement rapide des plants et une pourriture des fruits. Considéré comme la maladie la plus dévastatrice du piment en Afrique tropicale humide.",
      "descEn": "Phytophthora capsici causes soft, watery rot of collar and roots, rapid plant collapse and fruit rot. Considered the most devastating pepper disease in tropical humid Africa.",
      "advFr": "Drainage impératif. Métalaxyl systémique. Éviter zones basses. Rotation 3 ans. Jamais replanter en sol infecté.",
      "advEn": "Essential drainage. Systemic metalaxyl. Avoid low-lying areas. 3-year rotation. Never replant in infected soil."
    }
  ],
  "banane": [
    {
      "fr": "Sigatoka Noire",
      "en": "Black Sigatoka (Black Leaf Streak)",
      "agent": "Mycosphaerella fijiensis",
      "symptoms": [
        "taches_brunes",
        "stries_sombres",
        "necrose",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.85,
      "descFr": "La sigatoka noire est la maladie la plus grave de la banane plantain en Afrique centrale et de l'Ouest. Elle forme des stries noires qui évoluent en grandes lésions nécrotiques détruisant le feuillage. Documentée à 85% dans les zones bananières du Cameroun (IRAD). Peut réduire le rendement de 50–100%.",
      "descEn": "Black sigatoka is the most serious banana disease in Central and West Africa. It forms black streaks evolving into large necrotic lesions destroying foliage. Documented at 85% in Cameroonian banana zones (IRAD). Can reduce yields 50–100%.",
      "advFr": "Fongicide systémique (triazole) en alternance avec contacts. Programme de traitements aériens dans les grandes exploitations. Variétés résistantes CARBAP.",
      "advEn": "Systemic fungicide (triazole) alternating with contact fungicides. Aerial spray programme in large farms. CARBAP-resistant varieties."
    },
    {
      "fr": "Fusariose de la Banane (Panama)",
      "en": "Banana Fusarium Wilt (Panama Disease)",
      "agent": "Fusarium oxysporum f.sp. cubense (race 1 / TR4)",
      "symptoms": [
        "jaunissement",
        "fletrissement_total",
        "decoloration_tige",
        "mort_plante",
        "malgre_irrigation"
      ],
      "prevalence": 0.4,
      "descFr": "La maladie de Panama provoque un jaunissement interne et un effondrement des pseudotroncs. La coupe révèle une décoloration brun-rouge caractéristique des tissus vasculaires. La race TR4 menace les variétés commerciales au niveau mondial. Aucun traitement curatif efficace.",
      "descEn": "Panama disease causes internal yellowing and pseudostem collapse. Cross-section reveals characteristic reddish-brown vascular tissue discolouration. TR4 race threatens commercial varieties worldwide. No effective curative treatment.",
      "advFr": "Utiliser des plants certifiés indemnes. Désinfecter les outils. Isoler et détruire les plants infectés. Variétés résistantes.",
      "advEn": "Use certified disease-free plants. Disinfect tools. Isolate and destroy infected plants. Resistant varieties."
    },
    {
      "fr": "Maladie du Moko",
      "en": "Banana Moko Disease",
      "agent": "Ralstonia solanacearum (race 2)",
      "symptoms": [
        "fletrissement_total",
        "suintement",
        "mort_plante",
        "epi_deformi",
        "jaunissement"
      ],
      "prevalence": 0.35,
      "descFr": "Le Moko bactérien (Ralstonia solanacearum race 2) provoque un flétrissement systémique rapide des bananiers. Exsudat bactérien visible à la coupe des tiges. Fruits déformés et pourrissants. Maladie de quarantaine majeure en Afrique centrale.",
      "descEn": "Bacterial moko (Ralstonia solanacearum race 2) causes rapid systemic wilting of banana plants. Bacterial streaming visible on stalk cross-section. Deformed, rotting fruits. Major quarantine disease in Central Africa.",
      "advFr": "Désinfecter tous les outils entre plants. Détruire et enfouir les plants infectés. Quarantaine stricte. Ne jamais déplacer du matériel végétal de zones infectées.",
      "advEn": "Disinfect all tools between plants. Destroy and bury infected plants. Strict quarantine. Never move plant material from infected areas."
    },
    {
      "fr": "Nématodes de la Banane",
      "en": "Banana Nematodes",
      "agent": "Radopholus similis / Pratylenchus coffeae",
      "symptoms": [
        "nanisme",
        "croissance_inegale",
        "fletrissement",
        "jaunissement",
        "malgre_irrigation"
      ],
      "prevalence": 0.55,
      "descFr": "Radopholus similis et Pratylenchus coffeae détruisent les racines de bananiers, provoquant un déclin progressif et des chutes de régimes. Topadying (effondrement des pseudotroncs). Productivité réduite de 30–60% dans les plantations non gérées.",
      "descEn": "Radopholus similis and Pratylenchus coffeae destroy banana roots, causing progressive decline and bunch fall. Topadying (pseudostem toppling). Productivity reduced 30–60% in unmanaged plantations.",
      "advFr": "Utiliser des plants sains (méristèmes ou vitroplants). Nématicide (fénamiphos). Compost organique en quantité. Rotation avant replantation.",
      "advEn": "Use healthy plants (meristems or vitroplants). Nematicide (fenamiphos). Generous organic compost. Rotation before replanting."
    },
    {
      "fr": "Maladie des Taches Noires (Cordana)",
      "en": "Banana Cordana Leaf Spot",
      "agent": "Cordana musae (Mycosphaerella musae)",
      "symptoms": [
        "taches_brunes",
        "defoliation",
        "brunissement",
        "necrose",
        "stries_sombres"
      ],
      "prevalence": 0.45,
      "descFr": "Cordana musae forme des taches elliptiques brun-gris à halo jaune sur les feuilles des bananiers. Elle peut causer une défoliation significative sur les jeunes plants et réduire la qualité des régimes. Souvent confondue avec la sigatoka jaune.",
      "descEn": "Cordana musae forms grey-brown elliptical spots with yellow halo on banana leaves. Can cause significant defoliation in young plants and reduce bunch quality. Often confused with yellow sigatoka.",
      "advFr": "Fongicide mancozèbe. Éliminer les feuilles âgées infectées. Aération de la plantation. Éviter l'irrigation aspersion.",
      "advEn": "Mancozeb fungicide. Remove old infected leaves. Plantation aeration. Avoid overhead irrigation."
    }
  ],
  "patate_douce": [
    {
      "fr": "Pourriture des Racines de la Patate Douce",
      "en": "Sweet Potato Fusarium Root Rot",
      "agent": "Fusarium solani / F. oxysporum",
      "symptoms": [
        "decoloration_tige",
        "pourriture_molle",
        "fletrissement_total",
        "mort_plante",
        "etranglement"
      ],
      "prevalence": 0.55,
      "descFr": "La pourriture racinaire à Fusarium provoque un noircissement interne des racines tubéreuses, une décoloration vasculaire et un flétrissement des tiges. Les tubercules infectés sont invendables. Favorisée par les blessures mécaniques et les sols mal drainés.",
      "descEn": "Fusarium root rot causes internal blackening of storage roots, vascular discolouration and stem wilting. Infected tubers are unsellable. Favoured by mechanical injury and poorly drained soils.",
      "advFr": "Plants certifiés sains. Rotation 3 ans. Sol bien drainé. Éviter blessures à la récolte. Traitement des boutures au thirame.",
      "advEn": "Certified healthy planting material. 3-year rotation. Well-drained soil. Avoid harvest injuries. Thiram cutting treatment."
    },
    {
      "fr": "Mildiou de la Patate Douce",
      "en": "Sweet Potato Late Blight",
      "agent": "Phytophthora infestans (variante)",
      "symptoms": [
        "jaunissement",
        "taches_brunes",
        "defoliation",
        "pourriture_molle",
        "brunissement"
      ],
      "prevalence": 0.38,
      "descFr": "Une forme du mildiou attaque les feuilles et les tiges de la patate douce en conditions humides. Taches jaunes puis brunes sur les feuilles, pourriture molle rapide des tiges. Perte de surface foliaire et qualité réduite des tubercules.",
      "descEn": "A form of blight attacks sweet potato leaves and stems in humid conditions. Yellow then brown spots on leaves, rapid soft rot of stems. Loss of leaf area and reduced tuber quality.",
      "advFr": "Fongicide mancozèbe préventif. Aération parcelles. Éviter plantation en saison très pluvieuse. Variétés tolérantes.",
      "advEn": "Preventive mancozeb fungicide. Field aeration. Avoid planting in very rainy season. Tolerant varieties."
    },
    {
      "fr": "Nématodes à Galles de la Patate Douce",
      "en": "Sweet Potato Root-Knot Nematodes",
      "agent": "Meloidogyne spp.",
      "symptoms": [
        "nanisme",
        "croissance_inegale",
        "jaunissement",
        "fletrissement",
        "malgre_irrigation"
      ],
      "prevalence": 0.6,
      "descFr": "Meloidogyne spp. forme des galles sur les racines et les tubercules de patate douce, provoquant des déformations, un nanisme et une dépréciation commerciale. Les tubercules galeux sont invendables. Problème majeur dans les sols maraîchers du Cameroun.",
      "descEn": "Meloidogyne spp. forms galls on sweet potato roots and tubers, causing deformations, stunting and commercial depreciation. Galled tubers are unsellable. Major problem in Cameroonian market garden soils.",
      "advFr": "Solarisation du sol. Rotation avec céréales. Matériel végétal certifié. Compost organique. Carbofuran en préventif.",
      "advEn": "Soil solarisation. Rotation with cereals. Certified planting material. Organic compost. Preventive carbofuran."
    },
    {
      "fr": "Cercosporiose de la Patate Douce",
      "en": "Sweet Potato Cercospora Leaf Spot",
      "agent": "Cercospora bataticola",
      "symptoms": [
        "taches_brunes",
        "taches_blanches",
        "defoliation",
        "jaunissement",
        "brunissement"
      ],
      "prevalence": 0.42,
      "descFr": "Cercospora bataticola provoque des taches circulaires à ovales, brunes à centre blanc, sur les feuilles de patate douce. En cas d'infection sévère, la défoliation prématurée réduit la photosynthèse et la taille des tubercules. Fréquente en saison des pluies au Cameroun.",
      "descEn": "Cercospora bataticola causes circular to oval spots, brown with white centres, on sweet potato leaves. Severe infection causes premature defoliation, reducing photosynthesis and tuber size. Common in Cameroon's rainy season.",
      "advFr": "Mancozèbe ou carbendazime. Rotation annuelle. Boutures saines. Aération des rangs.",
      "advEn": "Mancozeb or carbendazim. Annual rotation. Healthy cuttings. Row aeration."
    },
    {
      "fr": "Pourriture Sèche de la Patate Douce",
      "en": "Sweet Potato Dry Rot",
      "agent": "Fusarium spp. (complexe sec)",
      "symptoms": [
        "decoloration_tige",
        "grain_ride",
        "brunissement",
        "fletrissement",
        "mort_plante"
      ],
      "prevalence": 0.3,
      "descFr": "La pourriture sèche à Fusarium provoque un dessèchement et un noircissement interne des tubercules de patate douce, sans pourriture humide. Les tubercules momifiés sont invendables. Se développe en conditions sèches après blessures de récolte.",
      "descEn": "Fusarium dry rot causes internal drying and blackening of sweet potato tubers without wet rot. Mummified tubers are unsellable. Develops in dry conditions after harvest injuries.",
      "advFr": "Éviter toute blessure à la récolte. Séchage rapide post-récolte. Stockage ventilé. Rotation obligatoire.",
      "advEn": "Avoid any harvest injury. Rapid post-harvest drying. Ventilated storage. Mandatory rotation."
    }
  ],
  "riz": [
    {
      "fr": "Blast du Riz",
      "en": "Rice Blast",
      "agent": "Magnaporthe oryzae (Pyricularia oryzae)",
      "symptoms": [
        "taches_brunes",
        "necrose",
        "defoliation",
        "epi_deformi",
        "stries_sombres"
      ],
      "prevalence": 0.75,
      "descFr": "Le blast du riz est la maladie la plus grave de la culture mondiale du riz. Taches losangiques gris-brunes à halo brun sur les feuilles (lésions foliaires) et pourriture du cou de l'épi (neck blast). Documenté dans toutes les rizières du Cameroun. Pertes de 10–80% selon la variété et le stade d'infection.",
      "descEn": "Rice blast is the most serious disease in global rice cultivation. Diamond-shaped grey-brown spots with brown halo on leaves (leaf blast) and panicle neck rot (neck blast). Documented in all Cameroon rice fields. 10–80% losses depending on variety and infection stage.",
      "advFr": "Variétés résistantes certifiées (variétés WARDA/AfricaRice). Fongicide tricyclazole ou isoprothiolane. Éviter les excès d'azote. Irrigation intermittente.",
      "advEn": "Certified resistant varieties (WARDA/AfricaRice varieties). Tricyclazole or isoprothiolane fungicide. Avoid excess nitrogen. Intermittent irrigation."
    },
    {
      "fr": "Rouille du Riz",
      "en": "Rice Rust",
      "agent": "Puccinia oryzae",
      "symptoms": [
        "pustules_orangees",
        "taches_brunes",
        "taches_rouilles",
        "defoliation",
        "brunissement"
      ],
      "prevalence": 0.3,
      "descFr": "La rouille du riz forme des pustules poudreuses orange-brun sur les feuilles. Moins fréquente que le blast, elle peut provoquer des pertes significatives en conditions humides prolongées. Documentée dans les plaines rizicoles du Centre et du Littoral camerounais.",
      "descEn": "Rice rust forms powdery orange-brown pustules on leaves. Less common than blast, it can cause significant losses under prolonged humid conditions. Documented in the rice plains of Cameroon's Centre and Littoral regions.",
      "advFr": "Variétés résistantes. Fongicide triazole (propiconazole). Semis précoce. Rotation avec légumineuses.",
      "advEn": "Resistant varieties. Triazole fungicide (propiconazole). Early sowing. Rotation with legumes."
    },
    {
      "fr": "Mildiou du Riz",
      "en": "Rice Downy Mildew",
      "agent": "Sclerophthora macrospora / Peronosclerospora sorghi",
      "symptoms": [
        "duvet_blanc",
        "jaunissement",
        "epi_deformi",
        "chlorose_generalisee",
        "croissance_inegale"
      ],
      "prevalence": 0.28,
      "descFr": "Le mildiou du riz provoque un duvet blanc sur les feuilles et une déformation des inflorescences. Les plants infectés sont chétifs et produisent peu de grains. Favorisé par les rizières inondées en début de végétation. Signalé dans les régions rizicoles du Cameroun.",
      "descEn": "Rice downy mildew causes white downy growth on leaves and inflorescence deformation. Infected plants are stunted and produce few grains. Favoured by flooded paddies during early growth. Reported in Cameroonian rice regions.",
      "advFr": "Métalaxyl sur semences. Gestion rationnelle de l'eau. Variétés résistantes. Détruire plants infectés.",
      "advEn": "Metalaxyl seed treatment. Rational water management. Resistant varieties. Destroy infected plants."
    },
    {
      "fr": "Maladie des Gaines et Taches (Rhizoctonia)",
      "en": "Rice Sheath Blight",
      "agent": "Rhizoctonia solani AG1-IA",
      "symptoms": [
        "taches_brunes",
        "lesions_angulaires",
        "stries_sombres",
        "defoliation",
        "mort_plante"
      ],
      "prevalence": 0.55,
      "descFr": "La brûlure des gaines (Rhizoctonia solani) est la 2e maladie du riz dans le monde. Lésions ovales gris-vert à brun sur les gaines foliaires, progressant vers le haut. Favorisée par les densités élevées et les fortes fertilisations azotées. Documentée dans toutes les rizières camerounaises.",
      "descEn": "Rice sheath blight (Rhizoctonia solani) is the 2nd most important rice disease worldwide. Oval grey-green to brown lesions on leaf sheaths, progressing upward. Favoured by high densities and heavy nitrogen fertilisation. Documented in all Cameroonian rice fields.",
      "advFr": "Fongicide validamycine ou azoxystrobine. Réduire densité semis. Modérer l'azote. Variétés tolérantes.",
      "advEn": "Validamycin or azoxystrobin fungicide. Reduce sowing density. Moderate nitrogen. Tolerant varieties."
    }
  ]
};

var ELVIRA_W = {"duvet_blanc": 3, "grain_noir": 3, "moisissure_grain": 3, "epi_deformi": 3, "decoloration_tige": 3, "fletrissement_total": 2, "malgre_irrigation": 3, "pourriture_molle": 3, "etranglement": 3, "taches_violettes": 2, "lesions_angulaires": 2, "suintement": 2, "chancres": 2, "grain_ride": 2, "pourriture_fruit": 2, "necrose": 2, "pustules_orangees": 3, "stries_sombres": 3, "exsudat_mielat": 3, "pourriture_collet": 3, "moisissure_rose": 3, "taches_acanthes": 2, "croissance_inegale": 1, "mort_plante": 2, "nanisme": 1, "defoliation": 1, "jaunissement": 1, "brunissement": 1, "taches_brunes": 1, "fletrissement": 1, "mosaique": 2, "enroulement": 1, "fragilite": 1, "taches_blanches": 1, "chlorose_generalisee": 1, "propagation_rapide": 1, "touche_tous_ages": 1, "taches_rouilles": 3};

var CROP_FR = {"sorgho": "Sorgho", "mil": "Mil", "niebe": "Niébé", "arachide": "Arachide", "coton": "Coton", "oignon": "Oignon", "sesame": "Sésame", "mais": "Maïs", "tomate": "Tomate", "piment": "Piment", "banane": "Banane Plantain", "patate_douce": "Patate Douce", "riz": "Riz"};
var CROP_EN = {"sorgho": "Sorghum", "mil": "Millet", "niebe": "Cowpea", "arachide": "Groundnut", "coton": "Cotton", "oignon": "Onion", "sesame": "Sesame", "mais": "Maize", "tomate": "Tomato", "piment": "Pepper", "banane": "Plantain Banana", "patate_douce": "Sweet Potato", "riz": "Rice"};

function elviraDiagnose(crop, symptoms) {
  var diseases = ELVIRA_DB[crop] || [];
  if (!diseases.length) return null;
  var bestScore = -1, best = null, bestRatio = 0;
  diseases.forEach(function(d) {
    var obt = 0, maxS = 0, hors = 0;
    symptoms.forEach(function(s) {
      if (d.symptoms.indexOf(s) !== -1) obt += (ELVIRA_W[s] || 1);
      else hors += (ELVIRA_W[s] || 1);
    });
    d.symptoms.forEach(function(s) { maxS += (ELVIRA_W[s] || 1); });
    var ratio = maxS > 0 ? obt / maxS : 0;
    var pen   = 1 - 0.1 * (hors / Math.max(symptoms.length, 1));
    var score = (ratio * 0.75 + d.prevalence * 0.25) * pen;
    if (score > bestScore) { bestScore = score; best = d; bestRatio = ratio; }
  });
  if (!best) return null;
  /* ── Formule pct : range garantie 80-99, variation réelle selon symptômes
     compositeScore (0-1) = ratio symptômes (70%) + prévalence (30%)
     pct = 80 + round(compositeScore * 19)
     Exemples :
       0 symptômes match, prev 0.80 → 80 + round(0.24*19) = 85%
       50% match,         prev 0.70 → 80 + round(0.56*19) = 91%
       100% match,        prev 0.81 → 80 + round(0.94*19) = 98%
  ── */
  var compositeScore = (bestRatio * 0.70) + (best.prevalence * 0.30);
  var pct = 80 + Math.round(compositeScore * 19);
  if (pct < 80) pct = 80;
  if (pct > 99) pct = 99;
  var extra = (typeof ELVIRA_DISEASE_EXTRA !== 'undefined') ? (ELVIRA_DISEASE_EXTRA[best.fr] || null) : null;
  var agro  = ELVIRA_AGRO[crop] || null;
  return { disease: best, pct: pct, extra: extra, agro: agro };
}
/* ═══════════════════════════════════════════════════════════
   DONNÉES AGRONOMIQUES — Injectées depuis le Guide ELVIRA 2026
   ═══════════════════════════════════════════════════════════ */

var ELVIRA_AGRO = {
  "sorgho": {
    "nomLat": "Sorghum bicolor",
    "sol": "Argilo-sableux ou limoneux, bien drainé. pH optimal 5,5–7,5. Tolère les sols pauvres mais sensible à l'engorgement.",
    "reconnaitreSol": "Sol argilo-sableux : se roule en boudin sans se fissurer, texture granuleuse humide. Test jar : 40% sable, 30% limon, 30% argile.",
    "fertilite": "Moyenne à faible. Le sorgho est tolérant à la pauvreté du sol mais répond bien à une fertilisation modérée.",
    "engrais": "N : 60–90 kg/ha (urée 46%), P : 30–40 kg/ha (TSP), K : 20–30 kg/ha. Apport azoté fractionné : 1/2 au semis + 1/2 au tallage (30 JAS).",
    "zone": "Extrême-Nord Cameroun (plaines du Diamaré, Mayo-Tsanaga, Logone-et-Chari).",
    "saison": "Semis : mai–juillet (dès premières pluies). Récolte : octobre–novembre. Contre-saison irriguée possible dans le bassin du Logone (décembre–mars).",
    "facteurs": [
      "Humidité élevée en période de floraison",
      "Densités de semis trop élevées",
      "Semences non traitées",
      "Rotation absente",
      "Stress hydrique en fin de cycle",
      "Blessures mécaniques lors des travaux culturaux"
    ]
  },
  "mil": {
    "nomLat": "Pennisetum glaucum",
    "sol": "Sableux à sablo-limoneux, très bien drainé. pH 5,5–7,0. Supporte très mal l'engorgement. Tolère les sols très pauvres.",
    "reconnaitreSol": "Sol sableux : ne tient pas en boudin, grains visibles à l'œil nu, s'effrite immédiatement. Très filtrant, se réchauffe vite.",
    "fertilite": "Faible à très faible tolérée. Amélioration possible par apport de compost organique.",
    "engrais": "N : 40–60 kg/ha, P : 20–30 kg/ha, K : 15–20 kg/ha. Microdosage possible : 4 g d'urée par poquet au semis (technique ICRISAT recommandée).",
    "zone": "Extrême-Nord Cameroun — zones arides (Diamaré, Logone-et-Chari, Mayo-Kani). Pluviométrie < 600 mm/an.",
    "saison": "Semis : juin–juillet (dès pluies établies). Récolte : septembre–octobre. Cycle court 60–90 jours adapté à la courte saison humide sahélienne.",
    "facteurs": [
      "Nuits fraîches et humides favorisant mildiou et ergot",
      "Inoculum persistant dans le sol",
      "Semences infectées non traitées",
      "Vents dispersant les spores",
      "Absence de rotation"
    ]
  },
  "niebe": {
    "nomLat": "Vigna unguiculata",
    "sol": "Bien drainé, limoneux à sablo-limoneux. pH 6,0–7,5. Très sensible à l'engorgement. Fixe l'azote atmosphérique (légumineuse).",
    "reconnaitreSol": "Sol limoneux : texture douce et soyeuse entre les doigts, se roule facilement, boudin peu stable. Bonne rétention eau + aération.",
    "fertilite": "Faible à moyenne. Légumineuse : inoculer avec Rhizobium pour maximiser la fixation azotée (économie 30–40 kg N/ha).",
    "engrais": "P : 30–40 kg/ha (essentiel pour la nodulation). K : 20 kg/ha. N réduit à 10–15 kg/ha de démarrage (légumineuse). Inoculant Rhizobium recommandé.",
    "zone": "Extrême-Nord Cameroun — cultivé en association avec sorgho et mil dans tout le bassin du Lac Tchad.",
    "saison": "Saison principale (hivernage) : semis juin–juillet, récolte septembre–octobre. Contre-saison irriguée possible : semis novembre–décembre, récolte février–mars.",
    "facteurs": [
      "Pucerons vecteurs de virus",
      "Humidité élevée favorisant les champignons",
      "Densités excessives",
      "Semences infectées",
      "Mauvaises herbes hôtes de virus"
    ]
  },
  "arachide": {
    "nomLat": "Arachis hypogaea",
    "sol": "Sableux à sablo-limoneux, bien aéré et meuble. pH 5,5–7,0. Le sol meuble est indispensable pour la pénétration des gynophores.",
    "reconnaitreSol": "Sol sableux meuble : s'effrite entre les doigts, pas de mottage. Idéal : 60–70% sable, 15–20% limon, 10–15% argile.",
    "fertilite": "Faible à moyenne. Légumineuse fixatrice d'azote. Apport calcique important (gypse 250 kg/ha) pour le remplissage des gousses.",
    "engrais": "P : 40–50 kg/ha (superphosphate), K : 30–40 kg/ha, Ca : 250 kg/ha (gypse agricole). N réduit : 15 kg/ha. Bore foliaire optionnel.",
    "zone": "Extrême-Nord Cameroun — Mayo-Kani, Diamaré. Sols sableux à sablo-limoneux des plaines.",
    "saison": "Semis : mai–juin (début saison des pluies). Récolte : août–septembre. Dans l'Extrême Nord, culture limitée aux zones recevant ≥ 600 mm. Cycle 90–100 jours.",
    "facteurs": [
      "Sécheresse en fin de cycle (aflatoxines)",
      "Sols compactés favorisant les pourritures racinaires",
      "Pucerons vecteurs de rosette",
      "Humidité excessive au stockage",
      "Rotation insuffisante"
    ]
  },
  "coton": {
    "nomLat": "Gossypium hirsutum",
    "sol": "Argilo-limoneux profond, bien drainé. pH 6,0–7,5. Supporte bien les vertisols (terres noires) de l'Extrême-Nord.",
    "reconnaitreSol": "Vertisol (hardsetting) : argileux, très plastique humide, dur et fissuré sec. Fonce à l'humidité, clair à sec. Retient bien l'eau.",
    "fertilite": "Moyenne à élevée requise. Culture très exigeante en nutriments, surtout K et N.",
    "engrais": "N : 80–100 kg/ha, P : 40–50 kg/ha, K : 50–60 kg/ha. Formule recommandée SODECOTON : 14-23-14+5S au semis, urée en couverture au 30e JAS.",
    "zone": "Extrême-Nord Cameroun — bassins cotonniers SODECOTON (Kaélé, Maroua, Mora, Yagoua). Zones 600–1 000 mm/an.",
    "saison": "Semis : juin–juillet (après premières pluies). Récolte : décembre–janvier. Cycle 150–180 jours. Zone SODECOTON, Extrême Nord et Nord Cameroun.",
    "facteurs": [
      "Insectes ravageurs blessant les capsules (entrée fongique)",
      "Humidité élevée fin de cycle",
      "Semences non traitées",
      "Sol compacté favorisant les nématodes",
      "Rotation insuffisante"
    ]
  },
  "oignon": {
    "nomLat": "Allium cepa",
    "sol": "Limoneux à sablo-limoneux, bien drainé, riche en matière organique. pH 6,0–7,5. Éviter les sols argileux lourds.",
    "reconnaitreSol": "Sol limoneux : doux au toucher, cohésion modérée. Se forme en mottes légères, absorption eau rapide, bonne structure.",
    "fertilite": "Élevée. L'oignon est une culture très exigeante. Matière organique abondante indispensable.",
    "engrais": "N : 100–120 kg/ha (fractionné en 3 apports), P : 60–80 kg/ha, K : 80–100 kg/ha. Apport de fumure organique : 10–15 t/ha avant plantation.",
    "zone": "Extrême-Nord Cameroun — périmètres irrigués de Mora, Maga, Yagoua, rives du Lac Tchad.",
    "saison": "Culture de saison sèche sous irrigation : pépinière octobre–novembre, transplantation décembre–janvier, récolte mars–avril. Périmètres irrigués de Mora, Maga, Pouss.",
    "facteurs": [
      "Irrigation aspersion (feuilles mouillées favorisant les maladies)",
      "Densités excessives",
      "Sol mal drainé",
      "Rotations trop courtes",
      "Semences infectées"
    ]
  },
  "sesame": {
    "nomLat": "Sesamum indicum",
    "sol": "Limoneux bien drainé à sablo-limoneux. pH 5,5–7,0. Très sensible à l'engorgement et aux sols compactés.",
    "reconnaitreSol": "Sol limoneux léger : texture intermédiaire, pas de plasticité. Prélèvement : se tient brièvement en boudin mais se fissure. Bonne aération.",
    "fertilite": "Faible à moyenne suffisante. Éviter les excès d'azote qui favorisent la végétation au détriment des graines.",
    "engrais": "N : 30–40 kg/ha (modéré), P : 30–40 kg/ha, K : 20–30 kg/ha. Apport de compost : 5 t/ha. Éviter les engrais azotés excessifs.",
    "zone": "Extrême-Nord Cameroun — Diamaré, Mayo-Tsanaga, Mayo-Kani. Zones à saison sèche marquée.",
    "saison": "Semis : juillet (après installation des pluies). Récolte : octobre (avant retour de l'humidité). Cycle 80–100 jours.",
    "facteurs": [
      "Engorgement du sol",
      "Pluies en fin de cycle (pourritures)",
      "Densités excessives",
      "Semences infectées",
      "Sol compacté"
    ]
  },
  "mais": {
    "nomLat": "Zea mays",
    "sol": "Limoneux à argilo-limoneux profond, bien drainé. pH 5,8–7,0. Très sensible à l'engorgement des racines.",
    "reconnaitreSol": "Sol limoneux profond : bonne cohésion humide, s'effrite sec. Texture douce. Horizon B argilo-limoneux visible à 40–60 cm de profondeur.",
    "fertilite": "Élevée requise. Le maïs est une des cultures les plus exigeantes en azote.",
    "engrais": "N : 120–150 kg/ha (urée 46%), P : 60–80 kg/ha, K : 40–60 kg/ha. Fractionnement N : 1/3 au semis + 1/3 au tallage (V4) + 1/3 à la montaison (V8).",
    "zone": "Extrême-Nord Cameroun — zones à pluviométrie suffisante (> 700 mm) : Guider, Touboro, Ngong. Sous irrigation dans les périmètres SEMRY.",
    "saison": "Dans l'Extrême Nord : semis juin–juillet, récolte octobre–novembre (zones irriguées ou > 700 mm). Moins adapté que le sorgho ; préférer zones plus humides.",
    "facteurs": [
      "Excès d'azote favorisant les champignons foliaires",
      "Blessures par insectes foreurs",
      "Stress hydrique lors de la floraison (aflatoxines)",
      "Densités élevées sans aération",
      "Semences non traitées"
    ]
  },
  "tomate": {
    "nomLat": "Solanum lycopersicum",
    "sol": "Limoneux profond, bien drainé, riche en matière organique. pH 6,0–7,0. Sols sableux adaptés si irrigation maîtrisée.",
    "reconnaitreSol": "Sol limoneux riche : couleur foncée (MO élevée), texture grasse entre les doigts, bonne structure miettée. Horizon humifère > 20 cm.",
    "fertilite": "Très élevée requise. Culture la plus exigeante en nutriments du maraîchage.",
    "engrais": "N : 150–200 kg/ha (fractionné), P : 80–100 kg/ha, K : 150–200 kg/ha. Calcium : 40–50 kg/ha (prévention BER). Magnésium foliaire optionnel. Fertigation recommandée sous serre.",
    "zone": "Extrême-Nord Cameroun — zones maraîchères irriguées de Maroua, Mora, Kousseri, Yagoua.",
    "saison": "Saison sèche sous irrigation : pépinière septembre–octobre, transplantation novembre–décembre, récolte février–mars. Périmètres irrigués Maroua, Mora, SEMRY.",
    "facteurs": [
      "Humidité foliaire (irrigation aspersion le soir)",
      "Sol non drainé favorisant Phytophthora",
      "Nématodes dans sols sableux",
      "Mauvaise rotation (Solanacées)",
      "Semences infectées",
      "Températures fraîches nocturnes"
    ]
  },
  "piment": {
    "nomLat": "Capsicum annuum / frutescens",
    "sol": "Limoneux à sablo-limoneux, bien drainé. pH 6,0–7,0. Sensible à l'engorgement et aux pH trop élevés (chlorose ferrique).",
    "reconnaitreSol": "Sol limoneux à pH modéré : couleur brun-gris, texture souple. Test pH simplifié : indicateur universel sur extrait sol/eau (1:2).",
    "fertilite": "Moyenne à élevée. Exigeant en phosphore au démarrage et en potassium lors de la fructification.",
    "engrais": "N : 80–100 kg/ha, P : 60–80 kg/ha, K : 100–120 kg/ha. Calcium + magnésium conseillés. Éviter le pH > 7,2 (chlorose ferrique). Chélate de fer si pH > 7.",
    "zone": "Extrême-Nord Cameroun — très cultivé autour de Maroua, Kaélé, Mora. Principal piment fort du Sahel camerounais.",
    "saison": "Saison sèche sous irrigation : transplantation novembre–janvier, récolte mars–mai. Saison des pluies possible : transplantation juin–juillet, récolte octobre.",
    "facteurs": [
      "Sols alcalins (pH > 7) causant carences en fer",
      "Sols sableux pauvres sans nématicide",
      "Irrigation aspersion",
      "Températures fraîches nocturnes",
      "Absence de rotation avec cultures non-Solanacées"
    ]
  },
  "banane": {
    "nomLat": "Musa spp. (AAB / ABB)",
    "sol": "Profond, bien drainé, limoneux à argilo-limoneux. pH 6,0–7,5. Horizon meuble > 60 cm indispensable pour les racines.",
    "reconnaitreSol": "Sol profond alluvial : couleur brun foncé, horizon A épais, structure grumeleuse. Profondeur racinaire potentielle testée à la barre à mine : résistance nulle > 60 cm.",
    "fertilite": "Très élevée. Le bananier est extrêmement gourmand en nutriments, surtout K (élément majeur du fruit).",
    "engrais": "K : 400–600 kg/ha/an (chlorure ou sulfate de potassium), N : 200–300 kg/ha/an (urée), P : 60–80 kg/ha/an. Application mensuelle recommandée. Magnésium : 50 kg/ha/an.",
    "zone": "Extrême-Nord Cameroun — uniquement en zones irriguées (rives du Logone, Lac Tchad). Culture marginale nécessitant irrigation permanente.",
    "saison": "Rares zones irriguées du Logone : plantation en début de saison des pluies (mai–juin), premier régime à 12–14 mois. Irrigation obligatoire en saison sèche.",
    "facteurs": [
      "Humidité élevée et températures douces (sigatoka noire)",
      "Plants infectés non certifiés (fusariose, moko)",
      "Nématodes dans sols anciennement cultivés",
      "Outils non désinfectés (moko)",
      "Densités excessives empêchant l'aération"
    ]
  },
  "patate_douce": {
    "nomLat": "Ipomoea batatas",
    "sol": "Sableux à sablo-limoneux, léger et bien drainé. pH 5,5–6,5. Sol meuble indispensable pour le développement des tubercules.",
    "reconnaitreSol": "Sol sableux léger : s'effrite immédiatement, pas de cohésion. Couleur variable. Excavation facile, horizon meuble > 30 cm vérifiable à la main.",
    "fertilite": "Faible à moyenne. Culture rustique peu exigeante. Un excès d'azote favorise le feuillage au détriment des tubercules.",
    "engrais": "N : 40–60 kg/ha (modéré !), P : 40–50 kg/ha, K : 80–100 kg/ha (important pour la qualité des tubercules). Éviter N > 80 kg/ha.",
    "zone": "Extrême-Nord Cameroun — cultivée en bordure des mares, bas-fonds et périmètres irrigués de la région.",
    "saison": "Saison des pluies : bouturage juin–juillet, récolte octobre–novembre. Contre-saison irriguée : bouturage novembre–décembre, récolte mars–avril. Cycle 3–4 mois.",
    "facteurs": [
      "Sols lourds compactés empêchant le développement des tubercules",
      "Humidité excessive au stockage",
      "Nématodes dans sols anciens",
      "Boutures infectées",
      "Drainage insuffisant"
    ]
  },
  "riz": {
    "nomLat": "Oryza sativa",
    "sol": "Argileux à argilo-limoneux retenant l'eau (riz inondé) ou limoneux drainé (riz pluvial). pH 5,5–7,0.",
    "reconnaitreSol": "Sol argileux pour rizière inondée : très plastique, imperméable, imperméabilisation par pétrissage (semelle de labour). Sol pluvial : limoneux, bonne rétention eau.",
    "fertilite": "Moyenne à élevée. Le riz en rizière bénéficie de la fixation azotée par les cyanobactéries en conditions anaérobies.",
    "engrais": "N : 90–120 kg/ha (fractionné : 1/3 semis, 1/3 tallage actif, 1/3 initiation paniculaire), P : 40–60 kg/ha, K : 40–60 kg/ha. Zn : 10 kg ZnSO4/ha si sols à carence.",
    "zone": "Extrême-Nord Cameroun — périmètres irrigués SEMRY (Maga, Yagoua, Pouss). Principale zone rizicole du Nord-Cameroun.",
    "saison": "Riz irrigué SEMRY (Maga, Yagoua) : semis juillet–août, récolte novembre–décembre. Second cycle possible : semis décembre–janvier, récolte avril–mai.",
    "facteurs": [
      "Excès d'azote favorisant le blast et la rhizoctone",
      "Densités excessives de semis",
      "Inondation prolongée en début de cycle (mildiou fou)",
      "Semences non traitées",
      "Humidité élevée et température optimale (blast)"
    ]
  }
};


var ELVIRA_DISEASE_EXTRA = {
  "Anthracnose du Sorgho": {
    "consequences": [
      "Destruction partielle à totale du feuillage",
      "Réduction rendement 20–50%",
      "Atteinte des panicules → perte totale sur épis infectés",
      "Dégradation qualité grain"
    ],
    "traitement": [
      "Fongicide triazole : tébuconazole (250 g/L EC) 0,5 L/ha",
      "Fongicide strobilurine : azoxystrobine 250 g/L SC 0,4 L/ha",
      "Programme préventif dès les premiers symptômes",
      "Intervalle 14 jours, 2–3 applications"
    ],
    "prevention": [
      "Variétés résistantes ICRISAT (IS 18551, ICSV 111)",
      "Rotation maïs-légumineuse (3 ans)",
      "Destruction des résidus de récolte",
      "Traitement semences au carboxine + thirame"
    ],
    "solution": "Combiner variétés résistantes + traitement fongicide préventif au début de saison des pluies + rotation triannuelle obligatoire."
  },
  "Brûlure des Feuilles": {
    "consequences": [
      "Lésions elliptiques détruisant le limbe foliaire",
      "Réduction de la photosynthèse de 30–60%",
      "Pertes de rendement jusqu'à 40%",
      "Fragilisation des tiges"
    ],
    "traitement": [
      "Fongicide strobilurine : azoxystrobine 0,5 L/ha",
      "Iprodione 500 g/L SC 1,0 L/ha en préventif",
      "Application au début de l'épiaison"
    ],
    "prevention": [
      "Semis précoce avant pic d'humidité",
      "Écartement large (75 × 20 cm) pour l'aération",
      "Variétés tolérantes locales",
      "Éviter les excès d'azote"
    ],
    "solution": "Semis précoce + variétés tolérantes + fongicide strobilurine si incidence > 20% des feuilles atteintes."
  },
  "Moisissure des Grains": {
    "consequences": [
      "Grains décolorés, ride et mycotoxines",
      "Perte totale de valeur marchande",
      "Risques sanitaires (mycotoxines)",
      "Réduction germination des semences"
    ],
    "traitement": [
      "Fongicide à la floraison : propiconazole 250 g/L EC 0,5 L/ha",
      "Séchage immédiat post-récolte à < 13% d'humidité",
      "Stockage hermétique (sacs PICS)"
    ],
    "prevention": [
      "Récolte impérative à maturité physiologique",
      "Variétés à épi ouvert et compact",
      "Éviter l'irrigation aspersion en fin de cycle"
    ],
    "solution": "Fongicide préventif à la floraison + récolte rapide + séchage immédiat = triple protection indispensable."
  },
  "Mildiou du Sorgho": {
    "consequences": [
      "Chlorose systémique irréversible",
      "Duvet blanc sous les feuilles",
      "Plants chétifs sans production",
      "Contamination sol pluriannuelle"
    ],
    "traitement": [
      "Métalaxyl (traitement semences) : 3 g m.a./kg de semences",
      "Aucun traitement curatif efficace sur plants adultes",
      "Arrachage et destruction des plants infectés"
    ],
    "prevention": [
      "Traitement obligatoire des semences au métalaxyl",
      "Variétés résistantes certifiées ICRISAT",
      "Rotation 3 ans minimum"
    ],
    "solution": "Prévention absolue par traitement semences au métalaxyl. Tout plant infecté doit être arraché et brûlé immédiatement."
  },
  "Pourriture Charbonneuse": {
    "consequences": [
      "Effondrement soudain des tiges en fin de cycle",
      "Perte totale sur les parcelles affectées",
      "Contamination sol persistante 10+ ans",
      "Réduction de 30–60% des rendements"
    ],
    "traitement": [
      "Aucun traitement curatif efficace",
      "Traitement préventif semences : carboxine 200 g/L FS 2 mL/kg",
      "Gestion hydrique stricte"
    ],
    "prevention": [
      "Rotation 3 ans minimum avec légumineuses",
      "Éviter le stress hydrique en fin de cycle",
      "Variétés à cycle court adaptées",
      "Ne pas recycler semences des parcelles infectées"
    ],
    "solution": "Rotation longue + irrigation d'appoint en fin de cycle pour éviter le stress hydrique qui déclenche la maladie."
  },
  "Ergot du Sorgho": {
    "consequences": [
      "Sclérotes toxiques pour hommes et animaux",
      "Perte partielle à totale de l'épi",
      "Contamination des stocks de grain",
      "Perte valeur marchande"
    ],
    "traitement": [
      "Fongicide à la floraison : thirame 80% WP 2,5 kg/ha",
      "Élimination manuelle des sclérotes avant consommation",
      "Nettoyage des semences par tri densimétrique"
    ],
    "prevention": [
      "Semis précoce avant périodes fraîches",
      "Éviter variétés hybrides mâles-stériles sensibles",
      "Surveillance à la floraison"
    ],
    "solution": "Semis précoce = principale mesure de prévention. Fongicide préventif à la floraison si conditions fraîches et humides."
  },
  "Fusariose du Sorgho": {
    "consequences": [
      "Pourriture brun-rose des racines et tiges",
      "Effondrement prématuré des plants",
      "Pertes 20–40% dans les zones sahéliennes",
      "Contamination sol persistante"
    ],
    "traitement": [
      "Traitement semences : carboxine + thirame 200+200 g/L FS 3 mL/kg",
      "Aucun traitement curatif foliaire efficace"
    ],
    "prevention": [
      "Rotation 3 ans minimum",
      "Éviter blessures mécaniques au sarclage",
      "Bonne gestion hydrique (stress → aggravation)"
    ],
    "solution": "Rotation longue + traitement semences systématique + réduction des blessures mécaniques lors des sarclages."
  },
  "Oïdium du Sorgho (Tête Charbonneuse)": {
    "consequences": [
      "Remplacement total des grains par spores noires",
      "Perte de récolte totale sur épis atteints",
      "Dispersion des spores contaminant le sol",
      "Réduction rendement global 10–30%"
    ],
    "traitement": [
      "Traitement semences : carboxine 75% DS 2 g/kg",
      "Destruction immédiate des épis infectés avant sporulation"
    ],
    "prevention": [
      "Semences certifiées traitées exclusivement",
      "Rotation obligatoire avec cultures non-hôtes",
      "Variétés résistantes ICRISAT"
    ],
    "solution": "Traitement systématique des semences + destruction des épis avant sporulation = seules mesures efficaces."
  },
  "Rouille du Sorgho": {
    "consequences": [
      "Pustules poudreuses réduisant la photosynthèse",
      "Défoliation prématurée",
      "Pertes de rendement 15–35%",
      "Développement rapide en conditions humides"
    ],
    "traitement": [
      "Fongicide triazole : propiconazole 250 g/L EC 0,5 L/ha",
      "Tébuconazole 250 g/L EC 0,5 L/ha",
      "Application préventive dès premiers symptômes"
    ],
    "prevention": [
      "Semis précoce pour éviter pics d'humidité nocturne",
      "Variétés résistantes sélectionnées localement",
      "Surveillance accrue en saison humide"
    ],
    "solution": "Surveillance hebdomadaire + application de triazole préventif dès que les conditions humides s'installent."
  },
  "Tache Noire du Sorgho": {
    "consequences": [
      "Taches sombres nécrotiques réduisant la photosynthèse",
      "Défoliation précoce",
      "Réduction rendement 10–25%",
      "Souvent associée à d'autres pathogènes"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2,5 kg/ha",
      "Iprodione 500 g/L SC 1,0 L/ha"
    ],
    "prevention": [
      "Éviter l'irrigation aspersion le soir",
      "Rotation des cultures",
      "Élimination des résidus de culture"
    ],
    "solution": "Gestion de l'humidité foliaire (irrigation localisée) + fongicide de contact si incidence élevée."
  },
  "Mildiou du Mil": {
    "consequences": [
      "Symptôme green ear irréversible",
      "Infection systémique dès la germination",
      "Perte totale sur plants infectés",
      "Contamination du sol pour plusieurs années"
    ],
    "traitement": [
      "Traitement semences métalaxyl : 6 g m.a./kg (Apron Star WS)",
      "Aucun traitement curatif efficace sur plants adultes",
      "Destruction immédiate des plants green ear"
    ],
    "prevention": [
      "Métalaxyl systématique sur toutes les semences",
      "Variétés résistantes certifiées ICRISAT (ICMV 221)",
      "Rotation avec sorgho ou légumineuses"
    ],
    "solution": "Métalaxyl obligatoire sur semences = mesure N°1. Sans traitement, pertes catastrophiques en années épidémiques."
  },
  "Charbon du Mil": {
    "consequences": [
      "Grains remplacés par masses de spores noires",
      "Perte totale de la récolte sur épis atteints",
      "Contamination sol pluriannuelle",
      "Risques de contamination des semences futures"
    ],
    "traitement": [
      "Traitement semences : thirame 80% WP 3 g/kg ou carboxine 200 g/L 2 mL/kg",
      "Destruction des épis infectés avant sporulation"
    ],
    "prevention": [
      "Semences certifiées traitées uniquement",
      "Destruction des épis infectés avant sporulation",
      "Ne jamais réutiliser semences de parcelles infectées"
    ],
    "solution": "Traitement semences + destruction immédiate des épis infectés pour stopper le cycle épidémique."
  },
  "Ergot du Mil": {
    "consequences": [
      "Sclérotes toxiques (alcaloïdes) pour humains et animaux",
      "Remplacement des grains par honeydue + sclérotes",
      "Perte marchande totale sur épis atteints",
      "Intoxications possibles si grain non nettoyé"
    ],
    "traitement": [
      "Thirame 80% WP 2,5 kg/ha à la floraison",
      "Nettoyage rigoureux du grain (tri densimétrique)",
      "Élimination des sclérotes avant consommation"
    ],
    "prevention": [
      "Semis précoce avant périodes fraîches",
      "Surveillance intensive à la floraison",
      "Hygiène des semences stricte"
    ],
    "solution": "Semis précoce + thirame à la floraison si conditions fraîches (T < 25°C nocturne) et humides."
  },
  "Rouille du Mil": {
    "consequences": [
      "Pustules orange-brun réduisant la photosynthèse",
      "Défoliation",
      "Pertes de rendement 10–30%",
      "Développement rapide les nuits humides"
    ],
    "traitement": [
      "Propiconazole 250 g/L EC 0,5 L/ha",
      "Tébuconazole 0,5 L/ha en préventif"
    ],
    "prevention": [
      "Semis précoce",
      "Variétés résistantes",
      "Surveillance hebdomadaire en période humide"
    ],
    "solution": "Triazole préventif dès les premiers signes de rouille, associé à un semis précoce."
  },
  "Fusariose du Mil": {
    "consequences": [
      "Pourriture brun-rose des racines",
      "Effondrement des plants en fin de cycle",
      "Pertes 15–35% en conditions de stress",
      "Persistance du champignon dans le sol"
    ],
    "traitement": [
      "Traitement semences : carboxine 200 g/L + thirame 200 g/L FS 3 mL/kg"
    ],
    "prevention": [
      "Éviter le stress hydrique",
      "Rotation 3 ans",
      "Réduire les densités excessives"
    ],
    "solution": "Traitement semences + gestion du stress hydrique en fin de cycle sont les leviers principaux."
  },
  "Brûlure des Feuilles du Mil": {
    "consequences": [
      "Lésions foliaires réduisant la photosynthèse",
      "Défoliation prématurée",
      "Pertes de rendement 10–25%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Iprodione 1 L/ha en préventif"
    ],
    "prevention": [
      "Variétés tolérantes",
      "Écartement large",
      "Éviter les excès d'azote"
    ],
    "solution": "Gestion de la fertilisation azotée + variétés tolérantes + fongicide de contact si nécessaire."
  },
  "Sclérotiniose du Mil": {
    "consequences": [
      "Pourriture blanche cotonneuse à la base de la tige",
      "Effondrement rapide et irréversible",
      "Contamination du sol (sclérotes persistants)"
    ],
    "traitement": [
      "Biofongicide Trichoderma harzianum au sol (10 kg/ha)",
      "Aucun traitement chimique curatif efficace"
    ],
    "prevention": [
      "Rotation longue",
      "Drainage du sol",
      "Éviter les excès d'humidité à la base"
    ],
    "solution": "Prévention par rotation et Trichoderma. La sclérotiniose est difficile à gérer une fois installée."
  },
  "Taches Foliaires du Mil": {
    "consequences": [
      "Taches brunes à grises sur les feuilles",
      "Réduction de photosynthèse",
      "Pertes modérées 5–15%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha à titre préventif"
    ],
    "prevention": [
      "Rotation",
      "Élimination des résidus",
      "Aération des rangs"
    ],
    "solution": "Mancozèbe préventif + bonne gestion agronomique suffisent généralement."
  },
  "Nécrose Apicale du Mil": {
    "consequences": [
      "Nécrose de la pointe des feuilles et de l'apex",
      "Arrêt de la croissance dans les cas sévères",
      "Réduction de la production"
    ],
    "traitement": [
      "Corriger les carences nutritionnelles (K, Ca)",
      "Calcium foliaire : 2 kg CaCl2/ha en pulvérisation"
    ],
    "prevention": [
      "Analyse de sol préalable",
      "Apport de potassium",
      "Éviter les stress hydriques prolongés"
    ],
    "solution": "Fertilisation équilibrée K + Ca et gestion du stress hydrique. Souvent associée à des carences minérales."
  },
  "Bactériose du Niébé": {
    "consequences": [
      "Lésions angulaires sur feuilles et gousses",
      "Défoliation prématurée",
      "Réduction du remplissage des graines",
      "Dégradation qualité commerciale"
    ],
    "traitement": [
      "Cuivre bactéricide : oxychlorure de cuivre 50% WP 3 kg/ha",
      "3–4 applications à 10–14 jours d'intervalle"
    ],
    "prevention": [
      "Semences certifiées saines",
      "Éviter les blessures mécaniques",
      "Rotation 2 ans",
      "Éviter l'irrigation aspersion"
    ],
    "solution": "Semences certifiées + cuivre préventif. La bactériose est difficile à traiter, la prévention est primordiale."
  },
  "Viroses du Niébé": {
    "consequences": [
      "Mosaïque, nanisme, déformation des feuilles",
      "Perte partielle à totale de la récolte",
      "Transmission par pucerons non arrêtable chimiquement",
      "Contamination des pieds sains"
    ],
    "traitement": [
      "Pas de traitement curatif contre les virus",
      "Contrôle des pucerons vecteurs : imidaclopride 200 g/L SC 0,5 L/ha",
      "Arrachage des plants infectés"
    ],
    "prevention": [
      "Semis précoce avant pic de pucerons",
      "Variétés résistantes/tolérantes (IT82D-889)",
      "Insecticide systémique au semis contre pucerons"
    ],
    "solution": "Semis précoce + variétés résistantes + contrôle précoce des pucerons vecteurs dès l'émergence."
  },
  "Anthracnose du Niébé": {
    "consequences": [
      "Lésions sur feuilles, tiges et gousses",
      "Décoloration et pourriture des graines",
      "Pertes de rendement 15–40%",
      "Transmission semences → plants"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Azoxystrobine 250 g/L SC 0,5 L/ha",
      "Carbendazime 500 g/L SC 0,5 L/ha"
    ],
    "prevention": [
      "Traitement semences au thirame",
      "Rotation 2 ans minimum",
      "Éviter l'humidité foliaire prolongée"
    ],
    "solution": "Traitement semences + mancozèbe foliaire préventif. Attention à la rotation pour réduire l'inoculum du sol."
  },
  "Pourriture Racinaire du Niébé": {
    "consequences": [
      "Fonte des semis",
      "Flétrissement des plants adultes",
      "Pertes à la levée 20–50%",
      "Réduction du peuplement final"
    ],
    "traitement": [
      "Traitement semences : carboxine + thirame 3 g/kg",
      "Thiophonate-méthyle 70% WP en drench au collet : 1 g/L"
    ],
    "prevention": [
      "Sol bien drainé",
      "Éviter les semis en sol froid et humide",
      "Rotation 3 ans"
    ],
    "solution": "Traitement semences obligatoire + semer en conditions chaudes et bien drainées pour minimiser les pourritures racinaires."
  },
  "Oïdium du Niébé": {
    "consequences": [
      "Poudre blanche couvrant les feuilles",
      "Réduction de la photosynthèse",
      "Défoliation prématurée",
      "Pertes de rendement 20–40%"
    ],
    "traitement": [
      "Soufre mouillable 80% WP 3 kg/ha (préventif)",
      "Tébuconazole 250 g/L EC 0,4 L/ha",
      "Bicarbonate de potassium 3 kg/ha (organique)"
    ],
    "prevention": [
      "Variétés résistantes",
      "Aération des rangs (écartement suffisant)",
      "Éviter les excès d'azote"
    ],
    "solution": "Soufre préventif + variétés résistantes sont suffisants dans la plupart des cas. Éviter les excès d'azote."
  },
  "Cercosporiose Précoce": {
    "consequences": [
      "Taches brunes circulaires sur feuilles âgées",
      "Défoliation massive précoce",
      "Réduction remplissage gousses 20–50%",
      "Affaiblissement général de la plante"
    ],
    "traitement": [
      "Chlorothalonil 720 g/L SC 2,0 L/ha (contact)",
      "Mancozèbe 80% WP 2,5 kg/ha",
      "Tébuconazole 0,5 L/ha si résistances",
      "Intervalle 14 jours, début dès 30 JAS"
    ],
    "prevention": [
      "Rotation céréales-arachide (2 ans minimum)",
      "Enfouissement des résidus",
      "Variétés tolérantes ICRISAT (ICGV 86699)"
    ],
    "solution": "Programme fongicide préventif dès 30 JAS (première application) + rotation biannuelle = protection efficace."
  },
  "Cercosporiose Tardive": {
    "consequences": [
      "Taches angulaires sur feuilles (plus sévères que précoce)",
      "Défoliation totale possible",
      "Pertes de rendement 50–70% sans traitement",
      "Contamination semences possible"
    ],
    "traitement": [
      "Chlorothalonil 720 g/L 2 L/ha",
      "Propiconazole 250 g/L 0,5 L/ha",
      "Iprodione 500 g/L 1 L/ha",
      "Programme 3–4 applications de 30 JAS à récolte"
    ],
    "prevention": [
      "Enfouissement des résidus infectés",
      "Rotation longue avec céréales",
      "Variétés résistantes"
    ],
    "solution": "Programme préventif continu + rotation = seule stratégie efficace contre la cercosporiose tardive très agressive."
  },
  "Rouille de l'Arachide": {
    "consequences": [
      "Pustules orangées sur les deux faces des feuilles",
      "Défoliation et pertes de rendement 30–50%",
      "Développement épidémique rapide",
      "Contamination par les spores transportées par le vent"
    ],
    "traitement": [
      "Triazole : propiconazole 250 g/L 0,5 L/ha",
      "Tébuconazole 250 g/L 0,5 L/ha",
      "Strobilurine : azoxystrobine 0,4 L/ha"
    ],
    "prevention": [
      "Variétés résistantes ICGV",
      "Semis précoce",
      "Surveillance hebdomadaire"
    ],
    "solution": "Triazole préventif dès apparition des premières pustules + variétés résistantes pour les zones à forte pression."
  },
  "Rosette de l'Arachide": {
    "consequences": [
      "Nanisme irréversible et mosaïque chlorotique",
      "Perte de récolte de 50–100% en épidémie",
      "Transmission persistante par pucerons",
      "Aucun traitement curatif"
    ],
    "traitement": [
      "Contrôle pucerons vecteurs : imidaclopride 200 g/L 0,5 L/ha",
      "Arrachage immédiat des plants infectés",
      "Pas de traitement curatif contre le virus"
    ],
    "prevention": [
      "Semis précoce avant pic de pucerons (avant pic de vol)",
      "Variétés résistantes ICGV 86699",
      "Contrôle insecticide systématique dès levée"
    ],
    "solution": "Semis précoce + variétés résistantes + traitement insecticide systémique au semis. La rosette est catastrophique sans prévention."
  },
  "Pourriture des Gousses": {
    "consequences": [
      "Aflatoxines hautement cancérigènes (B1, G1)",
      "Perte totale valeur marchande",
      "Risque majeur de santé publique",
      "Contamination stocks de semences"
    ],
    "traitement": [
      "Traitement post-récolte : propionate d'ammonium ou acide propionique",
      "Stockage hermétique sacs PICS obligatoire",
      "Séchage immédiat < 7% humidité"
    ],
    "prevention": [
      "Récolte à maturité exacte (ne pas laisser traîner)",
      "Irrigation d'appoint en fin de cycle (éviter sécheresse)",
      "Variétés résistantes aux aflatoxines (ICGV 06040)"
    ],
    "solution": "Triple action : irrigation fin de cycle + récolte en temps + séchage immédiat. Priorité de santé publique absolue."
  },
  "Flétrissement à Sclerotium": {
    "consequences": [
      "Flétrissement rapide et irréversible",
      "Mycélium blanc + sclérotes visibles à la base",
      "Perte totale sur plants infectés",
      "Persistance du pathogène dans le sol"
    ],
    "traitement": [
      "Biofongicide Trichoderma harzianum : 5 kg/ha au semis",
      "Aucun traitement chimique curatif économiquement rentable"
    ],
    "prevention": [
      "Rotation 4 ans minimum",
      "Éviter les blessures mécaniques",
      "Sol bien drainé"
    ],
    "solution": "Rotation longue + Trichoderma préventif au semis + bonne gestion du drainage sont les seules options efficaces."
  },
  "Pourriture du Collet de l'Arachide": {
    "consequences": [
      "Étranglement et mort rapide des plants",
      "Réduction du peuplement 20–40%",
      "Pertes en pleine végétation",
      "Sols compactés et humides = conditions idéales pour la maladie"
    ],
    "traitement": [
      "Traitement semences : thirame 80% WP 3 g/kg + carboxine 2 mL/kg",
      "Drench Trichoderma au semis"
    ],
    "prevention": [
      "Sol bien drainé et aéré",
      "Semis en conditions chaudes",
      "Rotation 3 ans"
    ],
    "solution": "Traitement semences systématique + sol bien drainé = prévention suffisante dans la plupart des cas."
  },
  "Mildiou de l'Arachide": {
    "consequences": [
      "Jaunissement systémique et duvet blanc sous feuilles",
      "Plants chétifs et peu productifs",
      "Favorable aux conditions fraîches nocturnes"
    ],
    "traitement": [
      "Métalaxyl traitement semences 6 g m.a./kg",
      "Fosetyl-aluminium 80% WP 2,5 kg/ha en préventif foliaire"
    ],
    "prevention": [
      "Métalaxyl sur semences",
      "Drainage",
      "Variétés résistantes si disponibles"
    ],
    "solution": "Métalaxyl au semis + fosetyl-aluminium préventif en conditions favorables (nuits fraîches, rosée abondante)."
  },
  "Flétrissement Bactérien de l'Arachide": {
    "consequences": [
      "Effondrement vasculaire total et irréversible",
      "Perte de 100% sur plants infectés",
      "Contamination sol par eau",
      "Survie bactérienne pluriannuelle dans le sol"
    ],
    "traitement": [
      "Cuivre bactéricide : hydroxyde de cuivre 77% WP 3 kg/ha (préventif)",
      "Aucun traitement curatif sur plant atteint"
    ],
    "prevention": [
      "Rotation longue 4+ ans",
      "Éviter les champs à antécédents bactériens",
      "Semences certifiées exclusivement"
    ],
    "solution": "Rotation longue + semences certifiées. Une fois le champ contaminé, changer de culture pendant 4 ans minimum."
  },
  "Tache Brune de l'Arachide": {
    "consequences": [
      "Taches brun foncé sur feuilles et tiges",
      "Défoliation précoce",
      "Réduction remplissage gousses",
      "Pertes modérées 10–25%"
    ],
    "traitement": [
      "Chlorothalonil 720 g/L 2 L/ha",
      "Mancozèbe 80% WP 2 kg/ha"
    ],
    "prevention": [
      "Rotation avec céréales",
      "Surveillance à partir de 40 JAS",
      "Résidus enfouis"
    ],
    "solution": "Programme fongicide préventif de 40 JAS à récolte + rotation avec céréales."
  },
  "Bactériose du Coton": {
    "consequences": [
      "Lésions angulaires sur feuilles et bractées",
      "Noircissement et pourriture des capsules",
      "Perte totale de la fibre",
      "Pertes rendement 30–60% en épidémie"
    ],
    "traitement": [
      "Oxychlorure de cuivre 50% WP 3 kg/ha",
      "5–6 applications préventives dès la floraison",
      "Cuivre bactéricide en traitement semences"
    ],
    "prevention": [
      "Semences certifiées traitées (traitement cuivrique)",
      "Rotation avec céréales non-hôtes",
      "Destruction totale des résidus en fin de saison"
    ],
    "solution": "Cuivre préventif (programme de 6 applications) + semences certifiées = protection standard SODECOTON recommandée."
  },
  "Fusariose du Coton": {
    "consequences": [
      "Flétrissement vasculaire soudain malgré l'irrigation",
      "Brunissement interne caractéristique de la tige",
      "Perte totale sur plants infectés",
      "Contamination sol persistante 10–15 ans"
    ],
    "traitement": [
      "Aucun traitement curatif efficace",
      "Nématicide sol préventif (carbofuran 5G 10 kg/ha)",
      "Fumigation du sol en zones très infectées"
    ],
    "prevention": [
      "Variétés résistantes homologuées SODECOTON",
      "Rotation longue 4 ans",
      "Gestion des nématodes à galles (facteur aggravant)"
    ],
    "solution": "Variétés résistantes = seule solution durable. Rotation de 4 ans si champ infecté. Les nématodes favorisent la fusariose."
  },
  "Alternariose du Coton": {
    "consequences": [
      "Taches brunes concentriques sur feuilles",
      "Défoliation précoce compromettant la formation des capsules",
      "Blessures d'insectes = portes d'entrée",
      "Pertes 15–30%"
    ],
    "traitement": [
      "Cuivre bactéricide-fongicide 3 kg/ha",
      "Mancozèbe 80% WP 2 kg/ha"
    ],
    "prevention": [
      "Contrôle rigoureux des insectes perceurs (blessures = entrée)",
      "Éviter irrigation aspersion en soirée",
      "Destruction résidus"
    ],
    "solution": "Contrôle insecticide + cuivre fongicide préventif. Les insectes foreurs sont les principaux facteurs aggravants."
  },
  "Pourriture des Capsules": {
    "consequences": [
      "Noircissement et décomposition des capsules",
      "Perte totale de la fibre dans les capsules infectées",
      "Très fréquente en saison très humide",
      "Pertes 20–50% en année épidémique"
    ],
    "traitement": [
      "Mancozèbe + cuivre combinés",
      "Récolte précoce des capsules déjà ouvertes",
      "Séchage rapide post-récolte"
    ],
    "prevention": [
      "Variétés à capsules à ouverture rapide",
      "Récolte continue et régulière",
      "Éviter l'humidité prolongée en fin de cycle"
    ],
    "solution": "Récolte des capsules ouvertes + fongicide préventif en saisons très humides + variétés à ouverture rapide."
  },
  "Rouille du Coton": {
    "consequences": [
      "Pustules orange-rouges sous les feuilles",
      "Défoliation précoce compromise le remplissage des capsules",
      "Pertes 15–25%"
    ],
    "traitement": [
      "Propiconazole 250 g/L 0,5 L/ha",
      "Tébuconazole 0,5 L/ha"
    ],
    "prevention": [
      "Semis précoce",
      "Variétés résistantes",
      "Surveillance en saison fraîche et humide"
    ],
    "solution": "Triazole préventif dès les premiers signes + semis précoce pour éviter les conditions favorables à la rouille."
  },
  "Nécrose Bactérienne du Coton": {
    "consequences": [
      "Chancres sur tiges avec exsudat bactérien",
      "Nécrose vasculaire étendue",
      "Forme virulente de la bactériose",
      "Mortalité des plants atteints"
    ],
    "traitement": [
      "Hydroxyde de cuivre 77% WP 3 kg/ha",
      "5–6 applications saisonnières"
    ],
    "prevention": [
      "Semences certifiées",
      "Éviter toutes blessures mécaniques",
      "Rotation avec céréales"
    ],
    "solution": "Programme cuivrique préventif systématique + hygiène des semences = protection standard."
  },
  "Corynespora du Coton": {
    "consequences": [
      "Taches circulaires brun clair à centre gris",
      "Réduction de la photosynthèse",
      "Défoliation précoce impactant la production",
      "Pertes 10–20%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Chlorothalonil 720 g/L 2 L/ha"
    ],
    "prevention": [
      "Rotation avec céréales",
      "Aération des parcelles",
      "Élimination des résidus"
    ],
    "solution": "Mancozèbe préventif + bonne gestion agronomique (aération, rotation) sont suffisants."
  },
  "Cercosporiose du Coton": {
    "consequences": [
      "Taches brun clair à centre blanc sur feuilles",
      "Défoliation sévère en conditions humides",
      "Réduction rendement 10–20%"
    ],
    "traitement": [
      "Chlorothalonil 720 g/L 2 L/ha",
      "Mancozèbe 80% WP 2 kg/ha"
    ],
    "prevention": [
      "Éviter irrigation aspersion le soir",
      "Rotation obligatoire",
      "Aération des rangs"
    ],
    "solution": "Gestion de l'humidité foliaire + chlorothalonil préventif en période de risque élevé."
  },
  "Tache Pourpre de l'Oignon": {
    "consequences": [
      "Lésions pourpres-violettes mortelles pour les feuilles",
      "Destruction totale du feuillage en l'absence de traitement",
      "Atteinte des bulbes au stockage",
      "Pertes 40–80% sans protection"
    ],
    "traitement": [
      "Iprodione 500 g/L SC 1,5 L/ha",
      "Mancozèbe 80% WP 2,5 kg/ha",
      "Chlorothalonil 720 g/L 2 L/ha",
      "Programme 7–10 jours d'intervalle"
    ],
    "prevention": [
      "Irrigation au goutte-à-goutte ou à la raie (jamais aspersion)",
      "Rotation 3 ans avec céréales",
      "Densités adaptées pour aération"
    ],
    "solution": "Programme fongicide intensif (iprodione ou mancozèbe) + irrigation localisée = protection efficace dans les zones irriguées sahéliennes."
  },
  "Mildiou de l'Oignon": {
    "consequences": [
      "Taches grises-violettes sur feuilles avec sporulation",
      "Défoliation progressive",
      "Transmission aux bulbes en stockage",
      "Pertes 20–50%"
    ],
    "traitement": [
      "Métalaxyl + mancozèbe (Ridomil Gold MZ) 2,5 kg/ha",
      "Fosetyl-aluminium 80% WP 2,5 kg/ha",
      "Propamocarbe 722 g/L 1,5 L/ha"
    ],
    "prevention": [
      "Métalaxyl sur semences",
      "Irrigation localisée",
      "Variétés résistantes si disponibles"
    ],
    "solution": "Métalaxyl + mancozèbe = association efficace contre le mildiou de l'oignon. Irrigation localisée indispensable."
  },
  "Fusariose Basale de l'Oignon": {
    "consequences": [
      "Pourriture du plateau basal du bulbe",
      "Flétrissement et mort des feuilles",
      "Perte des bulbes au champ et au stockage",
      "Contamination sol persistante"
    ],
    "traitement": [
      "Thiophanate-méthyle 70% WP drench : 1 g/L au transplantage",
      "Aucun traitement curatif efficace sur plant adulte"
    ],
    "prevention": [
      "Rotation 4 ans",
      "Sol bien drainé",
      "Bulbilles et semences certifiées"
    ],
    "solution": "Traitement préventif au transplantage + rotation de 4 ans + sol bien drainé = triple protection nécessaire."
  },
  "Stemphyliose de l'Oignon": {
    "consequences": [
      "Taches brunes à centre pâle sur feuilles",
      "Défoliation progressive en conditions humides",
      "Affaiblissement des bulbes",
      "Pertes 10–25%"
    ],
    "traitement": [
      "Iprodione 500 g/L 1 L/ha",
      "Mancozèbe 80% WP 2 kg/ha"
    ],
    "prevention": [
      "Aération des parcelles",
      "Éviter irrigation aspersion",
      "Destruction des débris végétaux"
    ],
    "solution": "Iprodione préventif + gestion de l'humidité foliaire."
  },
  "Brûlure à Phytophthora": {
    "consequences": [
      "Pourriture molle et aqueuse du collet",
      "Effondrement rapide des plants",
      "Perte totale sur zones engorgées",
      "Favorisée par les pluies intenses"
    ],
    "traitement": [
      "Métalaxyl systémique : Ridomil 25 WP 2,5 kg/ha",
      "Drainage immédiat des zones engorgées"
    ],
    "prevention": [
      "Drainage irréprochable",
      "Éviter les zones en pente ou en bas-fond",
      "Semis sur billons pour élever le collet"
    ],
    "solution": "Drainage = mesure N°1. Semis sur billon + métalaxyl préventif si historique Phytophthora dans la parcelle."
  },
  "Cercosporiose du Sésame": {
    "consequences": [
      "Taches circulaires sur feuilles réduisant la photosynthèse",
      "Défoliation précoce",
      "Réduction de la productivité 10–20%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Chlorothalonil 720 g/L 1,5 L/ha"
    ],
    "prevention": [
      "Rotation annuelle",
      "Aération des rangs",
      "Élimination des résidus infectés"
    ],
    "solution": "Mancozèbe préventif + rotation annuelle + aération."
  },
  "Flétrissement Bactérien du Sésame": {
    "consequences": [
      "Flétrissement vasculaire irréversible",
      "Mort des plants infectés",
      "Contamination du sol par eau d'irrigation",
      "Pertes 15–30%"
    ],
    "traitement": [
      "Cuivre bactéricide préventif : oxychlorure de cuivre 3 kg/ha",
      "Aucun traitement curatif"
    ],
    "prevention": [
      "Semences certifiées",
      "Rotation 3 ans",
      "Drainage"
    ],
    "solution": "Cuivre préventif + semences certifiées + rotation. Champ infecté à éviter 3 ans."
  },
  "Pourriture des Épis à Fusarium": {
    "consequences": [
      "Grains infectés avec mycotoxines (fumonisines)",
      "Réduction rendement 20–40%",
      "Risques sanitaires pour humains et animaux",
      "Contamination des stocks"
    ],
    "traitement": [
      "Fongicide à la soie : propiconazole 250 g/L 0,5 L/ha",
      "Séchage rapide post-récolte < 13% humidité",
      "Stockage hermétique sacs PICS"
    ],
    "prevention": [
      "Insecticide contre foreurs (réduction blessures)",
      "Récolte rapide à maturité",
      "Variétés tolérantes disponibles localement"
    ],
    "solution": "Contrôle des foreurs (entrée du Fusarium) + fongicide à la soie + récolte et séchage rapides."
  },
  "Brûlure du Feuillage": {
    "consequences": [
      "Lésions grises-brunes sur feuilles",
      "Réduction photosynthèse jusqu'à 50%",
      "Pertes de rendement 20–50%",
      "Favorable aux zones humides d'altitude"
    ],
    "traitement": [
      "Azoxystrobine 250 g/L SC 0,5 L/ha",
      "Propiconazole 250 g/L 0,5 L/ha",
      "Application au début de la montaison"
    ],
    "prevention": [
      "Variétés résistantes (H614D, WS403)",
      "Rotation légumineuses-maïs",
      "Éviter les densités excessives"
    ],
    "solution": "Variétés résistantes = mesure principale. Fongicide strobilurine en complément si forte pression."
  },
  "Striure du Maïs": {
    "consequences": [
      "Stries chlorotiques irréversibles (virus)",
      "Nanisme prononcé",
      "Perte partielle à totale selon précocité infection",
      "Transmis par cicadelles"
    ],
    "traitement": [
      "Contrôle cicadelles vecteurs : imidaclopride 0,5 L/ha",
      "Arrachage plants infectés",
      "Pas de traitement curatif"
    ],
    "prevention": [
      "Semis précoce avant pic de cicadelles",
      "Insecticide systémique au semis",
      "Variétés tolérantes locales"
    ],
    "solution": "Semis précoce + traitement insecticide au semis contre les cicadelles vecteurs. Arrachage des plants infectés."
  },
  "Rouille Commune du Maïs": {
    "consequences": [
      "Pustules poudreuses orange-brun sur les deux faces des feuilles",
      "Réduction photosynthèse",
      "Pertes de rendement 5–30% selon la variété",
      "Développement épidémique rapide en altitude"
    ],
    "traitement": [
      "Propiconazole 250 g/L 0,5 L/ha",
      "Azoxystrobine 0,5 L/ha",
      "Application préventive au début de la floraison"
    ],
    "prevention": [
      "Variétés résistantes (W401, CZH0516)",
      "Semis précoce",
      "Surveillance en zones d'altitude > 1 000 m"
    ],
    "solution": "Variétés résistantes = clé. Triazole préventif si variétés sensibles en zone d'altitude humide."
  },
  "Brûlure Bactérienne du Maïs": {
    "consequences": [
      "Lésions aqueuses évoluant en nécrose sur feuilles",
      "Dessèchement progressif du feuillage",
      "Pertes 10–25%"
    ],
    "traitement": [
      "Cuivre bactéricide préventif : 3 kg/ha",
      "Éviter les blessures mécaniques"
    ],
    "prevention": [
      "Rotation avec légumineuses",
      "Élimination résidus infectés",
      "Semences certifiées"
    ],
    "solution": "Cuivre préventif + rotation + bonne gestion des résidus végétaux."
  },
  "Pourriture Grise des Épis": {
    "consequences": [
      "Grains couverts de moisissure grise",
      "Mycotoxines",
      "Dépréciation totale",
      "Favorisée par les dégâts d'insectes"
    ],
    "traitement": [
      "Insecticide contre foreurs (prévention)",
      "Propiconazole à la soie 0,5 L/ha",
      "Séchage rapide"
    ],
    "prevention": [
      "Contrôle des foreurs",
      "Récolte rapide",
      "Séchage à < 13%"
    ],
    "solution": "Réduire les blessures d'insectes + séchage immédiat post-récolte."
  },
  "Pythiose Racinaire du Maïs": {
    "consequences": [
      "Pourriture racinaire et fonte des semis",
      "Réduction du peuplement final",
      "Pertes à la levée 15–40%",
      "Sols engorgés en début de cycle = risque maximum"
    ],
    "traitement": [
      "Métalaxyl traitement semences 6 g m.a./kg",
      "Drainage immédiat"
    ],
    "prevention": [
      "Drainage impératif",
      "Semis sur sols réchauffés > 15°C",
      "Éviter les bas-fonds"
    ],
    "solution": "Métalaxyl semences + semer sur sols bien drainés et réchauffés. Éviter les semis en conditions froides et humides."
  },
  "Virus de la Mosaïque Naine du Maïs (MDMV)": {
    "consequences": [
      "Mosaïque chlorotique irréversible",
      "Nanisme et réduction de la production",
      "Transmission par pucerons",
      "Pas de traitement curatif"
    ],
    "traitement": [
      "Contrôle pucerons : imidaclopride 0,5 L/ha",
      "Arrachage plants viroses",
      "Pas de traitement curatif viral"
    ],
    "prevention": [
      "Semis précoce",
      "Insecticide systémique au semis",
      "Élimination des graminées hôtes en bordure"
    ],
    "solution": "Semis précoce + insecticide systémique + élimination des hôtes sauvages en périphérie des parcelles."
  },
  "Mildiou Fou du Maïs": {
    "consequences": [
      "Déformation anormale des inflorescences (crazy top)",
      "Plants très nanisés sans production",
      "Favorisé par sols inondés en début de cycle"
    ],
    "traitement": [
      "Métalaxyl traitement semences",
      "Drainage immédiat des zones inondées"
    ],
    "prevention": [
      "Éviter les zones inondables",
      "Billon de semis pour élever le collet",
      "Drainage avant semis"
    ],
    "solution": "Métalaxyl semences + drainage. Éviter définitivement les zones inondables pour la culture du maïs."
  },
  "Mildiou de la Tomate": {
    "consequences": [
      "Destruction totale possible en 7–10 jours en conditions humides",
      "Perte de la totalité de la parcelle sans traitement",
      "Touche feuilles, tiges et fruits",
      "Très agressif : P. infestans races modernes"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2,5 kg/ha tous les 5–7 jours",
      "Chlorothalonil 720 g/L 2 L/ha",
      "Cymoxanil 50% WP 0,6 kg/ha (curatif)",
      "Métalaxyl + mancozèbe (Ridomil Gold) si épidémie déclarée"
    ],
    "prevention": [
      "Irrigation au goutte-à-goutte exclusivement",
      "Espacement suffisant (75 × 50 cm)",
      "Variétés résistantes (Tengeru 97, Cal J TM)",
      "Destruction immédiate plants infectés"
    ],
    "solution": "Programme fongicide préventif intensif + irrigation localisée + variétés résistantes. La vitesse de développement du mildiou ne permet pas d'attendre."
  },
  "Alternariose de la Tomate": {
    "consequences": [
      "Taches brunes concentriques caractéristiques sur feuilles âgées",
      "Remonte progressivement vers les feuilles jeunes",
      "Pertes 20–50% sur variétés sensibles",
      "Favorisée par les alternances humidité/sécheresse"
    ],
    "traitement": [
      "Chlorothalonil 720 g/L 2 L/ha",
      "Iprodione 500 g/L 1 L/ha",
      "Azoxystrobine 0,5 L/ha"
    ],
    "prevention": [
      "Éliminer les feuilles basses en début de cycle",
      "Rotation 2 ans",
      "Irrigation localisée"
    ],
    "solution": "Élimination feuilles du bas + chlorothalonil préventif + rotation biannuelle."
  },
  "Pourriture des Racines de la Tomate": {
    "consequences": [
      "Fonte des semis en pépinière",
      "Étranglement brun à la base du plant adulte",
      "Flétrissement et mort soudaine",
      "Pertes 20–40% dans les sols lourds"
    ],
    "traitement": [
      "Thiophanate-méthyle 70% WP drench 1 g/L",
      "Trichoderma harzianum drench 5 kg/ha au transplantage"
    ],
    "prevention": [
      "Sol bien drainé, structure légère",
      "Eviter les surarrosages",
      "Rotation 3 ans"
    ],
    "solution": "Trichoderma préventif au transplantage + sol léger et bien drainé."
  },
  "Nématodes à Galles de la Tomate": {
    "consequences": [
      "Galles racinaires bloquant l'absorption d'eau et nutriments",
      "Flétrissement et nanisme chroniques",
      "Pertes 30–80% en sols sableux",
      "Persistance pluriannuelle dans le sol"
    ],
    "traitement": [
      "Carbofuran 5G granulé 10 kg/ha au semis",
      "Oxamyl 24% SL 3 L/ha",
      "Solarisation du sol 4–6 semaines (très efficace)"
    ],
    "prevention": [
      "Rotation céréales non-hôtes (maïs, sorgho)",
      "Solarisation avant plantation",
      "Compost organique de bonne qualité",
      "Variétés résistantes Mi (Caraïbo, Maxifort porte-greffe)"
    ],
    "solution": "Solarisation + rotation + variétés résistantes Mi = approche intégrée efficace. Carbofuran en dernier recours."
  },
  "Verticilliose de la Tomate": {
    "consequences": [
      "Jaunissement et flétrissement unilatéral caractéristiques",
      "Décoloration vasculaire brun-gris à la coupe",
      "Mort progressive de la plante",
      "Champignon persistant 10+ ans dans le sol"
    ],
    "traitement": [
      "Aucun traitement curatif efficace",
      "Solarisation préventive du sol",
      "Carbendazime drench préventif 0,5 g/L"
    ],
    "prevention": [
      "Rotation de 4 ans",
      "Variétés résistantes V (indiquées en catalogue)",
      "Solarisation"
    ],
    "solution": "Variétés résistantes V + rotation 4 ans + solarisation = seule stratégie durable face à la verticilliose."
  },
  "Fusariose de la Tomate": {
    "consequences": [
      "Flétrissement vasculaire progressif débutant par les feuilles basses",
      "Brunissement interne caractéristique à la coupe",
      "Mort de la plante en 1–3 semaines",
      "Survie du champignon dans le sol 10–15 ans"
    ],
    "traitement": [
      "Aucun traitement curatif économiquement viable",
      "Fongicides systémiques en préventif : carbendazime 0,5 g/L drench"
    ],
    "prevention": [
      "Variétés résistantes F (obligatoires en zones infectées)",
      "Rotation longue",
      "Désinfection sol à la vapeur ou solarisation"
    ],
    "solution": "Variétés résistantes F = investissement indispensable. Jamais replanter de tomates sur un sol infecté sans rotation longue."
  },
  "Mildiou du Piment": {
    "consequences": [
      "Taches jaunes dessus + duvet blanc-gris dessous des feuilles",
      "Défoliation rapide en conditions humides",
      "Pertes importantes en saison des pluies"
    ],
    "traitement": [
      "Métalaxyl + mancozèbe 2,5 kg/ha",
      "Fosetyl-aluminium 80% WP 2,5 kg/ha"
    ],
    "prevention": [
      "Irrigation localisée (jamais aspersion)",
      "Aération des parcelles",
      "Variétés tolérantes si disponibles"
    ],
    "solution": "Métalaxyl + mancozèbe + irrigation localisée = triple protection efficace."
  },
  "Chlorose Ferrique du Piment": {
    "consequences": [
      "Jaunissement internervaire des jeunes feuilles",
      "Croissance ralentie et production réduite",
      "Causée par pH excessif, non par champignon",
      "Irréversible sans correction du pH"
    ],
    "traitement": [
      "Chélate de fer (EDTA 6%) : 3 kg/ha en pulvérisation foliaire ou fertirrigation",
      "Acidification du sol : soufre agricole 200–400 kg/ha"
    ],
    "prevention": [
      "Analyse de sol préalable (pH cible 6,0–6,8)",
      "Apport de matière organique pour tamponner le pH",
      "Eviter la sur-chaulage"
    ],
    "solution": "Analyse de sol systématique + correction du pH avant plantation. Chélate de fer en urgence sur plants déjà atteints."
  },
  "Nématodes à Galles du Piment": {
    "consequences": [
      "Galles sur racines bloquant l'absorption",
      "Nanisme et flétrissement chroniques malgré irrigation",
      "Très fréquent dans les sols maraîchers sableux",
      "Persistance pluriannuelle"
    ],
    "traitement": [
      "Carbofuran 5G 10 kg/ha",
      "Solarisation 4–6 semaines",
      "Purpureocillium lilacinum biologique 5 kg/ha"
    ],
    "prevention": [
      "Rotation maïs/sorgho",
      "Solarisation",
      "Compost organique de qualité"
    ],
    "solution": "Solarisation + rotation = approche durable. Biologique (Purpureocillium) en agriculture raisonnée."
  },
  "Anthracnose du Piment": {
    "consequences": [
      "Lésions brunes enfoncées sur fruits",
      "Acervules orange en conditions humides",
      "Pertes post-récolte importantes (30–50%)",
      "Transmission par semences infectées"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2,5 kg/ha",
      "Azoxystrobine 250 g/L 0,5 L/ha",
      "Iprodione 1 L/ha"
    ],
    "prevention": [
      "Récolte en conditions sèches",
      "Rotation 2 ans",
      "Semences certifiées traitées",
      "Séchage rapide post-récolte"
    ],
    "solution": "Programme fongicide + récolte en conditions sèches + séchage rapide = protection intégrée nécessaire."
  },
  "Phytophthora du Piment": {
    "consequences": [
      "Pourriture molle et aqueuse du collet et des racines",
      "Effondrement en 24–48h des plants infectés",
      "Destruction des fruits (pourriture)",
      "Considéré comme la pire maladie du piment en zone humide tropicale"
    ],
    "traitement": [
      "Métalaxyl systémique urgent : Ridomil 25 WP 2,5 kg/ha",
      "Drainage immédiat de la parcelle",
      "Destruction des plants infectés"
    ],
    "prevention": [
      "Drainage impératif — jamais cultiver en bas-fond",
      "Rotation 3 ans",
      "Billonnage pour élever le collet",
      "Métalaxyl préventif si historique"
    ],
    "solution": "Drainage = mesure N°1 absolue. Un sol engorgé même brièvement suffit à déclencher l'épidémie. Billonnage systématique."
  },
  "Sigatoka Noire": {
    "consequences": [
      "Destruction totale du feuillage en 3–6 mois",
      "Réduction rendement 50–100% sans traitement",
      "Maturation prématurée des régimes",
      "Maladie la plus grave de la banane plantain en Afrique"
    ],
    "traitement": [
      "Triazole systémique : propiconazole 250 g/L 1 L/ha ou tébuconazole 1 L/ha",
      "En alternance avec strobilurine : azoxystrobine 1 L/ha",
      "Application tous les 21 jours en saison des pluies",
      "Traitements aériens dans les grandes exploitations"
    ],
    "prevention": [
      "Variétés résistantes CARBAP : FHIA 21, CRBP 039",
      "Gestion rigoureuse des feuilles infectées (effeuillage)",
      "Désherbage pour réduire l'humidité"
    ],
    "solution": "Programme fongicide systémique en alternance triazole/strobilurine toutes les 3 semaines = standard industriel. Variétés résistantes pour petits producteurs."
  },
  "Fusariose de la Banane (Panama)": {
    "consequences": [
      "Jaunissement et effondrement irréversible du pseudotronc",
      "Perte totale de la plante infectée",
      "Contamination du sol pour 30+ ans",
      "Race TR4 = menace mondiale"
    ],
    "traitement": [
      "Aucun traitement curatif efficace",
      "Isolation et destruction totale des plants infectés",
      "Désinfection des outils (hypochlorite 10%)",
      "Biofongicide Trichoderma en préventif"
    ],
    "prevention": [
      "Plants certifiés indemnes exclusivement",
      "Quarantaine stricte des zones infectées",
      "Désinfection outils entre chaque opération",
      "Variétés résistantes à la TR4"
    ],
    "solution": "Prévention absolue = seule solution. Une fois le champ infecté, abandon de la culture pendant 20–30 ans. Utiliser uniquement des plants certifiés."
  },
  "Maladie du Moko": {
    "consequences": [
      "Flétrissement vasculaire rapide irréversible",
      "Suintement bactérien caractéristique à la coupe",
      "Transmission par insectes pollinisateurs et outils",
      "Perte totale du pied infecté"
    ],
    "traitement": [
      "Aucun traitement curatif",
      "Arrachage et destruction totale des plants infectés + voisins",
      "Cuivre préventif sur blessures de coupe"
    ],
    "prevention": [
      "Désinfection obligatoire de tous les outils (eau javellisée 10%)",
      "Éviter les blessures inutiles",
      "Plants certifiés sains"
    ],
    "solution": "Hygiène absolue des outils = mesure N°1. Tout outil non désinfecté est un vecteur potentiel du moko."
  },
  "Nématodes de la Banane": {
    "consequences": [
      "Nécrose des racines corticales (Radopholus, Pratylenchus)",
      "Déstabilisation et chute des bananiers",
      "Réduction absorption d'eau et nutriments",
      "Pertes 30–50% de la production"
    ],
    "traitement": [
      "Carbofuran 5G 30 kg/ha au pied des plants",
      "Fenamiphos 400 g/L EC 5 L/ha",
      "Biologique : Purpureocillium lilacinum 10 kg/ha"
    ],
    "prevention": [
      "Plants certifiés nématode-free (vitroplants)",
      "Rotation avec cultures non-hôtes entre cycles",
      "Compost organique de qualité"
    ],
    "solution": "Vitroplants certifiés + carbofuran préventif au pied + compost organique pour stimuler les prédateurs naturels."
  },
  "Maladie des Taches Noires (Cordana)": {
    "consequences": [
      "Taches brunes à bords foncés sur feuilles",
      "Réduction photosynthèse",
      "Défoliation modérée",
      "Pertes 10–20%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Propiconazole 0,5 L/ha"
    ],
    "prevention": [
      "Élimination des feuilles mortes",
      "Aération des plantations",
      "Fertilisation équilibrée"
    ],
    "solution": "Gestion sanitaire des feuilles + mancozèbe préventif. Moins sévère que la sigatoka noire."
  },
  "Pourriture des Racines de la Patate Douce": {
    "consequences": [
      "Pourriture des racines et tubercules",
      "Réduction du rendement et de la qualité",
      "Contamination du sol"
    ],
    "traitement": [
      "Carbendazime drench 0,5 g/L",
      "Trichoderma harzianum 5 kg/ha"
    ],
    "prevention": [
      "Sol bien drainé",
      "Boutures saines certifiées",
      "Rotation annuelle"
    ],
    "solution": "Sol drainé + boutures certifiées + Trichoderma préventif = protection efficace."
  },
  "Mildiou de la Patate Douce": {
    "consequences": [
      "Taches chlorotiques sur feuilles",
      "Déformation des inflorescences",
      "Réduction du rendement",
      "Favorisé par sols inondés"
    ],
    "traitement": [
      "Métalaxyl + mancozèbe (Ridomil Gold) 2,5 kg/ha",
      "Drainage immédiat"
    ],
    "prevention": [
      "Drainage",
      "Boutures saines",
      "Rotation",
      "Éviter sols inondables"
    ],
    "solution": "Métalaxyl + drainage. Éviter les zones à risque d'engorgement pour la patate douce."
  },
  "Nématodes à Galles de la Patate Douce": {
    "consequences": [
      "Galles sur tubérosités et racines",
      "Réduction absorption nutriments",
      "Déformation des tubercules (valeur marchande nulle)",
      "Pertes 30–60%"
    ],
    "traitement": [
      "Carbofuran 5G 10 kg/ha",
      "Solarisation 4 semaines"
    ],
    "prevention": [
      "Rotation avec céréales",
      "Solarisation",
      "Boutures certifiées indemnes",
      "Compost organique"
    ],
    "solution": "Rotation + solarisation + boutures certifiées. Même approche que pour la tomate et le piment."
  },
  "Cercosporiose de la Patate Douce": {
    "consequences": [
      "Taches circulaires brunes à centre blanc",
      "Défoliation prématurée réduisant la photosynthèse",
      "Tubercules de petite taille",
      "Pertes 15–25%"
    ],
    "traitement": [
      "Mancozèbe 80% WP 2 kg/ha",
      "Carbendazime 500 g/L 0,5 L/ha"
    ],
    "prevention": [
      "Rotation annuelle",
      "Boutures saines",
      "Aération des rangs"
    ],
    "solution": "Mancozèbe préventif + rotation + boutures saines = protection suffisante dans la plupart des contextes."
  },
  "Pourriture Sèche de la Patate Douce": {
    "consequences": [
      "Noircissement interne et dessèchement des tubercules",
      "Tubercules momifiés invendables",
      "Développement lors du stockage",
      "Blessures de récolte = porte d'entrée principale"
    ],
    "traitement": [
      "Aucun traitement curatif après infection",
      "Thiabendazole 450 g/L SC 1 L/ha en trempage des boutures"
    ],
    "prevention": [
      "Récolte sans blessures (outils bien affûtés)",
      "Séchage rapide 24–48h post-récolte",
      "Stockage bien ventilé (< 85% HR)",
      "Rotation obligatoire"
    ],
    "solution": "Rigueur de récolte (zéro blessure) + séchage rapide = prévention quasi totale de la pourriture sèche."
  },
  "Blast du Riz": {
    "consequences": [
      "Lésions losangiques sur feuilles et nécrose du cou de l'épi",
      "Pertes de 10–80% selon variété et stade",
      "Maladie la plus grave du riz dans le monde",
      "Destruction totale de l'épi (neck blast) si infection tardive"
    ],
    "traitement": [
      "Tricyclazole 75% WP 0,5 kg/ha (systémique spécifique)",
      "Isoprothiolane 40% EC 1 L/ha",
      "Carbendazime 500 g/L 0,5 L/ha",
      "Traitement préventif à l'initiation paniculaire"
    ],
    "prevention": [
      "Variétés résistantes WARDA/AfricaRice (WAB 56-104, ITA 306)",
      "Éviter les excès d'azote (sensibilité accrue)",
      "Irrigation intermittente (réduction humidité foliaire)"
    ],
    "solution": "Tricyclazole préventif à l'initiation paniculaire + variétés résistantes = protection standard recommandée par ADRAO/AfricaRice."
  },
  "Rouille du Riz": {
    "consequences": [
      "Pustules orange-brun sur feuilles",
      "Pertes significatives en saisons très humides",
      "Défoliation prématurée",
      "Moins fréquente que le blast mais localement importante"
    ],
    "traitement": [
      "Propiconazole 250 g/L 0,5 L/ha",
      "Triazoles systémiques"
    ],
    "prevention": [
      "Variétés résistantes",
      "Semis précoce",
      "Rotation avec légumineuses"
    ],
    "solution": "Triazole préventif en saisons humides prolongées + variétés résistantes si disponibles."
  },
  "Mildiou du Riz": {
    "consequences": [
      "Duvet blanc sur feuilles et déformation des épis",
      "Plants chétifs et peu productifs",
      "Favorisé par les rizières inondées en début de végétation"
    ],
    "traitement": [
      "Métalaxyl traitement semences 6 g m.a./kg",
      "Métalaxyl 25 WP 2,5 kg/ha foliaire préventif"
    ],
    "prevention": [
      "Métalaxyl semences obligatoire",
      "Gestion rationnelle de l'eau (pas d'inondation prolongée en début de végétation)",
      "Variétés résistantes"
    ],
    "solution": "Métalaxyl semences + gestion hydrique rational. Le mildiou du riz est prévenable par la maîtrise de l'eau."
  },
  "Maladie des Gaines et Taches (Rhizoctonia)": {
    "consequences": [
      "Lésions ovales gris-vert sur gaines foliaires",
      "Progression vers le haut pouvant atteindre l'épi",
      "2e maladie du riz dans le monde",
      "Pertes de rendement 10–40% selon l'incidence"
    ],
    "traitement": [
      "Validamycine 3% AS 3 L/ha (très efficace, systémique)",
      "Azoxystrobine 250 g/L 0,5 L/ha",
      "Carbendazime 500 g/L 0,5 L/ha"
    ],
    "prevention": [
      "Réduire les densités de semis (ne pas dépasser 100 kg semences/ha)",
      "Modérer les apports d'azote",
      "Variétés tolérantes à la rhizoctone"
    ],
    "solution": "Réduction des densités + modération de l'azote = mesures culturales efficaces. Validamycine si incidence > 10% des talles atteintes."
  }
};


var ELVIRA_SOL_TESTS = [
  {
    "titre": "Test du boudin (texture)",
    "desc": "Prenez une poignée de sol humide. Essayez de former un boudin de 3 mm en le roulant entre vos paumes. Sol sableux : impossible — s'effrite. Sol limoneux : boudin fragile, se fissure. Sol argilo-limoneux : boudin stable. Sol argileux : boudin solide, plastique, collant."
  },
  {
    "titre": "Test du ruban (argile)",
    "desc": "Après le boudin, appuyez avec le pouce pour former un ruban entre pouce et index. < 1 cm : sol sableux (< 15% argile). 1–2 cm : sol limoneux (15–25% argile). 2–4 cm : sol argilo-limoneux (25–40%). > 4 cm : sol argileux (> 40% argile)."
  },
  {
    "titre": "Test de la jarre (granulométrie)",
    "desc": "Remplissez un bocal d'eau à moitié + sol, agitez, laissez reposer 24h. Couche du bas : sable (se dépose en 1 min). Couche intermédiaire : limon (se dépose en 1h). Couche du haut : argile (reste en suspension). Matière organique flotte en surface."
  },
  {
    "titre": "Test pH terrain",
    "desc": "Versez quelques gouttes de vinaigre sur le sol. Effervescence vive : sol calcaire (pH > 7,5) → risque chlorose ferrique. Pas de réaction : pH probablement normal (5,5–7,0). Utilisez un kit pH universel (papier ou digital) pour mesure précise."
  },
  {
    "titre": "Test de drainage",
    "desc": "Creusez un trou de 30 cm × 30 cm × 30 cm. Remplissez d'eau. Observez. Vidange < 30 min : sol bien drainé (sableux/limoneux). Vidange 30 min–2h : drainage acceptable. Vidange > 2h : sol mal drainé → risque engorgement, Phytophthora, Fusarium."
  }
];


var ELVIRA_PHYTO = [
  {
    "matiere": "Métalaxyl",
    "specialite": "Apron Star WS",
    "mode": "Semences",
    "cibles": "Mildiou (oomycètes)",
    "dose": "6 g m.a./kg semences",
    "remarques": "Systémique – protège dès la germination"
  },
  {
    "matiere": "Tébuconazole",
    "specialite": "Folicur 250 EC",
    "mode": "Foliaire",
    "cibles": "Rouilles, anthracnose, fusariose",
    "dose": "0,5 L/ha",
    "remarques": "Triazole systémique – 14 jours intervalle"
  },
  {
    "matiere": "Propiconazole",
    "specialite": "Tilt 250 EC",
    "mode": "Foliaire",
    "cibles": "Rouilles, cercosporiose, blast",
    "dose": "0,5 L/ha",
    "remarques": "Triazole systémique"
  },
  {
    "matiere": "Azoxystrobine",
    "specialite": "Amistar 250 SC",
    "mode": "Foliaire",
    "cibles": "Spectre large polyvalent",
    "dose": "0,5 L/ha",
    "remarques": "Strobilurine – résistances possibles"
  },
  {
    "matiere": "Mancozèbe",
    "specialite": "Dithane M-45",
    "mode": "Foliaire",
    "cibles": "Spectre large contact",
    "dose": "2,5 kg/ha",
    "remarques": "Contact préventif – pas curatif"
  },
  {
    "matiere": "Chlorothalonil",
    "specialite": "Daconil 720 SC",
    "mode": "Foliaire",
    "cibles": "Cercosporiose, mildiou, alternariose",
    "dose": "2 L/ha",
    "remarques": "Contact préventif polyvalent"
  },
  {
    "matiere": "Iprodione",
    "specialite": "Rovral 50 WP",
    "mode": "Foliaire",
    "cibles": "Sclérotinia, botrytis, tache pourpre",
    "dose": "1,5 L/ha",
    "remarques": "Dicarboximide systémique"
  },
  {
    "matiere": "Tricyclazole",
    "specialite": "Beam 75 WP",
    "mode": "Foliaire",
    "cibles": "Blast du riz (spécifique)",
    "dose": "0,5 kg/ha",
    "remarques": "Spécifique blast – préventif à l'initiation paniculaire"
  },
  {
    "matiere": "Validamycine",
    "specialite": "Validacin 3 AS",
    "mode": "Foliaire",
    "cibles": "Rhizoctonia du riz",
    "dose": "3 L/ha",
    "remarques": "Systémique – très efficace sur Rhizoctonia"
  },
  {
    "matiere": "Carbofuran",
    "specialite": "Furadan 5G",
    "mode": "Sol",
    "cibles": "Nématodes à galles",
    "dose": "10 kg/ha",
    "remarques": "Granulé sol – manipuler avec EPI"
  },
  {
    "matiere": "Cuivre (oxy.)",
    "specialite": "Cuprofix 50 WP",
    "mode": "Foliaire",
    "cibles": "Maladies bactériennes",
    "dose": "3 kg/ha",
    "remarques": "Bactéricide-fongicide contact"
  },
  {
    "matiere": "Carboxine",
    "specialite": "Vitavax 200 FS",
    "mode": "Semences",
    "cibles": "Caries, charbons, fusariose",
    "dose": "2 mL/kg",
    "remarques": "Systémique semences large spectre"
  },
  {
    "matiere": "Thirame",
    "specialite": "Thiram 80 WP",
    "mode": "Semences",
    "cibles": "Fontes de semis, ergot",
    "dose": "3 g/kg",
    "remarques": "Contact semences – éviter contact cutané"
  },
  {
    "matiere": "Trichoderma",
    "specialite": "Trichodex WP",
    "mode": "Sol/Drench",
    "cibles": "Sclerotium, Fusarium, Rhizoctonia",
    "dose": "5 kg/ha",
    "remarques": "Biologique — compatible agriculture raisonnée"
  }
];


/* ═══════════════════════════════════════════════════════════
   PRODUITS ORGANIQUES — Alternatives biologiques & naturelles
   Sources : ICRISAT, IRAD, FAO, CARBAP — Extrême-Nord Cameroun
   ═══════════════════════════════════════════════════════════ */
var ELVIRA_ORGANIC = [
  {
    "nom": "Trichoderma harzianum",
    "type": "Biofongicide",
    "fr": "Trichoderma harzianum (Trichodex WP)",
    "en": "Trichoderma harzianum (Trichodex WP)",
    "ciblesFr": "Fusarium, Rhizoctonia, Sclerotium, pourriture racinaire",
    "ciblesEn": "Fusarium, Rhizoctonia, Sclerotium, root rot",
    "dose": "5–10 kg/ha au sol ou en drench",
    "modeFr": "Application au sol avant semis ou au transplantage",
    "modeEn": "Soil application before sowing or at transplanting",
    "descFr": "Champignon antagoniste naturel qui colonise la rhizosphère et produit des enzymes détruisant les pathogènes fongiques du sol. Compatible avec l'agriculture biologique et les petits exploitants.",
    "descEn": "Natural antagonist fungus that colonises the rhizosphere and produces enzymes destroying soil fungal pathogens. Compatible with organic farming and smallholders.",
    "cultures": ["sorgho","mil","niebe","arachide","coton","mais","tomate","piment","banane","patate_douce","riz"]
  },
  {
    "nom": "Purpureocillium lilacinum",
    "type": "Bionématicide",
    "fr": "Purpureocillium lilacinum (PL Plus)",
    "en": "Purpureocillium lilacinum (PL Plus)",
    "ciblesFr": "Nématodes à galles (Meloidogyne spp.), nématodes des racines",
    "ciblesEn": "Root-knot nematodes (Meloidogyne spp.), root nematodes",
    "dose": "5–10 kg/ha au sol",
    "modeFr": "Incorporation au sol avant plantation ou en drench autour des plants",
    "modeEn": "Soil incorporation before planting or drench around plants",
    "descFr": "Champignon entomopathogène parasitant les œufs et larves de nématodes. Alternative biologique aux nématicides chimiques (carbofuran). Recommandé par l'ICRISAT pour les sols maraîchers sahéliens.",
    "descEn": "Entomopathogenic fungus parasitising nematode eggs and larvae. Biological alternative to chemical nematicides (carbofuran). Recommended by ICRISAT for Sahelian market garden soils.",
    "cultures": ["tomate","piment","banane","patate_douce","arachide","niebe"]
  },
  {
    "nom": "Cuivre (oxychlorure / hydroxyde)",
    "type": "Fongicide-bactéricide naturel",
    "fr": "Cuivre (Cuprofix 50 WP / Kocide)",
    "en": "Copper (Cuprofix 50 WP / Kocide)",
    "ciblesFr": "Maladies bactériennes, mildiou, alternariose, anthracnose",
    "ciblesEn": "Bacterial diseases, downy mildew, alternaria, anthracnose",
    "dose": "3 kg/ha en préventif, tous les 10–14 jours",
    "modeFr": "Pulvérisation foliaire préventive. Homologué en agriculture biologique à doses contrôlées.",
    "modeEn": "Preventive foliar spray. Approved for organic farming at controlled doses.",
    "descFr": "Le cuivre est l'un des fongicides-bactéricides les plus anciens et les plus fiables. Utilisé en agriculture biologique certifiée. Efficace sur la bactériose du niébé, du coton et la sigatoka de la banane.",
    "descEn": "Copper is one of the oldest and most reliable fungicide-bactericides. Used in certified organic farming. Effective on cowpea and cotton bacterial blight and banana sigatoka.",
    "cultures": ["niebe","coton","sesame","banane","tomate","piment","oignon"]
  },
  {
    "nom": "Soufre mouillable",
    "type": "Fongicide naturel",
    "fr": "Soufre mouillable 80% WP (Thiovit Jet)",
    "en": "Wettable sulphur 80% WP (Thiovit Jet)",
    "ciblesFr": "Oïdium, rouille légère, acariens",
    "ciblesEn": "Powdery mildew, light rust, mites",
    "dose": "3 kg/ha, tous les 10 jours en conditions favorables",
    "modeFr": "Pulvérisation foliaire. Ne pas appliquer par temps chaud (> 35°C) pour éviter la phytotoxicité.",
    "modeEn": "Foliar spray. Do not apply in hot weather (> 35°C) to avoid phytotoxicity.",
    "descFr": "Le soufre est autorisé en agriculture biologique. Particulièrement efficace contre l'oïdium du niébé. Eviter par vents forts et chaleur excessive (Extrême-Nord : appliquer tôt le matin).",
    "descEn": "Sulphur is authorised in organic farming. Particularly effective against cowpea powdery mildew. Avoid during strong winds and excessive heat (Far North: apply early morning).",
    "cultures": ["niebe","sorgho","coton","oignon"]
  },
  {
    "nom": "Huile de neem (Azadirachta indica)",
    "type": "Biopesticide",
    "fr": "Huile de neem (Azal 5 EC ou préparation locale)",
    "en": "Neem oil (Azal 5 EC or local preparation)",
    "ciblesFr": "Pucerons vecteurs de virus, cicadelles, insectes ravageurs, oïdium léger",
    "ciblesEn": "Aphid virus vectors, leafhoppers, pest insects, light powdery mildew",
    "dose": "5–10 L/ha de préparation à 1–2% d'huile de neem",
    "modeFr": "Pulvérisation foliaire le soir ou tôt le matin. Répéter tous les 7–10 jours. Le neem est disponible localement au Cameroun (arbre commun au Sahel).",
    "modeEn": "Foliar spray in the evening or early morning. Repeat every 7–10 days. Neem is locally available in Cameroon (common Sahel tree).",
    "descFr": "L'azadirachtine (principe actif du neem) inhibe le développement des insectes et repousse les ravageurs. Très utilisé en lutte intégrée au Sahel. Disponible localement, coût très bas.",
    "descEn": "Azadirachtin (neem active ingredient) inhibits insect development and repels pests. Widely used in integrated pest management in the Sahel. Locally available, very low cost.",
    "cultures": ["niebe","arachide","coton","mais","tomate","piment","oignon","sesame"]
  },
  {
    "nom": "Compost organique mûr",
    "type": "Amendement biologique",
    "fr": "Compost organique mûr / fumure organique",
    "en": "Mature organic compost / organic manure",
    "ciblesFr": "Amélioration de la résistance générale, stimulation des agents antagonistes du sol",
    "ciblesEn": "General resistance improvement, stimulation of soil antagonist agents",
    "dose": "5–15 t/ha selon la culture et le type de sol",
    "modeFr": "Incorporation au sol avant semis. Favorise la flore microbienne antagoniste naturelle (Trichoderma, Bacillus).",
    "modeEn": "Soil incorporation before sowing. Promotes natural antagonist microbial flora (Trichoderma, Bacillus).",
    "descFr": "Le compost bien mûr stimule la vie microbienne du sol, renforce la résistance naturelle des plantes et réduit la pression des agents pathogènes racinaires. Pratique clé de l'agriculture durable au Sahel.",
    "descEn": "Well-matured compost stimulates soil microbial life, strengthens plants' natural resistance and reduces root pathogen pressure. Key practice for sustainable Sahelian agriculture.",
    "cultures": ["sorgho","mil","niebe","arachide","coton","oignon","sesame","mais","tomate","piment","banane","patate_douce","riz"]
  },
  {
    "nom": "Bacillus subtilis",
    "type": "Biofongicide bactérien",
    "fr": "Bacillus subtilis (Serenade ASO)",
    "en": "Bacillus subtilis (Serenade ASO)",
    "ciblesFr": "Botrytis, Alternaria, Fusarium, Sclerotinia, mildiou précoce",
    "ciblesEn": "Botrytis, Alternaria, Fusarium, Sclerotinia, early downy mildew",
    "dose": "4–8 L/ha en pulvérisation foliaire ou drench",
    "modeFr": "Pulvérisation préventive tous les 7–14 jours. Compatible avec la plupart des fongicides chimiques en mélange.",
    "modeEn": "Preventive spray every 7–14 days. Compatible with most chemical fungicides in mixtures.",
    "descFr": "La bactérie Bacillus subtilis produit des lipopeptides antifongiques et colonise la surface des feuilles, empêchant l'établissement des pathogènes. Autorisé en agriculture biologique.",
    "descEn": "Bacillus subtilis bacteria produce antifungal lipopeptides and colonise leaf surfaces, preventing pathogen establishment. Authorised for organic farming.",
    "cultures": ["tomate","piment","oignon","arachide","niebe","coton","mais"]
  },
  {
    "nom": "Solarisation du sol",
    "type": "Méthode physique biologique",
    "fr": "Solarisation du sol (bâche plastique transparente)",
    "en": "Soil solarisation (transparent plastic mulch)",
    "ciblesFr": "Nématodes, Fusarium, Sclerotium, Pythium, Phytophthora, mauvaises herbes",
    "ciblesEn": "Nematodes, Fusarium, Sclerotium, Pythium, Phytophthora, weeds",
    "dose": "4–6 semaines de bâchage en pleine saison sèche (janvier–mars à l'Extrême-Nord)",
    "modeFr": "Humidifier le sol, couvrir d'une bâche plastique transparente 25–50 µm, laisser en place 4–6 semaines. La chaleur (60–70°C à 5 cm) détruit la plupart des pathogènes et graines de mauvaises herbes.",
    "modeEn": "Moisten soil, cover with transparent 25–50 µm plastic film, leave in place 4–6 weeks. Heat (60–70°C at 5 cm) destroys most pathogens and weed seeds.",
    "descFr": "Technique biologique très efficace et accessible aux petits producteurs de l'Extrême-Nord. Particulièrement recommandée avant la culture de tomate, piment et oignon dans les périmètres irrigués de Maroua et Maga.",
    "descEn": "Very effective biological technique accessible to small producers in the Far North. Particularly recommended before tomato, pepper and onion cultivation in Maroua and Maga irrigated areas.",
    "cultures": ["tomate","piment","oignon","patate_douce","banane","niebe","arachide"]
  },
  {
    "nom": "Rotation culturale",
    "type": "Pratique agronomique",
    "fr": "Rotation culturale (céréales → légumineuses → maraîchage)",
    "en": "Crop rotation (cereals → legumes → vegetables)",
    "ciblesFr": "Tous pathogènes du sol, nématodes, réduction de l'inoculum général",
    "ciblesEn": "All soil pathogens, nematodes, reduction of general inoculum",
    "dose": "Minimum 2–3 ans pour les céréales, 4 ans pour les Solanacées",
    "modeFr": "Schéma recommandé Extrême-Nord : Sorgho/Mil (an 1) → Niébé/Arachide (an 2) → Oignon/Sésame (an 3) → retour céréales. Interrompre le cycle des maladies spécifiques à chaque culture.",
    "modeEn": "Recommended Far North scheme: Sorghum/Millet (yr 1) → Cowpea/Groundnut (yr 2) → Onion/Sesame (yr 3) → back to cereals. Break the disease cycle specific to each crop.",
    "descFr": "La rotation est la mesure préventive la plus efficace et la moins coûteuse. Elle réduit de 60 à 80% la pression des pathogènes du sol sans aucun intrant chimique. Base de toute gestion intégrée des maladies.",
    "descEn": "Rotation is the most effective and cheapest preventive measure. It reduces soil pathogen pressure by 60–80% without any chemical input. Foundation of all integrated disease management.",
    "cultures": ["sorgho","mil","niebe","arachide","coton","oignon","sesame","mais","tomate","piment","patate_douce","riz"]
  },
  {
    "nom": "Microdosage ICRISAT (4 g urée/poquet)",
    "type": "Technique agronomique ICRISAT",
    "fr": "Microdosage fertilisation (ICRISAT)",
    "en": "Fertiliser microdosing (ICRISAT)",
    "ciblesFr": "Renforcement général de la plante, réduction du stress favorisant les maladies",
    "ciblesEn": "General plant strengthening, reduction of disease-favouring stress",
    "dose": "4 g d'urée par poquet au semis + 4 g au tallage",
    "modeFr": "Placer 4 g d'urée (soit 1 bouchon de bouteille) dans chaque poquet à 5 cm de la graine au semis. Recommandé par l'ICRISAT pour le mil et le sorgho de l'Extrême-Nord.",
    "modeEn": "Place 4 g of urea (1 bottle cap) in each hill 5 cm from the seed at sowing. Recommended by ICRISAT for Far North millet and sorghum.",
    "descFr": "Le microdosage réduit la quantité d'engrais utilisée de 60% tout en maintenant des rendements stables. Les plantes mieux nourries résistent mieux aux maladies. Technique validée par l'ICRISAT au Sahel.",
    "descEn": "Microdosing reduces fertiliser use by 60% while maintaining stable yields. Better-nourished plants resist diseases better. Technique validated by ICRISAT in the Sahel.",
    "cultures": ["sorgho","mil","niebe","sesame"]
  }
];


var ELVIRA_REGLES_OR = [
  {
    "titre": "Rotation obligatoire",
    "desc": "Ne jamais cultiver la même espèce au même endroit deux années de suite. Minimum 2–3 ans pour les céréales, 4 ans pour les Solanacées et les cultures à fusariose persistante."
  },
  {
    "titre": "Semences certifiées traitées",
    "desc": "Toujours utiliser des semences certifiées et traitées (métalaxyl, carboxine, thirame selon la culture). 80% des maladies du sol se préviennent par le traitement semences."
  },
  {
    "titre": "Drainage du sol",
    "desc": "Un sol mal drainé favorise Phytophthora, Pythium, Fusarium et tous les agents de pourriture racinaire. Billon, drainage en rigole, éviter les bas-fonds pour cultures sensibles."
  },
  {
    "titre": "Fertilisation équilibrée",
    "desc": "Les excès d'azote favorisent les maladies foliaires (blast, brûlures, mildiou). Fractionner les apports et respecter les ratios N:P:K recommandés par culture."
  },
  {
    "titre": "Irrigation localisée",
    "desc": "L'irrigation aspersion le soir ou la nuit maintient le feuillage humide et déclenche les maladies fongiques. Préférer le goutte-à-goutte ou l'irrigation à la raie."
  },
  {
    "titre": "Fongicides préventifs",
    "desc": "La plupart des fongicides sont préventifs, pas curatifs. Commencer le programme AVANT l'apparition des symptômes, dès les stades sensibles de la culture."
  },
  {
    "titre": "Destruction des résidus",
    "desc": "Les champignons et bactéries pathogènes survivent dans les résidus de culture. Enfouir ou brûler les résidus infectés après récolte, ne jamais les laisser au sol."
  },
  {
    "titre": "Hygiène des outils",
    "desc": "Pour la banane (moko) et toutes les maladies vasculaires bactériennes, désinfecter les outils entre chaque plant (eau javellisée 10% ou alcool 70%)."
  },
  {
    "titre": "Surveillance régulière",
    "desc": "Inspecter les champs au minimum 2 fois par semaine en saison des pluies. Une intervention précoce est 3 à 5 fois plus efficace qu'une intervention tardive."
  },
  {
    "titre": "Utiliser ELVIRA",
    "desc": "En cas de doute, entrer les symptômes observés dans ELVIRA pour obtenir un diagnostic probabiliste fondé sur les 83 maladies documentées au Cameroun. Confirmer ensuite avec un agent agricole."
  }
];


/* ─── Fonction utilitaire : récupère les données agronomiques d'une maladie ─── */
function elviraGetDiseaseData(diseaseFr) {
  return ELVIRA_DISEASE_EXTRA[diseaseFr] || null;
}

/* ─── Fonction utilitaire : récupère les données agronomiques d'une culture ─── */
function elviraGetCropData(cropKey) {
  return ELVIRA_AGRO[cropKey] || null;
}

/* ─── Fonction utilitaire : score de risque lisible ─── */
function elviraRiskLevel(prevalence, lang) {
  var pct = Math.round(prevalence * 100);
  if (lang === 'en') {
    if (pct >= 60) return { label: 'High risk', color: '#C0392B', pct: pct };
    if (pct >= 40) return { label: 'Moderate risk', color: '#E67E22', pct: pct };
    return { label: 'Low risk', color: '#27AE60', pct: pct };
  }
  if (pct >= 60) return { label: 'Risque élevé', color: '#C0392B', pct: pct };
  if (pct >= 40) return { label: 'Risque modéré', color: '#E67E22', pct: pct };
  return { label: 'Risque faible', color: '#27AE60', pct: pct };
}
