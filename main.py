import os, webbrowser, http.server, threading, time, urllib.parse

SYMPTOM_WEIGHTS = {
    "duvet_blanc":3,"grain_noir":3,"moisissure_grain":3,"epi_deformi":3,
    "decoloration_tige":3,"fletrissement_total":2,"malgre_irrigation":3,
    "pourriture_molle":3,"etranglement":3,"taches_violettes":2,
    "lesions_angulaires":2,"suintement":2,"chancres":2,"grain_ride":2,
    "pourriture_fruit":2,"necrose":2,"pustules_orangees":3,"stries_sombres":3,
    "exsudat_mielat":3,"pourriture_collet":3,"moisissure_rose":3,
    "taches_acanthes":2,"croissance_inegale":1,"mort_plante":2,"nanisme":1,
    "defoliation":1,"jaunissement":1,"brunissement":1,"taches_brunes":1,
    "fletrissement":1,"mosaique":2,"enroulement":1,"fragilite":1,
    "taches_blanches":1,"chlorose_generalisee":1,"propagation_rapide":1,
    "touche_tous_ages":1,"taches_rouilles":3,
}

DISEASES_DB = {
    "sorgho":[
        {"fr":"Anthracnose du Sorgho","en":"Sorghum Anthracnose","agent":"Colletotrichum sublineolum","symptoms":["taches_brunes","lesions_angulaires","necrose","chancres","defoliation"],"prevalence":0.81,"descFr":"L'anthracnose est la maladie foliaire la plus répandue en Afrique de l'Ouest et Centrale (81% des champs enquêtés au Niger en 2022). Elle provoque des lésions rouges à tan circulaires sur les feuilles, les tiges et les panicules.","descEn":"Anthracnose is the most prevalent foliar disease in West and Central Africa (81% of fields surveyed in Niger in 2022). It causes circular red to tan lesions on leaves, stalks and panicles.","adviceFr":"Variétés résistantes en priorité. Fongicide triazole (tébuconazole) en début de saison. Rotation des cultures. Destruction des résidus après récolte.","adviceEn":"Prioritise resistant varieties. Triazole fungicide (tebuconazole) at season start. Crop rotation. Destroy crop residues after harvest."},
        {"fr":"Brûlure des Feuilles","en":"Sorghum Leaf Blight","agent":"Exserohilum turcicum","symptoms":["stries_sombres","taches_brunes","necrose","defoliation","brunissement"],"prevalence":0.75,"descFr":"La brûlure des feuilles est parmi les maladies les plus prévalentes du Sahel (100% des champs au Niger). Elle forme de longues lésions elliptiques gris-vert à brun sur les feuilles du sorgho.","descEn":"Leaf blight is among the most prevalent diseases in the Sahel (100% of fields in Niger). It forms long elliptical grey-green to brown lesions on sorghum leaves.","adviceFr":"Variétés résistantes. Fongicide strobilurine. Rotation avec légumineuses. Éviter les densités de semis élevées.","adviceEn":"Resistant varieties. Strobilurin fungicide. Rotation with legumes. Avoid high sowing densities."},
        {"fr":"Moisissure des Grains","en":"Grain Mold","agent":"Fusarium spp. / Curvularia lunata","symptoms":["moisissure_grain","grain_ride","taches_brunes","brunissement"],"prevalence":0.60,"descFr":"La moisissure des grains (18% de sévérité dans les enquêtes) est causée par un complexe de champignons opportunistes. Elle se développe lors de la maturation en conditions humides, réduisant la qualité et la valeur marchande.","descEn":"Grain mold (18% mean severity in surveys) is caused by a complex of opportunistic fungi. It develops during maturation under humid conditions, reducing quality and market value.","adviceFr":"Récolter dès maturité. Séchage immédiat (< 13% humidité). Variétés à épi ouvert. Fongicide préventif à la floraison.","adviceEn":"Harvest at maturity. Immediate drying (< 13% moisture). Open-panicle varieties. Preventive fungicide at flowering."},
        {"fr":"Mildiou du Sorgho","en":"Sorghum Downy Mildew","agent":"Peronosclerospora sorghi","symptoms":["duvet_blanc","jaunissement","fletrissement","croissance_inegale","chlorose_generalisee"],"prevalence":0.55,"descFr":"Le mildiou est signalé dans plus de 44 pays. Il provoque une chlorose systémique et un duvet blanc caractéristique sous les feuilles. Les plants infectés restent chétifs et ne produisent généralement pas de grains.","descEn":"Downy mildew is reported in over 44 countries. It causes systemic chlorosis and characteristic white downy growth under leaves. Infected plants remain stunted and generally produce no grain.","adviceFr":"Traitement obligatoire des semences au métalaxyl. Variétés résistantes certifiées. Détruire immédiatement les plants infectés.","adviceEn":"Mandatory metalaxyl seed treatment. Certified resistant varieties. Immediately destroy infected plants."},
        {"fr":"Pourriture Charbonneuse","en":"Charcoal Rot","agent":"Macrophomina phaseolina","symptoms":["decoloration_tige","fletrissement_total","etranglement","mort_plante","malgre_irrigation","fragilite"],"prevalence":0.45,"descFr":"La pourriture charbonneuse provoque un effondrement soudain des tiges malgré l'irrigation. La coupe de la tige révèle un noircissement interne avec des sclérotes noirs visibles. Aggravée par le stress hydrique.","descEn":"Charcoal rot causes sudden stalk collapse despite irrigation. Cutting the stalk reveals internal blackening with visible black sclerotia. Worsened by water stress.","adviceFr":"Rotation des cultures sur 3 ans minimum. Éviter tout stress hydrique en fin de cycle. Traitement des semences au carboxine.","adviceEn":"Minimum 3-year crop rotation. Avoid any water stress at end of cycle. Carboxin seed treatment."},
        {"fr":"Ergot du Sorgho","en":"Sorghum Ergot","agent":"Claviceps africana","symptoms":["exsudat_mielat","grain_noir","epi_deformi"],"prevalence":0.30,"descFr":"L'ergot du sorgho (Claviceps africana) est documenté au Nord Cameroun depuis le début du XXe siècle. Il produit un exsudat sucré (miellat) puis des sclérotes noirs toxiques à la place des grains. Touche surtout les variétés hybrides mâles-stériles.","descEn":"Sorghum ergot (Claviceps africana) has been documented in North Cameroon since the early 20th century. It produces honeydew then toxic black sclerotia replacing grains. Mainly affects male-sterile hybrid varieties.","adviceFr":"Semis précoce avant les périodes fraîches. Fongicide préventif à la floraison. Éviter les variétés mâles-stériles sensibles.","adviceEn":"Early planting before cool periods. Preventive fungicide at flowering. Avoid sensitive male-sterile varieties."},
    ],
    "mil":[
        {"fr":"Mildiou du Mil","en":"Pearl Millet Downy Mildew","agent":"Sclerospora graminicola","symptoms":["duvet_blanc","jaunissement","epi_deformi","croissance_inegale","chlorose_generalisee"],"prevalence":0.70,"descFr":"Le mildiou reste la maladie la plus dévastatrice du mil en zone sahélienne. L'épi prend une apparence de touffe de feuilles vertes (green ear) caractéristique. La maladie est systémique — le champignon infecte toute la plante dès la germination.","descEn":"Downy mildew remains the most devastating pearl millet disease in the Sahelian zone. The ear develops characteristic 'green ear' (witches broom) deformation. The disease is systemic — the fungus infects the entire plant from germination.","adviceFr":"Traitement des semences au métalaxyl (méthode la plus efficace). Variétés résistantes certifiées ICRISAT. Rotation avec sorgho ou légumineuses.","adviceEn":"Metalaxyl seed treatment (most effective). ICRISAT-certified resistant varieties. Rotation with sorghum or legumes."},
        {"fr":"Charbon du Mil","en":"Pearl Millet Smut","agent":"Moesziomyces penicillariae","symptoms":["grain_noir","epi_deformi","moisissure_grain"],"prevalence":0.45,"descFr":"Le charbon du mil remplace les grains par des masses poudreuses noires. Les spores se dispersent au vent à la récolte et contaminent le sol pour plusieurs années. Perte totale de la récolte sur les épis atteints.","descEn":"Pearl millet smut replaces grains with powdery black spore masses. Spores disperse in the wind at harvest and contaminate the soil for years. Total yield loss on affected heads.","adviceFr":"Traitement des semences au thirame ou carboxine. Destruction des épis infectés avant sporulation. Ne jamais réutiliser les semences d'un champ infecté.","adviceEn":"Thiram or carboxin seed treatment. Destroy infected heads before sporulation. Never reuse seeds from an infected field."},
        {"fr":"Ergot du Mil","en":"Pearl Millet Ergot","agent":"Claviceps fusiformis","symptoms":["exsudat_mielat","grain_noir","epi_deformi"],"prevalence":0.40,"descFr":"L'ergot du mil produit d'abord un miellat sucré puis des sclérotes noirs toxiques pour l'homme et le bétail. Très fréquent dans les zones sahéliennes lors des années fraîches et humides.","descEn":"Pearl millet ergot first produces sweet honeydew then toxic black sclerotia poisonous to humans and livestock. Very common in Sahelian zones during cool, wet years.","adviceFr":"Semences certifiées saines. Semis précoce. Fongicide au thirame à la floraison. Nettoyer le grain des sclérotes avant consommation.","adviceEn":"Certified healthy seeds. Early planting. Thiram fungicide at flowering. Clean grain of sclerotia before consumption."},
        {"fr":"Rouille du Mil","en":"Pearl Millet Rust","agent":"Puccinia substriata var. indica","symptoms":["pustules_orangees","taches_brunes","defoliation","taches_rouilles"],"prevalence":0.35,"descFr":"La rouille forme des pustules orangées sur les feuilles qui évoluent en masses poudreuses brun-rouille. Perte de 10 à 30% de rendement dans les études sahéliennes. Favorisée par l'humidité nocturne.","descEn":"Rust forms orange pustules on leaves that develop into powdery rust-brown masses. 10–30% yield losses in Sahelian studies. Favoured by night-time humidity.","adviceFr":"Variétés résistantes. Fongicide triazole préventif. Semis précoce pour éviter les pics d'humidité.","adviceEn":"Resistant varieties. Preventive triazole fungicide. Early planting to avoid humidity peaks."},
    ],
    "niebe":[
        {"fr":"Bactériose du Niébé","en":"Cowpea Bacterial Blight","agent":"Xanthomonas axonopodis pv. vignicola","symptoms":["lesions_angulaires","fletrissement","chancres","suintement","defoliation"],"prevalence":0.80,"descFr":"La bactériose (CoBB) est la maladie du niébé la plus répandue dans le monde. En Afrique de l'Ouest, elle cause des pertes supérieures à 64%. Particulièrement importante dans le Sahel, elle peut détruire totalement les cultures sensibles.","descEn":"Bacterial blight (CoBB) is the most widespread cowpea disease worldwide. In West Africa, yield losses exceed 64%. Particularly severe in the Sahel, it can completely destroy susceptible crops.","adviceFr":"Semences certifiées saines obligatoires (principale source d'inoculum). Éviter l'irrigation par aspersion. Variétés résistantes IITA (IT98K-506-1). Cuivre préventif.","adviceEn":"Certified disease-free seeds mandatory (main inoculum source). Avoid overhead irrigation. IITA resistant varieties (IT98K-506-1). Preventive copper spray."},
        {"fr":"Viroses du Niébé","en":"Cowpea Mosaic Viruses","agent":"Cowpea Mosaic Virus (CpMV) / CABMV","symptoms":["mosaique","defoliation","nanisme","epi_deformi","croissance_inegale"],"prevalence":0.65,"descFr":"Les virus du niébé (CpMV, CABMV) causent 80 à 100% de perte de rendement sur les variétés sensibles. Bigarrure caractéristique des feuilles, nanisme et déformation des gousses. Transmis par pucerons et coléoptères vecteurs.","descEn":"Cowpea viruses (CpMV, CABMV) cause 80–100% yield losses in susceptible varieties. Characteristic leaf mosaic, stunting and pod deformation. Transmitted by aphid and beetle vectors.","adviceFr":"Contrôle impératif des pucerons (insecticides). Éliminer et brûler les plants infectés. Variétés tolérantes IT82D-889, IT85F867-5.","adviceEn":"Mandatory aphid control (insecticides). Remove and burn infected plants. Tolerant varieties IT82D-889, IT85F867-5."},
        {"fr":"Anthracnose du Niébé","en":"Cowpea Anthracnose","agent":"Colletotrichum destructivum","symptoms":["taches_acanthes","taches_brunes","lesions_angulaires","necrose","defoliation"],"prevalence":0.45,"descFr":"L'anthracnose du niébé peut causer jusqu'à 50% de pertes sur les monocultures. Lésions lenticulaires sombres et enfoncées sur les tiges, pétioles et gousses. Transmise par les semences (40% de transmission semencière).","descEn":"Cowpea anthracnose can cause up to 50% losses in monocultures. Dark, sunken lenticular lesions on stems, petioles and pods. Seed-transmitted (40% seed transmission rate).","adviceFr":"Traitement des semences au benomyl ou thirame. Variétés résistantes IITA. Rotation des cultures obligatoire.","adviceEn":"Benomyl or thiram seed treatment. IITA resistant varieties. Mandatory crop rotation."},
        {"fr":"Pourriture Racinaire du Niébé","en":"Cowpea Root Rot","agent":"Macrophomina phaseolina / Fusarium spp.","symptoms":["etranglement","decoloration_tige","fletrissement_total","mort_plante","malgre_irrigation"],"prevalence":0.35,"descFr":"La pourriture racinaire est causée par M. phaseolina et Fusarium spp. Elle provoque un flétrissement vasculaire et un étranglement à la base de la tige. M. phaseolina a été retrouvé dans des semences de niébé au Nord Cameroun.","descEn":"Root rot is caused by M. phaseolina and Fusarium spp. It causes vascular wilt and strangulation at the stem base. M. phaseolina has been found in cowpea seeds in North Cameroon.","adviceFr":"Rotation des cultures (minimum 3 ans). Éviter les sols mal drainés. Traitement au carboxine. Semences certifiées IRAD.","adviceEn":"Crop rotation (minimum 3 years). Avoid poorly drained soils. Carboxin treatment. IRAD certified seeds."},
        {"fr":"Oïdium du Niébé","en":"Cowpea Powdery Mildew","agent":"Erysiphe polygoni","symptoms":["taches_blanches","brunissement","defoliation","nanisme"],"prevalence":0.30,"descFr":"L'oïdium forme un duvet blanc poudreux sur les feuilles et les tiges. Il sévit en fin de saison lorsque les nuits fraîchissent. Peut causer une défoliation sévère en conditions favorables.","descEn":"Powdery mildew forms a white powdery coating on leaves and stems. Strikes at end of season when nights cool. Can cause severe defoliation under favourable conditions.","adviceFr":"Soufre micronisé en pulvérisation. Variétés tolérantes. Éviter les densités élevées. Semis précoce.","adviceEn":"Micronised sulphur spray. Tolerant varieties. Avoid high densities. Early sowing."},
    ],
    "arachide":[
        {"fr":"Cercosporiose Précoce","en":"Early Leaf Spot","agent":"Cercospora arachidicola","symptoms":["taches_brunes","defoliation","jaunissement","necrose"],"prevalence":0.80,"descFr":"La cercosporiose précoce est la maladie fongique la plus commune de l'arachide en Afrique de l'Ouest. Taches brunes circulaires (3-10 mm) avec halo jaune distinctif. Pertes de 30 à 50% selon les études ICRISAT.","descEn":"Early leaf spot is the most common fungal disease of groundnut in West Africa. Circular brown spots (3-10 mm) with distinctive yellow halo. 30–50% losses according to ICRISAT studies.","adviceFr":"Fongicide chlorothalonil (le plus efficace) ou mancozèbe. Rotation obligatoire avec des céréales. Variétés résistantes ICGV. Récolte à maturité complète.","adviceEn":"Chlorothalonil fungicide (most effective) or mancozeb. Mandatory rotation with cereals. ICGV resistant varieties. Harvest at full maturity."},
        {"fr":"Cercosporiose Tardive","en":"Late Leaf Spot","agent":"Phaeoisariopsis personata","symptoms":["taches_brunes","necrose","defoliation","brunissement"],"prevalence":0.70,"descFr":"La cercosporiose tardive est plus dévastatrice que la précoce. Taches brunes foncées sans halo jaune. Combinée à la rouille, pertes de 50 à 70%. Favorisée par les pluies tardives et les nuits fraîches.","descEn":"Late leaf spot is more devastating than the early form. Dark brown spots without yellow halo. Combined with rust, 50–70% losses. Favoured by late rains and cool nights.","adviceFr":"Surveillance systématique dès 40 jours après semis. Fongicide mancozèbe ou iprodione. Récolter impérativement à maturité.","adviceEn":"Systematic monitoring from 40 days after sowing. Mancozeb or iprodione fungicide. Harvest at maturity without delay."},
        {"fr":"Rouille de l'Arachide","en":"Groundnut Rust","agent":"Puccinia arachidis","symptoms":["pustules_orangees","taches_brunes","defoliation","brunissement","taches_rouilles"],"prevalence":0.65,"descFr":"La rouille forme des pustules orangées abondantes sur la face inférieure des feuilles. Documentée dans toute l'Afrique de l'Ouest, pertes jusqu'à 50%. Évolue souvent en épidémie rapide en conditions humides.","descEn":"Rust forms abundant orange pustules on the underside of leaves. Documented throughout West Africa, losses up to 50%. Often develops into rapid epidemics in humid conditions.","adviceFr":"Fongicide triazole (tébuconazole ou propiconazole). Surveiller dès la floraison. Variétés résistantes ICRISAT.","adviceEn":"Triazole fungicide (tebuconazole or propiconazole). Monitor from flowering. ICRISAT-resistant varieties."},
        {"fr":"Rosette de l'Arachide","en":"Groundnut Rosette Disease","agent":"Groundnut Rosette Virus (GRV)","symptoms":["nanisme","jaunissement","mosaique","croissance_inegale","enroulement"],"prevalence":0.50,"descFr":"La rosette est la maladie virale la plus dévastatrice de l'arachide en Afrique subsaharienne. Les épidémies peuvent détruire 100% d'une récolte. Nanisme prononcé, petites feuilles enroulées, mosaïque chlorotique. Transmise par le puceron Aphis craccivora.","descEn":"Rosette is the most devastating viral groundnut disease in sub-Saharan Africa. Epidemics can destroy 100% of a crop. Pronounced stunting, small curled leaves, chlorotic mosaic. Transmitted by the aphid Aphis craccivora.","adviceFr":"Semis précoce (avant le pic de pucerons). Variétés résistantes ICGV-86699. Contrôle des pucerons dès le semis.","adviceEn":"Early sowing (before aphid peak). Resistant variety ICGV-86699. Control aphids from sowing."},
        {"fr":"Pourriture des Gousses","en":"Pod Rot / Aflatoxin Contamination","agent":"Aspergillus flavus / Aspergillus niger","symptoms":["moisissure_grain","pourriture_fruit","pourriture_collet","brunissement"],"prevalence":0.45,"descFr":"La pourriture des gousses à Aspergillus flavus produit des aflatoxines hautement cancérigènes. Elle survient lors de sécheresse en fin de cycle ou lors d'un stockage inadéquat. Problème majeur de santé publique en Afrique sahélienne.","descEn":"Pod rot by Aspergillus flavus produces highly carcinogenic aflatoxins. It occurs during end-of-cycle drought or inadequate storage. A major public health problem in Sahelian Africa.","adviceFr":"Récolter impérativement à maturité. Séchage immédiat (< 7% humidité). Stockage dans sacs hermétiques (PICS). Variétés résistantes aux aflatoxines.","adviceEn":"Harvest at maturity without delay. Immediate drying (< 7% moisture). Storage in hermetic bags (PICS). Aflatoxin-resistant varieties."},
        {"fr":"Flétrissement à Sclerotium","en":"Southern Stem Rot","agent":"Sclerotium rolfsii","symptoms":["etranglement","pourriture_molle","fletrissement_total","brunissement"],"prevalence":0.30,"descFr":"Le flétrissement à Sclerotium produit un mycélium blanc caractéristique à la base de la tige avec de petits sclérotes bruns. Flétrissement rapide et irréversible. Documenté dans les zones tropicales humides d'Afrique.","descEn":"Southern stem rot produces characteristic white mycelium at the stem base with small brown sclerotia. Rapid and irreversible wilting. Documented in tropical humid zones of Africa.","adviceFr":"Rotation des cultures. Biofongicide Trichoderma harzianum. Éviter les blessures mécaniques.","adviceEn":"Crop rotation. Trichoderma harzianum biofungicide. Avoid mechanical injury."},
    ],
    "coton":[
        {"fr":"Bactériose du Coton","en":"Cotton Bacterial Blight","agent":"Xanthomonas citri pv. malvacearum","symptoms":["lesions_angulaires","taches_brunes","pourriture_fruit","suintement","defoliation"],"prevalence":0.70,"descFr":"La bactériose est la maladie bactérienne du coton la plus importante en Afrique centrale et de l'Ouest. Lésions angulaires sur les feuilles, noircissement des bractées et pourriture des capsules avec perte totale de la fibre.","descEn":"Bacterial blight is the most important bacterial cotton disease in Central and West Africa. Angular lesions on leaves, bract blackening and boll rot with total fibre loss.","adviceFr":"Semences traitées et certifiées. Pulvérisation cuivrique préventive (5-6 applications). Destruction des résidus après récolte. Rotation avec céréales.","adviceEn":"Treated and certified seeds. Preventive copper spraying (5-6 applications). Destroy crop residues after harvest. Rotation with cereals."},
        {"fr":"Fusariose du Coton","en":"Cotton Fusarium Wilt","agent":"Fusarium oxysporum f.sp. vasinfectum","symptoms":["fletrissement_total","decoloration_tige","mort_plante","malgre_irrigation"],"prevalence":0.55,"descFr":"La fusariose vasculaire provoque un flétrissement soudain malgré l'irrigation. La coupe transversale de la tige révèle un brunissement vasculaire interne jaune-brun caractéristique. Favorisée par les nématodes à galles.","descEn":"Vascular fusarium wilt causes sudden wilting despite irrigation. Cross-section of the stalk reveals characteristic yellow-brown internal vascular browning. Favoured by root-knot nematodes.","adviceFr":"Variétés résistantes homologuées. Rotation longue (4 ans minimum). Traitement nématicide du sol. Éviter les champs à forte infestation.","adviceEn":"Registered resistant varieties. Long rotation (minimum 4 years). Soil nematicide treatment. Avoid heavily infested fields."},
        {"fr":"Alternariose du Coton","en":"Cotton Alternaria Blight","agent":"Alternaria macrospora","symptoms":["taches_brunes","lesions_angulaires","defoliation","brunissement"],"prevalence":0.45,"descFr":"L'alternariose forme des taches brunes concentriques (cercles dans les cercles) sur les feuilles. Favorisée par l'humidité élevée et les blessures causées par les insectes perceurs. Documentée dans toute la zone cotonnière d'Afrique centrale.","descEn":"Alternaria blight forms concentric brown spots (circles within circles) on leaves. Favoured by high humidity and borer insect wounds. Documented throughout Central Africa's cotton belt.","adviceFr":"Fongicide cuivrique. Contrôle rigoureux des insectes perceurs. Éviter l'irrigation en soirée. Destruction des résidus.","adviceEn":"Copper fungicide. Strict borer insect control. Avoid evening irrigation. Destroy residues."},
        {"fr":"Pourriture des Capsules","en":"Cotton Boll Rot","agent":"Diplodia gossypina","symptoms":["pourriture_fruit","taches_brunes","suintement","brunissement"],"prevalence":0.40,"descFr":"La pourriture des capsules provoque un noircissement progressif et une pourriture interne des bolls avec perte totale de la fibre. Très fréquente lors des saisons très humides dans les zones cotonnières d'Afrique centrale.","descEn":"Boll rot causes progressive blackening and internal rotting of bolls with total fibre loss. Very common during very wet seasons in Central Africa's cotton zones.","adviceFr":"Récolte précoce des capsules ouvertes. Fongicide préventif. Variétés à capsules à ouverture rapide.","adviceEn":"Early harvest of open bolls. Preventive fungicide. Fast-opening boll varieties."},
    ],
    "oignon":[
        {"fr":"Tache Pourpre de l'Oignon","en":"Onion Purple Blotch","agent":"Alternaria porri","symptoms":["taches_violettes","brunissement","necrose","fletrissement","defoliation"],"prevalence":0.75,"descFr":"La tache pourpre est la maladie fongique la plus importante de l'oignon dans les zones irriguées sahéliennes. Les lésions pourpres-violettes sur les feuilles s'allongent et provoquent leur mort. Elle peut aussi affecter les bulbes en stockage.","descEn":"Purple blotch is the most important fungal disease of onion in Sahelian irrigated zones. Purple-violet lesions on leaves elongate and cause leaf death. It can also affect bulbs in storage.","adviceFr":"Fongicides de contact : iprodione, mancozèbe (intervalle de 7-10 jours). Irrigation au sol uniquement. Rotation avec céréales.","adviceEn":"Contact fungicides: iprodione, mancozeb (7-10 day intervals). Ground irrigation only. Rotation with cereals."},
        {"fr":"Mildiou de l'Oignon","en":"Onion Downy Mildew","agent":"Peronospora destructor","symptoms":["duvet_blanc","jaunissement","fletrissement","nanisme","chlorose_generalisee"],"prevalence":0.55,"descFr":"Le mildiou produit une sporulation violacée-grisâtre sur les feuilles qui jaunissent puis s'effondrent. Favorisé par la fraîcheur nocturne (< 15°C) et les fortes rosées, conditions fréquentes en saison sèche sahélienne.","descEn":"Downy mildew produces violet-grey sporulation on leaves that yellow then collapse. Favoured by cool nights (< 15°C) and heavy dew, common in Sahelian dry season.","adviceFr":"Métalaxyl ou propamocarbe préventif. Irrigation uniquement au sol. Espacement suffisant pour aération. Éliminer les plants malades.","adviceEn":"Preventive metalaxyl or propamocarb. Ground irrigation only. Sufficient spacing for aeration. Remove diseased plants."},
        {"fr":"Fusariose Basale de l'Oignon","en":"Onion Fusarium Basal Rot","agent":"Fusarium oxysporum f.sp. cepae","symptoms":["pourriture_collet","jaunissement","fletrissement_total","decoloration_tige","mort_plante"],"prevalence":0.45,"descFr":"La fusariose basale provoque une pourriture rose-blanche de la base du bulbe et un flétrissement progressif. Documentée dans les zones d'irrigation du Sahel. Les bulbes infectés pourrissent rapidement au stockage.","descEn":"Fusarium basal rot causes pink-white rotting of the bulb base and progressive wilting. Documented in Sahel irrigation zones. Infected bulbs rot rapidly in storage.","adviceFr":"Rotation 3-4 ans obligatoire. Éviter les blessures à la récolte. Sol bien drainant. Fongicide thiophanate-méthyle.","adviceEn":"Mandatory 3-4 year rotation. Avoid harvesting injuries. Well-draining soil. Thiophanate-methyl fungicide."},
        {"fr":"Stemphyliose de l'Oignon","en":"Onion Stemphylium Blight","agent":"Stemphylium vesicarium","symptoms":["taches_brunes","stries_sombres","necrose","defoliation"],"prevalence":0.35,"descFr":"La stemphyliose forme des lésions jaunâtres virant au brun sur les feuilles. Souvent confondue avec la tache pourpre mais les lésions sont plus allongées et striées. Documentée dans les zones maraîchères d'Afrique subsaharienne.","descEn":"Stemphylium blight forms yellowish lesions turning brown on leaves. Often confused with purple blotch but lesions are more elongated and streaked. Documented in sub-Saharan African market garden zones.","adviceFr":"Fongicide iprodione. Éviter l'irrigation par aspersion en soirée. Rotation cultures. Aération des parcelles.","adviceEn":"Iprodione fungicide. Avoid late-day overhead irrigation. Crop rotation. Field aeration."},
    ],
    "sesame":[
        {"fr":"Brûlure à Phytophthora","en":"Sesame Phytophthora Blight","agent":"Phytophthora parasitica","symptoms":["pourriture_molle","etranglement","fletrissement_total","mort_plante","malgre_irrigation"],"prevalence":0.70,"descFr":"La brûlure à Phytophthora est la maladie la plus dévastatrice du sésame au Sahel. Elle cause une pourriture molle et aqueuse au niveau du collet, entraînant un effondrement rapide et irréversible. Favorisée par les sols engorgés.","descEn":"Phytophthora blight is the most devastating sesame disease in the Sahel. It causes soft, watery rot at the collar, leading to rapid and irreversible plant collapse. Favoured by waterlogged soils.","adviceFr":"Drainage indispensable. Éviter la culture en zones basses. Métalaxyl systémique. Rotation avec sorgho ou mil (2-3 ans).","adviceEn":"Essential drainage. Avoid low-lying areas. Systemic metalaxyl. Rotation with sorghum or millet (2-3 years)."},
        {"fr":"Cercosporiose du Sésame","en":"Sesame Cercospora Leaf Spot","agent":"Cercospora sesami","symptoms":["taches_brunes","taches_blanches","defoliation","jaunissement"],"prevalence":0.50,"descFr":"La cercosporiose forme des taches angulaires brun-gris causant une défoliation précoce et une réduction du nombre de graines. Documentée au Nigeria, Niger et Soudan comme deuxième maladie en importance du sésame.","descEn":"Cercospora leaf spot forms grey-brown angular spots causing early defoliation and seed number reduction. Documented in Nigeria, Niger and Sudan as the second most important sesame disease.","adviceFr":"Fongicide mancozèbe ou carbendazime. Rotation des cultures. Semences certifiées saines.","adviceEn":"Mancozeb or carbendazim fungicide. Crop rotation. Certified disease-free seeds."},
        {"fr":"Flétrissement Bactérien du Sésame","en":"Sesame Bacterial Wilt","agent":"Pseudomonas syringae pv. sesami","symptoms":["fletrissement","lesions_angulaires","taches_brunes","brunissement","suintement"],"prevalence":0.30,"descFr":"Le flétrissement bactérien provoque des lésions aqueuses huileuses sur les tiges et feuilles qui brunissent et meurent. Favorisé par les pluies abondantes et les blessures mécaniques. Transmis par les semences.","descEn":"Bacterial wilt causes oily, water-soaked lesions on stems and leaves that brown and die. Favoured by heavy rainfall and mechanical injuries. Seed-transmitted.","adviceFr":"Semences certifiées. Éviter les blessures mécaniques. Cuivre préventif. Rotation cultures.","adviceEn":"Certified seeds. Avoid mechanical injury. Preventive copper. Crop rotation."},
    ],
    "mais":[
        {"fr":"Pourriture des Épis à Fusarium","en":"Fusarium Ear Rot","agent":"Fusarium verticillioides","symptoms":["moisissure_rose","moisissure_grain","grain_ride","pourriture_fruit"],"prevalence":0.75,"descFr":"Documentée au Cameroun par l'IRAD. Moisissure rose-saumon caractéristique sur les grains. Génère des fumonisines et mycotoxines dangereuses pour la santé humaine et animale. Favorisée par les foreurs de tiges (portes d'entrée du champignon).","descEn":"Documented in Cameroon by IRAD. Characteristic salmon-pink mould on grains. Generates fumonisins and mycotoxins dangerous for human and animal health. Favoured by stem borers (fungal entry points).","adviceFr":"Récolte à maturité sans délai. Séchage immédiat (< 13% humidité). Stockage approprié. Contrôle des insectes foreurs.","adviceEn":"Harvest at maturity without delay. Immediate drying (< 13% moisture). Proper storage. Control borer insects."},
        {"fr":"Brûlure du Feuillage","en":"Northern Corn Leaf Blight","agent":"Exserohilum turcicum","symptoms":["stries_sombres","taches_brunes","defoliation","necrose"],"prevalence":0.65,"descFr":"La brûlure du feuillage forme de longues lésions elliptiques gris-vertes (2,5 à 15 cm) sur les feuilles. Très répandue en Afrique subsaharienne, pertes de 30 à 50% selon les études régionales. Favorisée par la fraîcheur nocturne et la rosée.","descEn":"Northern corn leaf blight forms long 2.5–15 cm grey-green elliptical lesions on leaves. Very common in sub-Saharan Africa, 30–50% losses in regional studies. Favoured by cool nights and dew.","adviceFr":"Variétés résistantes (priorité absolue). Fongicide strobilurine ou triazole. Rotation avec légumineuses.","adviceEn":"Resistant varieties (top priority). Strobilurin or triazole fungicide. Rotation with legumes."},
        {"fr":"Striure du Maïs","en":"Maize Streak Virus","agent":"Maize Streak Virus (MSV)","symptoms":["mosaique","jaunissement","nanisme","croissance_inegale"],"prevalence":0.60,"descFr":"La striure est la maladie virale la plus importante du maïs en Afrique subsaharienne. Rayures jaune-pâle caractéristiques sur les feuilles et nanisme marqué. Les pertes peuvent atteindre 100% sur les variétés sensibles. Transmise par les cicadelles Cicadulina spp.","descEn":"Streak is the most important viral disease of maize in sub-Saharan Africa. Characteristic pale yellow streaks and marked stunting. Losses can reach 100% in susceptible varieties. Transmitted by Cicadulina spp. leafhoppers.","adviceFr":"Variétés résistantes MSV obligatoires. Semis précoce et uniforme. Insecticide systémique sur les semences.","adviceEn":"MSV-resistant varieties mandatory. Early and uniform sowing. Systemic seed insecticide."},
        {"fr":"Rouille Commune du Maïs","en":"Common Corn Rust","agent":"Puccinia sorghi","symptoms":["pustules_orangees","taches_brunes","taches_violettes","defoliation","taches_rouilles"],"prevalence":0.55,"descFr":"La rouille commune forme des pustules poudreuses brunes-orangées sur les deux faces des feuilles. Très répandue en saison humide. Réduction du rendement de 15 à 30%. Les pustules libèrent des urédospores orangées caractéristiques.","descEn":"Common rust forms powdery brown-orange pustules on both leaf surfaces. Very common in the wet season. 15–30% yield reduction. Pustules release characteristic orange uredospores.","adviceFr":"Variétés résistantes. Fongicide triazole préventif (tébuconazole). Semis précoce.","adviceEn":"Resistant varieties. Preventive triazole fungicide (tebuconazole). Early sowing."},
        {"fr":"Brûlure Bactérienne du Maïs","en":"Stewart's Wilt","agent":"Pantoea stewartii","symptoms":["fletrissement_total","decoloration_tige","lesions_angulaires","malgre_irrigation"],"prevalence":0.40,"descFr":"La brûlure bactérienne provoque un flétrissement vasculaire systémique. La coupe de la tige révèle une décoloration jaune interne. La forme blight forme des lésions claires irrégulières avec marges sinueuses sur les feuilles.","descEn":"Bacterial blight causes systemic vascular wilt. Cutting the stalk reveals yellow internal discolouration. The blight form creates irregular pale lesions with wavy margins on leaves.","adviceFr":"Semences traitées certifiées. Rotation des cultures. Destruction des résidus. Variétés tolérantes.","adviceEn":"Certified treated seeds. Crop rotation. Destroy residues. Tolerant varieties."},
        {"fr":"Pourriture Grise des Épis","en":"Maize Diplodia Ear Rot","agent":"Stenocarpella maydis","symptoms":["moisissure_grain","pourriture_fruit","stries_sombres","decoloration_tige"],"prevalence":0.35,"descFr":"La pourriture grise des épis provoque une moisissure grise-blanche sur les grains et une pourriture des tiges. Documentée en Afrique centrale et australe. Les grains contiennent de la diplodiatoxine.","descEn":"Diplodia ear rot causes grey-white mould on grains and stalk rot. Documented in Central and Southern Africa. Grains contain diplodiatoxin.","adviceFr":"Variétés résistantes. Récolte précoce. Rotation avec légumineuses. Séchage rapide post-récolte.","adviceEn":"Resistant varieties. Early harvest. Rotation with legumes. Rapid post-harvest drying."},
    ],
}


def compute_diagnosis(crop, symptoms):
    diseases = DISEASES_DB.get(crop, [])
    if not diseases:
        return None
    if not symptoms:
        best = max(diseases, key=lambda d: d["prevalence"])
        return {"disease": best, "pct": round(best["prevalence"] * 40)}

    best = None
    best_score = -1
    best_ratio = 0
    for d in diseases:
        s_obt = sum(SYMPTOM_WEIGHTS.get(s, 1) for s in symptoms if s in d["symptoms"])
        s_max = sum(SYMPTOM_WEIGHTS.get(s, 1) for s in d["symptoms"])
        hors  = sum(SYMPTOM_WEIGHTS.get(s, 1) for s in symptoms if s not in d["symptoms"])
        ratio = s_obt / s_max if s_max > 0 else 0
        pen   = 1 - 0.1 * (hors / max(len(symptoms), 1))
        score = (ratio * 0.75 + d["prevalence"] * 0.25) * pen
        if score > best_score:
            best_score = score
            best = d
            best_ratio = ratio

    if not best:
        return None

    pct = round(best_ratio * 100)
    if pct == 0:
        pct = round(best["prevalence"] * 35)
    pct = max(pct, 5)
    pct = min(pct, 99)
    return {"disease": best, "pct": pct}


CROP_LABELS_FR = {"sorgho":"Sorgho","mil":"Mil","niebe":"Niébé","arachide":"Arachide","coton":"Coton","oignon":"Oignon","sesame":"Sésame","mais":"Maïs","tomate":"Tomate","piment":"Piment","banane":"Banane Plantain","patate_douce":"Patate Douce","riz":"Riz"}
CROP_LABELS_EN = {"sorgho":"Sorghum","mil":"Millet","niebe":"Cowpea","arachide":"Groundnut","coton":"Cotton","oignon":"Onion","sesame":"Sesame","mais":"Maize","tomate":"Tomato","piment":"Pepper","banane":"Plantain Banana","patate_douce":"Sweet Potato","riz":"Rice"}


def read_file(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def render_result(crop, symptoms):
    result = compute_diagnosis(crop, symptoms)
    crop_fr = CROP_LABELS_FR.get(crop, crop)
    crop_en = CROP_LABELS_EN.get(crop, crop)
    from datetime import datetime
    date = datetime.now().strftime("%d/%m/%Y")

    base = read_file("resultats.html")
    base = base.replace("__CROP_FR__", crop_fr).replace("__CROP_EN__", crop_en)
    base = base.replace("__DATE__", date).replace("__NSYM__", str(len(symptoms)))

    if not result:
        no = '<div class="no-result"><p data-fr="Aucune correspondance. Cochez davantage de symptômes spécifiques." data-en="No match found. Please check more specific symptoms.">Aucune correspondance.</p></div>'
        return base.replace("__RESULT_ZONE__", no)

    d = result["disease"]
    pct = result["pct"]
    if pct >= 65:   cf = "high"; cfr = "Confiance élevée";          cen = "High confidence"
    elif pct >= 35: cf = "mid";  cfr = "Confiance modérée";         cen = "Moderate confidence"
    else:           cf = "low";  cfr = "Confiance faible — consultez un agent"; cen = "Low confidence — consult an agent"

    card = f"""<div class="main-result">
<div class="mr-top">
<div class="mr-left">
<div class="mr-rank" data-fr="Maladie la plus probable" data-en="Most likely disease">Maladie la plus probable</div>
<div class="mr-name" id="mr-name-fr">{d["fr"]}</div>
<div class="mr-name" id="mr-name-en" style="display:none">{d["en"]}</div>
<div class="mr-agent">{d["agent"]}</div>
</div>
<div class="mr-right">
<div class="mr-pct" id="mr-pct">0%</div>
<div class="mr-pct-label" data-fr="Correspondance" data-en="Match">Correspondance</div>
</div>
</div>
<div class="mr-body">
<div class="mr-conf {cf}" id="mr-conf" data-fr="{cfr}" data-en="{cen}">{cfr}</div>
<div class="mr-bar-wrap">
<div class="mr-bar-label"><span data-fr="Niveau de correspondance" data-en="Match level">Niveau de correspondance</span><span>{pct}%</span></div>
<div class="mr-bar-track"><div class="mr-bar-fill" id="mr-bar" style="width:0%"></div></div>
</div>
<div class="mr-desc" id="mr-desc-fr">{d["descFr"]}</div>
<div class="mr-desc" id="mr-desc-en" style="display:none">{d["descEn"]}</div>
<div class="mr-advice"><strong data-fr="Conseil :" data-en="Advice :">Conseil :</strong> <span id="mr-adv-fr">{d["adviceFr"]}</span><span id="mr-adv-en" style="display:none">{d["adviceEn"]}</span></div>
</div>
</div>
<script>
var MR_PCT={pct};
function onLangChange(l){{
  var fr=l==='fr';
  ['mr-name-fr','mr-desc-fr','mr-adv-fr'].forEach(function(id){{var e=document.getElementById(id);if(e)e.style.display=fr?'':'none';}});
  ['mr-name-en','mr-desc-en','mr-adv-en'].forEach(function(id){{var e=document.getElementById(id);if(e)e.style.display=fr?'none':'';}});
}}
window.addEventListener('DOMContentLoaded',function(){{
  var c=0,s=Math.max(1,Math.ceil(MR_PCT/40));
  var t=setInterval(function(){{c=Math.min(c+s,MR_PCT);document.getElementById('mr-pct').textContent=c+'%';if(c>=MR_PCT)clearInterval(t);}},35);
  setTimeout(function(){{var b=document.getElementById('mr-bar');if(b)b.style.width=MR_PCT+'%';}},120);
}});
</script>"""
    return base.replace("__RESULT_ZONE__", card)


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def send_html(self, html, code=200):
        b=html.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type","text/html; charset=utf-8")
        self.send_header("Content-Length",str(len(b)))
        self.end_headers()
        self.wfile.write(b)
    def send_static(self, path):
        if not os.path.exists(path):
            self.send_response(404); self.end_headers(); return
        with open(path,"rb") as f: data=f.read()
        ext=os.path.splitext(path)[1].lstrip(".")
        ct={"css":"text/css","js":"application/javascript","png":"image/png","jpg":"image/jpeg"}.get(ext,"application/octet-stream")
        self.send_response(200)
        self.send_header("Content-Type",ct)
        self.send_header("Content-Length",str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        p=urllib.parse.urlparse(self.path)
        path=p.path.lstrip("/")
        qs=urllib.parse.parse_qs(p.query)
        def q(k): return qs.get(k,[""])[0]
        html_pages={"","index.html","maladies.html","historique.html","diagnostic.html","resultats.html"}
        if path not in html_pages:
            self.send_static(path); return
        if path in ("","index.html"):       self.send_html(read_file("index.html"))
        elif path=="maladies.html":         self.send_html(read_file("maladies.html"))
        elif path=="historique.html":       self.send_html(read_file("historique.html"))
        elif path=="diagnostic.html":       self.send_html(read_file("diagnostic.html"))
        elif path=="resultats.html":
            crop=q("crop"); syms=[s for s in q("symptoms").split(",") if s]
            if crop not in DISEASES_DB: self.send_html(read_file("index.html"))
            else: self.send_html(render_result(crop,syms))
        else: self.send_response(404); self.end_headers()


def main():
    PORT=8080
    total=sum(len(v) for v in DISEASES_DB.values())
    server=http.server.HTTPServer(("127.0.0.1",PORT),Handler)
    print("="*52)
    print("  ELVIRA — Serveur local")
    print(f"  Base : {total} maladies / 8 cultures")
    print(f"  URL  : http://127.0.0.1:{PORT}")
    print("  Ctrl+C pour arrêter")
    print("="*52)
    def ob():
        time.sleep(0.8)
        webbrowser.open(f"http://127.0.0.1:{PORT}")
    threading.Thread(target=ob,daemon=True).start()
    try: server.serve_forever()
    except KeyboardInterrupt: print("\nServeur arrêté."); server.server_close()

if __name__=="__main__": main()
