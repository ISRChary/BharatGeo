// =========================================================================
// NATIONAL WATERWAYS & MULTIMODAL TERMINALS (12 ENTRIES — 2026 BASELINE)
// NW-1 to NW-6 • NW-97 IBPR • MMTs • Dhubri–Phulbari • Kaladan KMTTP
// =========================================================================

const WATERWAYS_DATA = [
  {
    id: "NW_01",
    name: "NW-1: Ganga–Bhagirathi–Hooghly River System",
    stateId: "UP",
    state: "Uttar Pradesh (also BR, JH, WB)",
    region: "Northern",
    category: "National Waterway",
    lengthKm: 1620,
    river: "Ganga–Bhagirathi–Hooghly",
    status: "Operational (Declared 1986)",
    year: "1986",
    coords: [81.8463, 25.4358],
    localImg: "assets/images/waterways/NW_01.webp",
    fact: "India's longest National Waterway (1,620 km: Prayagraj to Haldia), traversing UP, Bihar, Jharkhand & West Bengal. Anchored by the World Bank-assisted Jal Marg Vikas Project (JMVP) upgrading the 1,390 km Varanasi–Haldia stretch to 2.5–3.0 m LAD.",
    upscNote: "Classic Prelims check: NW-1 passes through 4 states (UP, BR, JH, WB). Also hosts MV Ganga Vilas river cruise (Varanasi→Dibrugarh via Bangladesh!)."
  },
  {
    id: "NW_02",
    name: "NW-2: Brahmaputra River (Dhubri–Sadiya)",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "National Waterway",
    lengthKm: 891,
    river: "Brahmaputra",
    status: "Operational (Declared 1988)",
    year: "1988",
    coords: [91.7362, 26.1833],
    localImg: "assets/images/waterways/NW_02.webp",
    fact: "Runs 891 km along the Brahmaputra from Dhubri (near Bangladesh border) to Sadiya (upper Assam). Equipped with ~12 floating terminals and major hub at Pandu (Guwahati) with ship-repair facility.",
    upscNote: "Links to Kolkata/Haldia ports via the Indo-Bangladesh Protocol Route (IBPR), bypassing the narrow Siliguri Corridor ('Chicken's Neck')."
  },
  {
    id: "NW_03",
    name: "NW-3: West Coast Canal (Kottapuram–Kollam)",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "National Waterway",
    lengthKm: 205,
    river: "West Coast, Champakara & Udyogamandal Canals",
    status: "Operational (Declared 1993)",
    year: "1993",
    coords: [76.3388, 9.9312],
    localImg: "assets/images/waterways/NW_03.webp",
    fact: "Spans 205 km across Kerala's sheltered backwaters connecting Kottapuram to Kollam, plus the Champakara (14 km) & Udyogamandal (23 km) industrial feeder canals serving Kochi's petrochemical belt.",
    upscNote: "First Indian waterway equipped with 24×7 navigation lights! Hosts 9 permanent IWT terminals & 2 Ro-Ro/Ro-Pax terminals (Cochin Port–Bolgatty/Willingdon)."
  },
  {
    id: "NW_04",
    name: "NW-4: Godavari–Krishna & Canal System",
    stateId: "AP",
    state: "Andhra Pradesh (also TS, TN, PY)",
    region: "Southern",
    category: "National Waterway",
    lengthKm: 1078,
    river: "Godavari, Krishna, Kakinada–Puducherry Canals",
    status: "Partially Operational / Dev (2008 / 2016)",
    year: "2008",
    coords: [80.648, 16.5062],
    localImg: "assets/images/waterways/NW_04.webp",
    fact: "Originally notified at 1,078 km (Kakinada–Puducherry canals + Bhadrachalam–Rajahmundry & Wazirabad–Vijayawada stretches), expanded under the NW Act 2016 to ~2,890 km spanning AP, Telangana, Tamil Nadu & Puducherry.",
    upscNote: "Connects major rice/cement/coal hubs including Vijayawada & Amaravati (AP's sole capital) via Muktyala–Vijayawada priority stretch."
  },
  {
    id: "NW_05",
    name: "NW-5: Brahmani–Matai & East Coast Canal",
    stateId: "OD",
    state: "Odisha (also WB)",
    region: "Eastern",
    category: "National Waterway",
    lengthKm: 588,
    river: "Brahmani, Kharsua, Dhamra, Matai & East Coast Canal",
    status: "Under Development (Declared 2008)",
    year: "2008",
    coords: [86.526, 20.848],
    localImg: "assets/images/waterways/NW_05.webp",
    fact: "Connects the Talcher coalfields & Kalinganagar steel cluster to Dhamra & Paradip ports in Odisha and Geonkhali in West Bengal (~588–623 km depending on delta stretches).",
    upscNote: "Prime mineral-freight corridor (coal, iron ore) running close to Bhitarkanika mangroves—ecological sensitivity slows dredging clearances."
  },
  {
    id: "NW_06",
    name: "NW-6: Barak River (Lakhipur–Bhanga)",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "National Waterway",
    lengthKm: 121,
    river: "Barak",
    status: "Declared 2016 (Dev Phase)",
    year: "2016",
    coords: [92.7789, 24.8333],
    localImg: "assets/images/waterways/NW_06.webp",
    fact: "Short 121 km stretch along the Barak River in southern Assam's Cachar Valley (Silchar–Karimganj/Badarpur). Integrates Manipur, Mizoram & Tripura cargo with the Indo-Bangladesh Protocol Route at Zakiganj/Ashuganj.",
    upscNote: "Before 2016 only NW-1 to NW-5 existed; the National Waterways Act, 2016 consolidated those 5 and added 106 more (incl. NW-6 Barak) = 111 total!"
  },
  {
    id: "NW_97",
    name: "NW-97: Sundarbans Waterways (IBPR)",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "National Waterway",
    lengthKm: 172,
    river: "Bidya, Raimangal, Matla & Saptamukhi",
    status: "Operational (Indo-BD Protocol Route)",
    year: "2016",
    coords: [88.625, 22.05],
    localImg: "assets/images/waterways/NW_97.webp",
    fact: "172 km tidal channel network through the Sundarbans delta (Namkhana–Atharbanki–Jhilla), serving as the vital Indian gateway of the Indo-Bangladesh Protocol on Inland Water Transit & Trade (PIWTT).",
    upscNote: "Major fly-ash, coal & container route from Kolkata/Haldia to Assam (NW-2) and Tripura (Gomati/Sonamura NW-93) through Bangladesh rivers."
  },
  {
    id: "MMT_VARANASI",
    name: "Varanasi Multimodal Terminal (MMT)",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Multimodal Terminal",
    lengthKm: 1390,
    river: "Ganga (NW-1)",
    status: "Operational (Nov 2018)",
    year: "2018",
    coords: [83.0339, 25.2583],
    localImg: "assets/images/waterways/MMT_VARANASI.webp",
    fact: "India's first inland Multimodal Terminal on NW-1 (Ralhupur, Varanasi), inaugurated in November 2018 with a cargo capacity of 1.26 MTPA. Links river barges directly with NH-7/NH-19 and the Eastern Dedicated Freight Corridor.",
    upscNote: "Milestone cargo consignment: PepsiCo containers shipped from Kolkata to Varanasi—first post-Independence container movement on Indian inland waterways."
  },
  {
    id: "MMT_SAHIBGANJ",
    name: "Sahibganj Multimodal Terminal (MMT)",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Multimodal Terminal",
    lengthKm: 1390,
    river: "Ganga (NW-1)",
    status: "Operational (Sept 2019)",
    year: "2019",
    coords: [87.6481, 25.2389],
    localImg: "assets/images/waterways/MMT_SAHIBGANJ.webp",
    fact: "India's second MMT under Jal Marg Vikas Project (3.03 MTPA Phase-I capacity), built in Santhal Pargana beside the Rajmahal hills. Connects Jharkhand–Bihar stone chips, coal & agri-cargo with Nepal and Bangladesh.",
    upscNote: "Note ecological proximity: Rajmahal fossils & Vikramshila Gangetic Dolphin Sanctuary (upstream near Bhagalpur, BR) require strict noise/dredging safeguards."
  },
  {
    id: "MMT_HALDIA",
    name: "Haldia Multimodal Terminal (MMT)",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Multimodal Terminal",
    lengthKm: 1620,
    river: "Hooghly Estuary (NW-1)",
    status: "Operational (2023)",
    year: "2023",
    coords: [88.06, 22.025],
    localImg: "assets/images/waterways/MMT_HALDIA.webp",
    fact: "Third MMT of the Jal Marg Vikas Project (~3.08 MTPA capacity) on the Hooghly River at Haldia Dock Complex. Serves as the crucial transshipment hinge between ocean-going vessels and flat-bottom NW-1/IBPR river barges.",
    upscNote: "Remember the 3 NW-1 MMTs W→E: Varanasi (UP) → Sahibganj (JH) → Haldia (WB), plus an intermodal terminal at Kalughat (Bihar)."
  },
  {
    id: "NW_DHUBRI_PHULBARI",
    name: "Dhubri–Phulbari Brahmaputra Bridge & NW-2 Link",
    stateId: "AS",
    state: "Assam (links to Meghalaya)",
    region: "North-Eastern",
    category: "Strategic Link",
    lengthKm: 19,
    river: "Brahmaputra (NH-127B / NW-2)",
    status: "Under Construction (83% Dec 2026; target 2028)",
    year: "2028",
    coords: [89.9922, 25.9844],
    localImg: "assets/images/waterways/NW_DHUBRI_PHULBARI.webp",
    fact: "19.28 km 4-lane extradosed cable-stayed bridge across the Brahmaputra linking Dhubri (Assam) & Phulbari (Meghalaya) on NH-127B—JICA-funded and executed by NHIDCL. Reached 83% physical progress as of December 2026 (target Sept 2028).",
    upscNote: "Will become India's longest river bridge (cutting ~205 km detour via Jogighopa down to 19.3 km!). Note MTHL/Atal Setu (21.8 km) is a sea bridge."
  },
  {
    id: "NW_KALADAN",
    name: "Kaladan Multimodal Transit Transport Project",
    stateId: "MZ",
    state: "Mizoram (India–Myanmar Link)",
    region: "North-Eastern",
    category: "Strategic Link",
    lengthKm: 539,
    river: "Kaladan River + Bay of Bengal",
    status: "Under Construction (full ops target 2027)",
    year: "2027",
    coords: [92.905, 22.025],
    localImg: "assets/images/waterways/NW_KALADAN.webp",
    fact: "India–Myanmar Act East flagship linking Kolkata/Haldia → Sittwe Port (539 km sea) → Paletwa (158 km Kaladan River) → Zorinpui, Mizoram (109 km road). Pin marks the Zorinpui border gateway in Lawngtlai district, Mizoram.",
    upscNote: "Bypasses the vulnerable Siliguri Corridor and Bangladesh; cuts Kolkata–Aizawl logistics distance dramatically. Sittwe Port & Paletwa jetty are complete; highway leg targets 2027."
  }
];

const WATERWAYS_PRELIMS_QS = [
  {
    id: "NWQ_1",
    stateId: "UP",
    question: "How many total National Waterways are currently declared in India under the National Waterways Act, 2016?",
    options: ["5", "24", "111", "162"],
    answer: "111",
    explanation: "The National Waterways Act, 2016 merged the original 5 (NW-1 to NW-5) and added 106 new ones, totalling 111 National Waterways."
  },
  {
    id: "NWQ_2",
    stateId: "UP",
    question: "Which agency, established in 1986 and headquartered in Noida, regulates and develops India's National Waterways?",
    options: ["Directorate General of Shipping", "Inland Waterways Authority of India (IWAI)", "Sagarmala Development Company", "Border Roads Organisation"],
    answer: "Inland Waterways Authority of India (IWAI)",
    explanation: "IWAI is a statutory body under the Ministry of Ports, Shipping & Waterways created by the IWAI Act, 1985 (operational Oct 1986)."
  },
  {
    id: "NWQ_3",
    stateId: "UP",
    question: "National Waterway-1 (Prayagraj to Haldia, 1,620 km) passes through which exact set of four states?",
    options: ["UP, MP, Bihar, West Bengal", "UP, Bihar, Jharkhand, West Bengal", "Uttarakhand, UP, Bihar, West Bengal", "UP, Bihar, Odisha, West Bengal"],
    answer: "UP, Bihar, Jharkhand, West Bengal",
    explanation: "NW-1 enters Jharkhand around Sahibganj/Rajmahal between Bihar and West Bengal—it does NOT pass through Uttarakhand or MP."
  },
  {
    id: "NWQ_4",
    stateId: "KL",
    question: "Which National Waterway includes the Champakara and Udyogamandal industrial feeder canals and offers 24-hour navigation?",
    options: ["NW-1", "NW-2", "NW-3", "NW-4"],
    answer: "NW-3",
    explanation: "NW-3 (West Coast Canal, Kottapuram–Kollam, 205 km) in Kerala is India's most intensively used canal waterway with 24×7 night-navigation aids."
  },
  {
    id: "NWQ_5",
    stateId: "AS",
    question: "Which pair correctly matches the National Waterway with its river?",
    options: ["NW-2 : Barak River", "NW-6 : Barak River", "NW-5 : Godavari River", "NW-4 : Brahmani River"],
    answer: "NW-6 : Barak River",
    explanation: "NW-2 = Brahmaputra (891 km); NW-4 = Godavari–Krishna; NW-5 = Brahmani–Matai/East Coast Canal; NW-6 = Barak (Lakhipur–Bhanga, 121 km)."
  },
  {
    id: "NWQ_6",
    stateId: "WB",
    question: "NW-97 (Sundarbans Waterways) is strategically vital mainly because it forms the Indian gateway to:",
    options: ["The Suez–India Corridor", "The Indo-Bangladesh Protocol Route (IBPR)", "The Chabahar–INSTC route", "The Mekong–Ganga Waterway"],
    answer: "The Indo-Bangladesh Protocol Route (IBPR)",
    explanation: "PIWTT lets Indian barges transit Bangladesh rivers connecting Kolkata/Haldia (via NW-97) with Assam (NW-2) and Tripura."
  },
  {
    id: "NWQ_7",
    stateId: "MZ",
    question: "Arrange the nodes of the Kaladan Multimodal Transit Transport Project from Kolkata toward Mizoram:",
    options: ["Kolkata → Paletwa → Sittwe → Zorinpui", "Kolkata → Sittwe Port → Paletwa Jetty → Zorinpui", "Kolkata → Chittagong → Sittwe → Aizawl", "Kolkata → Yangon → Mandalay → Moreh"],
    answer: "Kolkata → Sittwe Port → Paletwa Jetty → Zorinpui",
    explanation: "Sea leg (Kolkata→Sittwe, Rakhine), inland river leg on Kaladan (Sittwe→Paletwa), road leg (Paletwa→Zorinpui, Lawngtlai district, Mizoram)."
  },
  {
    id: "NWQ_8",
    stateId: "JH",
    question: "Under the World Bank-assisted Jal Marg Vikas Project on NW-1, the three major Multimodal Terminals (MMTs) from UP to WB are:",
    options: ["Kanpur, Patna, Kolkata", "Varanasi, Sahibganj, Haldia", "Prayagraj, Bhagalpur, Farakka", "Ayodhya, Buxar, Durgapur"],
    answer: "Varanasi, Sahibganj, Haldia",
    explanation: "Opened sequentially: Varanasi (UP, 2018) → Sahibganj (JH, 2019) → Haldia (WB, 2023), supplemented by the Kalughat Intermodal Terminal (BR)."
  },
  {
    id: "NWQ_9",
    stateId: "AS",
    question: "The 19.28-km Dhubri–Phulbari bridge across the Brahmaputra (NH-127B) directly connects which two states?",
    options: ["Assam and Arunachal Pradesh", "Assam and Meghalaya", "West Bengal and Assam", "Meghalaya and Tripura"],
    answer: "Assam and Meghalaya",
    explanation: "Executed by NHIDCL with JICA funding, it links Dhubri (Assam) to Phulbari/Tura (Meghalaya), cutting a 205 km detour down to 19.3 km."
  },
  {
    id: "NWQ_10",
    stateId: "OD",
    question: "Development of NW-5 (Brahmani–Kharsua–Dhamra) requires strict environmental scrutiny primarily due to proximity to:",
    options: ["Loktak Lake", "Bhitarkanika Mangroves", "Keoladeo National Park", "Gulf of Kutch Coral Reefs"],
    answer: "Bhitarkanika Mangroves",
    explanation: "The Brahmani–Baitarani–Dhamra estuarine mouth hosts Bhitarkanika (Ramsar site, saltwater crocodiles & mangroves) and Gahirmatha olive ridley nesting beach."
  },
  {
    id: "NWQ_11",
    stateId: "UP",
    question: "Which endangered aquatic mammal is most sensitive to underwater noise and dredging along NW-1 (Ganga) and NW-2 (Brahmaputra)?",
    options: ["Dugong", "Gangetic River Dolphin (Susu)", "Irrawaddy Dolphin", "Spinner Dolphin"],
    answer: "Gangetic River Dolphin (Susu)",
    explanation: "India's National Aquatic Animal (Platanista gangetica) is virtually blind and navigates via echolocation—disrupted by heavy barge propellers and dredging."
  },
  {
    id: "NWQ_12",
    stateId: "AP",
    question: "Which statement accurately compares inland water transport (IWT) with road and rail freight in India?",
    options: ["IWT has the highest fuel consumption per tonne-km", "IWT carries roughly 40% of India's domestic freight", "IWT is the most fuel-efficient & lowest-emission bulk freight mode (~2% modal share)", "IWT faces zero seasonal navigability issues in peninsular rivers"],
    answer: "IWT is the most fuel-efficient & lowest-emission bulk freight mode (~2% modal share)",
    explanation: "1 litre of fuel moves ~105 tonne-km by water vs ~85 by rail & ~24 by road; yet IWT still accounts for only ~2% of India's modal freight mix."
  }
];
