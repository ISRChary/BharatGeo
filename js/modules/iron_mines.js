// =========================================================================
// IRON ORE MINES OF INDIA — 14 HEMATITE & MAGNETITE BELTS + 12 PRELIMS MCQs
// Odisha–Jharkhand • Chhattisgarh–Maharashtra • Karnataka • Goa • Tamil Nadu
// =========================================================================

const IRON_MINES_DATA = [
  // --- HEMATITE BELTS (11) ---
  {
    id: "IRON_BADAMPAHAR",
    name: "Badampahar Iron Ore Range",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Hematite Belt",
    coords: [86.1100, 22.0800],
    localImg: "assets/images/iron_mines/IRON_BADAMPAHAR.webp",
    fact: "Historic Mayurbhanj iron belt (alongside Gorumahisani & Sulaipat) that fed Jamshedpur's Tata Iron & Steel Company (TISCO) starting in 1911.",
    upscNote: "Classic PYQ triplet of Mayurbhanj (Odisha): Gorumahisani–Sulaipat–Badampahar! High-grade Archean banded hematite quartzite (BHQ) ore."
  },
  {
    id: "IRON_BARBIL_KIRIBURU",
    name: "Barbil / Kiriburu–Meghahatuburu",
    stateId: "OD",
    state: "Odisha / Jharkhand",
    region: "Eastern",
    category: "Hematite Belt",
    coords: [85.3700, 22.1100],
    localImg: "assets/images/iron_mines/IRON_BARBIL_KIRIBURU.webp",
    fact: "Dense Bonai–Kendujhar–Singhbhum horseshoe range straddling Kendujhar (OD) and West Singhbhum (JH); Kiriburu–Meghahatuburu are operated by SAIL.",
    upscNote: "Odisha produces ~55% of India's total iron ore (FY 2024–25) — Kendujhar and Sundargarh (Bonai) are the heart of India's steel feedstock."
  },
  {
    id: "IRON_NOAMUNDI",
    name: "Noamundi Iron Ore Mine",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Hematite Belt",
    coords: [85.5000, 22.1500],
    localImg: "assets/images/iron_mines/IRON_NOAMUNDI.webp",
    fact: "Tata Steel's flagship captive opencast hematite mine in West Singhbhum district, continuously active since 1925.",
    upscNote: "Part of the rich 'Iron Ore Group' (Pansira Buru, Gua, Noamundi, Chiria) supplying Jamshedpur and Kalinganagar integrated steel plants."
  },
  {
    id: "IRON_GUA",
    name: "Gua Iron Ore Mine",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Hematite Belt",
    coords: [85.3833, 22.2167],
    localImg: "assets/images/iron_mines/IRON_GUA.webp",
    fact: "Major SAIL-operated hematite mine in the dense Saranda Forest region of West Singhbhum district along the Karo River.",
    upscNote: "Located in the Singhbhum shear zone beside Chiria (India's largest single iron ore reserve deposit, ~2 billion tonnes) and Manoharpur."
  },
  {
    id: "IRON_BAILADILA",
    name: "Bailadila Iron Ore Range",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Hematite Belt",
    coords: [81.2300, 18.7000],
    localImg: "assets/images/iron_mines/IRON_BAILADILA.webp",
    fact: "World-class ultra-high-grade (>65% Fe) hematite deposits shaped like a 'bull's hump' in Dantewada district (Bastar), mined by NMDC.",
    upscNote: "Classic Prelims fact: linked by rail directly to Visakhapatnam Port (Kirandul–Kothavalasa line) for export to Japan and South Korea! Feeds Vizag Steel."
  },
  {
    id: "IRON_DALLI_RAJHARA",
    name: "Dalli–Rajhara Iron Ore Range",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Hematite Belt",
    coords: [81.0700, 20.5700],
    localImg: "assets/images/iron_mines/IRON_DALLI_RAJHARA.webp",
    fact: "Captive high-grade hematite mines of SAIL located ~88 km south of Bhilai in Balod district (Chhattisgarh).",
    upscNote: "Historic primary ore supplier to the Soviet-assisted Bhilai Steel Plant (since 1957); depletion prompted development of Rowghat as its successor."
  },
  {
    id: "IRON_ROWGHAT",
    name: "Rowghat Iron Ore Deposit",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Hematite Belt",
    coords: [81.1700, 19.8300],
    localImg: "assets/images/iron_mines/IRON_ROWGHAT.webp",
    fact: "Massive ~700+ MT high-grade hematite deposit spanning Narayanpur and Kanker districts, developed as the next captive ore hub for Bhilai Steel Plant.",
    upscNote: "Dalli–Rajhara–Rowghat–Jagdalpur rail line links this northern Bastar belt; notable for environmental & tribal sensitivity in central India."
  },
  {
    id: "IRON_BELLARY_HOSPET",
    name: "Bellary–Hospet / Sandur Belt",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Hematite Belt",
    coords: [76.5500, 15.0900],
    localImg: "assets/images/iron_mines/IRON_BELLARY_HOSPET.webp",
    fact: "Major Dharwar-age hematite syncline spanning Ballari and Vijayanagara districts (Sandur–Donimalai–Kumaraswamy), mined by NMDC and JSW.",
    upscNote: "Feeds the giant JSW Vijayanagar Steel Plant at Toranagallu; Donimalai is NMDC's flagship mine in South India."
  },
  {
    id: "IRON_RATNAGIRI_LOHARA",
    name: "Ratnagiri / Lohara Iron Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Hematite Belt",
    coords: [73.4200, 16.7500],
    localImg: "assets/images/iron_mines/IRON_RATNAGIRI_LOHARA.webp",
    fact: "Coastal Konkan lateritic/hematite ore belt (Ratnagiri & Sindhudurg/Redi) paired with inland Chandrapur's historic Lohara deposit.",
    upscNote: "Trap: Maharashtra's eastern Vidarbha (Gadchiroli–Chandrapur/Lohara) has higher-grade Archean hematite than Konkan's Redi–Ratnagiri export belt."
  },
  {
    id: "IRON_GOA_BICHOLIM",
    name: "Bicholim Iron Ore Belt (Goa)",
    stateId: "GA",
    state: "Goa",
    region: "Western",
    category: "Hematite Belt",
    coords: [73.9500, 15.5950],
    localImg: "assets/images/iron_mines/IRON_GOA_BICHOLIM.webp",
    fact: "North Goa's oldest major low-to-medium grade (<58% Fe) hematite/limonite mine along the Mandovi–Zuari inland waterway export network.",
    upscNote: "Goan ore is barged cheaply down the Mandovi & Zuari rivers directly to Mormugao Port (India's classic iron ore export gateway to East Asia)."
  },
  {
    id: "IRON_SURJAGARH",
    name: "Surjagarh (Gadchiroli) Iron Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Hematite Belt",
    coords: [80.2600, 19.6500],
    localImg: "assets/images/iron_mines/IRON_SURJAGARH.webp",
    fact: "High-grade (>60% Fe) hematite hills in Etapalli tehsil of eastern Gadchiroli district, Maharashtra's largest iron ore mining hub.",
    upscNote: "Part of the Bastar–Gadchiroli craton extension westward from Bailadila/Rowghat; rapidly expanding anchor for Vidarbha's steel corridor."
  },

  // --- MAGNETITE BELTS (3) ---
  {
    id: "IRON_KUDREMUKH",
    name: "Kudremukh Iron Ore Range",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Magnetite Belt",
    coords: [75.2500, 13.2167],
    localImg: "assets/images/iron_mines/IRON_KUDREMUKH.webp",
    fact: "One of the world's largest low-grade magnetite quartzite deposits in the Western Ghats (Chikkamagaluru), formerly slurried to Mangaluru Port.",
    upscNote: "Landmark Supreme Court ruling halted mining in Dec 2005 to protect Kudremukh National Park & the Bhadra–Tunga rainforest watershed!"
  },
  {
    id: "IRON_BABABUDAN",
    name: "Bababudan Hills / Kemmangundi",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Magnetite Belt",
    coords: [75.7500, 13.5450],
    localImg: "assets/images/iron_mines/IRON_BABABUDAN.webp",
    fact: "Crescent-shaped Chandradrona range in Chikkamagaluru hosting hematite–magnetite ores; Kemmangundi fed India's first charcoal steel plant (VISL, Bhadravati).",
    upscNote: "Dual UPSC fame: Kemmangundi iron ore (VISL Bhadravati, 1923) AND the birthplace of Indian coffee (Baba Budan brought 7 Mocha seeds in the 17th c.)."
  },
  {
    id: "IRON_SALEM_KANJAMALAI",
    name: "Salem / Kanjamalai Iron Deposit",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Magnetite Belt",
    coords: [78.0600, 11.6167],
    localImg: "assets/images/iron_mines/IRON_SALEM_KANJAMALAI.webp",
    fact: "Low-grade banded magnetite–quartzite hill deposit near Salem city, historically tied to Neyveli lignite and SAIL's Salem Steel Plant.",
    upscNote: "Notice the north–south iron-ore shift: Eastern/Central India = Hematite (~60–65% Fe); Southern Western Ghats & Tamil Nadu = mainly Magnetite (~30–40% Fe)."
  }
];

const IRON_MINES_PRELIMS_QS = [
  {
    id: "IRQ_1",
    stateId: "OD",
    question: "Which state is the largest producer of iron ore in India (~55% share in FY 2024–25)?",
    options: ["Chhattisgarh", "Odisha", "Karnataka", "Jharkhand"],
    answer: "Odisha",
    explanation: "Odisha dominates India's iron ore production (Kendujhar, Sundargarh/Bonai & Mayurbhanj), followed by Chhattisgarh, Karnataka and Jharkhand."
  },
  {
    id: "IRQ_2",
    stateId: "CG",
    question: "High-grade hematite iron ore from the Bailadila mines (Dantewada, Chhattisgarh) is exported to Japan primarily through which port?",
    options: ["Paradip Port", "Visakhapatnam Port", "Haldia Port", "Mormugao Port"],
    answer: "Visakhapatnam Port",
    explanation: "The strategic Kirandul–Kothavalasa rail line carries Bailadila ore across the Eastern Ghats straight to Visakhapatnam Port."
  },
  {
    id: "IRQ_3",
    stateId: "KA",
    question: "Which of the following pairs of Indian iron ore deposits is dominated by MAGNETITE ore rather than hematite?",
    options: ["Bailadila & Dalli–Rajhara", "Kudremukh & Kanjamalai (Salem)", "Noamundi & Gua", "Badampahar & Gorumahisani"],
    answer: "Kudremukh & Kanjamalai (Salem)",
    explanation: "South India (Karnataka's Kudremukh, Tamil Nadu's Salem/Kanjamalai) contains India's major magnetite reserves, while OD–JH–CG hold hematite."
  },
  {
    id: "IRQ_4",
    stateId: "OD",
    question: "Gorumahisani, Sulaipat and Badampahar iron ore mines are located in which district of Odisha?",
    options: ["Koraput", "Mayurbhanj", "Kalahandi", "Balangir"],
    answer: "Mayurbhanj",
    explanation: "Mayurbhanj's famous iron triplet supplied Tata Steel's Jamshedpur plant from its earliest days in 1911."
  },
  {
    id: "IRQ_5",
    stateId: "KA",
    question: "Mining at Kudremukh (Chikkamagaluru) was stopped by the Supreme Court in December 2005 primarily because:",
    options: ["Ore reserves were completely exhausted", "It lay inside Kudremukh National Park in the Western Ghats biodiversity hotspot", "Steel plants switched exclusively to scrap", "The port of Mangaluru silted permanently"],
    answer: "It lay inside Kudremukh National Park in the Western Ghats biodiversity hotspot",
    explanation: "Protecting tropical shola forests and the origin of the Bhadra and Tunga rivers led to closure of KIOCL's opencast operations in 2005."
  },
  {
    id: "IRQ_6",
    stateId: "CG",
    question: "Which iron ore deposit was developed specifically to replace depleting Dalli–Rajhara reserves as the captive supplier for SAIL's Bhilai Steel Plant?",
    options: ["Rowghat", "Noamundi", "Surjagarh", "Donimalai"],
    answer: "Rowghat",
    explanation: "Rowghat (Narayanpur–Kanker, Bastar) holds 700+ MT of high-grade hematite linked via the Dalli–Rajhara–Rowghat rail corridor."
  },
  {
    id: "IRQ_7",
    stateId: "KA",
    question: "Iron ore from Kemmangundi (Bababudan Hills) historically fed India's earliest public-sector integrated iron & steel plant at:",
    options: ["Salem", "Bhadravati (VISL)", "Durgapur", "Rourkela"],
    answer: "Bhadravati (VISL)",
    explanation: "Visvesvaraya Iron & Steel Plant (VISL) at Bhadravati (1923) used Kemmangundi ore, Sharavathi hydel power and local charcoal."
  },
  {
    id: "IRQ_8",
    stateId: "GA",
    question: "Goa's Bicholim iron ore belt primarily relies on which two rivers to barge ore cheaply to Mormugao Port?",
    options: ["Kali and Sharavathi", "Mandovi and Zuari", "Mahanadi and Brahmani", "Tapti and Narmada"],
    answer: "Mandovi and Zuari",
    explanation: "Navigable tidal stretches of the Mandovi and Zuari rivers gave Goan low-grade ore a huge transport cost advantage for export via Mormugao."
  },
  {
    id: "IRQ_9",
    stateId: "MH",
    question: "Surjagarh, Maharashtra's largest high-grade hematite iron ore hill range, lies in which district?",
    options: ["Ratnagiri", "Gadchiroli", "Satara", "Pune"],
    answer: "Gadchiroli",
    explanation: "Surjagarh lies in Etapalli tehsil of eastern Gadchiroli district, forming a geological continuation of the Bastar iron belt."
  },
  {
    id: "IRQ_10",
    stateId: "JH",
    question: "Which West Singhbhum deposit in Jharkhand is noted as India's largest single iron ore reserve (~2 billion tonnes)?",
    options: ["Kanjamalai", "Chiria", "Redi", "Ratnagiri"],
    answer: "Chiria",
    explanation: "Chiria (Manoharpur, Saranda Forest — adjacent to Gua and Noamundi) holds ~2 billion tonnes of iron ore reserves under SAIL."
  },
  {
    id: "IRQ_11",
    stateId: "KA",
    question: "Donimalai and Sandur iron ore mines in the Bellary–Hospet belt primarily supply which mega steel plant?",
    options: ["Bokaro Steel Plant", "JSW Vijayanagar (Toranagallu)", "Durgapur Steel Plant", "Rourkela Steel Plant"],
    answer: "JSW Vijayanagar (Toranagallu)",
    explanation: "Toranagallu sits directly next to the Ballari–Vijayanagara/Sandur Dharwar iron ore syncline in Karnataka."
  },
  {
    id: "IRQ_12",
    stateId: "OD",
    question: "Which iron ore type contains the highest iron (Fe) content naturally (~72% theoretical, ~65–70% mined)?",
    options: ["Limonite", "Siderite", "Magnetite", "Bog iron"],
    answer: "Magnetite",
    explanation: "Magnetite (Fe3O4) has ~72.4% theoretical Fe content (vs Hematite Fe2O3 ~69.9%), though India's mined hematite ores (e.g., Bailadila) occur in much higher commercial purity."
  }
];
