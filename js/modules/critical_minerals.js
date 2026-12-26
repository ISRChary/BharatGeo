// =========================================================================
// CRITICAL & ATOMIC MINERALS OF INDIA (18 BELTS — 2026 BASELINE)
// Lithium • Uranium • Monazite/Thorium • REE • Tungsten • Graphite • Potash
// =========================================================================

const CRITICAL_MINERALS_DATA = [
  {
    id: "CM_REASI_LI",
    name: "Salal–Haimana Lithium Belt (Reasi)",
    stateId: "JK",
    state: "Jammu & Kashmir",
    region: "Northern",
    category: "Lithium & Battery",
    status: "G3 Inferred (5.9 Mt ore; Auctions Annulled)",
    year: "2023",
    coords: [74.835, 33.133],
    localImg: "assets/images/critical_minerals/CM_REASI_LI.webp",
    fact: "GSI reported 5.9 million tonnes of G3-stage inferred lithium ore in bauxitic/clay formations at Salal–Haimana (Reasi district, J&K) in February 2023—India's first major lithium resource headline. No mining yet; two auctions were annulled pending deeper G2/feasibility work.",
    upscNote: "UNFC trap: G3 = 'Inferred' preliminary resource (NOT proven mineable reserve G1!). MMDR Amendment Act 2023 removed Li from atomic-mineral exclusivity to enable private auctions."
  },
  {
    id: "CM_KORBA_LI",
    name: "Korba Lithium Block (Katghora)",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Lithium & Battery",
    status: "1st Successfully Auctioned Li Block (2024)",
    year: "2024",
    coords: [82.46, 22.52],
    localImg: "assets/images/critical_minerals/CM_KORBA_LI.webp",
    fact: "Situated in the Katghora region (Chhattisgarh), this hard-rock pegmatite lithium & REE block became India's FIRST successfully auctioned lithium block (2024, awarded to Maiki South Mining / composite licence under the Ministry of Mines).",
    upscNote: "Prelims update: While Reasi (JK) got the biggest media headlines, Korba (CG) was actually the FIRST lithium block successfully auctioned in India!"
  },
  {
    id: "CM_MANDYA_LI",
    name: "Marlagalla–Allapatna Lithium Deposit (Mandya)",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Lithium & Battery",
    status: "G3 Inferred (1,600 tonnes Li2O; AMD)",
    year: "2021",
    coords: [76.78, 12.46],
    localImg: "assets/images/critical_minerals/CM_MANDYA_LI.webp",
    fact: "Atomic Minerals Directorate (AMD) established 1,600 tonnes (G3 stage) of inferred lithium resources in igneous pegmatites at Marlagalla–Allapatna, Mandya district (Cauvery basin margin). Smallest of the three headlines but higher-grade hard-rock occurrence.",
    upscNote: "Remember AMD (under Dept of Atomic Energy, Hyderabad) also screens Yadgiri (KA) & Mica belts for Li/Be/Nb/Ta; KABIL secures overseas Li in Argentina & Australia!"
  },
  {
    id: "CM_JADUGUDA_U",
    name: "Jaduguda Uranium Mine (East Singhbhum)",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Uranium (Atomic)",
    status: "Operational (UCIL, since 1967)",
    year: "1967",
    coords: [86.3514, 22.6517],
    localImg: "assets/images/critical_minerals/CM_JADUGUDA_U.webp",
    fact: "India's FIRST uranium mine (East Singhbhum district, Jharkhand), operated underground by Uranium Corporation of India Ltd (UCIL) since 1967 along the Singhbhum Shear Zone (alongside nearby Narwapahar, Turamdih, Bhatin & Bagjata).",
    upscNote: "Uranium mining remains a strict Government monopoly (UCIL under DAE)—unlike lithium, it was NOT opened to private commercial mining in 2023!"
  },
  {
    id: "CM_TUMMALAPALLE_U",
    name: "Tummalapalle Uranium Mine (Kadapa)",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Uranium (Atomic)",
    status: "Operational (India's Largest U Reserve)",
    year: "2012",
    coords: [78.2683, 14.3167],
    localImg: "assets/images/critical_minerals/CM_TUMMALAPALLE_U.webp",
    fact: "Located in the Cuddapah (Kadapa) Basin, Andhra Pradesh—host to India's LARGEST uranium reserve (low-grade carbonate-hosted stratabound ore). Uses alkali pressure-leaching technology rather than acid leaching used at Jaduguda.",
    upscNote: "Classic Prelims question: Largest uranium reserve in India = Tummalapalle (AP); First uranium mine = Jaduguda (JH). Also note Gogi (Yadgir, KA) & Rohil (Sikar, RJ)."
  },
  {
    id: "CM_DOMIASIAT_U",
    name: "Domiasiat Uranium Deposit (West Khasi Hills)",
    stateId: "ML",
    state: "Meghalaya",
    region: "North-Eastern",
    category: "Uranium (Atomic)",
    status: "Proven High-Grade (Paused / Local Opposition)",
    year: "1986",
    coords: [91.19, 25.31],
    localImg: "assets/images/critical_minerals/CM_DOMIASIAT_U.webp",
    fact: "Kylleng–Pyndengsohiong–Mawthabah (KPM / Domiasiat) in West Khasi Hills holds India's largest & richest sandstone-hosted uranium deposit (~9,000+ tonnes U3O8). Development remains stalled due to local ecological, radiation & Sixth Schedule tribal land concerns.",
    upscNote: "Good Mains GS-3/Polity link: balances energy security against Fifth/Sixth Schedule customary land rights & radiation safety perceptions."
  },
  {
    id: "CM_CHAVARA_MZ",
    name: "Chavara–Kollam Monazite Beach Sands",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Monazite / Thorium & REE",
    status: "Operational (IREL India Ltd)",
    year: "1950",
    coords: [76.535, 8.995],
    localImg: "assets/images/critical_minerals/CM_CHAVARA_MZ.webp",
    fact: "World-famous black beach placer sands rich in ilmenite, rutile, zircon, sillimanite, garnet & monazite (containing thorium + light REEs). Operated exclusively by state-owned IREL (India) Ltd at Chavara (Kollam) & Aluva rare-earth plant.",
    upscNote: "India holds ~25% of global thorium resources (via monazite beach sands along KL, TN, OD, AP, WB). Monazite mining requires DAE/atomic mineral authorization!"
  },
  {
    id: "CM_CHHATRAPUR_MZ",
    name: "Chhatrapur / OSCOM Monazite Belt (Ganjam)",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Monazite / Thorium & REE",
    status: "Operational (India's Largest Monazite Plant)",
    year: "1986",
    coords: [84.99, 19.31],
    localImg: "assets/images/critical_minerals/CM_CHHATRAPUR_MZ.webp",
    fact: "Odisha Sands Complex (OSCOM) operated by IREL at Chhatrapur (Ganjam coast) is India's largest heavy-mineral & monazite processing facility, extracting rare earth chlorides, thorium, titanium minerals (ilmenite/rutile) & zircon.",
    upscNote: "Odisha + Andhra Pradesh + Kerala + Tamil Nadu account for nearly all Indian coastal placer monazite; rare-earth oxides are vital for EV magnets & wind turbines."
  },
  {
    id: "CM_MANAVALAKURICHI_MZ",
    name: "Manavalakurichi Monazite Belt (Kanyakumari)",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Monazite / Thorium & REE",
    status: "Operational (IREL India Ltd)",
    year: "1911",
    coords: [77.305, 8.148],
    localImg: "assets/images/critical_minerals/CM_MANAVALAKURICHI_MZ.webp",
    fact: "One of the world's oldest commercially worked monazite placer deposits on the Arabian Sea coast of Kanyakumari district (near Muppandal). Operated by IREL to supply atomic-grade thorium & rare earth feedstocks.",
    upscNote: "Prelims coastal-belt match: Chavara (KL), Manavalakurichi (TN), OSCOM/Chhatrapur (OD), and Bhimunipatnam/Kakinada (AP) = India's golden heavy-mineral sand belt."
  },
  {
    id: "CM_AMBADUNGAR_REE",
    name: "Ambadungar Carbonatite REE & Fluorite Deposit",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Rare Earths (REE) & Fluorspar",
    status: "Exploration / Strategic Reserve",
    year: "1960s",
    coords: [74.069, 21.992],
    localImg: "assets/images/critical_minerals/CM_AMBADUNGAR_REE.webp",
    fact: "Located in Chhota Udaipur district (Gujarat, Narmada flank)—an alkaline carbonatite ring complex hosting India's largest fluorite (fluorspar) deposit plus rich Light Rare Earth Elements (lanthanum, cerium, neodymium).",
    upscNote: "Geological uniqueness: Ambadungar is a textbook Deccan-age carbonatite volcanic plug! Note fluorite is essential for hydrofluoric acid, steel flux & lithium-battery electrolytes."
  },
  {
    id: "CM_DEGANA_W",
    name: "Degana Tungsten Deposit (Nagaur)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Strategic / Defence Metals",
    status: "Historic Mine / Revival Potential",
    year: "1913",
    coords: [74.331, 26.894],
    localImg: "assets/images/critical_minerals/CM_DEGANA_W.webp",
    fact: "Famous Rewat Hill wolframite (tungsten ore) deposit in Nagaur district—historically India's primary tungsten producer (~27% of India's tungsten ore sits in Rajasthan alongside Balda). Currently non-operational due to low grade/cost but targeted under NCMM.",
    upscNote: "Tungsten has the highest melting point of all pure metals (3,422°C)—critical for armour-piercing munitions, jet engines, semiconductors & cutting tools."
  },
  {
    id: "CM_PANNA_DM",
    name: "Panna Diamond Belt (Majhgawan)",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Precious & Specialty",
    status: "Operational (NMDC Sole Industrial Mine)",
    year: "1967",
    coords: [80.02, 24.64],
    localImg: "assets/images/critical_minerals/CM_PANNA_DM.webp",
    fact: "Majhgawan kimberlite pipe (Panna district, Bundelkhand/Vindhyan margin) is India's ONLY active mechanized diamond mine, operated by NMDC (with strict wildlife-buffer limits near Panna Tiger Reserve).",
    upscNote: "Note Bunder (Chhatarpur, MP) is another kimberlite diamond block; historically Golconda (TS/AP) alluvial diamonds produced Koh-i-Noor & Hope diamonds."
  },
  {
    id: "CM_KOLAR_HUTTI_AU",
    name: "Hutti & Kolar Gold Fields (KGF)",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Precious & Specialty",
    status: "Hutti Operational / KGF Closed (Revival Talks)",
    year: "1902",
    coords: [76.641, 16.197],
    localImg: "assets/images/critical_minerals/CM_KOLAR_HUTTI_AU.webp",
    fact: "Hutti Gold Mines (HGML, Raichur district) produces >80% of India's primary gold from Archean greenstone schist belts. Further south, iconic Kolar Gold Fields (KGF, closed 2001) reached >3,000 m depth; tailings gold-recovery revival is evaluated.",
    upscNote: "Dharwar Craton greenstone belts host India's main primary gold (Hutti, KGF, Ramagiri AP). Note NCMM Nov 2025 guidelines fund critical recovery from mine tailings!"
  },
  {
    id: "CM_ZAWAR_ZN",
    name: "Zawar Zinc–Lead–Silver Belt (Udaipur)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Base & Associated Critical",
    status: "Operational (Hindustan Zinc; Historic)",
    year: "400 BCE",
    coords: [73.713, 24.353],
    localImg: "assets/images/critical_minerals/CM_ZAWAR_ZN.webp",
    fact: "World's OLDEST known zinc smelting site (over 2,000 years old, Aravalli Range, Udaipur). Operated by Hindustan Zinc alongside Rampura Agucha & Sindesar Khurd—also yielding critical by-products like cadmium, indium & germanium potential.",
    upscNote: "History + Geography crossover! Zawar pioneered downward-distillation retorts to capture zinc vapour centuries before Europe. Rajasthan holds >80% of India's Zn–Pb ore."
  },
  {
    id: "CM_ARUNACHAL_GR",
    name: "Depo–Endolin Graphite & Vanadium Belt",
    stateId: "AR",
    state: "Arunachal Pradesh",
    region: "North-Eastern",
    category: "Graphite & Semiconductor",
    status: "Auctioned Blocks (Tranche IV, 2024)",
    year: "2024",
    coords: [93.72, 27.25],
    localImg: "assets/images/critical_minerals/CM_ARUNACHAL_GR.webp",
    fact: "Arunachal Pradesh accounts for ~35–43% of India's total graphite resources (highest state share!), alongside promising vanadium deposits. In Tranche IV (Nov 2024), the Depo Vanadium & Graphite Block and Endolin–Isholin Graphite Block were successfully auctioned.",
    upscNote: "Graphite is indispensable for Li-ion battery anodes (ev/grid storage); vanadium is used in redox flow batteries & high-strength steel alloys."
  },
  {
    id: "CM_AMARKANTAK_BX",
    name: "Amarkantak–Korba Bauxite & Gallium Recovery Belt",
    stateId: "MP",
    state: "Madhya Pradesh (also CG / OD)",
    region: "Central",
    category: "Graphite & Semiconductor",
    status: "Operational Bauxite / Red-Mud R&D",
    year: "1960s",
    coords: [81.751, 22.671],
    localImg: "assets/images/critical_minerals/CM_AMARKANTAK_BX.webp",
    fact: "Maikal Hills bauxite plateau around Amarkantak (Anuppur, MP–CG border) feeds alumina refineries at Korba/Renukoot. Critically, Bayer-process bauxite residue ('red mud') hosts recoverable GALLIUM, vanadium & titanium under NCMM's tailings/red-mud pilot scheme (Nov 2025).",
    upscNote: "Gallium & Germanium are vital for compound semiconductors (LEDs, 5G RF chips, EV power electronics)—subject to major Chinese export controls since 2023!"
  },
  {
    id: "CM_NAGAUR_K",
    name: "Nagaur–Ganganagar Potash & Halite Basin",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Fertilizer & Evaporite",
    status: "Auction / Exploration (Potash-Halite)",
    year: "2024",
    coords: [74.0, 28.5],
    localImg: "assets/images/critical_minerals/CM_NAGAUR_K.webp",
    fact: "Massive deep-buried Cambrian–Precambrian evaporite basin beneath Bikaner, Nagaur, Churu & Hanumangarh districts holding billions of tonnes of halite (rock salt) and potash (~90% of India's identified potash!). Currently India imports ~100% of potash fertilizer (MOP).",
    upscNote: "Potash is on India's official list of 30 Critical Minerals (2023) due to total import reliance and food-security linkage (NPK fertilizers)!"
  },
  {
    id: "CM_SINGHBHUM_CU",
    name: "Singhbhum Shear Zone (Copper–U–Ni–REE)",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Base & Associated Critical",
    status: "Operational (Mosaboni / Ghatsila Belt)",
    year: "1924",
    coords: [86.462, 22.52],
    localImg: "assets/images/critical_minerals/CM_SINGHBHUM_CU.webp",
    fact: "160-km arcuate Proterozoic tectonic shear zone spanning East & West Singhbhum (Mosaboni, Surda, Ghatsila, Rakha). India's classic copper–uranium–nickel–tellurium–REE polymetallic belt supplying Hindustan Copper (Surda/Rakha) alongside UCIL uranium mines.",
    upscNote: "India's 3 major copper belts: Khetri (RJ), Malanjkhand (MP — largest single open-pit Cu mine!), and Singhbhum (JH). Copper is critical for EVs & renewables!"
  }
];

const CRITICAL_MINERALS_PRELIMS_QS = [
  {
    id: "CMQ_1",
    stateId: "DL",
    question: "Approved by the Union Cabinet on 29 January 2025, what is the core mandate of the National Critical Mineral Mission (NCMM)?",
    options: ["Banning all private coal mining", "End-to-end domestic exploration, mining, processing, recycling & overseas acquisition of critical minerals", "Replacing nuclear energy with coal", "Privatizing Indian Space Programme"],
    answer: "End-to-end domestic exploration, mining, processing, recycling & overseas acquisition of critical minerals",
    explanation: "NCMM secures EV/clean-energy/defence/semiconductor supply chains across GSI exploration, fast-track auctions, tailings recovery, recycling incentives & KABIL overseas assets."
  },
  {
    id: "CMQ_2",
    stateId: "JK",
    question: "Which statement accurately reflects the status of the 5.9 million tonne lithium discovery at Salal–Haimana (Reasi, J&K)?",
    options: ["It is a proven G1 reserve currently producing 50% of India's EV batteries", "It is a G3 inferred resource with no active mining yet (auctions annulled)", "It was discovered in Rajasthan instead of J&K", "It is mined exclusively by Coal India Ltd"],
    answer: "It is a G3 inferred resource with no active mining yet (auctions annulled)",
    explanation: "GSI classified Reasi lithium as G3 (inferred/preliminary), and two auction attempts were annulled pending higher-confidence exploration."
  },
  {
    id: "CMQ_3",
    stateId: "CG",
    question: "Which state recorded India's FIRST successfully auctioned lithium mining block in 2024?",
    options: ["Jammu & Kashmir", "Chhattisgarh (Korba / Katghora)", "Karnataka (Mandya)", "Gujarat (Kutch)"],
    answer: "Chhattisgarh (Korba / Katghora)",
    explanation: "Korba's hard-rock Katghora lithium & REE block in Chhattisgarh became India's first successfully auctioned lithium block under the Ministry of Mines."
  },
  {
    id: "CMQ_4",
    stateId: "AP",
    question: "India's FIRST uranium mine and India's LARGEST uranium reserve are correctly paired respectively as:",
    options: ["Tummalapalle (AP) and Jaduguda (JH)", "Jaduguda (JH) and Tummalapalle (AP)", "Domiasiat (ML) and Chavara (KL)", "Khetri (RJ) and Korba (CG)"],
    answer: "Jaduguda (JH) and Tummalapalle (AP)",
    explanation: "Jaduguda (East Singhbhum, JH, 1967) is India's first U mine; Tummalapalle (Kadapa, AP, carbonate-hosted) holds India's largest U reserve."
  },
  {
    id: "CMQ_5",
    stateId: "JH",
    question: "Under the MMDR Amendment Act, 2023, which of the following remained RESERVED exclusively for government entities (NOT opened to private commercial mining)?",
    options: ["Lithium", "Beryllium", "Uranium & Thorium (Monazite)", "Niobium & Tantalum"],
    answer: "Uranium & Thorium (Monazite)",
    explanation: "MMDR 2023 delisted 6 minerals (Li, Be, Nb, Ta, Ti, Zr) from the atomic-mineral exclusivity list to invite private auctions, while keeping U & Th/monazite restricted."
  },
  {
    id: "CMQ_6",
    stateId: "KL",
    question: "Which public sector undertaking under the Department of Atomic Energy exclusively mines coastal monazite beach sands for Thorium and Rare Earths?",
    options: ["NMDC", "IREL (India) Limited", "NALCO", "SAIL"],
    answer: "IREL (India) Limited",
    explanation: "IREL operates plants at Chavara (KL), Manavalakurichi (TN), and OSCOM/Chhatrapur (OD) processing monazite, ilmenite, rutile & zircon."
  },
  {
    id: "CMQ_7",
    stateId: "GJ",
    question: "Ambadungar in Chhota Udaipur district, Gujarat is geologically renowned as a carbonatite complex rich in:",
    options: ["Coal and Lignite", "Fluorite (Fluorspar) and Light Rare Earth Elements", "Bauxite and Chromite", "Gold and Diamond"],
    answer: "Fluorite (Fluorspar) and Light Rare Earth Elements",
    explanation: "Ambadungar hosts India's largest fluorite deposit alongside carbonatite-hosted light REEs (lanthanum, cerium, neodymium)."
  },
  {
    id: "CMQ_8",
    stateId: "RJ",
    question: "Why is Potash (Nagaur–Ganganagar basin, Rajasthan) classified on India's official list of 30 Critical Minerals?",
    options: ["It powers nuclear reactors", "India relies on ~100% imports for muriate of potash fertilizer critical to food security", "It is mined only in Antarctica", "It is the main component of optical glass"],
    answer: "India relies on ~100% imports for muriate of potash fertilizer critical to food security",
    explanation: "Critical minerals reflect BOTH economic/strategic importance AND supply-chain vulnerability—making potash essential for India's NPK fertilizers."
  },
  {
    id: "CMQ_9",
    stateId: "RJ",
    question: "Which ancient Indian mining site in Rajasthan is recognized as the world's oldest known zinc smelting centre?",
    options: ["Khetri", "Zawar", "Degana", "Makrana"],
    answer: "Zawar",
    explanation: "Zawar (Udaipur district) pioneered downward-distillation zinc smelting over 2,000 years ago; Rajasthan holds >80% of India's Zn–Pb resources."
  },
  {
    id: "CMQ_10",
    stateId: "AR",
    question: "Which Indian state holds the largest share (~35–43%) of India's total graphite resources and saw Depo & Endolin–Isholin blocks auctioned in Tranche IV?",
    options: ["Odisha", "Arunachal Pradesh", "Tamil Nadu", "Jharkhand"],
    answer: "Arunachal Pradesh",
    explanation: "Arunachal Pradesh hosts India's biggest graphite resource base (crucial for Li-ion battery anodes) plus promising vanadium occurrences."
  },
  {
    id: "CMQ_11",
    stateId: "MP",
    question: "India's only active industrial mechanized diamond mine (Majhgawan kimberlite pipe) is located at:",
    options: ["Kolar (Karnataka)", "Panna (Madhya Pradesh)", "Wajrakarur (AP)", "Raichur (Karnataka)"],
    answer: "Panna (Madhya Pradesh)",
    explanation: "Operated by NMDC in Panna district, Majhgawan is India's sole active mechanized kimberlite diamond mine."
  },
  {
    id: "CMQ_12",
    stateId: "DL",
    question: "What is 'KABIL' (Khanij Bidesh India Ltd), frequently mentioned in UPSC current affairs?",
    options: ["A domestic coal-auction regulator", "A JV of NALCO, HCL & MECL mandated to acquire strategic minerals (Li, Co) overseas", "India's gold hallmarking agency", "A deep-sea fishing treaty"],
    answer: "A JV of NALCO, HCL & MECL mandated to acquire strategic minerals (Li, Co) overseas",
    explanation: "KABIL has signed lithium exploration agreements in Argentina (Catamarca) and Australia to diversify away from single-country supply chains."
  },
  {
    id: "CMQ_13",
    stateId: "MP",
    question: "Under NCMM (Nov 2025 guidelines), 'red mud' generated during alumina refining (Bayer process) is targeted for pilot recovery of which critical mineral?",
    options: ["Potash", "Gallium & Vanadium", "Uranium-235", "Rock Salt"],
    answer: "Gallium & Vanadium",
    explanation: "Bauxite residue (red mud) contains trace gallium, vanadium, titanium & REEs—critical for compound semiconductors and EV electronics."
  },
  {
    id: "CMQ_14",
    stateId: "DL",
    question: "Which fiscal step did Union Budgets 2024–25 and 2025–26 take to support India's critical-mineral processing and EV battery ecosystem?",
    options: ["Imposed 100% export ban on steel", "Exempted customs duties on 25 critical minerals (2024–25) plus cobalt powder & Li-ion battery scrap (2025–26)", "Levied a new GST surcharge on solar panels", "Closed all domestic recycling units"],
    answer: "Exempted customs duties on 25 critical minerals (2024–25) plus cobalt powder & Li-ion battery scrap (2025–26)",
    explanation: "Eliminating Basic Customs Duties lowers feedstock cost for domestic refining, cell manufacturing, and urban mining/battery recycling."
  }
];
