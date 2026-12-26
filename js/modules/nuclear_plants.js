// =========================================================================
// NUCLEAR POWER PLANTS OF INDIA (12 STATIONS — 2026 BASELINE)
// 7 Operational Plants • PFBR Stage-II • 4 Key Under-Construction / Planned
// =========================================================================

const NUCLEAR_PLANTS_DATA = [
  {
    id: "NUC_TARAPUR",
    name: "Tarapur Atomic Power Station (TAPS)",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Operational",
    capacity: "1,400 MW (2×160 BWR + 2×540 PHWR)",
    status: "Operational (since 1969)",
    year: "1969",
    coords: [72.6581, 19.8303],
    localImg: "assets/images/nuclear_plants/NUC_TARAPUR.webp",
    fact: "India's first commercial nuclear power station (Palghar district, Arabian Sea coast). Units 1 & 2 (Boiling Water Reactors built with US assistance) are the world's oldest operating commercial reactors; Units 3 & 4 are indigenous 540 MW PHWRs.",
    upscNote: "TAPS-1&2 are India's ONLY operational BWRs (enriched uranium, light water); all later indigenous stations use PHWRs (natural uranium, heavy water D2O). Under IAEA safeguards."
  },
  {
    id: "NUC_RAWATBHATA",
    name: "Rajasthan Atomic Power Station (RAPS / Rawatbhata)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Operational",
    capacity: "1,880 MW (incl. RAPP-7; RAPP-8 commissioning)",
    status: "Operational (since 1973; Unit 7 Apr 2026)",
    year: "1973",
    coords: [75.6131, 24.8722],
    localImg: "assets/images/nuclear_plants/NUC_RAWATBHATA.webp",
    fact: "Located beside Rana Pratap Sagar Dam on the Chambal River (Chittorgarh district). India's first PHWR station (originally Canadian CANDU design). RAPP-7 (700 MW indigenous PHWR) began commercial operation on 15 April 2026; RAPP-8 is in advanced commissioning.",
    upscNote: "Classic Prelims river-plant pairing: Rawatbhata uses Chambal water (Rana Pratap Sagar). Units 1–2 originally Canadian-assisted; Units 3–8 are indigenous PHWRs."
  },
  {
    id: "NUC_KALPAKKAM",
    name: "Madras Atomic Power Station (MAPS / Kalpakkam)",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Operational",
    capacity: "440 MW (2×220 MW PHWR)",
    status: "Operational (since 1984)",
    year: "1984",
    coords: [80.1753, 12.5567],
    localImg: "assets/images/nuclear_plants/NUC_KALPAKKAM.webp",
    fact: "India's first completely indigenously designed, constructed, and operated nuclear power station (Chengalpattu district, Bay of Bengal coast). Uses seawater cooling and sits alongside IGCAR and reprocessing labs.",
    upscNote: "Major milestone for self-reliance after 1974 sanctions. Adjacent PFBR (500 MWe) at the same Kalpakkam complex drives India's Stage-II fast breeder transition."
  },
  {
    id: "NUC_NARORA",
    name: "Narora Atomic Power Station (NAPS)",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Operational",
    capacity: "440 MW (2×220 MW PHWR)",
    status: "Operational (since 1991)",
    year: "1991",
    coords: [78.4092, 28.1578],
    localImg: "assets/images/nuclear_plants/NUC_NARORA.webp",
    fact: "Located on the banks of the Ganga River in Bulandshahr district, Uttar Pradesh. First Indian PHWR station designed with enhanced seismic safety (Seismic Zone IV) and double containment.",
    upscNote: "Often asked in N→S ordering: Narora (28.1°N) is India's northernmost OPERATIONAL nuclear power plant (until Gorakhpur, Haryana ~29.4°N is commissioned!)."
  },
  {
    id: "NUC_KAKRAPAR",
    name: "Kakrapar Atomic Power Station (KAPS)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Operational",
    capacity: "1,840 MW (2×220 + 2×700 MW PHWR)",
    status: "Operational (since 1993; Units 3–4 FY24)",
    year: "1993",
    coords: [73.3506, 21.2367],
    localImg: "assets/images/nuclear_plants/NUC_KAKRAPAR.webp",
    fact: "Located on the Tapi River near Surat (Tapi district). Units 3 & 4 (2×700 MWe, commercial FY 2023–24) are India's first homegrown 700 MWe PHWRs—the standardized blueprint for NPCIL's fleet-mode expansion.",
    upscNote: "Kakrapar sits on the Tapi (NOT Narmada!). Its 700 MWe units incorporate advanced passive decay heat removal systems and steel-lined containment."
  },
  {
    id: "NUC_KAIGA",
    name: "Kaiga Generating Station (KGS)",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Operational",
    capacity: "880 MW (4×220 MW; Units 5–6 U/C)",
    status: "Operational (since 2000; 5&6 started Mar 2026)",
    year: "2000",
    coords: [74.4389, 14.8644],
    localImg: "assets/images/nuclear_plants/NUC_KAIGA.webp",
    fact: "Nestled in the Western Ghats on the banks of the Kali River (Uttara Kannada district, near Kadra reservoir). Unit 1 holds the world record for longest continuous nuclear reactor operation (962 days, 2018). Construction on Kaiga 5 & 6 (2×700 MW) began in March 2026.",
    upscNote: "River pairing trap: Kaiga is on the Kali River in Karnataka's Western Ghats (NOT Sharavathi/Kaveri). Kaiga 5&6 are part of the 10-reactor fleet-mode 700 MW PHWR approval."
  },
  {
    id: "NUC_KUDANKULAM",
    name: "Kudankulam Nuclear Power Plant (KKNPP)",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Operational",
    capacity: "2,000 MW operating (6×1,000 MW planned)",
    status: "Operational (since 2013; Units 3–6 U/C)",
    year: "2013",
    coords: [77.7126, 8.1689],
    localImg: "assets/images/nuclear_plants/NUC_KUDANKULAM.webp",
    fact: "India's largest operational nuclear power plant by capacity (Tirunelveli district, Gulf of Mannar coast). Built with Russian (Rosatom) VVER-1000 Pressurized Water Reactors using low-enriched uranium and light water; Units 3–6 are under construction.",
    upscNote: "Southernmost nuclear plant in India. Distinction: VVER = PWR (light water + enriched U), unlike indigenous PHWRs (heavy water + natural U)."
  },
  {
    id: "NUC_PFBR_KALPAKKAM",
    name: "PFBR Kalpakkam (BHAVINI)",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Stage-II / Commissioning",
    capacity: "500 MWe (Liquid Sodium Cooled FBR)",
    status: "Commissioning (first criticality Apr 2026)",
    year: "2026",
    coords: [80.1795, 12.5592],
    localImg: "assets/images/nuclear_plants/NUC_PFBR_KALPAKKAM.webp",
    fact: "Prototype Fast Breeder Reactor built by BHAVINI at Kalpakkam—India's entry into Stage II of Homi Bhabha's 3-stage nuclear programme. Uses Plutonium-239/U-238 MOX fuel and liquid sodium coolant to breed more fissile fuel than it consumes, paving the way for Thorium-to-U-233 breeding.",
    upscNote: "PYQ goldmine: No moderator is used in a Fast Breeder Reactor! India becomes only the 2nd country after Russia to operate a commercial-scale FBR. Achieved first criticality in April 2026."
  },
  {
    id: "NUC_GORAKHPUR",
    name: "Gorakhpur Haryana Anu Vidyut Pariyojana (GHAVP)",
    stateId: "HR",
    state: "Haryana",
    region: "Northern",
    category: "Under Construction",
    capacity: "2,800 MW planned (4×700 MW PHWR)",
    status: "Under Construction (Units 1–2 active)",
    year: "2014",
    coords: [75.6914, 29.4508],
    localImg: "assets/images/nuclear_plants/NUC_GORAKHPUR.webp",
    fact: "Located in Fatehabad district, Haryana (NOTE: NOT Gorakhpur, UP!). Sourced via the Fatehabad branch of the Bhakra Canal; part of NPCIL's fleet-mode indigenous 700 MWe PHWR programme.",
    upscNote: "Famous UPSC geography trap: 'Gorakhpur Nuclear Plant' is in HARYANA (Fatehabad district), NOT Uttar Pradesh! Upon completion it will become India's northernmost nuclear plant."
  },
  {
    id: "NUC_MAHI_BANSWARA",
    name: "Mahi Banswara Rajasthan Atomic Power Project (MBRAPP)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Under Construction",
    capacity: "2,800 MW planned (4×700 MW PHWR)",
    status: "Under Construction (excavation Apr 2026)",
    year: "2026",
    coords: [74.5442, 23.6214],
    localImg: "assets/images/nuclear_plants/NUC_MAHI_BANSWARA.webp",
    fact: "Being developed near Mahi Bajaj Sagar Dam in Banswara district, southern Rajasthan, under ASHVINI (NPCIL–NTPC joint venture). AERB approved in May 2025; foundation laid September 2025; excavation began April 2026.",
    upscNote: "First major project executed via the ASHVINI JV between NPCIL (51%) and NTPC (49%), demonstrating India's push toward the 100 GW nuclear capacity target by 2047."
  },
  {
    id: "NUC_CHUTKA",
    name: "Chutka Madhya Pradesh Atomic Power Project",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Approved / Planned",
    capacity: "1,400 MW planned (2×700 MW PHWR)",
    status: "Approved (Pre-Project / Fleet Mode)",
    year: "2017",
    coords: [80.0253, 22.7422],
    localImg: "assets/images/nuclear_plants/NUC_CHUTKA.webp",
    fact: "Approved indigenous 2×700 MW PHWR station in Mandla district, Madhya Pradesh, beside the Bargi Dam reservoir on the Narmada River. Part of the 10-reactor fleet-mode sanction.",
    upscNote: "Marks Madhya Pradesh's entry into nuclear power generation. Also note Bargi Dam reservoir (Narmada) supplies cooling water—testable pairing alongside Kanha National Park region."
  },
  {
    id: "NUC_JAITAPUR",
    name: "Jaitapur Nuclear Power Project",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Approved / Planned",
    capacity: "9,900 MW planned (6×1,650 MW EPR)",
    status: "Approved / In-Principle (French EDF)",
    year: "2010",
    coords: [73.3472, 16.5889],
    localImg: "assets/images/nuclear_plants/NUC_JAITAPUR.webp",
    fact: "Proposed in Ratnagiri district along the Konkan coast (Arabian Sea) in technical cooperation with France's EDF using 6 European Pressurized Reactors (EPR). If built as designed, it would be the world's largest nuclear power plant at a single site.",
    upscNote: "Also remember Kovvada (Srikakulam, AP — 6×1,208 MW US Westinghouse AP1000) & Mithi Virdi/Chhaya (GJ) as other approved foreign-collaborated coastal nuclear sites."
  }
];

const NUCLEAR_PLANTS_PRELIMS_QS = [
  {
    id: "NUCQ_1",
    stateId: "HR",
    question: "The proposed Gorakhpur Atomic Power Project (GHAVP, 4×700 MW) is located in which State?",
    options: ["Uttar Pradesh", "Haryana", "Bihar", "Madhya Pradesh"],
    answer: "Haryana",
    explanation: "Despite sharing its name with the eastern UP city, GHAVP is situated at Gorakhpur village in Fatehabad district, Haryana."
  },
  {
    id: "NUCQ_2",
    stateId: "TN",
    question: "Regarding India's Prototype Fast Breeder Reactor (PFBR, 500 MWe) at Kalpakkam, which statement is CORRECT?",
    options: ["It uses heavy water as both coolant and moderator", "It uses liquid sodium as coolant and NO moderator", "It is built by NPCIL with Russian VVER technology", "It directly generates electricity from Thorium-232 without fissile fuel"],
    answer: "It uses liquid sodium as coolant and NO moderator",
    explanation: "Fast Breeder Reactors rely on fast neutrons (no moderator!) and liquid sodium coolant. Built by BHAVINI, PFBR uses Pu–U MOX fuel to enter Stage II."
  },
  {
    id: "NUCQ_3",
    stateId: "MH",
    question: "Which of India's operational nuclear power stations operates Boiling Water Reactors (BWRs) using enriched uranium and light water?",
    options: ["Kaiga (Karnataka)", "Narora (Uttar Pradesh)", "Tarapur Units 1 & 2 (Maharashtra)", "Kakrapar Units 3 & 4 (Gujarat)"],
    answer: "Tarapur Units 1 & 2 (Maharashtra)",
    explanation: "TAPS-1&2 (commissioned 1969 with US help) are India's only operational BWRs and the world's oldest operating commercial reactors."
  },
  {
    id: "NUCQ_4",
    stateId: "TN",
    question: "Arrange the following operational nuclear power plants from NORTH to SOUTH:",
    options: ["Narora – Rawatbhata – Kaiga – Kudankulam", "Rawatbhata – Narora – Kaiga – Kudankulam", "Narora – Kakrapar – Rawatbhata – Kudankulam", "Narora – Rawatbhata – Kalpakkam – Kaiga"],
    answer: "Narora – Rawatbhata – Kaiga – Kudankulam",
    explanation: "Latitudes N→S: Narora (28.1°N, UP) > Rawatbhata (24.9°N, RJ) > Kaiga (14.9°N, KA) > Kudankulam (8.2°N, TN)."
  },
  {
    id: "NUCQ_5",
    stateId: "GJ",
    question: "India's first completely indigenous 700 MWe Pressurized Heavy Water Reactors (PHWRs) became commercially operational at:",
    options: ["Rawatbhata Units 1 & 2", "Kakrapar Units 3 & 4", "Kudankulam Units 1 & 2", "Tarapur Units 3 & 4"],
    answer: "Kakrapar Units 3 & 4",
    explanation: "KAPS-3 & KAPS-4 (Gujarat, on the Tapi River) began commercial operation in FY 2023–24, followed by RAPP-7 in April 2026."
  },
  {
    id: "NUCQ_6",
    stateId: "KA",
    question: "Which nuclear power plant is incorrectly matched with its water source/river?",
    options: ["Rawatbhata – Chambal (Rana Pratap Sagar)", "Kakrapar – Tapi", "Kaiga – Sharavathi", "Narora – Ganga"],
    answer: "Kaiga – Sharavathi",
    explanation: "Kaiga Generating Station in Karnataka draws cooling water from the Kali River (Kadra reservoir), NOT the Sharavathi."
  },
  {
    id: "NUCQ_7",
    stateId: "TN",
    question: "The Koodankulam (Kudankulam) Nuclear Power Plant in Tamil Nadu uses which reactor technology and foreign partner?",
    options: ["EPR with France (EDF)", "VVER-1000 PWR with Russia (Rosatom)", "AP1000 with USA (Westinghouse)", "CANDU with Canada"],
    answer: "VVER-1000 PWR with Russia (Rosatom)",
    explanation: "KKNPP runs VVER-1000 light-water pressurized reactors supplied by Russia; Jaitapur is paired with France (EPR) and Kovvada with the US (AP1000)."
  },
  {
    id: "NUCQ_8",
    stateId: "AP",
    question: "The proposed Kovvada Nuclear Power Project (Westinghouse collaboration) is located in which coastal district of Andhra Pradesh?",
    options: ["Nellore", "Visakhapatnam", "Srikakulam", "Prakasam"],
    answer: "Srikakulam",
    explanation: "Kovvada (Ranasthalam mandal) sits on the Bay of Bengal coast in Srikakulam district, northern Andhra Pradesh."
  },
  {
    id: "NUCQ_9",
    stateId: "RJ",
    question: "The Mahi Banswara Rajasthan Atomic Power Project (MBRAPP, 4×700 MW) is being executed by which joint venture entity?",
    options: ["BHAVINI", "ASHVINI (NPCIL–NTPC JV)", "NLC–BHEL Energy", "KABIL"],
    answer: "ASHVINI (NPCIL–NTPC JV)",
    explanation: "ASHVINI (Anushakti Vidyut Nigam Ltd) is a 51:49 JV of NPCIL and NTPC spearheading Mahi Banswara as India pursues 100 GW nuclear capacity by 2047."
  },
  {
    id: "NUCQ_10",
    stateId: "TN",
    question: "In Homi Bhabha's 3-Stage Nuclear Power Programme, Stage III is specifically designed to use which fuel cycle?",
    options: ["Natural Uranium → Plutonium-239", "Thorium-232 → Uranium-233", "Enriched Uranium-235 → Thorium-232", "Heavy Water → Deuterium fusion"],
    answer: "Thorium-232 → Uranium-233",
    explanation: "Stage I: PHWR (natural U → Pu-239); Stage II: FBR (Pu-239 breeds more Pu-239 & converts Th-232 to U-233); Stage III: Thorium–U-233 thermal breeders."
  },
  {
    id: "NUCQ_11",
    stateId: "MP",
    question: "The Chutka Nuclear Power Project in Madhya Pradesh is situated beside the reservoir of which dam on the Narmada River?",
    options: ["Indira Sagar Dam", "Bargi Dam", "Omkareshwar Dam", "Sardar Sarovar Dam"],
    answer: "Bargi Dam",
    explanation: "Chutka (Mandla district, MP) is planned next to the Bargi Dam reservoir on the upper Narmada River."
  },
  {
    id: "NUCQ_12",
    stateId: "MH",
    question: "As of 2026, approximately what share of India's total electricity generation comes from its 24 operational nuclear reactors (~8.78 GW)?",
    options: ["~3.1%", "~12%", "~22%", "~0.4%"],
    answer: "~3.1%",
    explanation: "Official 2026 PIB data reports 24 operational nuclear reactors (~8,780 MW) contributing ~3.1% of electricity generation, with a 100 GW target for 2047."
  }
];
