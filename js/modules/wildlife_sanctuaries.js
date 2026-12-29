// =========================================================================
// WILDLIFE SANCTUARIES OF INDIA (36 FLAGSHIP PYQ-FAVORITE SANCTUARIES)
// 5 Categories: Marine & Coastal (6) • Riverine & Wetland (7) • Arid & Grassland (7)
//               Himalayan & North-East (8) • Peninsular & Western Ghats (8)
// India Total: ~573–574 WLS (~1.24–1.27 lakh km², ~3.76% TGA; WPA 1972 Sec 18 / 26A)
// Most WLS: A&N Islands (97) • Highest Area: Gujarat (~16,618 km²)
// Largest: Kutch Desert WLS (GJ, 7,506.22 km²) • Smallest: Kutch Bustard WLS (GJ, 2.03 km²)
// Strictly distinct from standalone National Parks & Tiger Reserves in national_parks.js / reserves.js
// =========================================================================

const WILDLIFE_SANCTUARIES_DATA = [
  // --- MARINE & COASTAL WLS (6) ---
  {
    id: "WLS_GAHIRMATHA",
    name: "Gahirmatha Marine WLS",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Marine & Coastal WLS",
    species: "Olive Ridley Sea Turtle (Arribada), Horseshoe Crab & Irrawaddy Dolphin",
    year: "1997",
    areaKm2: 1435.0,
    coords: [86.98, 20.71],
    localImg: "assets/images/wildlife_sanctuaries/WLS_GAHIRMATHA.webp",
    fact: "India's largest marine wildlife sanctuary (Kendrapara coast), hosting the world's largest mass-nesting ('arribada') beach for Olive Ridley sea turtles (Lepidochelys olivacea).",
    upscNote: "Extends from the Dhamra River mouth (north) to the Brahmani–Maipura estuary (south), adjacent to Bhitarkanika NP (distinct from Bhitarkanika — which is NOT a TR!)."
  },
  {
    id: "WLS_CORINGA",
    name: "Coringa Wildlife Sanctuary",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Marine & Coastal WLS",
    species: "Fishing Cat, Smooth-coated Otter & Olive Ridley Sea Turtle",
    year: "1978",
    areaKm2: 235.7,
    coords: [82.31, 16.82],
    localImg: "assets/images/wildlife_sanctuaries/WLS_CORINGA.webp",
    fact: "Sprawling mangrove estuary in the Godavari delta (Kakinada / East Godavari) — India's second-largest stretch of contiguous mangrove forests after the Sundarbans.",
    upscNote: "Shielded by the 18-km Hope Island sand spit; key stronghold of the Fishing Cat (Prionailurus viverrinus) and 24+ true mangrove species."
  },
  {
    id: "WLS_MALVAN",
    name: "Malvan Marine WLS",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Marine & Coastal WLS",
    species: "Coral Reefs, Pearl Oysters, Sea Turtles & Bottlenose Dolphins",
    year: "1987",
    areaKm2: 29.12,
    coords: [73.46, 16.05],
    localImg: "assets/images/wildlife_sanctuaries/WLS_MALVAN.webp",
    fact: "West-coast marine sanctuary off Sindhudurg (Konkan) encircling Chhatrapati Shivaji Maharaj's historic Sindhudurg sea fort, protecting intertidal corals and seagrass beds.",
    upscNote: "One of the very few notified Marine Protected Areas along India's Arabian Sea coast (alongside Gulf of Kutch in GJ)."
  },
  {
    id: "WLS_POINT_CALIMERE",
    name: "Point Calimere (Kodiakkarai) WLS",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Marine & Coastal WLS",
    species: "Blackbuck, Greater Flamingo, Spoon-billed Sandpiper (CR) & Wild Horses",
    year: "1967",
    areaKm2: 141.36,
    coords: [79.85, 10.28],
    localImg: "assets/images/wildlife_sanctuaries/WLS_POINT_CALIMERE.webp",
    fact: "Coastal headland sanctuary at the eastern tip of the Cauvery delta meeting Palk Strait, combining rare tropical dry-evergreen forest with mudflats and salt pans.",
    upscNote: "Ramsar site (2002); WII records 141.36 km² (expanded from original 17.26 km² core to Great Vedaranyam Swamp); critical wintering stop for the CR Spoon-billed Sandpiper."
  },
  {
    id: "WLS_KRISHNA",
    name: "Krishna Wildlife Sanctuary",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Marine & Coastal WLS",
    species: "Fishing Cat, Estuarine Mangroves, Spotted Deer & Smooth-coated Otter",
    year: "1989",
    areaKm2: 194.81,
    coords: [80.98, 15.88],
    localImg: "assets/images/wildlife_sanctuaries/WLS_KRISHNA.webp",
    fact: "Deltaic coastal sanctuary across Krishna and Bapatla/Guntur districts protecting the last major mangrove forests of the Krishna River estuary (Diviseema islands).",
    upscNote: "Forms Andhra Pradesh's twin estuarine-mangrove sanctuaries alongside Coringa WLS (Godavari delta); prime habitat for the vulnerable Fishing Cat."
  },
  {
    id: "WLS_LOTHIAN_ISLAND",
    name: "Lothian Island Wildlife Sanctuary",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Marine & Coastal WLS",
    species: "Estuarine Crocodile, Olive Ridley Turtle, Rhesus Macaque & Fishing Cat",
    year: "1976",
    areaKm2: 38.0,
    coords: [88.32, 21.65],
    localImg: "assets/images/wildlife_sanctuaries/WLS_LOTHIAN_ISLAND.webp",
    fact: "Estuarine mangrove island sanctuary at the confluence of the Saptamukhi River and Bay of Bengal (South 24 Parganas), within the western Sundarbans Biosphere Reserve.",
    upscNote: "Distinct from Sundarbans NP/TR; paired with Haliday Island WLS (5.95 km²) and Sajnekhali WLS in protecting Bengal's coastal tiger-mangrove buffer."
  },

  // --- RIVERINE & WETLAND WLS (7) ---
  {
    id: "WLS_NATIONAL_CHAMBAL",
    name: "National Chambal Gharial WLS",
    stateId: "MP",
    state: "Madhya Pradesh / Rajasthan / Uttar Pradesh",
    region: "Central",
    category: "Riverine & Wetland WLS",
    species: "Gharial (CR), Gangetic River Dolphin (EN) & Red-crowned Roofed Turtle (CR)",
    year: "1978",
    areaKm2: 1634.03,
    coords: [77.95, 26.68],
    localImg: "assets/images/wildlife_sanctuaries/WLS_NATIONAL_CHAMBAL.webp",
    fact: "Tri-state riverine sanctuary spanning ~425 km of the Chambal River across MP (435 km², 1978), RJ (564.03 km², 1979) and UP (635 km², 1979) to revive the Critically Endangered Gharial.",
    upscNote: "Holds the world's largest viable wild breeding population of Gharials plus the CR Red-crowned Roofed Turtle (Batagur kachuga) and Indian Skimmer; illegal sand mining is the top threat."
  },
  {
    id: "WLS_VIKRAMSHILA",
    name: "Vikramshila Gangetic Dolphin WLS",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Riverine & Wetland WLS",
    species: "Gangetic River Dolphin (EN), Smooth-coated Otter & Gharial",
    year: "1990",
    areaKm2: 60.0,
    coords: [86.98, 25.27],
    localImg: "assets/images/wildlife_sanctuaries/WLS_VIKRAMSHILA.webp",
    fact: "India's FIRST and only designated protected sanctuary dedicated exclusively to the Gangetic River Dolphin (Platanista gangetica), stretching ~60 km from Sultanganj to Kahalgaon (Bhagalpur).",
    upscNote: "Gangetic Dolphin = National Aquatic Animal (2009), Schedule I WPA 1972, IUCN Endangered; effectively blind, relies on echolocation ('Susu')."
  },
  {
    id: "WLS_SON_GHARIAL",
    name: "Son Gharial Wildlife Sanctuary",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Riverine & Wetland WLS",
    species: "Gharial (CR), Mugger Crocodile & Indian Skimmer",
    year: "1981",
    areaKm2: 83.68,
    coords: [81.82, 24.48],
    localImg: "assets/images/wildlife_sanctuaries/WLS_SON_GHARIAL.webp",
    fact: "Linear riverine sanctuary protecting a ~209-km stretch along the Son River (and Gopad–Banas tributaries) across Sidhi, Shahdol and Satna districts downstream of Bansagar Dam.",
    upscNote: "Critical satellite gharial refuge in the Ganga–Son basin distinct from National Chambal WLS and Ken Gharial WLS (Panna landscape)."
  },
  {
    id: "WLS_MANJIRA",
    name: "Manjira Wildlife Sanctuary",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Riverine & Wetland WLS",
    species: "Mugger Crocodile (Marsh Crocodile) & 70+ Waterbird Species",
    year: "1978",
    areaKm2: 20.0,
    coords: [78.03, 17.65],
    localImg: "assets/images/wildlife_sanctuaries/WLS_MANJIRA.webp",
    fact: "Compact ~36-km riverine sanctuary along the Manjira River (right-bank tributary of the Godavari) between the Singur and Manjira barrages in Sangareddy/Medak district.",
    upscNote: "Originated as a dedicated breeding sanctuary for the vulnerable Mugger Crocodile (Crocodylus palustris) while supplying drinking water to Hyderabad."
  },
  {
    id: "WLS_KINNERASANI",
    name: "Kinnerasani Wildlife Sanctuary",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Riverine & Wetland WLS",
    species: "Mugger Crocodile, Chinkara, Four-horned Antelope & Gaur",
    year: "1977",
    areaKm2: 635.41,
    coords: [80.68, 17.69],
    localImg: "assets/images/wildlife_sanctuaries/WLS_KINNERASANI.webp",
    fact: "Scenic wetland-and-forest sanctuary in Bhadradri Kothagudem (erstwhile Khammam) encircling the Kinnerasani Reservoir on a right-bank tributary of the Godavari River.",
    upscNote: "Forms part of Telangana's Godavari basin wildlife network adjoining the Dandakaranya deciduous belt (near Bhadrachalam)."
  },
  {
    id: "WLS_HASTINAPUR",
    name: "Hastinapur Wildlife Sanctuary",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Riverine & Wetland WLS",
    species: "Swamp Deer (Barasingha), Gangetic Dolphin, Hog Deer & Gharial",
    year: "1986",
    areaKm2: 2073.0,
    coords: [78.03, 29.15],
    localImg: "assets/images/wildlife_sanctuaries/WLS_HASTINAPUR.webp",
    fact: "Uttar Pradesh's LARGEST wildlife sanctuary spanning five districts (Meerut, Muzaffarnagar, Bijnor, Hapur, Amroha) across Ganga Khadar grasslands and floodplain wetlands.",
    upscNote: "Prime restoration landscape for the northern Swamp Deer (Barasingha — UP's State Animal) and Haiderpur Wetland (Ramsar site, 2021) lies within its ecosystem."
  },
  {
    id: "WLS_ETURNAGARAM",
    name: "Eturnagaram Wildlife Sanctuary",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Riverine & Wetland WLS",
    species: "Gaur, Four-horned Antelope (Chousingha), Giant Squirrel & Tiger Corridor",
    year: "1953",
    areaKm2: 803.0,
    coords: [80.42, 18.33],
    localImg: "assets/images/wildlife_sanctuaries/WLS_ETURNAGARAM.webp",
    fact: "Telangana's OLDEST wildlife sanctuary (notified 1953) in Mulugu district along the Godavari River bordering Maharashtra and Chhattisgarh; traversed by Dayyam Vagu stream.",
    upscNote: "Hosts the biennial Sammakka–Sarakka (Medaram) Jatara — Asia's largest tribal festival (Koya tribe) — inside its broader cultural-forest landscape."
  },

  // --- ARID & GRASSLAND WLS (7) ---
  {
    id: "WLS_INDIAN_WILD_ASS",
    name: "Indian Wild Ass WLS (Little Rann)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Arid & Grassland WLS",
    species: "Indian Wild Ass / Ghudkhur (Equus hemionus khur), Chinkara & Flamingos",
    year: "1973",
    areaKm2: 4953.71,
    coords: [71.38, 23.34],
    localImg: "assets/images/wildlife_sanctuaries/WLS_INDIAN_WILD_ASS.webp",
    fact: "Spread across the saline flats and elevated grassy islands ('bets') of the Little Rann of Kutch — the world's ONLY natural wild habitat of the Indian Wild Ass (Ghudkhur).",
    upscNote: "3rd largest WLS in India (after Kutch Desert WLS 7,506 km² & Karakoram ~5,000 km²). 10th Census (2024): population rose 26% to 7,672 (from 6,082 in 2020)!"
  },
  {
    id: "WLS_TAL_CHHAPAR",
    name: "Tal Chhapar Wildlife Sanctuary",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Arid & Grassland WLS",
    species: "Blackbuck (Antilope cervicapra), Demoiselle Crane & Spiny-tailed Lizard",
    year: "1971",
    areaKm2: 7.19,
    coords: [74.43, 27.80],
    localImg: "assets/images/wildlife_sanctuaries/WLS_TAL_CHHAPAR.webp",
    fact: "Compact saline flat grassland ('tal') in Churu district (Shekhawati) on the edge of the Thar Desert, famed for dense herds of Blackbuck and sweet Mothia grass.",
    upscNote: "Major wintering site for migratory Demoiselle Cranes ('Kurjan') and raptors; often cited in Rajasthan court orders protecting grassland ESZ against encroachment."
  },
  {
    id: "WLS_KUTCH_BUSTARD",
    name: "Kutch Bustard (Naliya) WLS",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Arid & Grassland WLS",
    species: "Great Indian Bustard (CR), Lesser Florican & Macqueen's Bustard",
    year: "1995",
    areaKm2: 2.03,
    coords: [68.78, 23.16],
    localImg: "assets/images/wildlife_sanctuaries/WLS_KUTCH_BUSTARD.webp",
    fact: "INDIA'S SMALLEST notified wildlife sanctuary (~2.03 km²) near Naliya (Abdasa, Kachchh), safeguarding vital Lala–Parjan arid savanna-grassland habitat for bustards.",
    upscNote: "Superlative pair trap: BOTH India's largest WLS (Kutch Desert WLS, 7,506.22 km²) AND smallest WLS (Kutch Bustard WLS, 2.03 km²) lie in Gujarat's Kachchh district!"
  },
  {
    id: "WLS_NARAYAN_SAROVAR",
    name: "Narayan Sarovar (Chinkara) WLS",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Arid & Grassland WLS",
    species: "Chinkara (Indian Gazelle), Caracal, Indian Wolf & Spiny-tailed Lizard",
    year: "1995",
    areaKm2: 442.91,
    coords: [68.74, 23.68],
    localImg: "assets/images/wildlife_sanctuaries/WLS_NARAYAN_SAROVAR.webp",
    fact: "Unique desert thorn-forest sanctuary in Lakhpat (westernmost Kachchh) surrounding sacred Narayan Sarovar lake and Koteshwar, holding India's only dry-tropical thorn biome enclave here.",
    upscNote: "Classic WPA governance case study: denotified/reduced in 1993–95 from ~765 km² to ~443 km² to permit limestone/mineral mining."
  },
  {
    id: "WLS_GIB_NANNAJ",
    name: "Great Indian Bustard WLS (Nannaj)",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Arid & Grassland WLS",
    species: "Great Indian Bustard (CR), Blackbuck, Indian Wolf & Indian Fox",
    year: "1979",
    areaKm2: 366.73,
    coords: [75.86, 17.83],
    localImg: "assets/images/wildlife_sanctuaries/WLS_GIB_NANNAJ.webp",
    fact: "Also known as Jawaharlal Nehru Bustard Sanctuary (Solapur / Ahilyanagar), protecting Deccan semi-arid grassland ecosystem ('maalran') for the Critically Endangered GIB.",
    upscNote: "Rationalized from ~8,496 km² to ~366.73 km²; key reference in Supreme Court rulings balancing renewable powerlines vs underground cabling in GIB habitats."
  },
  {
    id: "WLS_ROLLAPADU",
    name: "Rollapadu Wildlife Sanctuary",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Arid & Grassland WLS",
    species: "Great Indian Bustard (CR), Lesser Florican, Blackbuck & Russell's Viper",
    year: "1988",
    areaKm2: 6.14,
    coords: [78.37, 15.73],
    localImg: "assets/images/wildlife_sanctuaries/WLS_ROLLAPADU.webp",
    fact: "Compact semi-arid grassland sanctuary in Nandyal (erstwhile Kurnool) district notified after the 1982 rediscovery of the Great Indian Bustard in Andhra Pradesh.",
    upscNote: "Part of India's 4 flagship bustard reserves: Desert NP (RJ), Kutch Bustard (GJ), Nannaj GIB (MH) & Rollapadu (AP)."
  },
  {
    id: "WLS_RANEBENNUR",
    name: "Ranebennur Blackbuck WLS",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Arid & Grassland WLS",
    species: "Blackbuck (Antilope cervicapra), Indian Wolf & Great Indian Bustard (historic)",
    year: "1974",
    areaKm2: 119.0,
    coords: [75.69, 14.62],
    localImg: "assets/images/wildlife_sanctuaries/WLS_RANEBENNUR.webp",
    fact: "Dry scrub-savanna sanctuary across Hulathi, Hunshikatti & Alalageri blocks in Haveri district (formerly Dharwad), created to conserve Karnataka's largest Blackbuck herds.",
    upscNote: "Famous grassland ecology lesson: widespread colonial/early Eucalyptus plantations degraded native bustard grassland, underscoring habitat-specific restoration."
  },

  // --- HIMALAYAN & NORTH-EAST WLS (8) ---
  {
    id: "WLS_CHANGTHANG",
    name: "Changthang Cold Desert WLS",
    stateId: "LA",
    state: "Ladakh",
    region: "Northern",
    category: "Himalayan & North-East WLS",
    species: "Kiang (Tibetan Wild Ass), Black-necked Crane, Snow Leopard & Pashmina Goat",
    year: "1987",
    areaKm2: 4000.0,
    coords: [78.35, 33.03],
    localImg: "assets/images/wildlife_sanctuaries/WLS_CHANGTHANG.webp",
    fact: "High-altitude Trans-Himalayan plateau sanctuary (Leh) enclosing Tso Moriri & Tso Kar (Ramsar sites) and Pangong Tso, grazed by nomadic Changpa pastoralists.",
    upscNote: "OCT 2025 UPDATE: Ladakh SWB proposed redrawing Changthang from ~4,000 km² to 9,695 km² (17 WII High Conservation Value Areas, excluding 164 km² habitation)."
  },
  {
    id: "WLS_KARAKORAM",
    name: "Karakoram (Nubra–Shyok) WLS",
    stateId: "LA",
    state: "Ladakh",
    region: "Northern",
    category: "Himalayan & North-East WLS",
    species: "Chiru (Tibetan Antelope), Snow Leopard, Siberian Ibex & Tibetan Argali",
    year: "1987",
    areaKm2: 5000.0,
    coords: [77.63, 34.78],
    localImg: "assets/images/wildlife_sanctuaries/WLS_KARAKORAM.webp",
    fact: "India's 2nd largest notified WLS (~5,000 km²) in eastern Karakoram (Leh) spanning Saser Kangri peaks and Nubra–Shyok valleys — lone Indian summer refuge of Chiru (Shahtoosh antelope).",
    upscNote: "OCT 2025 UPDATE: Ladakh SWB proposed expanding boundaries to 16,550 km² (10 WII HCVAs, excluding 1,742 km² river corridor for border villages)."
  },
  {
    id: "WLS_ASKOT",
    name: "Askot Musk Deer WLS",
    stateId: "UK",
    state: "Uttarakhand",
    region: "Northern",
    category: "Himalayan & North-East WLS",
    species: "Alpine Musk Deer (Moschus chrysogaster), Snow Leopard, Bharal & Monal",
    year: "1986",
    areaKm2: 600.0,
    coords: [80.34, 29.76],
    localImg: "assets/images/wildlife_sanctuaries/WLS_ASKOT.webp",
    fact: "Nicknamed the 'Green Paradise on Earth' in Pithoragarh (Kumaon) along the Kali and Dhauliganga rivers near the India–Nepal–Tibet tri-junction.",
    upscNote: "UPSC 2020 PYQ habitat link: Established specifically to safeguard the endangered Himalayan Musk Deer (alongside Kedarnath WLS & Gangotri NP)."
  },
  {
    id: "WLS_KEDARNATH",
    name: "Kedarnath Musk Deer WLS",
    stateId: "UK",
    state: "Uttarakhand",
    region: "Northern",
    category: "Himalayan & North-East WLS",
    species: "Himalayan Musk Deer, Himalayan Tahr, Snow Leopard & Brahma Kamal",
    year: "1972",
    areaKm2: 975.2,
    coords: [79.16, 30.52],
    localImg: "assets/images/wildlife_sanctuaries/WLS_KEDARNATH.webp",
    fact: "Uttarakhand's LARGEST wildlife sanctuary spanning Chamoli and Rudraprayag districts (Mandakini–Alaknanda catchments), encompassing the famed Chopta–Tungnath meadows ('bugyals').",
    upscNote: "Protects sacred Kedarnath alpine valley and rich sub-alpine flora; one of India's earliest post-WPA 1972 species-focused musk deer sanctuaries."
  },
  {
    id: "WLS_HOLLONGAPAR_GIBBON",
    name: "Hollongapar Gibbon WLS",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Himalayan & North-East WLS",
    species: "Western Hoolock Gibbon (EN — India's only ape!), Bengal Slow Loris & 7 Primates",
    year: "1997",
    areaKm2: 20.98,
    coords: [94.35, 26.67],
    localImg: "assets/images/wildlife_sanctuaries/WLS_HOLLONGAPAR_GIBBON.webp",
    fact: "Compact Jorhat evergreen rainforest dominated by Hollong & Nahar trees — India's ONLY sanctuary named after a gibbon, harboring 7 primate species incl. India's sole ape.",
    upscNote: "HIGH-YIELD 2024–26 NEWS: Bisected by 1.65-km Mariani–Dibrugarh rail track (Oct 2024 NBWL electrification nod; Feb 2026 electrocution; May 2026 WII twin-rope canopy bridge first crossing!)."
  },
  {
    id: "WLS_CHAKRASHILA",
    name: "Chakrashila Wildlife Sanctuary",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Himalayan & North-East WLS",
    species: "Gee's Golden Langur (EN, Trachypithecus geei), Hornbills & Flying Squirrel",
    year: "1994",
    areaKm2: 45.56,
    coords: [90.35, 26.32],
    localImg: "assets/images/wildlife_sanctuaries/WLS_CHAKRASHILA.webp",
    fact: "Hilly sal-dominated sanctuary in Dhubri & Kokrajhar (western Assam) flanked by Dheer and Diplai beels — India's second protected stronghold of Gee's Golden Langur.",
    upscNote: "Renowned grassroots conservation success led by local youth & Nature's Beckon; Golden Langur is endemic to the Manas–Sankosh–Brahmaputra pocket (shared with Bhutan)."
  },
  {
    id: "WLS_EAGLENEST",
    name: "Eaglenest Wildlife Sanctuary",
    stateId: "AR",
    state: "Arunachal Pradesh",
    region: "North-Eastern",
    category: "Himalayan & North-East WLS",
    species: "Bugun Liocichla (CR), Red Panda, Capped Langur & Blyth's Tragopan",
    year: "1989",
    areaKm2: 217.0,
    coords: [92.41, 27.09],
    localImg: "assets/images/wildlife_sanctuaries/WLS_EAGLENEST.webp",
    fact: "Biodiverse Eastern Himalayan sanctuary in West Kameng (adjoining Sessa Orchid WLS & Pakke TR) where ornithologist Ramana Athreya described the Bugun Liocichla in 2006.",
    upscNote: "Led to the award-winning 17 km² Singchung Bugun Village Community Reserve (2017) — India's iconic community-led conservation model for a CR bird (~14–50 individuals)."
  },
  {
    id: "WLS_BARSEY",
    name: "Barsey (Varsey) Rhododendron WLS",
    stateId: "SK",
    state: "Sikkim",
    region: "North-Eastern",
    category: "Himalayan & North-East WLS",
    species: "Red Panda, Rhododendrons (State Tree), Himalayan Black Bear & Satyr Tragopan",
    year: "1998",
    areaKm2: 104.0,
    coords: [88.11, 27.20],
    localImg: "assets/images/wildlife_sanctuaries/WLS_BARSEY.webp",
    fact: "High-altitude sanctuary atop the Singalila Ridge in West Sikkim (Soreng) bordering Nepal and WB's Singalila NP, famed for dense bamboo forests and spring rhododendron blooms.",
    upscNote: "Red Panda is Sikkim's State Animal and Rhododendron niveum is its State Tree; connects the Khangchendzonga–Singalila transboundary biodiversity corridor."
  },

  // --- PENINSULAR & WESTERN GHATS WLS (8) ---
  {
    id: "WLS_BHIMASHANKAR",
    name: "Bhimashankar Wildlife Sanctuary",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Peninsular & Western Ghats WLS",
    species: "Indian Giant Squirrel (Shekru — State Animal) & Sacred Groves (Devrais)",
    year: "1985",
    areaKm2: 130.78,
    coords: [73.54, 19.07],
    localImg: "assets/images/wildlife_sanctuaries/WLS_BHIMASHANKAR.webp",
    fact: "Northern Sahyadri evergreen sanctuary across Pune, Raigad and Thane districts enclosing the Jyotirlinga shrine and headwaters of the Bhima River (Krishna tributary).",
    upscNote: "Core habitat of Maharashtra's State Animal — the Malabar/Indian Giant Squirrel ('Shekru', Ratufa indica); protects ancient community sacred groves ('Devrais')."
  },
  {
    id: "WLS_RADHANAGARI",
    name: "Radhanagari (Dajipur) WLS",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Peninsular & Western Ghats WLS",
    species: "Indian Bison / Gaur (Bos gaurus), Leopard, Giant Squirrel & Sambar",
    year: "1958",
    areaKm2: 351.16,
    coords: [73.96, 16.41],
    localImg: "assets/images/wildlife_sanctuaries/WLS_RADHANAGARI.webp",
    fact: "Maharashtra's FIRST notified wildlife sanctuary (1958, Kolhapur), nicknamed the 'Bison Sanctuary', encircling Laxmi Sagar (Radhanagari) and Rajarshi Shahu reservoirs.",
    upscNote: "UNESCO Western Ghats WHS cluster site characterized by bauxite-bearing lateritic plateaus ('sadas') with seasonal endemic wildflowers."
  },
  {
    id: "WLS_DAROJI",
    name: "Daroji Sloth Bear Sanctuary",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Indian Sloth Bear (Melursus ursinus), Leopard, Pangolin & Star Tortoise",
    year: "1992",
    areaKm2: 82.72,
    coords: [76.55, 15.27],
    localImg: "assets/images/wildlife_sanctuaries/WLS_DAROJI.webp",
    fact: "ASIA'S FIRST exclusive Sloth Bear Sanctuary located across rocky granitic boulder hills in Ballari / Vijayanagara district, just ~15 km from the UNESCO Hampi ruins.",
    upscNote: "Created explicitly to safeguard rocky scrubland cave-denning habitat for Melursus ursinus (IUCN Vulnerable; Schedule I WPA 1972)."
  },
  {
    id: "WLS_CAUVERY",
    name: "Cauvery Wildlife Sanctuary",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Hump-backed Mahseer (CR), Grizzled Giant Squirrel & Smooth-coated Otter",
    year: "1987",
    areaKm2: 1027.53,
    coords: [77.45, 12.16],
    localImg: "assets/images/wildlife_sanctuaries/WLS_CAUVERY.webp",
    fact: "Vast riparian sanctuary across Chamarajanagar, Mandya and Ramanagara along the Kaveri River gorge (Shivasamudram–Mekedatu), contiguous with TN's Cauvery North & South WLS.",
    upscNote: "Flagship sanctuary of the Critically Endangered Hump-backed Mahseer (Tor remadeviae — 'Tiger of Kaveri'); central to Karnataka–TN Mekedatu dam controversy."
  },
  {
    id: "WLS_CHINNAR",
    name: "Chinnar Wildlife Sanctuary",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Grizzled Giant Squirrel (NT), Indian Star Tortoise & White Bison",
    year: "1984",
    areaKm2: 90.44,
    coords: [77.21, 10.30],
    localImg: "assets/images/wildlife_sanctuaries/WLS_CHINNAR.webp",
    fact: "Rare rain-shadow thorny scrub forest on the eastern leeward slopes of the Western Ghats (Idukki), drained by the EAST-flowing Pambar River (Cauvery basin) — dry unlike Kerala's west coast!",
    upscNote: "Houses Kerala's only wild Indian Star Tortoise rehabilitation centre, natural sandalwood groves, and prehistoric megalithic burial chambers ('Muniyaras')."
  },
  {
    id: "WLS_SHENDURNEY",
    name: "Shendurney Wildlife Sanctuary",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Chenkurinji Tree (Gluta travancorica), Lion-tailed Macaque & Great Hornbill",
    year: "1984",
    areaKm2: 100.32,
    coords: [77.16, 8.88],
    localImg: "assets/images/wildlife_sanctuaries/WLS_SHENDURNEY.webp",
    fact: "Kollam district rainforest sanctuary inside the UNESCO Agasthyamalai Biosphere Reserve enclosing the Parappar (Thenmala) Reservoir — site of India's first planned ecotourism zone.",
    upscNote: "Uniquely named after an endemic medicinal tree — 'Chenkurinji' (Gluta travancorica), which is found naturally in southern Kerala's evergreen valleys."
  },
  {
    id: "WLS_WAYANAD",
    name: "Wayanad Wildlife Sanctuary",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Asian Elephant, Bengal Tiger, Gaur & Critically Endangered Vultures",
    year: "1973",
    areaKm2: 344.44,
    coords: [76.33, 11.67],
    localImg: "assets/images/wildlife_sanctuaries/WLS_WAYANAD.webp",
    fact: "Second-largest sanctuary in Kerala (Muthanga & Tholpetty ranges) forming part of the Nilgiri Biosphere Reserve contiguous with Bandipur, Nagarahole (KA) and Mudumalai (TN).",
    upscNote: "UPSC 2020 PYQ: Drained by the Kabini River (east-flowing tributary) — hence Wayanad WLS lies inside the CAUVERY river basin!"
  },
  {
    id: "WLS_VALLANADU",
    name: "Vallanadu Blackbuck WLS",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Peninsular & Western Ghats WLS",
    species: "Blackbuck (Antilope cervicapra), Spotted Deer & Scrub-forest Birds",
    year: "1987",
    areaKm2: 16.41,
    coords: [77.90, 8.70],
    localImg: "assets/images/wildlife_sanctuaries/WLS_VALLANADU.webp",
    fact: "Compact isolated hillock scrub sanctuary in Thoothukudi district near Tirunelveli along the Tamiraparani basin, created exclusively to safeguard southern Blackbuck herds.",
    upscNote: "Recognized as the SOUTHERNMOST natural habitat of the Blackbuck (Antilope cervicapra) in India (contrast with Velavadar NP in GJ & Tal Chhapar WLS in RJ)."
  }
];

const WILDLIFE_SANCTUARIES_PRELIMS_QS = [
  {
    id: "WSQ_1",
    stateId: "GJ",
    question: "Under which legal framework are Wildlife Sanctuaries notified in India, and how do they differ from National Parks?",
    options: [
      "EPA 1986; no human rights allowed in sanctuaries",
      "WPA 1972 (Sec 18/26A); certain regulated human rights may be allowed inside sanctuaries",
      "Forest Act 1927; only Central Government can declare sanctuaries",
      "WPA 1972 (Sec 38V); managed directly by NTCA"
    ],
    answer: "WPA 1972 (Sec 18/26A); certain regulated human rights may be allowed inside sanctuaries",
    explanation: "Wildlife Sanctuaries are notified under Chapter IV (Sec 18 / 26A) of the Wildlife (Protection) Act, 1972 (IUCN Category IV), permitting certain regulated rights/activities (unlike National Parks under Sec 35, where human rights/grazing are strictly barred)."
  },
  {
    id: "WSQ_2",
    stateId: "GJ",
    question: "Which pair correctly represents India's LARGEST and SMALLEST notified Wildlife Sanctuaries by area?",
    options: [
      "Indian Wild Ass WLS & Rollapadu WLS",
      "Kutch Desert WLS & Kutch Bustard WLS",
      "Changthang WLS & Tal Chhapar WLS",
      "Karakoram WLS & Pitti Island WLS"
    ],
    answer: "Kutch Desert WLS & Kutch Bustard WLS",
    explanation: "Both lie in Gujarat's Kachchh district: Kutch Desert WLS (~7,506.22 km², est. 1986) is India's largest WLS, while Kutch Bustard WLS near Naliya (~2.03 km²) is India's smallest WLS on the official WII list (note Pitti in LD is a 0.01 km² bird islet)."
  },
  {
    id: "WSQ_3",
    stateId: "AN",
    question: "Which State/UT has the HIGHEST number of Wildlife Sanctuaries (97) and which State has the HIGHEST cumulative WLS area (~16,618 km²)?",
    options: [
      "Maharashtra (48) & Madhya Pradesh",
      "Andaman & Nicobar Islands (97) & Gujarat",
      "Karnataka (35) & Rajasthan",
      "Tamil Nadu (33) & Ladakh"
    ],
    answer: "Andaman & Nicobar Islands (97) & Gujarat",
    explanation: "Of India's ~573–574 Wildlife Sanctuaries, Andaman & Nicobar Islands hosts the highest count (97 small island sanctuaries), whereas Gujarat leads by total area (~16,618.42 km²)."
  },
  {
    id: "WSQ_4",
    stateId: "OD",
    question: "Gahirmatha Marine WLS, famous for the world's largest Olive Ridley turtle 'arribada' (mass nesting), lies between which two river mouths in Odisha?",
    options: [
      "Mahanadi and Rushikulya",
      "Dhamra and Brahmani–Maipura",
      "Subarnarekha and Budhabalanga",
      "Vansadhara and Nagavali"
    ],
    answer: "Dhamra and Brahmani–Maipura",
    explanation: "Gahirmatha Marine WLS (Kendrapara, 1,435 km², 1997) stretches along the Bay of Bengal coast from the Dhamra River mouth (north) to the Brahmani–Maipura estuary (south), beside Bhitarkanika NP."
  },
  {
    id: "WSQ_5",
    stateId: "GJ",
    question: "According to Gujarat's 10th Wild Ass Population Estimation (2024), the population of the Indian Wild Ass ('Ghudkhur') rose 26% to roughly:",
    options: [
      "4,451",
      "6,082",
      "7,672",
      "9,420"
    ],
    answer: "7,672",
    explanation: "Found naturally only in Gujarat's Little Rann of Kutch (Indian Wild Ass WLS, 4,953.71 km²), Equus hemionus khur rose from 6,082 (2020) to 7,672 in the 2024 census."
  },
  {
    id: "WSQ_6",
    stateId: "MP",
    question: "The tri-state National Chambal Gharial WLS spans which three Indian states to conserve the Critically Endangered Gharial and Red-crowned Roofed Turtle?",
    options: [
      "MP, Gujarat & Rajasthan",
      "MP, Rajasthan & Uttar Pradesh",
      "UP, Bihar & Jharkhand",
      "MP, Chhattisgarh & Uttar Pradesh"
    ],
    answer: "MP, Rajasthan & Uttar Pradesh",
    explanation: "Notified across MP (1978, 435 km²), RJ (1979, 564.03 km²) and UP (1979, 635 km²), National Chambal WLS protects ~425 km of the Chambal River."
  },
  {
    id: "WSQ_7",
    stateId: "BR",
    question: "Where is Vikramshila Gangetic Dolphin WLS — India's only designated sanctuary exclusively for the Gangetic River Dolphin — located?",
    options: [
      "Patna to Buxar, Bihar",
      "Sultanganj to Kahalgaon (Bhagalpur), Bihar",
      "Varanasi to Mirzapur, Uttar Pradesh",
      "Farakka to Kolkata, West Bengal"
    ],
    answer: "Sultanganj to Kahalgaon (Bhagalpur), Bihar",
    explanation: "Notified in 1990 over a ~60-km stretch of the Ganga in Bhagalpur district, Vikramshila Gangetic Dolphin WLS protects India's National Aquatic Animal (Platanista gangetica)."
  },
  {
    id: "WSQ_8",
    stateId: "AS",
    question: "Hollongapar Gibbon WLS (Assam) stayed in the news across 2024–2026 due to NBWL approval of railway electrification and WII twin-rope canopy bridges built for which endangered species?",
    options: [
      "Gee's Golden Langur",
      "Western Hoolock Gibbon",
      "Lion-tailed Macaque",
      "Slow Loris only"
    ],
    answer: "Western Hoolock Gibbon",
    explanation: "Hollongapar (Jorhat, 20.98 km²) harbors India's only ape species — the Endangered Western Hoolock Gibbon — bisected by a 1.65-km Mariani–Dibrugarh rail track; a male gibbon crossed WII's twin-rope bridge in May 2026."
  },
  {
    id: "WSQ_9",
    stateId: "AS",
    question: "Chakrashila Wildlife Sanctuary in western Assam (Dhubri–Kokrajhar) is globally renowned as a community-protected habitat of:",
    options: [
      "Pygmy Hog",
      "Gee's Golden Langur",
      "Greater One-horned Rhino",
      "White-winged Wood Duck"
    ],
    answer: "Gee's Golden Langur",
    explanation: "Chakrashila (45.56 km², 1994) is India's second key sanctuary (after Manas/Raimona) for the endemic Endangered Golden Langur (Trachypithecus geei), saved via grassroots activism."
  },
  {
    id: "WSQ_10",
    stateId: "AR",
    question: "The Critically Endangered Bugun Liocichla bird (discovered in 2006) is famously conserved around which Arunachal Pradesh sanctuary?",
    options: [
      "Dibang WLS",
      "Mehao WLS",
      "Eaglenest WLS",
      "Sessa Orchid WLS"
    ],
    answer: "Eaglenest WLS",
    explanation: "First described in 2006 from Eaglenest WLS (West Kameng), the Bugun Liocichla inspired the adjacent 17 km² Singchung Bugun Village Community Reserve (2017)."
  },
  {
    id: "WSQ_11",
    stateId: "LA",
    question: "In October 2025, the Ladakh State Wildlife Board proposed major boundary revisions (based on 27 WII High Conservation Value Areas) for which pair of sanctuaries?",
    options: [
      "Hemis & Kishtwar",
      "Karakoram (Nubra–Shyok) & Changthang",
      "Kibber & Pin Valley",
      "Askot & Kedarnath"
    ],
    answer: "Karakoram (Nubra–Shyok) & Changthang",
    explanation: "Proposed areas expand Karakoram from ~5,000 km² to 16,550 km² (10 HCVAs) and Changthang from ~4,000 km² to 9,695 km² (17 HCVAs), while excluding inhabited river/village corridors."
  },
  {
    id: "WSQ_12",
    stateId: "KL",
    question: "UPSC Prelims 2020 Concept: Wayanad Wildlife Sanctuary in Kerala drains via the Kabini River into which major river basin?",
    options: [
      "Periyar basin",
      "Godavari basin",
      "Cauvery basin",
      "Krishna basin"
    ],
    answer: "Cauvery basin",
    explanation: "Unlike most Kerala rivers that flow west to the Arabian Sea, Wayanad's Kabini River flows east to join the Cauvery (linking Wayanad, Nagarhole, Bandipur & Sathyamangalam in the Cauvery basin)."
  },
  {
    id: "WSQ_13",
    stateId: "KL",
    question: "Which Kerala wildlife sanctuary sits in a rain-shadow thorny scrub forest drained by the EAST-flowing Pambar River and rehabilitates the Indian Star Tortoise?",
    options: [
      "Silent Valley NP",
      "Chinnar WLS",
      "Shendurney WLS",
      "Neyyar WLS"
    ],
    answer: "Chinnar WLS",
    explanation: "Chinnar WLS (Idukki, 90.44 km²) lies on the dry eastern leeward side of the Western Ghats; it shelters Grizzled Giant Squirrel, sandalwood forests & Star Tortoises."
  },
  {
    id: "WSQ_14",
    stateId: "KL",
    question: "Shendurney Wildlife Sanctuary (Kollam, Kerala) inside Agasthyamalai Biosphere Reserve derives its name from:",
    options: [
      "A perennial river draining into Vembanad",
      "An endemic medicinal tree (Chenkurinji / Gluta travancorica)",
      "A local hill tribe inhabiting the Thenmala valley",
      "An endangered hornbill subspecies"
    ],
    answer: "An endemic medicinal tree (Chenkurinji / Gluta travancorica)",
    explanation: "Shendurney is uniquely named after Chenkurinji (Gluta travancorica), an endemic tree valued for its medicinal crimson resin."
  },
  {
    id: "WSQ_15",
    stateId: "KA",
    question: "Cauvery Wildlife Sanctuary (Karnataka) is most critically associated with the conservation of which endemic 'Critically Endangered' freshwater fish ('Tiger of Kaveri')?",
    options: [
      "Golden Mahseer (Tor putitora)",
      "Hump-backed Mahseer (Tor remadeviae)",
      "Deccan Katli",
      "Blind Cave Fish"
    ],
    answer: "Hump-backed Mahseer (Tor remadeviae)",
    explanation: "Tor remadeviae (Hump-backed / Orange-finned Mahseer), endemic to the Cauvery basin (incl. Cauvery WLS), is assessed as Critically Endangered on the IUCN Red List."
  },
  {
    id: "WSQ_16",
    stateId: "TN",
    question: "Consider the following pairs: 1. Daroji WLS (KA) — Asia's first Sloth Bear Sanctuary  2. Vallanadu WLS (TN) — Southernmost natural Blackbuck habitat  3. Eturnagaram WLS (TS) — Sammakka–Sarakka Jatara forest landscape. How many pairs are correctly matched?",
    options: [
      "Only one",
      "Only two",
      "All three",
      "None"
    ],
    answer: "All three",
    explanation: "All three are correctly matched: Daroji (Ballari/Vijayanagara, KA) is Asia's first sloth bear sanctuary; Vallanadu (Thoothukudi, TN) is India's southernmost Blackbuck refuge; and Eturnagaram (Mulugu, TS — oldest WLS in TS, 1953) hosts the biennial Medaram Jatara."
  }
];
