// =========================================================================
// TIGER RESERVES OF INDIA (ALL 58 OFFICIAL NTCA RESERVES — VERIFIED DEC 2026)
// 18 Tiger-Range States • ~84,487.83 sq km (2.56% of India) • AITE 2022: 3,682 Tigers
// Newest: 58th Madhav (MP, Mar 2025), 57th Ratapani (MP, Dec 2024),
//         56th Guru Ghasidas–Tamor Pingla (CG, Nov 2024), 55th Dholpur–Karauli (RJ, 2023)
// Note: Gir, Dachigam, Hemis, Bhitarkanika & Keibul Lamjao are NOT Tiger Reserves.
// =========================================================================

const RESERVES_DATA = [
  // --- ORIGINAL 9 PROJECT TIGER RESERVES (1973) ---
  {
    id: "TR_CORBETT", ntcaNo: 1, name: "Jim Corbett Tiger Reserve", stateId: "UK", state: "Uttarakhand", region: "Northern",
    category: "Original 1973 (9)", riverBasin: "Ramganga / Kosi (Ganga)", species: "Bengal Tiger & Asian Elephant",
    areaKm2: 1288.31, coreKm2: 821.99, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Nainital & Pauri Garhwal",
    coords: [78.77, 29.53], localImg: "assets/images/reserves/TR_CORBETT.webp",
    fact: "India's oldest national park (1936, Hailey NP) and launch site of Project Tiger on 1 April 1973; highest tiger headcount (260 in AITE 2022).",
    upscNote: "Drained by Ramganga (Patli Dun valley). Amanagarh (UP, 80.6 sq km) is notified as Corbett's buffer (not a separate numbered reserve)."
  },
  {
    id: "TR_BANDIPUR", ntcaNo: 2, name: "Bandipur Tiger Reserve", stateId: "KA", state: "Karnataka", region: "Southern",
    category: "Original 1973 (9)", riverBasin: "Kabini / Moyar (Kaveri)", species: "Bengal Tiger & Asian Elephant",
    areaKm2: 1456.30, coreKm2: 872.24, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Chamarajanagar & Mysuru",
    coords: [76.62, 11.66], localImg: "assets/images/reserves/TR_BANDIPUR.webp",
    fact: "Part of the Nilgiri Biosphere Reserve contiguous with Nagarhole (KA), Mudumalai (TN), and Wayanad (KL); 2nd highest tiger count (150 in 2022).",
    upscNote: "Bounded by Kabini River (north) and Moyar River (south). Forms India's largest protected elephant landscape with Nagarhole–Mudumalai–Wayanad."
  },
  {
    id: "TR_KANHA", ntcaNo: 3, name: "Kanha Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Original 1973 (9)", riverBasin: "Banjar & Halon (Narmada)", species: "Hard-ground Barasingha & Tiger",
    areaKm2: 2051.79, coreKm2: 917.43, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Mandla & Balaghat",
    coords: [80.61, 22.33], localImg: "assets/images/reserves/TR_KANHA.webp",
    fact: "Largest national park in Madhya Pradesh; revived the endangered hard-ground Barasingha (swamp deer) and introduced 'Bhoorsingh the Barasingha' mascot.",
    upscNote: "First tiger reserve in India to get an official mascot (2017). Situated in the Maikal Hills; forms the Kanha–Achanakmar wildlife corridor."
  },
  {
    id: "TR_MANAS", ntcaNo: 4, name: "Manas Tiger Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "Original 1973 (9)", riverBasin: "Manas (Brahmaputra)", species: "Pygmy Hog, Golden Langur & Tiger",
    areaKm2: 2837.10, coreKm2: 526.22, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Baksa & Chirang (BTR)",
    coords: [91.00, 26.72], localImg: "assets/images/reserves/TR_MANAS.webp",
    fact: "2nd largest tiger reserve by total area; UNESCO Natural World Heritage Site, Biosphere Reserve, and Elephant Reserve on the Bhutan border.",
    upscNote: "Contiguous with Royal Manas NP (Bhutan). Crucial habitat for endemic Pygmy Hog, Hispid Hare, Assam Roofed Turtle & Golden Langur."
  },
  {
    id: "TR_MELGHAT", ntcaNo: 5, name: "Melghat Tiger Reserve", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Original 1973 (9)", riverBasin: "Tapi & Purna", species: "Bengal Tiger & Forest Owlet",
    areaKm2: 2768.52, coreKm2: 1500.49, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Amravati",
    coords: [77.15, 21.41], localImg: "assets/images/reserves/TR_MELGHAT.webp",
    fact: "Located in the Gavilgarh Hills of the southern Satpura range; one of the original 9 reserves of Project Tiger (1973) and Maharashtra's largest TR.",
    upscNote: "Home to the critically endangered Forest Owlet and Korku tribal villages. Five rivers (Khandu, Khapra, Sipna, Gadga, Dolar) drain into the Tapi."
  },
  {
    id: "TR_PALAMAU", ntcaNo: 6, name: "Palamau Tiger Reserve", stateId: "JH", state: "Jharkhand", region: "Eastern",
    category: "Original 1973 (9)", riverBasin: "North Koel (Son–Ganga)", species: "Bengal Tiger & Indian Elephant",
    areaKm2: 1129.93, coreKm2: 414.08, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Latehar & Garhwa",
    coords: [84.18, 23.75], localImg: "assets/images/reserves/TR_PALAMAU.webp",
    fact: "Jharkhand's ONLY tiger reserve (within Betla NP), site of the world's first pugmark-based tiger census in 1932.",
    upscNote: "Part of the Chota Nagpur Plateau; threatened by Mandal Dam (North Koel Project) submergence concerns. Low tiger density flagged in AITE 2022."
  },
  {
    id: "TR_RANTHAMBORE", ntcaNo: 7, name: "Ranthambore Tiger Reserve", stateId: "RJ", state: "Rajasthan", region: "Western",
    category: "Original 1973 (9)", riverBasin: "Banas & Chambal (Yamuna)", species: "Bengal Tiger",
    areaKm2: 1411.29, coreKm2: 1113.36, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Sawai Madhopur",
    coords: [76.50, 26.01], localImg: "assets/images/reserves/TR_RANTHAMBORE.webp",
    fact: "Dry deciduous forest at the junction of the Aravalli and Vindhya ranges surrounding the UNESCO Hill Fort of Ranthambore.",
    upscNote: "Bounded by the Banas (north) and Chambal (south). Connected to Kuno (MP) and Mukundara/Ramgarh Vishdhari via the Chambal corridor."
  },
  {
    id: "TR_SIMILIPAL", ntcaNo: 8, name: "Similipal Tiger Reserve", stateId: "OD", state: "Odisha", region: "Eastern",
    category: "Original 1973 (9)", riverBasin: "Budhabalanga & Baitarani", species: "Pseudo-melanistic Black Tiger",
    areaKm2: 2750.00, coreKm2: 1194.75, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "Mayurbhanj",
    coords: [86.35, 21.75], localImg: "assets/images/reserves/TR_SIMILIPAL.webp",
    fact: "World's only wild habitat with a significant population of rare pseudo-melanistic (black) Bengal tigers; also a UNESCO Biosphere Reserve.",
    upscNote: "Houses Barehipani & Joranda waterfalls and Khairiburu peak. Distinct from Bhitarkanika NP (which is NOT a Tiger Reserve — UPSC 2012 PYQ!)."
  },
  {
    id: "TR_SUNDARBANS", ntcaNo: 9, name: "Sundarbans Tiger Reserve", stateId: "WB", state: "West Bengal", region: "Eastern",
    category: "Original 1973 (9)", riverBasin: "Ganga–Brahmaputra Delta", species: "Swimming Bengal Tiger & Estuarine Crocodile",
    areaKm2: 2584.89, coreKm2: 1699.62, notifiedYear: "1973", isFirst9: true, isNewRecent: false, district: "South 24 Parganas",
    coords: [88.85, 21.94], localImg: "assets/images/reserves/TR_SUNDARBANS.webp",
    fact: "Only mangrove tiger habitat in the world; UNESCO World Heritage Site, Biosphere Reserve, and India's largest Ramsar wetland (4,230 sq km).",
    upscNote: "UPSC 2020 CTH comparison: Sundarbans core (1,699.62 sq km) < Nagarjunsagar-Srisailam (2,595.72 sq km). Home to Northern River Terrapin (Batagur baska)."
  },

  // --- RECENT ADDITIONS (2021–2025: 51st–58th) ---
  {
    id: "TR_SRIVILLIPUTHUR", ntcaNo: 51, name: "Srivilliputhur–Megamalai TR", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "2021–2025 Additions", riverBasin: "Vaigai & Gundar", species: "Grizzled Giant Squirrel & Tiger",
    areaKm2: 1016.57, coreKm2: 641.86, notifiedYear: "2021", isFirst9: false, isNewRecent: true, district: "Virudhunagar, Madurai & Theni",
    coords: [77.52, 9.65], localImg: "assets/images/reserves/TR_SRIVILLIPUTHUR.webp",
    fact: "51st Tiger Reserve (5th in TN), merging Srivilliputhur Grizzled Giant Squirrel WLS and Megamalai WLS as a vital Periyar–Anamalai bridge.",
    upscNote: "Protects the upper catchment of the Vaigai River (southern Western Ghats / Varushanad Hills) and hosts the endemic Nilgiri Tahr."
  },
  {
    id: "TR_RAMGARH_VISHDHARI", ntcaNo: 52, name: "Ramgarh Vishdhari TR", stateId: "RJ", state: "Rajasthan", region: "Western",
    category: "2021–2025 Additions", riverBasin: "Mej (Chambal–Yamuna)", species: "Bengal Tiger & Caracal",
    areaKm2: 1501.89, coreKm2: 481.91, notifiedYear: "2022", isFirst9: false, isNewRecent: true, district: "Bundi",
    coords: [75.79, 25.56], localImg: "assets/images/reserves/TR_RAMGARH_VISHDHARI.webp",
    fact: "52nd Tiger Reserve (4th in RJ), serving as a vital genetic corridor connecting Ranthambore (northeast) with Mukundara Hills (south).",
    upscNote: "Traversed by the Mej River (tributary of Chambal). Preserves Hadoti region dry deciduous forests, Indian Wolf, and Striped Hyena."
  },
  {
    id: "TR_RANIPUR", ntcaNo: 53, name: "Ranipur Tiger Reserve", stateId: "UP", state: "Uttar Pradesh", region: "Northern",
    category: "2021–2025 Additions", riverBasin: "Ken–Yamuna (Bundelkhand)", species: "Bengal Tiger & Sloth Bear",
    areaKm2: 529.36, coreKm2: 230.32, notifiedYear: "2022", isFirst9: false, isNewRecent: true, district: "Chitrakoot",
    coords: [81.07, 25.03], localImg: "assets/images/reserves/TR_RANIPUR.webp",
    fact: "53rd Tiger Reserve (4th/3rd in UP — see Amanagarh note; UP's 1st in Bundelkhand), situated ~150 km from Panna TR (MP).",
    upscNote: "Note: UP has 3 independent numbered TRs (Dudhwa, Pilibhit, Ranipur) + Amanagarh buffer of Corbett. Dry tropical deciduous forests of Vindhyan escarpment."
  },
  {
    id: "TR_VEERANGANA_DURGAVATI", ntcaNo: 54, name: "Veerangana Durgavati TR", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "2021–2025 Additions", riverBasin: "Ken & Narmada Divide", species: "Bengal Tiger & Cheetah Corridor",
    areaKm2: 2339.12, coreKm2: 1414.01, notifiedYear: "2023", isFirst9: false, isNewRecent: true, district: "Sagar, Damoh & Narsinghpur",
    coords: [79.22, 23.43], localImg: "assets/images/reserves/TR_VEERANGANA_DURGAVATI.webp",
    fact: "54th Tiger Reserve (7th in MP), created by merging Nauradehi WLS & Veerangana Durgavati WLS — MP's largest tiger reserve by area!",
    upscNote: "Acts as a compensatory green corridor for tiger dispersal displaced by the Ken–Betwa River Interlinking Project impacting Panna TR."
  },
  {
    id: "TR_DHOLPUR_KARAULI", ntcaNo: 55, name: "Dholpur–Karauli TR", stateId: "RJ", state: "Rajasthan", region: "Western",
    category: "2021–2025 Additions", riverBasin: "Chambal (Yamuna)", species: "Bengal Tiger & Gharial Link",
    areaKm2: 1058.14, coreKm2: 599.64, notifiedYear: "2023", isFirst9: false, isNewRecent: true, district: "Dholpur & Karauli",
    coords: [77.22, 26.47], localImg: "assets/images/reserves/TR_DHOLPUR_KARAULI.webp",
    fact: "55th Tiger Reserve (5th in Rajasthan), notified in 2023 across the rocky ravines of the Chambal landscape linking Ranthambore and Kuno.",
    upscNote: "Made Rajasthan tie with Karnataka and Tamil Nadu (5 TRs each), behind only Madhya Pradesh (9) and Maharashtra (6)."
  },
  {
    id: "TR_GURU_GHASIDAS", ntcaNo: 56, name: "Guru Ghasidas–Tamor Pingla TR", stateId: "CG", state: "Chhattisgarh", region: "Central",
    category: "2021–2025 Additions", riverBasin: "Son & Rihand (Ganga)", species: "Bengal Tiger & Indian Wolf",
    areaKm2: 2829.39, coreKm2: 2049.23, notifiedYear: "2024", isFirst9: false, isNewRecent: true, district: "Manendragarh, Koriya, Surajpur & Balrampur",
    coords: [82.55, 23.68], localImg: "assets/images/reserves/TR_GURU_GHASIDAS.webp",
    fact: "56th Tiger Reserve (4th in Chhattisgarh), notified Nov 2024 — India's 3rd LARGEST Tiger Reserve by both total (2,829 km²) and core area (2,049 km²).",
    upscNote: "Merges Guru Ghasidas NP + Tamor Pingla WLS; contiguous with Sanjay-Dubri (MP) and Palamau (JH) connecting Central & Eastern tiger landscapes."
  },
  {
    id: "TR_RATAPANI", ntcaNo: 57, name: "Ratapani Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "2021–2025 Additions", riverBasin: "Betwa & Narmada (Vindhya)", species: "Bengal Tiger",
    areaKm2: 1271.47, coreKm2: 763.81, notifiedYear: "2024", isFirst9: false, isNewRecent: true, district: "Raisen & Sehore",
    coords: [77.62, 22.92], localImg: "assets/images/reserves/TR_RATAPANI.webp",
    fact: "57th Tiger Reserve (8th in MP), notified Dec 2024 right on the doorstep of Bhopal; encompasses the UNESCO Bhimbetka Rock Shelters!",
    upscNote: "Only tiger reserve adjoining a major state capital city's urban rim (Bhopal). Protects Vindhyan teak forests and prehistoric Bhimbetka caves."
  },
  {
    id: "TR_MADHAV", ntcaNo: 58, name: "Madhav Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "2021–2025 Additions", riverBasin: "Sindh & Parbati (Chambal)", species: "Bengal Tiger & Marsh Crocodile",
    areaKm2: 1651.25, coreKm2: 375.23, notifiedYear: "2025", isFirst9: false, isNewRecent: true, district: "Shivpuri",
    coords: [77.72, 25.43], localImg: "assets/images/reserves/TR_MADHAV.webp",
    fact: "India's 58th and NEWEST Tiger Reserve (9th in MP), notified March 2025 in Shivpuri; features Sakhya Sagar Ramsar wetland inside!",
    upscNote: "UPSC Trap: Madhav is WHOLLY in Madhya Pradesh (not shared with Rajasthan). Links Ranthambore (RJ) and Kuno NP to Panna TR in Bundelkhand."
  },

  // --- CENTRAL INDIA & SATPURA–VINDHYA (MP, MH, CG, RJ) ---
  {
    id: "TR_PENCH_MP", ntcaNo: 10, name: "Pench Tiger Reserve (MP)", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Pench (Wainganga–Godavari)", species: "Bengal Tiger & Indian Wild Dog",
    areaKm2: 1179.63, coreKm2: 411.33, notifiedYear: "1992", isFirst9: false, isNewRecent: false, district: "Seoni & Chhindwara",
    coords: [79.29, 21.77], localImg: "assets/images/reserves/TR_PENCH_MP.webp",
    fact: "Named after the Pench River bisecting it north–south; inspired Rudyard Kipling's 'The Jungle Book' (Seoni wolf pack setting).",
    upscNote: "Also known as Indira Priyadarshini Pench NP. Top performer in NTCA's Management Effectiveness Evaluation (MEE) rankings."
  },
  {
    id: "TR_BANDHAVGARH", ntcaNo: 11, name: "Bandhavgarh Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Son (Ganga)", species: "Bengal Tiger (White Tiger Origin)",
    areaKm2: 1536.94, coreKm2: 716.90, notifiedYear: "1993", isFirst9: false, isNewRecent: false, district: "Umaria & Katni",
    coords: [81.02, 23.72], localImg: "assets/images/reserves/TR_BANDHAVGARH.webp",
    fact: "Famous for one of India's highest tiger densities (135 tigers in AITE 2022) and the historic Rewa white tiger lineage (Mohan).",
    upscNote: "Set in the Vindhya hills around the 2,000-year-old Bandhavgarh Fort and Shesh Shaiya reclining Vishnu statue."
  },
  {
    id: "TR_PANNA", ntcaNo: 12, name: "Panna Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Ken (Yamuna)", species: "Bengal Tiger & Gharial",
    areaKm2: 1598.10, coreKm2: 576.13, notifiedYear: "1994", isFirst9: false, isNewRecent: false, district: "Panna & Chhatarpur",
    coords: [80.02, 24.73], localImg: "assets/images/reserves/TR_PANNA.webp",
    fact: "UNESCO Biosphere Reserve (2020) and global tiger reintroduction success story after losing all tigers in 2009.",
    upscNote: "Ken River flows through its heart — directly impacted by the Daudhan Dam under the Ken–Betwa River Interlinking Project (Prelims hotspot)."
  },
  {
    id: "TR_SATPURA", ntcaNo: 13, name: "Satpura Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Denwa / Tawa (Narmada)", species: "Bengal Tiger, Indian Giant Squirrel",
    areaKm2: 2133.31, coreKm2: 1339.26, notifiedYear: "1999", isFirst9: false, isNewRecent: false, district: "Narmadapuram (Hoshangabad)",
    coords: [78.32, 22.52], localImg: "assets/images/reserves/TR_SATPURA.webp",
    fact: "Core of Pachmarhi Biosphere Reserve enclosing Dhupgarh (1,350 m — highest peak of MP/Satpura) and sandstone gorges.",
    upscNote: "Tawa Reservoir (Ramsar site) forms its northern boundary; famous for rare walking safaris and Indian Giant Squirrel."
  },
  {
    id: "TR_SANJAY_DUBRI", ntcaNo: 14, name: "Sanjay–Dubri Tiger Reserve", stateId: "MP", state: "Madhya Pradesh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Son, Gopad & Banas", species: "Bengal Tiger & Sal Forests",
    areaKm2: 1674.50, coreKm2: 812.57, notifiedYear: "2008", isFirst9: false, isNewRecent: false, district: "Sidhi & Singrauli",
    coords: [81.98, 24.02], localImg: "assets/images/reserves/TR_SANJAY_DUBRI.webp",
    fact: "Eastern MP reserve spanning rich Sal forests; forms a massive cross-state corridor with Guru Ghasidas–Tamor Pingla (CG) and Bandhavgarh.",
    upscNote: "Split from Guru Ghasidas NP during the 2000 creation of Chhattisgarh; traversed by Gopad and Banas tributaries of the Son."
  },
  {
    id: "TR_TADOBA", ntcaNo: 15, name: "Tadoba–Andhari Tiger Reserve", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Andhari / Wainganga (Godavari)", species: "Bengal Tiger & Dhole",
    areaKm2: 1727.59, coreKm2: 625.82, notifiedYear: "1993", isFirst9: false, isNewRecent: false, district: "Chandrapur",
    coords: [79.35, 20.23], localImg: "assets/images/reserves/TR_TADOBA.webp",
    fact: "Maharashtra's oldest and most iconic tiger reserve featuring Tadoba Lake and lush bamboo-teak dry deciduous forest ('Jewel of Vidarbha').",
    upscNote: "High tiger population supporting dispersal across the Vidarbha landscape toward Kawal (Telangana) and Indravati (Chhattisgarh)."
  },
  {
    id: "TR_PENCH_MH", ntcaNo: 16, name: "Pench Tiger Reserve (MH)", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Pench (Wainganga–Godavari)", species: "Bengal Tiger & Leopard",
    areaKm2: 741.22, coreKm2: 257.26, notifiedYear: "1999", isFirst9: false, isNewRecent: false, district: "Nagpur",
    coords: [79.22, 21.55], localImg: "assets/images/reserves/TR_PENCH_MH.webp",
    fact: "Maharashtra half of the interstate Pench landscape on the southern slopes of the Satpura Hills around Totladoh Reservoir.",
    upscNote: "Maharashtra & MP count Pench separately in NTCA's 58-reserve numbering (similar to Nagarjunsagar–Srisailam AP & Amrabad TG split)."
  },
  {
    id: "TR_SAHYADRI", ntcaNo: 17, name: "Sahyadri Tiger Reserve", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Koyna & Warna (Krishna)", species: "Bengal Tiger & Gaur",
    areaKm2: 1165.57, coreKm2: 600.12, notifiedYear: "2008", isFirst9: false, isNewRecent: false, district: "Satara, Sangli, Kolhapur & Ratnagiri",
    coords: [73.81, 17.28], localImg: "assets/images/reserves/TR_SAHYADRI.webp",
    fact: "Northernmost tiger reserve in the Western Ghats, combining Koyna WLS and Chandoli NP around Shivsagar & Vasant Sagar reservoirs.",
    upscNote: "UNESCO Western Ghats site; tigers are being translocated from Tadoba/Pench to rebuild its breeding population."
  },
  {
    id: "TR_NAWEGAON_NAGZIRA", ntcaNo: 18, name: "Nawegaon–Nagzira Tiger Reserve", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Wainganga (Godavari)", species: "Bengal Tiger & Indian Wolf",
    areaKm2: 1894.94, coreKm2: 653.67, notifiedYear: "2013", isFirst9: false, isNewRecent: false, district: "Gondia & Bhandara",
    coords: [80.06, 21.18], localImg: "assets/images/reserves/TR_NAWEGAON_NAGZIRA.webp",
    fact: "Crucial eastern Vidarbha stepping stone connecting Kanha & Pench (MP) with Tadoba–Andhari (MH) and Indravati (CG).",
    upscNote: "Known for Nawegaon Lake (waterfowl) and rich grassland-wetland mosaic in Gondia–Bhandara."
  },
  {
    id: "TR_BOR", ntcaNo: 19, name: "Bor Tiger Reserve", stateId: "MH", state: "Maharashtra", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Bor / Wardha (Godavari)", species: "Bengal Tiger & Nilgai",
    areaKm2: 816.27, coreKm2: 138.12, notifiedYear: "2014", isFirst9: false, isNewRecent: false, district: "Wardha & Nagpur",
    coords: [78.65, 20.92], localImg: "assets/images/reserves/TR_BOR.webp",
    fact: "Famous historically as the smallest tiger reserve by original core area (138.12 sq km) before buffer expansion; centered around Bor Dam.",
    upscNote: "UPSC Size Trap: By current NTCA total area, Orang (492 km²) & Nameri (464 km²) are smaller than Bor (816 km²), while Orang has smallest core (79 km²)!"
  },
  {
    id: "TR_INDRAVATI", ntcaNo: 20, name: "Indravati Tiger Reserve", stateId: "CG", state: "Chhattisgarh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Indravati (Godavari)", species: "Wild Water Buffalo & Tiger",
    areaKm2: 2799.07, coreKm2: 1258.37, notifiedYear: "1983", isFirst9: false, isNewRecent: false, district: "Bijapur (Bastar)",
    coords: [80.42, 19.12], localImg: "assets/images/reserves/TR_INDRAVATI.webp",
    fact: "4th largest tiger reserve in India; one of the last strongholds of the endangered Wild Water Buffalo (Bubalus arnee) in Peninsular India.",
    upscNote: "Bounded by the Indravati River on the Maharashtra border; lies in the Bastar biodiversity corridor (CG–MH–TG)."
  },
  {
    id: "TR_UDANTI_SITANADI", ntcaNo: 21, name: "Udanti–Sitanadi Tiger Reserve", stateId: "CG", state: "Chhattisgarh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Mahanadi & Sondur", species: "Pure-breed Wild Water Buffalo",
    areaKm2: 1842.54, coreKm2: 851.09, notifiedYear: "2008", isFirst9: false, isNewRecent: false, district: "Gariaband & Dhamtari",
    coords: [82.22, 20.15], localImg: "assets/images/reserves/TR_UDANTI_SITANADI.webp",
    fact: "Named after the Udanti and Sitanadi rivers; hosts Chhattisgarh's captive-breeding conservation drive for pure Wild Water Buffalo (state animal).",
    upscNote: "Home to the Kamar PVTG (first in Chhattisgarh to receive FRA Habitat Rights, 2023)."
  },
  {
    id: "TR_ACHANAKMAR", ntcaNo: 22, name: "Achanakmar Tiger Reserve", stateId: "CG", state: "Chhattisgarh", region: "Central",
    category: "Central & Satpura–Vindhya", riverBasin: "Maniyari (Mahanadi)", species: "Bengal Tiger & Indian Bison (Gaur)",
    areaKm2: 914.02, coreKm2: 626.20, notifiedYear: "2009", isFirst9: false, isNewRecent: false, district: "Mungeli & Bilaspur",
    coords: [81.77, 22.42], localImg: "assets/images/reserves/TR_ACHANAKMAR.webp",
    fact: "Core zone of the UNESCO Achanakmar–Amarkantak Biosphere Reserve linking the Maikal Hills of MP (Kanha) with Chhattisgarh.",
    upscNote: "Origin belt of Narmada, Son, and Johilla lies just north-west; Maniyari River flows through the reserve."
  },
  {
    id: "TR_SARISKA", ntcaNo: 23, name: "Sariska Tiger Reserve", stateId: "RJ", state: "Rajasthan", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Ruparel & Sabi (Aravalli)", species: "Bengal Tiger & Four-horned Antelope",
    areaKm2: 1213.34, coreKm2: 881.11, notifiedYear: "1978", isFirst9: false, isNewRecent: false, district: "Alwar",
    coords: [76.43, 27.32], localImg: "assets/images/reserves/TR_SARISKA.webp",
    fact: "Aravalli scrub-thorn tiger reserve — WORLD'S FIRST site where tigers were successfully relocated (from Ranthambore, 2008) after local extinction.",
    upscNote: "Famous for Kankwari Fort, Siliserh Lake, and the Supreme Court Aravalli Critical Tiger Habitat mining ban case."
  },
  {
    id: "TR_MUKUNDARA", ntcaNo: 24, name: "Mukundara Hills Tiger Reserve", stateId: "RJ", state: "Rajasthan", region: "Western",
    category: "Central & Satpura–Vindhya", riverBasin: "Chambal, Kali Sindh & Ahu", species: "Bengal Tiger",
    areaKm2: 759.99, coreKm2: 417.17, notifiedYear: "2013", isFirst9: false, isNewRecent: false, district: "Kota, Bundi, Chittorgarh & Jhalawar",
    coords: [75.95, 24.83], localImg: "assets/images/reserves/TR_MUKUNDARA.webp",
    fact: "3rd tiger reserve of Rajasthan (formerly Darrah WLS), spanning parallel Vindhyan ridges bordered by the Chambal, Kali Sindh, Ahu & Ramzan rivers.",
    upscNote: "Contains the historic Gagron Fort (UNESCO Hill Fort of Rajasthan, jal durg at Ahu–Kali Sindh confluence)."
  },

  // --- WESTERN GHATS, NILGIRI & SOUTHERN INDIA (KA, TN, KL, AP, TG) ---
  {
    id: "TR_BHADRA", ntcaNo: 25, name: "Bhadra Tiger Reserve", stateId: "KA", state: "Karnataka", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Bhadra (Tungabhadra–Krishna)", species: "Bengal Tiger & Great Hornbill",
    areaKm2: 1064.29, coreKm2: 492.46, notifiedYear: "1998", isFirst9: false, isNewRecent: false, district: "Chikkamagaluru & Shivamogga",
    coords: [75.64, 13.70], localImg: "assets/images/reserves/TR_BHADRA.webp",
    fact: "Surrounded by the Baba Budangiri and Kudremukh ranges of the Western Ghats; renowned for the first successful village relocation program under Project Tiger.",
    upscNote: "Encloses Bhadra Reservoir and Mullayanagiri (highest peak in Karnataka) right adjacent to its ridge."
  },
  {
    id: "TR_KALI", ntcaNo: 26, name: "Kali (Dandeli–Anshi) TR", stateId: "KA", state: "Karnataka", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Kali River (Arabian Sea)", species: "Black Panther, Tiger & Hornbill",
    areaKm2: 1300.00, coreKm2: 814.88, notifiedYear: "2007", isFirst9: false, isNewRecent: false, district: "Uttara Kannada",
    coords: [74.38, 15.00], localImg: "assets/images/reserves/TR_KALI.webp",
    fact: "Renamed from Dandeli–Anshi TR in 2015 after the Kali River; famed for rare melanistic black leopards and Great/Malabar Pied Hornbills.",
    upscNote: "Connected to Sahyadri (MH) and Mhadei/Bhagwan Mahavir (Goa); hosts Supa Dam along its buffer fringe."
  },
  {
    id: "TR_NAGARHOLE", ntcaNo: 27, name: "Nagarhole Tiger Reserve", stateId: "KA", state: "Karnataka", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Kabini & Lakshmana Tirtha (Kaveri)", species: "Bengal Tiger & Asian Elephant",
    areaKm2: 1205.76, coreKm2: 643.35, notifiedYear: "1999", isFirst9: false, isNewRecent: false, district: "Kodagu & Mysuru",
    coords: [76.12, 12.03], localImg: "assets/images/reserves/TR_NAGARHOLE.webp",
    fact: "Also known as Rajiv Gandhi NP; lies in the Cauvery basin (UPSC 2020 PYQ!) with 3rd highest tiger count (141 in AITE 2022) and Kabini backwaters.",
    upscNote: "UPSC 2020 PYQ: Nagarhole, Sathyamangalam & Wayanad are in the Cauvery basin; Papikonda is in the Godavari basin. Home to Jenu Kuruba PVTG."
  },
  {
    id: "TR_BRT", ntcaNo: 28, name: "BRT (Biligiri Ranganatha) TR", stateId: "KA", state: "Karnataka", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Kaveri & Suvarnavathi", species: "Bengal Tiger & Soliga Tribes",
    areaKm2: 574.82, coreKm2: 359.10, notifiedYear: "2011", isFirst9: false, isNewRecent: false, district: "Chamarajanagar",
    coords: [77.14, 11.99], localImg: "assets/images/reserves/TR_BRT.webp",
    fact: "Unique ecological bridge connecting the Western Ghats and Eastern Ghats; home to the Soliga community (first inside a TR to get FRA rights!).",
    upscNote: "Located in the Cauvery basin between Bandipur/Mudumalai (west) and Sathyamangalam (south-east)."
  },
  {
    id: "TR_KMTR", ntcaNo: 29, name: "Kalakad–Mundanthurai TR", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Tamiraparani River", species: "Lion-tailed Macaque & Tiger",
    areaKm2: 1601.54, coreKm2: 895.00, notifiedYear: "1988", isFirst9: false, isNewRecent: false, district: "Tirunelveli & Tenkasi",
    coords: [77.31, 8.63], localImg: "assets/images/reserves/TR_KMTR.webp",
    fact: "India's southernmost tiger reserve, forming part of the UNESCO Agasthyamalai Biosphere Reserve; source of the perennial Tamiraparani River.",
    upscNote: "Hosts the elusive Lion-tailed Macaque and rare tropical wet evergreen Shola forests of southern Western Ghats."
  },
  {
    id: "TR_ANAMALAI", ntcaNo: 30, name: "Anamalai Tiger Reserve", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Amaravati & Aliyar (Kaveri/West)", species: "Nilgiri Tahr, Lion-tailed Macaque & Tiger",
    areaKm2: 1479.87, coreKm2: 958.59, notifiedYear: "2007", isFirst9: false, isNewRecent: false, district: "Coimbatore & Tiruppur",
    coords: [76.94, 10.42], localImg: "assets/images/reserves/TR_ANAMALAI.webp",
    fact: "Formerly Indira Gandhi WLS; sits in the Anamalai Hills (Elephant Hills) contiguous with Parambikulam TR (KL) and Eravikulam NP (KL).",
    upscNote: "Six indigenous tribal communities (incl. Kadar & Malasar) reside here; crucial habitat for Nilgiri Tahr & Great Hornbill."
  },
  {
    id: "TR_MUDUMALAI", ntcaNo: 31, name: "Mudumalai Tiger Reserve", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Moyar (Bhavani–Kaveri)", species: "Bengal Tiger, Indian Elephant & Vultures",
    areaKm2: 688.59, coreKm2: 321.00, notifiedYear: "2007", isFirst9: false, isNewRecent: false, district: "Nilgiris",
    coords: [76.53, 11.58], localImg: "assets/images/reserves/TR_MUDUMALAI.webp",
    fact: "Tri-junction of TN, KA, and KL inside the Nilgiri Biosphere Reserve; site of the Oscar-winning 'The Elephant Whisperers' (Theppakadu camp).",
    upscNote: "Crucial breeding refuge for critically endangered White-rumped & Long-billed Vultures; Moyar River separates it from Bandipur."
  },
  {
    id: "TR_SATHYAMANGALAM", ntcaNo: 32, name: "Sathyamangalam Tiger Reserve", stateId: "TN", state: "Tamil Nadu", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Bhavani & Moyar (Kaveri)", species: "Bengal Tiger & Asian Elephant",
    areaKm2: 1408.40, coreKm2: 793.49, notifiedYear: "2013", isFirst9: false, isNewRecent: false, district: "Erode",
    coords: [77.22, 11.65], localImg: "assets/images/reserves/TR_SATHYAMANGALAM.webp",
    fact: "Largest wildlife sanctuary/TR corridor in TN linking the Eastern & Western Ghats; winner of TX2 international award (2022) for doubling tigers!",
    upscNote: "UPSC 2020 PYQ: Located in the Cauvery basin (Moyar–Bhavani). Also won TX2 after Pilibhit (UP, 2020)."
  },
  {
    id: "TR_PERIYAR", ntcaNo: 33, name: "Periyar Tiger Reserve", stateId: "KL", state: "Kerala", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Periyar & Pamba", species: "Asian Elephant & Bengal Tiger",
    areaKm2: 925.00, coreKm2: 881.00, notifiedYear: "1978", isFirst9: false, isNewRecent: false, district: "Idukki & Pathanamthitta",
    coords: [77.18, 9.46], localImg: "assets/images/reserves/TR_PERIYAR.webp",
    fact: "Set in the Cardamom and Pandalam Hills around the artificial Periyar Lake (Mullaperiyar Dam, 1895); model of community-based ecotourism.",
    upscNote: "Kerala's oldest tiger reserve; Sabarimala temple lies inside the PTR landscape. Repeatedly topped NTCA MEE rankings."
  },
  {
    id: "TR_PARAMBIKULAM", ntcaNo: 34, name: "Parambikulam Tiger Reserve", stateId: "KL", state: "Kerala", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Chalakudy / Parambikulam", species: "Bengal Tiger & Nilgiri Tahr",
    areaKm2: 643.66, coreKm2: 390.89, notifiedYear: "2009", isFirst9: false, isNewRecent: false, district: "Palakkad & Thrissur",
    coords: [76.78, 10.39], localImg: "assets/images/reserves/TR_PARAMBIKULAM.webp",
    fact: "Situated in the Anamalai sub-cluster of Western Ghats; home to the Kannimara Teak (one of the world's oldest living teak trees) and 4 indigenous tribes.",
    upscNote: "In news over the proposed Athirappilly dam downstream on Chalakudy River and the Parambikulam–Aliyar Project water treaty."
  },
  {
    id: "TR_NAGARJUNASAGAR", ntcaNo: 35, name: "Nagarjunsagar–Srisailam TR", stateId: "AP", state: "Andhra Pradesh", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Krishna River (Nallamala)", species: "Bengal Tiger & Chenchu PVTG",
    areaKm2: 3296.31, coreKm2: 2595.72, notifiedYear: "1983", isFirst9: false, isNewRecent: false, district: "Nandyal, Prakasam, Palnadu & Kurnool",
    coords: [78.88, 16.08], localImg: "assets/images/reserves/TR_NAGARJUNASAGAR.webp",
    fact: "INDIA'S LARGEST Tiger Reserve by BOTH total area (3,296.31 sq km) and core / Critical Tiger Habitat (2,595.72 sq km) in the Nallamala Hills!",
    upscNote: "UPSC 2020 PYQ answer! Split in 2014 — AP portion remained NSTR while Telangana portion became Amrabad TR (2nd largest core!)."
  },
  {
    id: "TR_AMRABAD", ntcaNo: 36, name: "Amrabad Tiger Reserve", stateId: "TS", state: "Telangana", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Krishna River (Nallamala)", species: "Bengal Tiger & Chenchu PVTG",
    areaKm2: 2611.39, coreKm2: 2166.37, notifiedYear: "2014", isFirst9: false, isNewRecent: false, district: "Nagarkurnool & Nalgonda",
    coords: [78.84, 16.27], localImg: "assets/images/reserves/TR_AMRABAD.webp",
    fact: "Telangana's largest TR (7th largest total, 2nd LARGEST core area in India: 2,166.37 sq km); carved from undivided NSTR across the Nallamala plateau.",
    upscNote: "Home to Chenchu hunter-gatherer PVTG, Mallela Theertham waterfall, and uranium-mining protest focus in the Nallamala Hills."
  },
  {
    id: "TR_KAWAL", ntcaNo: 37, name: "Kawal Tiger Reserve", stateId: "TS", state: "Telangana", region: "Southern",
    category: "Western Ghats & Nilgiri", riverBasin: "Godavari & Kadam", species: "Bengal Tiger & Teak Forests",
    areaKm2: 2015.44, coreKm2: 892.23, notifiedYear: "2012", isFirst9: false, isNewRecent: false, district: "Mancherial, Adilabad, Komaram Bheem & Nirmal",
    coords: [79.02, 19.12], localImg: "assets/images/reserves/TR_KAWAL.webp",
    fact: "Located in the Sahyadri–Satpura Gondwana corridor south of Tadoba–Andhari (MH) and west of Indravati (CG); drained by Kadam & Peddavagu.",
    upscNote: "Connected to Maharashtra's Tipeshwar and Tadoba landscapes; crucial northern Telangana wildlife corridor along the Godavari basin."
  },

  // --- HIMALAYAN, TERAI & NORTH-EAST (UK, UP, BR, WB, AS, AR, MZ) ---
  {
    id: "TR_RAJAJI", ntcaNo: 38, name: "Rajaji Tiger Reserve", stateId: "UK", state: "Uttarakhand", region: "Northern",
    category: "Himalayan, Terai & NE", riverBasin: "Ganga & Song (Siwalik)", species: "Asian Elephant & Bengal Tiger",
    areaKm2: 1075.17, coreKm2: 255.63, notifiedYear: "2015", isFirst9: false, isNewRecent: false, district: "Haridwar, Dehradun & Pauri Garhwal",
    coords: [78.10, 30.08], localImg: "assets/images/reserves/TR_RAJAJI.webp",
    fact: "Named after C. Rajagopalachari; merges Rajaji, Motichur & Chilla sanctuaries across the Shivalik foothills bisected by the Ganga.",
    upscNote: "Northernmost limit of Asian elephant population in the Shivalik–Terai Arc landscape; houses Van Gujjar pastoralists."
  },
  {
    id: "TR_DUDHWA", ntcaNo: 39, name: "Dudhwa Tiger Reserve", stateId: "UP", state: "Uttar Pradesh", region: "Northern",
    category: "Himalayan, Terai & NE", riverBasin: "Sharda, Mohana & Suheli (Terai)", species: "Barasingha, One-horned Rhino & Tiger",
    areaKm2: 2201.77, coreKm2: 1093.79, notifiedYear: "1987", isFirst9: false, isNewRecent: false, district: "Lakhimpur Kheri & Bahraich",
    coords: [80.68, 28.50], localImg: "assets/images/reserves/TR_DUDHWA.webp",
    fact: "Prime Terai grassland reserve combining Dudhwa NP, Kishanpur WLS & Katarniaghat WLS on the Indo-Nepal border (135 tigers in AITE 2022).",
    upscNote: "Katarniaghat hosts Gharial & Gangetic dolphin; Dudhwa also reintroduced Greater One-horned Rhinoceros (1984) and shelters Bengal Florican."
  },
  {
    id: "TR_PILIBHIT", ntcaNo: 40, name: "Pilibhit Tiger Reserve", stateId: "UP", state: "Uttar Pradesh", region: "Northern",
    category: "Himalayan, Terai & NE", riverBasin: "Sharda & Gomti (Terai)", species: "Bengal Tiger & Swamp Deer",
    areaKm2: 730.24, coreKm2: 602.79, notifiedYear: "2014", isFirst9: false, isNewRecent: false, district: "Pilibhit & Shahjahanpur",
    coords: [80.02, 28.72], localImg: "assets/images/reserves/TR_PILIBHIT.webp",
    fact: "Winner of the first TX2 global award (2020) for doubling its tiger population from 25 (2014) to 65 (2018) in just four years!",
    upscNote: "Origin belt of the Gomti River (Gomat Taal) and home to the scenic Chuka Beach along Sharda Sagar Reservoir."
  },
  {
    id: "TR_VALMIKI", ntcaNo: 41, name: "Valmiki Tiger Reserve", stateId: "BR", state: "Bihar", region: "Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Gandak & Masan (Terai)", species: "Bengal Tiger & Gharial",
    areaKm2: 898.45, coreKm2: 598.45, notifiedYear: "1990", isFirst9: false, isNewRecent: false, district: "West Champaran",
    coords: [83.95, 27.38], localImg: "assets/images/reserves/TR_VALMIKI.webp",
    fact: "Bihar's ONLY tiger reserve, tucked in the Himalayan Terai foothills bordering Nepal's Chitwan National Park and UP's Sohagibarwa WLS.",
    upscNote: "Drained by the Gandak River (Valmikinagar barrage); Kaimur WLS is proposed as Bihar's second tiger reserve."
  },
  {
    id: "TR_BUXA", ntcaNo: 42, name: "Buxa Tiger Reserve", stateId: "WB", state: "West Bengal", region: "Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Raidak, Sankosh & Jayanti", species: "Bengal Tiger & Clouded Leopard",
    areaKm2: 757.90, coreKm2: 390.58, notifiedYear: "1983", isFirst9: false, isNewRecent: false, district: "Alipurduar (Dooars)",
    coords: [89.58, 26.68], localImg: "assets/images/reserves/TR_BUXA.webp",
    fact: "Located in the Buxa Hills of the Eastern Dooars bordering Bhutan (Phipsoo WLS) and Assam (Manas corridor); dolomite mining was banned here.",
    upscNote: "Historic Buxa Fort (British prison camp) lies inside; marks the gateway between the Indo-Malayan and Indo-Burmese biogeographic zones."
  },
  {
    id: "TR_KAZIRANGA", ntcaNo: 43, name: "Kaziranga Tiger Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Brahmaputra Floodplains", species: "One-horned Rhino & Bengal Tiger",
    areaKm2: 1173.58, coreKm2: 625.58, notifiedYear: "2007", isFirst9: false, isNewRecent: false, district: "Golaghat, Nagaon & Sonitpur",
    coords: [93.36, 26.58], localImg: "assets/images/reserves/TR_KAZIRANGA.webp",
    fact: "UNESCO World Heritage Site holding ~2/3 of the world's Greater One-horned Rhinos AND one of the world's highest tiger densities (~104 tigers).",
    upscNote: "NH-715 (old NH-37) cuts through animal corridors toward the Karbi Anglong Hills used during annual Brahmaputra monsoon floods."
  },
  {
    id: "TR_NAMERI", ntcaNo: 44, name: "Nameri Tiger Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Jia Bharali (Kameng–Brahmaputra)", species: "White-winged Wood Duck & Tiger",
    areaKm2: 464.00, coreKm2: 200.00, notifiedYear: "1999", isFirst9: false, isNewRecent: false, district: "Sonitpur",
    coords: [92.85, 26.95], localImg: "assets/images/reserves/TR_NAMERI.webp",
    fact: "SMALLEST tiger reserve in India by total notified area (464.00 sq km per NTCA table!); forms a transboundary belt with Pakke TR (Arunachal).",
    upscNote: "Vital refuge for the endangered White-winged Wood Duck (Assam's state bird) and Pygmy Hog."
  },
  {
    id: "TR_ORANG", ntcaNo: 45, name: "Orang Tiger Reserve", stateId: "AS", state: "Assam", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Brahmaputra (North Bank)", species: "One-horned Rhino & Bengal Tiger",
    areaKm2: 492.46, coreKm2: 79.28, notifiedYear: "2016", isFirst9: false, isNewRecent: false, district: "Darrang & Sonitpur",
    coords: [92.33, 26.55], localImg: "assets/images/reserves/TR_ORANG.webp",
    fact: "Often nicknamed 'Mini Kaziranga'; holds the SMALLEST core / Critical Tiger Habitat (79.28 sq km) of all 58 Indian tiger reserves!",
    upscNote: "UPSC Trap: Orang (79.28 km²) has the smallest CORE area; Nameri (464 km²) has the smallest TOTAL area in NTCA's current table!"
  },
  {
    id: "TR_NAMDAPHA", ntcaNo: 46, name: "Namdapha Tiger Reserve", stateId: "AR", state: "Arunachal Pradesh", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Noa-Dihing (Brahmaputra)", species: "4 Big Cats (Tiger, Leopard, Snow & Clouded)",
    areaKm2: 2052.82, coreKm2: 1807.82, notifiedYear: "1983", isFirst9: false, isNewRecent: false, district: "Changlang",
    coords: [96.40, 27.49], localImg: "assets/images/reserves/TR_NAMDAPHA.webp",
    fact: "India's EASTERNMOST tiger reserve, spanning 200 m to 4,571 m (Dapha Bum) — only park hosting ALL FOUR big cats (Tiger, Leopard, Snow Leopard, Clouded Leopard)!",
    upscNote: "UPSC PYQ concept: Climate varies from tropical to subtropical, temperate & arctic inside one park! Home to Namdapha Flying Squirrel & Hoolock Gibbon."
  },
  {
    id: "TR_PAKKE", ntcaNo: 47, name: "Pakke (Pakhui) Tiger Reserve", stateId: "AR", state: "Arunachal Pradesh", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Pakke & Kameng (Jia Bharali)", species: "Great/Wreathed Hornbill & Tiger",
    areaKm2: 1198.45, coreKm2: 683.45, notifiedYear: "1999", isFirst9: false, isNewRecent: false, district: "Pakke-Kessang",
    coords: [92.92, 27.08], localImg: "assets/images/reserves/TR_PAKKE.webp",
    fact: "Famed for the community-led Hornbill Nest Adoption Programme (with Nyishi tribe) and the Pakke Declaration (2047 Climate Resilient Arunachal).",
    upscNote: "Contiguous with Nameri TR (Assam). Winner of India Biodiversity Award (2016) for conservation of threatened hornbill species."
  },
  {
    id: "TR_KAMLANG", ntcaNo: 48, name: "Kamlang Tiger Reserve", stateId: "AR", state: "Arunachal Pradesh", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Kamlang & Lohit (Brahmaputra)", species: "Bengal Tiger & Hoolock Gibbon",
    areaKm2: 783.00, coreKm2: 671.00, notifiedYear: "2016", isFirst9: false, isNewRecent: false, district: "Lohit",
    coords: [96.44, 27.72], localImg: "assets/images/reserves/TR_KAMLANG.webp",
    fact: "India's 50th Tiger Reserve; nestled in the Mishmi Hills around sacred Glow Lake, bordering Namdapha to its south and Myanmar to its east.",
    upscNote: "Inhabited by Mishmi, Digaro & Mizo tribes; hosts all 4 big cat species like neighbouring Namdapha."
  },
  {
    id: "TR_DAMPA", ntcaNo: 49, name: "Dampa Tiger Reserve", stateId: "MZ", state: "Mizoram", region: "North-Eastern",
    category: "Himalayan, Terai & NE", riverBasin: "Khawthlangtuipui / Teirei", species: "Clouded Leopard & Hoolock Gibbon",
    areaKm2: 988.00, coreKm2: 500.00, notifiedYear: "1994", isFirst9: false, isNewRecent: false, district: "Mamit (Lushai Hills)",
    coords: [92.41, 23.62], localImg: "assets/images/reserves/TR_DAMPA.webp",
    fact: "Mizoram's largest wildlife sanctuary and ONLY tiger reserve (UPSC 2014 PYQ!); holds world's highest Clouded Leopard density.",
    upscNote: "Borders Bangladesh's Chittagong Hill Tracts and Tripura; tropical evergreen hill forest flagged for tiger recovery."
  },

  // --- EASTERN & COASTAL (OD) ---
  {
    id: "TR_SATKOSIA", ntcaNo: 50, name: "Satkosia Tiger Reserve", stateId: "OD", state: "Odisha", region: "Eastern",
    category: "Eastern & Coastal", riverBasin: "Mahanadi Gorge", species: "Gharial, Mugger & Tiger",
    areaKm2: 963.87, coreKm2: 523.61, notifiedYear: "2007", isFirst9: false, isNewRecent: false, district: "Angul, Cuttack, Nayagarh & Boudh",
    coords: [84.78, 20.58], localImg: "assets/images/reserves/TR_SATKOSIA.webp",
    fact: "Centered on the breathtaking 22-km-long Satkosia Gorge (now a Ramsar site!) where the Mahanadi cuts straight through the Eastern Ghats.",
    upscNote: "Site of India's first interstate tiger translocation attempt (from Kanha/Bandhavgarh, 2018) and Gharial breeding center at Tikarpada."
  }
];

const RESERVES_PRELIMS_QS = [
  { id: "TRQ_1", stateId: "AP", question: "As of 2026, how many officially notified Tiger Reserves does India have under NTCA, and which state has the highest count?", options: ["58 reserves; Madhya Pradesh (9)", "55 reserves; Maharashtra (6)", "58 reserves; Karnataka (9)", "54 reserves; Madhya Pradesh (7)"], answer: "58 reserves; Madhya Pradesh (9)", explanation: "Per NTCA (2025–26), India has 58 Tiger Reserves across 18 states (~84,487.83 km² / 2.56% of India). Madhya Pradesh leads with 9, followed by Maharashtra (6), and Karnataka/Rajasthan/TN (5 each)." },
  { id: "TRQ_2", stateId: "MP", question: "Which reserve was notified in March 2025 as India's 58th and newest Tiger Reserve?", options: ["Ratapani (MP)", "Madhav (MP)", "Guru Ghasidas–Tamor Pingla (CG)", "Dholpur–Karauli (RJ)"], answer: "Madhav (MP)", explanation: "Madhav Tiger Reserve in Shivpuri, Madhya Pradesh (containing Sakhya Sagar Ramsar lake) became India's 58th TR in March 2025 — wholly inside MP (not shared with Rajasthan)." },
  { id: "TRQ_3", stateId: "AP", question: "UPSC Prelims 2020 PYQ: Among the following Tiger Reserves, which one has the largest area under 'Critical Tiger Habitat' (Core Area)?", options: ["Jim Corbett", "Ranthambore", "Nagarjunsagar–Srisailam", "Sundarbans"], answer: "Nagarjunsagar–Srisailam", explanation: "Nagarjunsagar–Srisailam TR (AP) is largest by BOTH total area (3,296.31 km²) and Critical Tiger Habitat/core (2,595.72 km²)." },
  { id: "TRQ_4", stateId: "KA", question: "UPSC Prelims 2020 PYQ: Which of the following Protected Areas are located in the Cauvery basin? 1. Nagarhole 2. Papikonda 3. Sathyamangalam 4. Wayanad", options: ["1 and 2 only", "3 and 4 only", "1, 3 and 4 only", "1, 2, 3 and 4"], answer: "1, 3 and 4 only", explanation: "Nagarhole, Sathyamangalam, and Wayanad drain into the Cauvery basin; Papikonda National Park lies in the Godavari basin (AP)." },
  { id: "TRQ_5", stateId: "OD", question: "UPSC Prelims 2012 PYQ: Which of the following are officially declared Tiger Reserves? 1. Bandipur 2. Bhitarkanika 3. Manas 4. Sundarbans", options: ["1 and 2 only", "1, 3 and 4 only", "2, 3 and 4 only", "1, 2, 3 and 4"], answer: "1, 3 and 4 only", explanation: "Classic UPSC trap! Bhitarkanika (Odisha), Gir (Gujarat), Dachigam (J&K), Hemis (Ladakh), and Keibul Lamjao (Manipur) are National Parks — NOT Tiger Reserves!" },
  { id: "TRQ_6", stateId: "MP", question: "Under which Section of the Wildlife (Protection) Act, 1972 does a State Government notify a Tiger Reserve on NTCA's recommendation?", options: ["Section 18", "Section 35", "Section 38V", "Section 49B"], answer: "Section 38V", explanation: "State Governments notify Tiger Reserves under Section 38V of the WPA, 1972 on the advice of the statutory National Tiger Conservation Authority (NTCA, created via the 2006 Amendment)." },
  { id: "TRQ_7", stateId: "AS", question: "Per current NTCA tables, which reserves hold the SMALLEST total area and SMALLEST core area respectively?", options: ["Bor & Bor", "Nameri & Orang", "Pilibhit & Rajaji", "Orang & Nameri"], answer: "Nameri & Orang", explanation: "Nameri TR (Assam, 464.00 km²) is smallest by total notified area; Orang TR (Assam, 79.28 km²) has the smallest core/Critical Tiger Habitat. Bor's core is 138.12 km² (total 816.27 km²)." },
  { id: "TRQ_8", stateId: "CG", question: "Which reserve notified in November 2024 became India's 56th AND 3rd largest Tiger Reserve by total area (~2,829 km²)?", options: ["Veerangana Durgavati (MP)", "Ratapani (MP)", "Guru Ghasidas–Tamor Pingla (CG)", "Ranipur (UP)"], answer: "Guru Ghasidas–Tamor Pingla (CG)", explanation: "After Nagarjunsagar–Srisailam (3,296 km²) and Manas (2,837 km²), Guru Ghasidas–Tamor Pingla (2,829.39 km², CG) is 3rd largest." },
  { id: "TRQ_9", stateId: "AR", question: "Which Indian Tiger Reserve is famous for spanning tropical to arctic altitudes and harboring ALL FOUR big cat species?", options: ["Manas (AS)", "Namdapha (AR)", "Buxa (WB)", "Dampa (MZ)"], answer: "Namdapha (AR)", explanation: "Namdapha (Changlang, Arunachal Pradesh) ranges from 200 m to 4,571 m and houses Tiger, Leopard, Snow Leopard, and Clouded Leopard." },
  { id: "TRQ_10", stateId: "MP", question: "Which of the following was NOT among the original 9 Tiger Reserves launched under Project Tiger on 1 April 1973?", options: ["Melghat (MH)", "Palamau (JH)", "Nagarjunsagar–Srisailam (AP)", "Similipal (OD)"], answer: "Nagarjunsagar–Srisailam (AP)", explanation: "The original 9 (1973) were Bandipur, Corbett, Kanha, Manas, Melghat, Palamau, Ranthambore, Similipal, and Sundarbans. NSTR joined in 1982–83." },
  { id: "TRQ_11", stateId: "MP", question: "Which Tiger Reserve encloses the UNESCO World Heritage Bhimbetka Rock Shelters right beside Bhopal?", options: ["Satpura", "Ratapani", "Panna", "Bandhavgarh"], answer: "Ratapani", explanation: "Ratapani (57th TR, Raisen–Sehore, notified Dec 2024) contains the prehistoric Bhimbetka Rock Shelters." },
  { id: "TRQ_12", stateId: "UK", question: "The term 'M-STrIPES' (UPSC Prelims 2017) is associated with which conservation initiative?", options: ["Coral reef monitoring", "Maintenance & patrolling of Tiger Reserves", "Marine Turtle tracking", "Project Cheetah radio-collaring"], answer: "Maintenance & patrolling of Tiger Reserves", explanation: "M-STrIPES (Monitoring System for Tigers – Intensive Protection and Ecological Status) is NTCA's GIS/Android patrolling and monitoring system." },
  { id: "TRQ_13", stateId: "MP", question: "Which reserve serves as the green dispersal corridor for tigers affected by the Ken–Betwa River Interlinking Project impacting Panna TR?", options: ["Madhav TR", "Veerangana Durgavati TR", "Sanjay–Dubri TR", "Kanha TR"], answer: "Veerangana Durgavati TR", explanation: "Veerangana Durgavati TR (54th TR, 2023, Nauradehi + Durgavati) is MP's largest reserve by area (2,339 km²), created partly to offset Panna submergence." },
  { id: "TRQ_14", stateId: "OD", question: "Which Tiger Reserve is the world's only known wild stronghold of rare pseudo-melanistic (black) Bengal tigers?", options: ["Satkosia (OD)", "Similipal (OD)", "Kaziranga (AS)", "Kali (KA)"], answer: "Similipal (OD)", explanation: "Similipal (Mayurbhanj, Odisha) harbors pseudo-melanistic tigers caused by a rare genetic mutation (Taqpep) amplified in a small isolated gene pool." },
  { id: "TRQ_15", stateId: "UK", question: "According to the All India Tiger Estimation (AITE) 2022, what was India's estimated tiger population and top tiger state?", options: ["2,967; Karnataka", "3,682; Madhya Pradesh (785)", "3,167; Uttarakhand (560)", "3,925; Maharashtra (444)"], answer: "3,682; Madhya Pradesh (785)", explanation: "AITE 2022 estimated 3,682 tigers (range 3,167–3,925). Top states: MP (785), Karnataka (563), Uttarakhand (560), Maharashtra (444). Top reserve: Corbett (260)." },
  { id: "TRQ_16", stateId: "RJ", question: "Which Rajasthan reserve was the world's FIRST site to successfully reintroduce tigers (from Ranthambore, 2008) after local extinction?", options: ["Mukundara Hills", "Sariska", "Ramgarh Vishdhari", "Dholpur–Karauli"], answer: "Sariska", explanation: "Sariska TR (Alwar, Aravalli Hills) achieved the world's first successful tiger relocation in 2008." },
  { id: "TRQ_17", stateId: "UP", question: "Which two Indian Tiger Reserves have won the global TX2 Award for doubling their wild tiger populations?", options: ["Corbett & Kanha", "Pilibhit (UP) & Sathyamangalam (TN)", "Bandipur & Mudumalai", "Kaziranga & Manas"], answer: "Pilibhit (UP) & Sathyamangalam (TN)", explanation: "Pilibhit won TX2 in 2020 (25→65 tigers) and Sathyamangalam (TN) won TX2 in 2022." },
  { id: "TRQ_18", stateId: "MZ", question: "UPSC Prelims 2014 PYQ: Consider the pairs: 1. Dampa Tiger Reserve: Mizoram 2. Gumti WLS: Sikkim 3. Saramati Peak: Nagaland. Which are correctly matched?", options: ["1 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], answer: "1 and 3 only", explanation: "Dampa is Mizoram's sole Tiger Reserve and Saramati is Nagaland's highest peak; Gumti WLS is in Tripura (not Sikkim)." }
];
