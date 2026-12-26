// =========================================================================
// COAL MINES & COALFIELDS OF INDIA — 21 FIELDS + 12 UPSC PRELIMS MCQs
// Gondwana (~98% reserves), Tertiary (NE & J&K), and Lignite Coalfields.
// =========================================================================

const COAL_MINES_DATA = [
  // --- GONDWANA COALFIELDS (16) ---
  {
    id: "COAL_JHARIA",
    name: "Jharia Coalfield",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [86.4167, 23.7500],
    localImg: "assets/images/coal_mines/COAL_JHARIA.webp",
    fact: "India's premier storehouse of prime coking coal, located south of Dhanbad in the Damodar Valley and operated mainly by BCCL.",
    upscNote: "Largest producer of metallurgical prime coking coal in India (used in Bokaro, Durgapur, Rourkela & Jamshedpur steel plants). Famous for century-old underground seam fires since 1916."
  },
  {
    id: "COAL_BOKARO",
    name: "Bokaro Coalfield",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [85.8833, 23.7833],
    localImg: "assets/images/coal_mines/COAL_BOKARO.webp",
    fact: "Damodar Valley coalfield split into East and West Bokaro basins, supplying medium coking coal to steel and power plants (CCL).",
    upscNote: "West Bokaro is operated as a captive coking coal source by Tata Steel; lies directly west of Jharia and feeds the Bokaro Steel Plant."
  },
  {
    id: "COAL_KARANPURA",
    name: "Karanpura Coalfield (North & South)",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [85.1500, 23.7000],
    localImg: "assets/images/coal_mines/COAL_KARANPURA.webp",
    fact: "Sprawling western Damodar Valley basin spanning Hazaribagh, Chatra, Latehar and Ramgarh districts, yielding thermal and blendable coking coal.",
    upscNote: "North Karanpura holds massive opencast blocks (e.g., Magadh, Amrapali) and sits upstream of the Bokaro–Jharia–Raniganj Damodar coal axis."
  },
  {
    id: "COAL_GIRIDIH",
    name: "Giridih (Karharbari) Coalfield",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [86.3000, 24.1833],
    localImg: "assets/images/coal_mines/COAL_GIRIDIH.webp",
    fact: "Compact historic Lower Gondwana coalfield north of the Damodar Valley known for exceptionally low-ash steam and coking coal.",
    upscNote: "Gives its name to the famous 'Karharbari Stage' of Lower Gondwana stratigraphy in Indian geology textbooks."
  },
  {
    id: "COAL_RANIGANJ",
    name: "Raniganj Coalfield",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [87.1200, 23.6200],
    localImg: "assets/images/coal_mines/COAL_RANIGANJ.webp",
    fact: "Birthplace of commercial coal mining in India (1774) across Paschim Bardhaman (Asansol–Raniganj) on the Damodar–Ajay interfluve (ECL).",
    upscNote: "Produces high-quality non-coking thermal coal and semi-coking coal; easternmost major coalfield of the Damodar Valley belt (W→E: Karanpura → Bokaro → Jharia → Raniganj)."
  },
  {
    id: "COAL_TALCHER",
    name: "Talcher Coalfield",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [85.2300, 20.9500],
    localImg: "assets/images/coal_mines/COAL_TALCHER.webp",
    fact: "India's largest coalfield by estimated geological reserves, located in the Brahmani River valley in Angul district (MCL).",
    upscNote: "Odisha leads India's total coal output (~269 MT in FY 2024–25), powered mainly by Talcher & Ib Valley; also hosts India's upcoming coal-to-urea gasification plant (Talcher Fertilizers)."
  },
  {
    id: "COAL_IB_VALLEY",
    name: "Ib Valley Coalfield",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Gondwana Coalfield",
    coords: [83.9167, 21.8500],
    localImg: "assets/images/coal_mines/COAL_IB_VALLEY.webp",
    fact: "Major Mahanadi Basin coalfield in Jharsuguda and Sundargarh districts operated by Mahanadi Coalfields Limited (MCL).",
    upscNote: "Named after the Ib River (left-bank tributary of the Mahanadi). Supplies thermal coal to Odisha, South and West India; third-largest reserve belt after Talcher and Raniganj/Singrauli."
  },
  {
    id: "COAL_KORBA",
    name: "Korba Coalfield",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [82.6800, 22.3500],
    localImg: "assets/images/coal_mines/COAL_KORBA.webp",
    fact: "Powerhouse basin along the Hasdeo River in Korba district, supplying megawatt pithead thermal plants and BALCO aluminium smelters (SECL).",
    upscNote: "Korba is called the 'Power Capital of Chhattisgarh' and hosts two of the world's five largest coal mines — Gevra and Kusmunda."
  },
  {
    id: "COAL_HASDEO_ARAND",
    name: "Hasdeo Arand Coalfield",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [82.8800, 22.8500],
    localImg: "assets/images/coal_mines/COAL_HASDEO_ARAND.webp",
    fact: "Dense biodiverse forest-coalfield spanning Surguja, Surajpur and Korba districts in the upper Hasdeo catchment (Mahanadi tributary).",
    upscNote: "Major UPSC Environment–Economy current affairs hotspot: known as the 'Lungs of Chhattisgarh', critical elephant corridor, and centre of Parsa East & Kete Basan (PEKB) mining protests."
  },
  {
    id: "COAL_GEVRA",
    name: "Gevra Opencast Mine",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [82.5833, 22.3333],
    localImg: "assets/images/coal_mines/COAL_GEVRA.webp",
    fact: "India's largest coal mine (SECL, Korba Coalfield), operating since 1981 with an expanded environmental clearance capacity of 70 MTPA.",
    upscNote: "Ranked among the top five largest coal mines in the world (alongside adjacent Kusmunda mine in Korba). Key metric in Ministry of Coal PIB reviews."
  },
  {
    id: "COAL_SINGRAULI",
    name: "Singrauli Coalfield",
    stateId: "MP",
    state: "Madhya Pradesh / Uttar Pradesh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [82.6500, 24.1900],
    localImg: "assets/images/coal_mines/COAL_SINGRAULI.webp",
    fact: "Son Valley coalfield straddling Singrauli (MP) and Sonbhadra (UP), operated by Northern Coalfields Limited (NCL) beside Rihand Reservoir.",
    upscNote: "Known as India's 'Energy Capital' — features the ~134 m thick Jhingurda seam (one of the thickest coal seams in the world) feeding Vindhyachal, Singrauli & Rihand STPPs."
  },
  {
    id: "COAL_SOHAGPUR",
    name: "Sohagpur Coalfield",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [81.3600, 23.3000],
    localImg: "assets/images/coal_mines/COAL_SOHAGPUR.webp",
    fact: "Largest coalfield by area in Madhya Pradesh (Shahdol and Anuppur districts), lying in the upper Son River valley (SECL).",
    upscNote: "Also a major Coal Bed Methane (CBM) block (Reliance's Sohagpur CBM blocks), linking conventional coal geology with clean unconventional gas."
  },
  {
    id: "COAL_UMARIA",
    name: "Umaria Coalfield",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [80.8367, 23.5250],
    localImg: "assets/images/coal_mines/COAL_UMARIA.webp",
    fact: "Small Gondwana coalfield along the Umrar River in Umaria district near Bandhavgarh National Park (SECL).",
    upscNote: "Historically famous for marine fossil beds ('Umaria marine bed') proving a short Permian marine incursion into Peninsular India's Gondwana basin."
  },
  {
    id: "COAL_PENCH_KANHAN",
    name: "Pench–Kanhan Coalfield",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Gondwana Coalfield",
    coords: [78.7500, 22.1800],
    localImg: "assets/images/coal_mines/COAL_PENCH_KANHAN.webp",
    fact: "Satpura Gondwana coalfield across Chhindwara and Betul districts along the Pench and Kanhan valleys (WCL).",
    upscNote: "Important source of non-coking and minor coking coal for Central & Western India power plants; lies near Pench Tiger Reserve."
  },
  {
    id: "COAL_WARDHA",
    name: "Wardha Valley Coalfield",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Gondwana Coalfield",
    coords: [79.1000, 20.0800],
    localImg: "assets/images/coal_mines/COAL_WARDHA.webp",
    fact: "Primary coalfield of Maharashtra across Chandrapur and Yavatmal districts along the Wardha–Pranhita–Godavari trough (WCL).",
    upscNote: "Trap: lies chiefly in Chandrapur (Ballarpur, Chandrapur, Majri, Wani) rather than Wardha town. Supplies Chandrapur Super Thermal Power Station."
  },
  {
    id: "COAL_SINGARENI",
    name: "Singareni (Kothagudem / Godavari Valley)",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Gondwana Coalfield",
    coords: [80.6167, 17.5500],
    localImg: "assets/images/coal_mines/COAL_SINGARENI.webp",
    fact: "Only major Gondwana coalfield in South India, mined by Singareni Collieries Company Ltd (SCCL — 51% TS / 49% GoI JV) along the Godavari Valley.",
    upscNote: "Historic mining began at Yellandu (1889); Kothagudem is HQ. Spans 6 Telangana districts including Ramagundam, Manuguru, Bellampalli & Kothagudem."
  },

  // --- TERTIARY COALFIELDS (3) ---
  {
    id: "COAL_MAKUM",
    name: "Makum Coalfield",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Tertiary Coalfield",
    coords: [95.7300, 27.3000],
    localImg: "assets/images/coal_mines/COAL_MAKUM.webp",
    fact: "Most developed Tertiary coalfield in North-East India, located around Margherita and Ledo in Tinsukia district (North Eastern Coalfields).",
    upscNote: "Eocene–Oligocene coal: low ash & high volatile/calorific value, BUT high sulphur content (3–5%), making it unsuitable for iron-and-steel metallurgy without desulphurization."
  },
  {
    id: "COAL_NAMCHIK_NAMPHUK",
    name: "Namchik–Namphuk Coalfield",
    stateId: "AR",
    state: "Arunachal Pradesh",
    region: "North-Eastern",
    category: "Tertiary Coalfield",
    coords: [96.0800, 27.4200],
    localImg: "assets/images/coal_mines/COAL_NAMCHIK_NAMPHUK.webp",
    fact: "Easternmost major Tertiary coalfield in India, situated in Changlang district along the Patkai foothills near Miao.",
    upscNote: "High-sulphur, low-ash Tertiary coal similar to Makum; frequent Prelims match-the-following pair (Namchik–Namphuk = Arunachal Pradesh)."
  },
  {
    id: "COAL_KALAKOT",
    name: "Kalakot Coalfield",
    stateId: "JK",
    state: "Jammu and Kashmir",
    region: "Northern",
    category: "Tertiary Coalfield",
    coords: [74.4000, 33.2167],
    localImg: "assets/images/coal_mines/COAL_KALAKOT.webp",
    fact: "Northernmost Tertiary coalfield in India located in Rajouri district along the lower Himalayan Pir Panjal foothills.",
    upscNote: "Contains localized high-rank semi-anthracitic to low-volatile bituminous seams due to Himalayan tectonic folding and metamorphism!"
  },

  // --- LIGNITE FIELDS (2) ---
  {
    id: "COAL_NEYVELI",
    name: "Neyveli Lignite Field",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Lignite Field",
    coords: [79.4800, 11.6100],
    localImg: "assets/images/coal_mines/COAL_NEYVELI.webp",
    fact: "India's largest brown-coal (lignite) deposit in Cuddalore district, operated by NLC India Limited alongside giant pithead thermal plants.",
    upscNote: "Tamil Nadu holds ~80% of India's lignite reserves! Low heating value & high moisture mean lignite is burned directly at pithead (thermal power & urea)."
  },
  {
    id: "COAL_BARSINGSAR",
    name: "Barsingsar Lignite Field",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Lignite Field",
    coords: [73.2000, 27.8200],
    localImg: "assets/images/coal_mines/COAL_BARSINGSAR.webp",
    fact: "Major Tertiary lignite deposit in Bikaner district (Palana–Barsingsar belt), feeding NLC's 250 MW Barsingsar Thermal Power Station.",
    upscNote: "Rajasthan ranks 2nd in India's lignite reserves (after Tamil Nadu, ahead of Gujarat's Panandhro/Kutch). Uses circulating fluidized bed combustion (CFBC) boilers."
  }
];

const COAL_MINES_PRELIMS_QS = [
  {
    id: "CLQ_1",
    stateId: "JH",
    question: "Approximately what percentage of India's total coal reserves belongs to Gondwana (~250 million years old) vs Tertiary (~15–60 million years old) formations?",
    options: ["~98% Gondwana and ~2% Tertiary", "~60% Gondwana and ~40% Tertiary", "~50% Gondwana and ~50% Tertiary", "~20% Gondwana and ~80% Tertiary"],
    answer: "~98% Gondwana and ~2% Tertiary",
    explanation: "Gondwana coal (Damodar, Mahanadi, Son, Godavari & Wardha valleys) accounts for ~98% of India's coal reserves and ~99% of production."
  },
  {
    id: "CLQ_2",
    stateId: "JH",
    question: "Which coalfield is India's largest storehouse of prime metallurgical coking coal, famous also for long-running underground seam fires?",
    options: ["Raniganj", "Jharia", "Talcher", "Singrauli"],
    answer: "Jharia",
    explanation: "Jharia (Dhanbad, Jharkhand) yields prime coking coal essential for blast furnaces; Raniganj produces mainly non-coking thermal coal."
  },
  {
    id: "CLQ_3",
    stateId: "OD",
    question: "Which state holds the largest total geological coal RESERVES in India, and which state leads annual coal PRODUCTION (FY 2024–25)?",
    options: ["Reserves: Jharkhand | Production: Odisha", "Reserves: Odisha | Production: West Bengal", "Reserves: Chhattisgarh | Production: Jharkhand", "Reserves: West Bengal | Production: Madhya Pradesh"],
    answer: "Reserves: Jharkhand | Production: Odisha",
    explanation: "Jharkhand holds ~26% of India's coal reserves (No. 1), whereas Odisha (Talcher & Ib Valley) topped recent annual coal output (~269 MT in FY 2024–25)."
  },
  {
    id: "CLQ_4",
    stateId: "WB",
    question: "Arrange the following Damodar Valley coalfields from West to East: 1. Raniganj, 2. Jharia, 3. Karanpura, 4. Bokaro.",
    options: ["3–4–2–1", "1–2–4–3", "4–3–2–1", "3–2–4–1"],
    answer: "3–4–2–1",
    explanation: "West-to-East along the Damodar trough: Karanpura (JH) → Bokaro (JH) → Jharia (JH) → Raniganj (WB)."
  },
  {
    id: "CLQ_5",
    stateId: "CG",
    question: "Gevra Opencast Mine, India's largest coal mine with 70 MTPA capacity, is operated by SECL in which coalfield?",
    options: ["Hasdeo Arand Coalfield", "Korba Coalfield", "Ib Valley Coalfield", "Talcher Coalfield"],
    answer: "Korba Coalfield",
    explanation: "Both Gevra and Kusmunda (two of the world's five largest coal mines) lie in SECL's Korba Coalfield in Chhattisgarh."
  },
  {
    id: "CLQ_6",
    stateId: "AS",
    question: "Which characteristic distinguishes Tertiary coals of Assam (Makum) and Arunachal Pradesh (Namchik–Namphuk) from Gondwana coal?",
    options: ["Zero moisture content", "High sulphur content and low ash", "Prime coking property for blast furnaces", "Permian marine origin"],
    answer: "High sulphur content and low ash",
    explanation: "NE Tertiary coals have low ash and high volatile matter but high sulphur (3–5%), making them unsuitable for metallurgical coke."
  },
  {
    id: "CLQ_7",
    stateId: "TN",
    question: "Which Indian state holds the largest reserves of Lignite (brown coal), led by the Neyveli field?",
    options: ["Rajasthan", "Gujarat", "Tamil Nadu", "West Bengal"],
    answer: "Tamil Nadu",
    explanation: "Tamil Nadu accounts for ~80% of India's lignite reserves (Neyveli in Cuddalore), followed by Rajasthan (Barsingsar/Palana) and Gujarat."
  },
  {
    id: "CLQ_8",
    stateId: "TS",
    question: "Singareni Collieries (Kothagudem, Ramagundam, Manuguru) mines Gondwana coal in which river valley?",
    options: ["Krishna Valley", "Godavari Valley", "Cauvery Valley", "Narmada Valley"],
    answer: "Godavari Valley",
    explanation: "The Pranhita–Godavari Valley coalfield in Telangana is South India's only major Gondwana bituminous coal deposit."
  },
  {
    id: "CLQ_9",
    stateId: "CG",
    question: "Hasdeo Arand, often described as the 'Lungs of Chhattisgarh' amid mining-versus-conservation debates, is a catchment of which major river basin?",
    options: ["Mahanadi", "Godavari", "Narmada", "Damodar"],
    answer: "Mahanadi",
    explanation: "The Hasdeo River is a major left-bank tributary of the Mahanadi, flowing southward through Surguja, Korba and Janjgir–Champa."
  },
  {
    id: "CLQ_10",
    stateId: "AR",
    question: "Match the coalfield to its correct state: Namchik–Namphuk.",
    options: ["Assam", "Meghalaya", "Arunachal Pradesh", "Nagaland"],
    answer: "Arunachal Pradesh",
    explanation: "Namchik–Namphuk lies in Changlang district of eastern Arunachal Pradesh along the Patkai foothills."
  },
  {
    id: "CLQ_11",
    stateId: "JK",
    question: "Why does the Tertiary coal of Kalakot (Rajouri, J&K) unusually display semi-anthracitic to high-rank grades?",
    options: ["Contact with Deccan basalt flows", "Himalayan tectonic folding and metamorphism", "Deep tropical lateritic leaching", "Glacial deposition in Karewa beds"],
    answer: "Himalayan tectonic folding and metamorphism",
    explanation: "Intense pressure and heat from Himalayan orogeny upgraded Tertiary seams at Kalakot toward semi-anthracitic rank."
  },
  {
    id: "CLQ_12",
    stateId: "MP",
    question: "Which coalfield straddling Madhya Pradesh and Uttar Pradesh hosts the exceptionally thick Jhingurda coal seam beside Rihand Reservoir?",
    options: ["Sohagpur", "Umaria", "Singrauli", "Pench–Kanhan"],
    answer: "Singrauli",
    explanation: "Singrauli (MP/UP, operated by NCL) is India's 'Energy Capital' and contains the ~134 m thick Jhingurda seam."
  }
];
