// =========================================================================
// BIOSPHERE RESERVES OF INDIA (ALL 18 OFFICIAL RESERVES — VERIFIED DEC 2026)
// 13 UNESCO MAB World Network Sites (Panna 2020 = #12; Cold Desert Sep 2025 = #13)
// Total Area: ~91,425 sq km • First: Nilgiri (1986) • Largest: Great Rann of Kutch (12,454 km²)
// Smallest: Dibru-Saikhowa (765 km²) • UNESCO MAB Programme launched 1971
// =========================================================================

const BIOSPHERE_DATA = [
  {
    id: "BR_NILGIRI", brNo: 1, mabNo: 1, isMab: true, mabYear: 2000, notifiedYear: "1986",
    name: "Nilgiri Biosphere Reserve", stateId: "TN", state: "Tamil Nadu / Kerala / Karnataka", region: "Southern",
    category: "UNESCO MAB", areaKm2: 5520, coords: [76.53, 11.41],
    species: "Nilgiri Tahr, Lion-tailed Macaque, Bengal Tiger & Asian Elephant",
    localImg: "assets/images/biosphere/BR_NILGIRI.webp",
    fact: "India's FIRST Biosphere Reserve (1986) and first UNESCO MAB site (2000), spanning the Western Ghats tri-junction of TN, KL, and KA.",
    upscNote: "Encompasses Mudumalai, Mukurthi, Sathyamangalam (TN), Wayanad, Silent Valley, Aralam (KL), and Bandipur, Nagarahole (KA). Core–Buffer–Transition zonation model (UPSC staple)."
  },
  {
    id: "BR_NANDA_DEVI", brNo: 2, mabNo: 4, isMab: true, mabYear: 2004, notifiedYear: "1988",
    name: "Nanda Devi Biosphere Reserve", stateId: "UK", state: "Uttarakhand", region: "Northern",
    category: "UNESCO MAB", areaKm2: 5860, coords: [79.80, 30.40],
    species: "Snow Leopard, Himalayan Musk Deer & Bharal (Blue Sheep)",
    localImg: "assets/images/biosphere/BR_NANDA_DEVI.webp",
    fact: "High-altitude Western Himalayan reserve encompassing Nanda Devi NP and Valley of Flowers NP across Chamoli, Pithoragarh, and Bageshwar.",
    upscNote: "Core zones form a UNESCO Natural World Heritage Site (1988 / extended 2005). Origin site of the historic Chipko Movement in nearby Reni village (1974)."
  },
  {
    id: "BR_NOKREK", brNo: 3, mabNo: 5, isMab: true, mabYear: 2009, notifiedYear: "1988",
    name: "Nokrek Biosphere Reserve", stateId: "ML", state: "Meghalaya", region: "North-Eastern",
    category: "UNESCO MAB", areaKm2: 820, coords: [90.33, 25.47],
    species: "Red Panda, Hoolock Gibbon & Wild Citrus (Citrus indica)",
    localImg: "assets/images/biosphere/BR_NOKREK.webp",
    fact: "Located in the West Garo Hills around Nokrek Peak (1,412 m), famed as the gene pool sanctuary for wild citrus ('memang narang').",
    upscNote: "Meghalaya's only Biosphere Reserve and India's 2nd smallest BR (820 km², just larger than Dibru-Saikhowa). UNESCO MAB 2009."
  },
  {
    id: "BR_GULF_OF_MANNAR", brNo: 4, mabNo: 2, isMab: true, mabYear: 2001, notifiedYear: "1989",
    name: "Gulf of Mannar Biosphere Reserve", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "UNESCO MAB", areaKm2: 10500, coords: [79.05, 9.10],
    species: "Dugong (Sea Cow), Green & Olive Ridley Turtles & Coral Reefs",
    localImg: "assets/images/biosphere/BR_GULF_OF_MANNAR.webp",
    fact: "India's FIRST Marine Biosphere Reserve, stretching from Rameswaram to Kanyakumari across 21 coral islands with rich seagrass meadows.",
    upscNote: "2nd largest BR in India (10,500 km²) after Great Rann of Kutch. Distinct from the adjacent Palk Bay Dugong Conservation Reserve (notified 2022)."
  },
  {
    id: "BR_SUNDARBANS", brNo: 5, mabNo: 3, isMab: true, mabYear: 2001, notifiedYear: "1989",
    name: "Sundarbans Biosphere Reserve", stateId: "WB", state: "West Bengal", region: "Eastern",
    category: "UNESCO MAB", areaKm2: 9630, coords: [88.90, 21.95],
    species: "Swimming Bengal Tiger, Estuarine Crocodile & Fishing Cat",
    localImg: "assets/images/biosphere/BR_SUNDARBANS.webp",
    fact: "Part of the world's largest Ganga–Brahmaputra mangrove delta; named after the dominant Sundari tree (Heritiera fomes).",
    upscNote: "Quadruple badge site: Biosphere Reserve, UNESCO MAB (2001), UNESCO Natural WHS (1987), Tiger Reserve (1973), and India's largest Ramsar site (4,230 km²)."
  },
  {
    id: "BR_MANAS", brNo: 6, mabNo: null, isMab: false, mabYear: null, notifiedYear: "1989",
    name: "Manas Biosphere Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "National BR", areaKm2: 2837, coords: [91.00, 26.75],
    species: "Pygmy Hog, Golden Langur, Hispid Hare & Assam Roofed Turtle",
    localImg: "assets/images/biosphere/BR_MANAS.webp",
    fact: "Eastern Himalayan foothill biosphere reserve in Bodoland contiguous with Bhutan's Royal Manas NP; drained by the Manas and Beki rivers.",
    upscNote: "UPSC TRAP: Manas IS a UNESCO Natural World Heritage Site (1985), Tiger Reserve, and Elephant Reserve — but is NOT on the UNESCO MAB list!"
  },
  {
    id: "BR_GREAT_NICOBAR", brNo: 7, mabNo: 9, isMab: true, mabYear: 2013, notifiedYear: "1989",
    name: "Great Nicobar Biosphere Reserve", stateId: "AN", state: "Andaman and Nicobar Islands", region: "Island UTs",
    category: "UNESCO MAB", areaKm2: 885, coords: [93.82, 7.00],
    species: "Saltwater Crocodile, Giant Leatherback Turtle, Nicobar Megapode & Dugong",
    localImg: "assets/images/biosphere/BR_GREAT_NICOBAR.webp",
    fact: "Southernmost Biosphere Reserve of India covering ~85% of Great Nicobar Island, encompassing Campbell Bay NP and Galathea Bay NP.",
    upscNote: "Home to the Shompen PVTG and Nicobarese tribes. Subject of intense 2024–26 scrutiny over the ₹72,000+ Cr Great Nicobar Mega-Infrastructure Project."
  },
  {
    id: "BR_SIMILIPAL", brNo: 8, mabNo: 7, isMab: true, mabYear: 2009, notifiedYear: "1994",
    name: "Similipal Biosphere Reserve", stateId: "OD", state: "Odisha", region: "Eastern",
    category: "UNESCO MAB", areaKm2: 4374, coords: [86.35, 21.80],
    species: "Pseudo-melanistic Black Tiger, Asian Elephant & Gaur",
    localImg: "assets/images/biosphere/BR_SIMILIPAL.webp",
    fact: "Forested Deccan-peninsula dome in Mayurbhanj famed for Sal forests, rare melanistic Bengal tigers, and Barehipani & Joranda waterfalls.",
    upscNote: "Forms part of Mayurbhanj Elephant Reserve along with Hadgarh and Kuldiha WLS. Note: Odisha issued a state NP notification update in Apr 2025."
  },
  {
    id: "BR_DIBRU_SAIKHOWA", brNo: 9, mabNo: null, isMab: false, mabYear: null, notifiedYear: "1997",
    name: "Dibru-Saikhowa Biosphere Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "National BR", areaKm2: 765, coords: [95.33, 27.67],
    species: "Feral Horses, White-winged Wood Duck & Gangetic River Dolphin",
    localImg: "assets/images/biosphere/BR_DIBRU_SAIKHOWA.webp",
    fact: "India's SMALLEST Biosphere Reserve (765 km²) in Dibrugarh & Tinsukia, bounded by the Brahmaputra, Lohit, and Dibru rivers.",
    upscNote: "NOT in UNESCO MAB. Largest salix (willow) swamp forest in North-East India; vulnerable to Baghjan-type oil/gas blowout risks (2020 case)."
  },
  {
    id: "BR_DIHANG_DIBANG", brNo: 10, mabNo: null, isMab: false, mabYear: null, notifiedYear: "1998",
    name: "Dihang-Dibang Biosphere Reserve", stateId: "AR", state: "Arunachal Pradesh", region: "North-Eastern",
    category: "National BR", areaKm2: 5112, coords: [95.25, 28.80],
    species: "Mishmi Takin, Red Panda, Musk Deer & Red Goral",
    localImg: "assets/images/biosphere/BR_DIHANG_DIBANG.webp",
    fact: "Eastern Himalayan reserve encompassing Mouling NP and Dibang WLS across Siang and Dibang valleys with extreme vertical zonation.",
    upscNote: "NOT in UNESCO MAB. Home to Adi and Idu Mishmi communities; frequently discussed alongside proposed Dibang/Siang hydroelectric projects."
  },
  {
    id: "BR_PACHMARHI", brNo: 11, mabNo: 6, isMab: true, mabYear: 2009, notifiedYear: "1999",
    name: "Pachmarhi Biosphere Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "UNESCO MAB", areaKm2: 4982, coords: [78.43, 22.47],
    species: "Indian Giant Squirrel, Flying Squirrel, Tiger & Gaur",
    localImg: "assets/images/biosphere/BR_PACHMARHI.webp",
    fact: "Located in the Mahadeo Hills (Satpura Range) covering Satpura NP, Bori WLS, and Pachmarhi WLS across Narmadapuram, Betul, and Chhindwara.",
    upscNote: "Houses Dhupgarh (1,350 m, highest peak of Satpuras) and ancient rock shelters. One of MP's three UNESCO MAB reserves (with Achanakmar & Panna)."
  },
  {
    id: "BR_KHANGCHENDZONGA", brNo: 12, mabNo: 11, isMab: true, mabYear: 2018, notifiedYear: "2000",
    name: "Khangchendzonga Biosphere Reserve", stateId: "SK", state: "Sikkim", region: "North-Eastern",
    category: "UNESCO MAB", areaKm2: 2620, coords: [88.25, 27.67],
    species: "Red Panda, Snow Leopard, Himalayan Musk Deer & Argali",
    localImg: "assets/images/biosphere/BR_KHANGCHENDZONGA.webp",
    fact: "Trans-boundary-flanked Eastern Himalayan reserve centering on Mt. Khangchendzonga (8,586 m) and Zemu Glacier.",
    upscNote: "India's ONLY 'Mixed' UNESCO World Heritage Site (2016 — both natural & cultural, sacred Lepcha/Buddhist landscape) AND UNESCO MAB (2018)."
  },
  {
    id: "BR_AGASTHYAMALAI", brNo: 13, mabNo: 10, isMab: true, mabYear: 2016, notifiedYear: "2001",
    name: "Agasthyamalai Biosphere Reserve", stateId: "KL", state: "Kerala / Tamil Nadu", region: "Southern",
    category: "UNESCO MAB", areaKm2: 3500, coords: [77.25, 8.62],
    species: "Nilgiri Tahr, Asian Elephant, Bengal Tiger & Slender Loris",
    localImg: "assets/images/biosphere/BR_AGASTHYAMALAI.webp",
    fact: "Southern Western Ghats reserve spanning Neyyar, Peppara, Shenduruny WLS (KL) and Kalakkad–Mundanthurai TR (TN).",
    upscNote: "Home to the Kani tribe (famous for the historic Arogyapacha access-and-benefit-sharing model under CBD!). Added to UNESCO MAB in 2016."
  },
  {
    id: "BR_ACHANAKMAR_AMARKANTAK", brNo: 14, mabNo: 8, isMab: true, mabYear: 2012, notifiedYear: "2005",
    name: "Achanakmar–Amarkantak Biosphere Reserve", stateId: "CG", state: "Chhattisgarh / Madhya Pradesh", region: "Central",
    category: "UNESCO MAB", areaKm2: 3836, coords: [81.75, 22.58],
    species: "Four-horned Antelope (Chausingha), Dhole, Sarus Crane & White-rumped Vulture",
    localImg: "assets/images/biosphere/BR_ACHANAKMAR_AMARKANTAK.webp",
    fact: "Located in the Maikal Hills (~68% in CG, ~32% in MP), serving as the radial water tower feeding the Narmada, Son, and Johila rivers.",
    upscNote: "Key Maikal corridor linking Kanha TR (MP) with Achanakmar TR (CG); Baiga PVTG inhabits the transition zone."
  },
  {
    id: "BR_KUTCH", brNo: 15, mabNo: null, isMab: false, mabYear: null, notifiedYear: "2008",
    name: "Great Rann of Kutch Biosphere Reserve", stateId: "GJ", state: "Gujarat", region: "Western",
    category: "National BR", areaKm2: 12454, coords: [70.20, 23.75],
    species: "Indian Wild Ass (Khur), Great Indian Bustard & Greater Flamingo",
    localImg: "assets/images/biosphere/BR_KUTCH.webp",
    fact: "India's LARGEST Biosphere Reserve (12,454 km²), spanning saline seasonal salt marshes and Banni grasslands across Kutch, Morbi, Patan & Surendranagar.",
    upscNote: "NOT in UNESCO MAB (common UPSC trap!). Encompasses Kutch Desert WLS and Wild Ass Sanctuary (Little Rann)."
  },
  {
    id: "BR_COLD_DESERT", brNo: 16, mabNo: 13, isMab: true, mabYear: 2025, notifiedYear: "2009",
    name: "Cold Desert Biosphere Reserve", stateId: "HP", state: "Himachal Pradesh", region: "Northern",
    category: "UNESCO MAB", areaKm2: 7770, coords: [78.00, 32.10],
    species: "Snow Leopard, Himalayan Ibex, Bharal & Tibetan Wolf",
    localImg: "assets/images/biosphere/BR_COLD_DESERT.webp",
    fact: "High-altitude Trans-Himalayan cold desert covering Pin Valley NP, Kibber WLS, Sarchu, and Chandratal Ramsar wetland in Lahaul–Spiti.",
    upscNote: "HUGE 2025 UPDATE: Designated India's 13th UNESCO MAB Biosphere Reserve on 27 Sep 2025 at the 5th World Congress of Biosphere Reserves in Hangzhou, China!"
  },
  {
    id: "BR_SESHACHALAM", brNo: 17, mabNo: null, isMab: false, mabYear: null, notifiedYear: "2010",
    name: "Seshachalam Hills Biosphere Reserve", stateId: "AP", state: "Andhra Pradesh", region: "Southern",
    category: "National BR", areaKm2: 4756, coords: [79.32, 13.72],
    species: "Red Sanders (Pterocarpus santalinus), Slender Loris & Golden Gecko",
    localImg: "assets/images/biosphere/BR_SESHACHALAM.webp",
    fact: "Andhra Pradesh's first Biosphere Reserve spanning Tirupati/Chittoor and Kadapa districts in the Eastern Ghats around Sri Venkateswara NP.",
    upscNote: "NOT in UNESCO MAB. Iconic endemic habitat of Red Sanders (CITES Appendix II, IUCN EN) and the endemic Golden Gecko of Tirumala Hills."
  },
  {
    id: "BR_PANNA", brNo: 18, mabNo: 12, isMab: true, mabYear: 2020, notifiedYear: "2011",
    name: "Panna Biosphere Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "UNESCO MAB", areaKm2: 2999, coords: [80.02, 24.72],
    species: "Bengal Tiger, Chinkara, Sambar, Sloth Bear & Gharial (Ken)",
    localImg: "assets/images/biosphere/BR_PANNA.webp",
    fact: "India's 18th and newest national BR (2011) and 12th UNESCO MAB reserve (2020), spanning the Vindhyan plateau along the Ken River.",
    upscNote: "Known for dramatic tiger reintroduction recovery after 2009 local extinction. Faces submergence threat from the Ken–Betwa River Interlinking Project."
  }
];

const BIOSPHERE_PRELIMS_QS = [
  {
    id: "BRQ_1", stateId: "TN",
    question: "Which was India's FIRST Biosphere Reserve (established in 1986) and also the first to enter UNESCO's MAB World Network (2000)?",
    options: ["Nanda Devi Biosphere Reserve", "Nilgiri Biosphere Reserve", "Sundarbans Biosphere Reserve", "Gulf of Mannar Biosphere Reserve"],
    answer: "Nilgiri Biosphere Reserve",
    explanation: "Nilgiri BR (TN/KL/KA) was India's first BR in 1986 and first UNESCO MAB site in 2000."
  },
  {
    id: "BRQ_2", stateId: "HP",
    question: "Which Biosphere Reserve became India's 13th UNESCO MAB World Network site in September 2025?",
    options: ["Great Rann of Kutch", "Manas", "Cold Desert", "Seshachalam Hills"],
    answer: "Cold Desert",
    explanation: "Cold Desert BR (Spiti/Lahaul, Himachal Pradesh) was designated India's 13th UNESCO MAB reserve on 27 Sep 2025 at the 5th WCBR in Hangzhou, China."
  },
  {
    id: "BRQ_3", stateId: "MP",
    question: "Which Biosphere Reserve was India's 12th entry into UNESCO's MAB World Network in 2020?",
    options: ["Khangchendzonga", "Panna", "Agasthyamalai", "Achanakmar–Amarkantak"],
    answer: "Panna",
    explanation: "Panna BR (MP, notified nationally in 2011) became the 12th Indian site in UNESCO MAB in November 2020."
  },
  {
    id: "BRQ_4", stateId: "GJ",
    question: "Which is India's LARGEST Biosphere Reserve by total geographical area?",
    options: ["Gulf of Mannar", "Sundarbans", "Great Rann of Kutch", "Cold Desert"],
    answer: "Great Rann of Kutch",
    explanation: "Great Rann of Kutch BR (Gujarat) spans 12,454 sq km — larger than Gulf of Mannar (10,500) and Sundarbans (9,630)."
  },
  {
    id: "BRQ_5", stateId: "AS",
    question: "Which is India's SMALLEST Biosphere Reserve by area?",
    options: ["Nokrek", "Great Nicobar", "Dibru-Saikhowa", "Manas"],
    answer: "Dibru-Saikhowa",
    explanation: "Dibru-Saikhowa BR (Assam) covers just 765 sq km, followed by Nokrek (820 sq km) and Great Nicobar (885 sq km)."
  },
  {
    id: "BRQ_6", stateId: "AS",
    question: "Which of the following Biosphere Reserves is NOT part of UNESCO's MAB World Network?",
    options: ["Similipal", "Manas", "Nokrek", "Pachmarhi"],
    answer: "Manas",
    explanation: "The 5 non-MAB reserves (as of 2026) are Manas, Dibru-Saikhowa, Dihang-Dibang, Great Rann of Kutch, and Seshachalam Hills."
  },
  {
    id: "BRQ_7", stateId: "SK",
    question: "Which Indian Biosphere Reserve is also UNESCO's ONLY 'Mixed' World Heritage Site in India?",
    options: ["Nanda Devi", "Sundarbans", "Khangchendzonga", "Nilgiri"],
    answer: "Khangchendzonga",
    explanation: "Khangchendzonga (Sikkim) was inscribed as India's only Mixed (Natural + Cultural) World Heritage Site in 2016 and joined MAB in 2018."
  },
  {
    id: "BRQ_8", stateId: "TN",
    question: "Consider the statements about Biosphere Reserves: 1. They have statutory backing under the Wildlife (Protection) Act, 1972. 2. Core zones are strictly protected. Which is correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: "2 only",
    explanation: "Biosphere Reserves do NOT have separate statutory status under WPA 1972 (their inner NPs/WLS do); only zonation (core, buffer, transition) follows UNESCO MAB guidelines."
  },
  {
    id: "BRQ_9", stateId: "KL",
    question: "The Kani tribe's landmark Arogyapacha access-and-benefit-sharing (ABS) model originated in which Biosphere Reserve?",
    options: ["Nilgiri", "Agasthyamalai", "Seshachalam Hills", "Similipal"],
    answer: "Agasthyamalai",
    explanation: "Agasthyamalai BR (KL/TN) hosts the Kani tribe who partnered with TBGRI on the Jeevani herbal formulation benefit-sharing agreement."
  },
  {
    id: "BRQ_10", stateId: "AP",
    question: "Endemic Red Sanders (Pterocarpus santalinus) and Golden Gecko are flagship species of which Biosphere Reserve?",
    options: ["Achanakmar–Amarkantak", "Similipal", "Seshachalam Hills", "Agasthyamalai"],
    answer: "Seshachalam Hills",
    explanation: "Seshachalam Hills BR (Eastern Ghats, Andhra Pradesh) protects Red Sanders and the endemic Tirumala Golden Gecko."
  },
  {
    id: "BRQ_11", stateId: "ML",
    question: "Nokrek Biosphere Reserve in Meghalaya is globally noted as a wild gene pool sanctuary for which crop?",
    options: ["Black Pepper", "Wild Citrus (Citrus indica)", "Cardamom", "Wild Tea"],
    answer: "Wild Citrus (Citrus indica)",
    explanation: "Nokrek (West Garo Hills) hosts the world's rarest wild citrus ancestor, locally known as 'memang narang'."
  },
  {
    id: "BRQ_12", stateId: "CG",
    question: "Which rivers originate from the radial plateau heart of Achanakmar–Amarkantak Biosphere Reserve?",
    options: ["Godavari, Krishna, Kaveri", "Narmada, Son, Johila", "Tapi, Mahi, Sabarmati", "Mahanadi, Baitarani, Brahmani"],
    answer: "Narmada, Son, Johila",
    explanation: "Amarkantak Plateau in the Maikal Hills forms a textbook radial drainage dome giving rise to the Narmada, Son, and Johila rivers."
  },
  {
    id: "BRQ_13", stateId: "TN",
    question: "Arrange these Biosphere Reserves from NORTH to SOUTH: 1. Gulf of Mannar 2. Panna 3. Nanda Devi 4. Nilgiri.",
    options: ["3 - 2 - 4 - 1", "3 - 4 - 2 - 1", "2 - 3 - 4 - 1", "3 - 2 - 1 - 4"],
    answer: "3 - 2 - 4 - 1",
    explanation: "Nanda Devi (30.4°N) → Panna (24.7°N) → Nilgiri (11.4°N) → Gulf of Mannar (9.1°N)."
  },
  {
    id: "BRQ_14", stateId: "AN",
    question: "Which two National Parks form the core terrestrial/marine areas of Great Nicobar Biosphere Reserve?",
    options: ["Saddle Peak & Mount Manipur", "Campbell Bay & Galathea Bay", "Wandoor & Rani Jhansi", "North Button & South Button"],
    answer: "Campbell Bay & Galathea Bay",
    explanation: "Great Nicobar BR encompasses Campbell Bay NP (north) and Galathea Bay NP (south) on Great Nicobar Island."
  }
];
