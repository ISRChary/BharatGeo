// =========================================================================
// DISTRICTS OF INDIA — REGIONAL GROUPINGS, UPSC FACTS & PRELIMS MCQs
// Offline Vector Boundaries: 36 States & UTs • 723 Mapped District Polygons
// (Base TopoJSON polygons reflect 2011 Census / 2019–2020 state maps; UPSC
//  pointers highlight key reorganizations & geographic superlatives.)
// =========================================================================

const DISTRICT_REGIONS = [
  {
    id: "north",
    label: "North India",
    shortLabel: "North",
    icon: "🧭",
    stateIds: ["JK", "LA", "HP", "PB", "CH", "UK", "HR", "DL", "UP"],
    desc: "J&K, Ladakh, HP, Punjab, Chandigarh, Uttarakhand, Haryana, Delhi & UP"
  },
  {
    id: "south",
    label: "South India",
    shortLabel: "South",
    icon: "🌴",
    stateIds: ["TS", "AP", "KA", "KL", "TN", "PY", "LD", "AN"],
    desc: "Telangana, AP, Karnataka, Kerala, TN, Puducherry, Lakshadweep & A&N"
  },
  {
    id: "north_east",
    label: "North-East India",
    shortLabel: "North-East",
    icon: "🏔️",
    stateIds: ["SK", "AR", "AS", "NL", "MN", "MZ", "TR", "ML"],
    desc: "Sikkim & the Seven Sisters (AR, AS, NL, MN, MZ, TR, ML)"
  },
  {
    id: "west",
    label: "West India",
    shortLabel: "West",
    icon: "🏜️",
    stateIds: ["RJ", "GJ", "DD", "MH", "GA"],
    desc: "Rajasthan, Gujarat, DNH & DD, Maharashtra & Goa"
  },
  {
    id: "east",
    label: "East India",
    shortLabel: "East",
    icon: "🌅",
    stateIds: ["BR", "WB", "JH", "OD"],
    desc: "Bihar, West Bengal, Jharkhand & Odisha"
  },
  {
    id: "central",
    label: "Central India",
    shortLabel: "Central",
    icon: "🌳",
    stateIds: ["MP", "CG"],
    desc: "Madhya Pradesh & Chhattisgarh"
  }
];

const DISTRICT_MAPPED_COUNTS = {
  JK: 22, LA: 2, HP: 12, PB: 22, CH: 1, UK: 13, HR: 22, DL: 1, UP: 75,
  RJ: 33, GJ: 33, DD: 3, MH: 35, GA: 2,
  BR: 38, WB: 23, JH: 24, OD: 30,
  SK: 4, AR: 25, AS: 33, NL: 11, MN: 16, MZ: 10, TR: 8, ML: 11,
  MP: 52, CG: 27,
  TS: 33, AP: 13, KA: 30, KL: 14, TN: 37, PY: 4, LD: 1, AN: 3
};

const DISTRICT_TOTAL_MAPPED = Object.values(DISTRICT_MAPPED_COUNTS).reduce((a, b) => a + b, 0);

const DISTRICT_STATE_NOTES = {
  JK: {
    highlight: "Kashmir Valley & Jammu divisions; 22 mapped districts (incl. PoK units).",
    upscNote: "Kisthwar, Doda & Ramban lie in the Chenab Valley; Bandipora houses Wular Lake; Pulwama & Anantnag are major saffron (GI) belts."
  },
  LA: {
    highlight: "Leh & Kargil on map (5 new districts announced in Aug 2024).",
    upscNote: "Zanskar, Drass, Sham, Nubra & Changthang were announced as 5 new districts by MHA in August 2024, taking planned total to 7. Leh is India's second-largest district by area."
  },
  HP: {
    highlight: "12 districts spanning Shivaliks to Trans-Himalayan Spiti.",
    upscNote: "Lahaul and Spiti is HP's largest district by area and home to Pin Valley NP; Kinnaur contains Shipki La where the Sutlej enters India."
  },
  PB: {
    highlight: "22 mapped districts (Malerkotla carved out of Sangrur in 2021 as 23rd).",
    upscNote: "Tarn Taran & Ferozepur sit near Harike Wetland (confluence of Beas & Sutlej); Rupnagar lies along the Shivalik foothills and Sutlej."
  },
  CH: {
    highlight: "Single-district Union Territory planned by Le Corbusier.",
    upscNote: "Bordered by Mohali (Punjab) and Panchkula (Haryana); Sukhna Wetland was designated a Ramsar Site in October 2026."
  },
  UK: {
    highlight: "13 districts divided into Garhwal (7) and Kumaon (6) divisions.",
    upscNote: "Chamoli houses Nanda Devi NP & Valley of Flowers; Uttarkashi holds Gangotri & Yamunotri; Pithoragarh borders both China (Tibet) and Nepal (Kalapani sector)."
  },
  HR: {
    highlight: "22 districts surrounding Delhi NCR on three sides.",
    upscNote: "Gurugram hosts Sultanpur NP (Ramsar); Jhajjar hosts Bhindawas Wildlife Sanctuary (Ramsar); Panchkula touches HP & Chandigarh."
  },
  DL: {
    highlight: "Single merged NCT boundary in map (11 revenue districts officially).",
    upscNote: "New Delhi, Central, North, South, East, West, North-East, North-West, South-East, South-West & Shahdara form the 11 administrative districts of NCT Delhi."
  },
  UP: {
    highlight: "75 districts — highest number of districts of any Indian state.",
    upscNote: "Sonbhadra is the ONLY Indian district bordering 4 states (MP, CG, JH, BR). Lakhimpur Kheri is UP's largest district (Dudhwa NP). IST 82°30'E passes near Mirzapur/Prayagraj."
  },
  RJ: {
    highlight: "33 mapped districts (major reorganizations occurred in 2023–2024).",
    upscNote: "Jaisalmer is India's 3rd-largest district by area (Desert NP); Tropic of Cancer passes through Banswara & Dungarpur; Ganganagar sits at the Indo-Pak border."
  },
  GJ: {
    highlight: "33 districts spanning Kutch, Saurashtra & Mainland Gujarat.",
    upscNote: "Kutch (Kachchh) is India's LARGEST district by area (~45,674 km²) and contains Dholavira (UNESCO) & Guhar Moti (westernmost point). Gir Somnath hosts Asiatic lions."
  },
  DD: {
    highlight: "3 districts: Daman, Diu & Dadra and Nagar Haveli (merged UT, 2020).",
    upscNote: "Two separate UTs merged on 26 Jan 2020 into one UT with 3 districts; Diu is an island off the southern coast of Gujarat's Gir Somnath."
  },
  MH: {
    highlight: "35 mapped districts (Palghar carved from Thane in 2014 as 36th).",
    upscNote: "Buldhana hosts Lonar Lake (basaltic impact crater & Ramsar site). Gadchiroli is heavily forested bordering CG & TS. Ahmednagar is Maharashtra's largest district by area."
  },
  GA: {
    highlight: "2 districts: North Goa (Panaji) and South Goa (Margao).",
    upscNote: "Smallest state by area; South Goa contains Netravali & Cotigao sanctuaries and Nanda Lake (Goa's first Ramsar site)."
  },
  BR: {
    highlight: "38 districts divided north and south by the Ganga River.",
    upscNote: "West Champaran (Valmiki TR) borders Nepal and is Bihar's largest district; Kishanganj sits near the Siliguri Corridor and receives Bihar's highest rainfall."
  },
  WB: {
    highlight: "23 districts from Darjeeling Himalayas to Sundarbans Delta.",
    upscNote: "South 24 Parganas contains the Sundarbans Biosphere Reserve. Darjeeling, Kalimpong & Jalpaiguri anchor the strategic Siliguri Corridor (Chicken's Neck)."
  },
  JH: {
    highlight: "24 districts across the mineral-rich Chota Nagpur Plateau.",
    upscNote: "Ranchi sits directly on the Tropic of Cancer. East Singhbhum contains Jaduguda uranium mine; Latehar hosts Betla NP / Palamau Tiger Reserve."
  },
  OD: {
    highlight: "30 districts spanning Eastern Ghats, plateaus & coastal plains.",
    upscNote: "Kendrapara contains Bhitarkanika mangroves & Gahirmatha (Olive Ridley rookery); Mayurbhanj holds Similipal BR; Koraput & Malkangiri have major PVTG concentrations."
  },
  SK: {
    highlight: "4 mapped districts (Pakyong & Soreng added later, making 6 official).",
    upscNote: "North Sikkim (Mangan) borders China and houses Kangchenjunga NP (India's only Mixed UNESCO site) & Gurudongmar Lake; East Sikkim holds Nathu La & Jelep La."
  },
  AR: {
    highlight: "25 mapped districts across Eastern Himalayas & Patkai ranges.",
    upscNote: "Anjaw contains Kibithu & Dong (India's easternmost inhabited point). Tawang houses the famous monastery & Bum La; Changlang contains Namdapha NP."
  },
  AS: {
    highlight: "33 mapped districts along the Brahmaputra & Barak Valleys.",
    upscNote: "Majuli (formed 2016) is India's first island district & world's largest inhabited river island. Golaghat/Nagaon host Kaziranga; Dhubri borders Bangladesh."
  },
  NL: {
    highlight: "11 mapped districts (newer districts incl. Niuland, Tseminyu, Chumoukedima added later).",
    upscNote: "Kiphire holds Mount Saramati (Nagaland's highest peak); Mon is famous for the Konyak tribe and borders Myanmar."
  },
  MN: {
    highlight: "16 districts (7 created in Dec 2016 from earlier 9).",
    upscNote: "Bishnupur houses Loktak Lake & Keibul Lamjao (world's only floating NP); Ukhrul is known for the Shirui Lily; Churachandpur & Kangpokpi border hills."
  },
  MZ: {
    highlight: "10 mapped districts (11 official districts).",
    upscNote: "Lawngtlai contains Phawngpui (Blue Mountain, highest peak in Mizoram). Champhai borders Myanmar; Aizawl & Serchhip lie near the Tropic of Cancer."
  },
  TR: {
    highlight: "8 districts surrounded on 3 sides by Bangladesh.",
    upscNote: "Dhalai is Tripura's largest district by area; Gomati contains Udaipur (crossed by Tropic of Cancer) and Neermahal/Rudrasagar Lake (Ramsar)."
  },
  ML: {
    highlight: "11 mapped districts across Garo, Khasi & Jaintia Hills.",
    upscNote: "East Khasi Hills contains BOTH Shillong and Mawsynram/Cherrapunji (world's wettest places); South Garo Hills holds Balpakram NP."
  },
  MP: {
    highlight: "52 mapped districts (Mauganj, Pandhurna & Maihar added later → 55 official).",
    upscNote: "Sheopur houses Kuno NP (Project Cheetah). Singrauli is MP's easternmost district crossed by IST 82°30'E. Tropic of Cancer crosses 14 MP districts."
  },
  CG: {
    highlight: "27 mapped districts (new districts added later → 33 official).",
    upscNote: "Koriya & Surajpur lie right where the Tropic of Cancer and IST 82°30'E intersect (classic UPSC PYQ!). Bastar & Dantewada sit in Dandakaranya plateau."
  },
  TS: {
    highlight: "33 districts (reorganized from 10 in 2016; Mulugu & Narayanpet added 2019).",
    upscNote: "Mulugu contains Ramappa (Kakatiya Rudreshwara) Temple (UNESCO). Bhadradri Kothagudem borders CG & AP. Warangal Rural/Urban were later renamed Warangal & Hanumakonda."
  },
  AP: {
    highlight: "13 pre-2022 districts on base map (reorganized into 26 districts in April 2022).",
    upscNote: "Visakhapatnam & East Godavari flank the Eastern Ghats/Godavari delta; Kakinada lies near IST 82°30'E; Chittoor/Tirupati host Seshachalam Biosphere Reserve."
  },
  KA: {
    highlight: "30 mapped districts (Vijayanagara carved from Ballari in 2021 as 31st).",
    upscNote: "Kodagu (Coorg) is the origin of the Kaveri (Talakaveri); Ballari/Vijayanagara hosts Hampi (UNESCO); Chamarajanagar contains Bandipur & BRT Tiger Reserves."
  },
  KL: {
    highlight: "14 districts from Kasaragod (north) to Thiruvananthapuram (south).",
    upscNote: "Idukki hosts Anamudi (2,695 m, highest Peninsular peak) & Periyar TR; Wayanad forms part of Nilgiri BR; Palakkad contains the Palghat Gap & Silent Valley NP."
  },
  TN: {
    highlight: "37 mapped districts (Mayiladuthurai carved from Nagapattinam in 2020 as 38th).",
    upscNote: "Kanyakumari is mainland India's southernmost tip. Nilgiris hosts the tri-junction of TN, KL & KA (Western & Eastern Ghats meet here). Ramanathapuram holds Palk Strait/Gulf of Mannar."
  },
  PY: {
    highlight: "4 enclave districts spread across 3 different Indian states.",
    upscNote: "Mahe (Kerala, ~9 km²) is India's SMALLEST district by area! Yanam sits in AP (Godavari delta); Karaikal & Puducherry sit on the Tamil Nadu coast."
  },
  LD: {
    highlight: "Single-district Union Territory of 36 coral atolls.",
    upscNote: "India's smallest UT (32 km²); 8° Channel separates Minicoy from Maldives; 9° Channel separates Minicoy from the main Lakshadweep archipelago."
  },
  AN: {
    highlight: "3 districts: North & Middle Andaman, South Andaman, and Nicobars.",
    upscNote: "South Andaman hosts capital Sri Vijaya Puram (renamed from Port Blair, Sep 2024). Nicobars district holds Indira Point (India's southernmost point, 6°45'N) & Great Nicobar BR."
  }
};

const DISTRICTS_NOTABLE_FACTS = {
  "kutch": "India's LARGEST district by area (~45,674 km²). Houses Dholavira (UNESCO IVC site), Great & Little Rann of Kutch, and Guhar Moti (westernmost point of India).",
  "mahe": "India's SMALLEST district by area (~9 km²). A former French enclave administratively part of Puducherry UT, geographically surrounded by Kerala.",
  "sonbhadra": "ONLY Indian district bordering 4 states: Madhya Pradesh, Chhattisgarh, Jharkhand, and Bihar. Major power & mineral belt (Rihand Dam).",
  "leh": "India's 2nd-largest district by area (~45,110 km² administered). Trans-Himalayan cold desert; Pangong Tso, Siachen, and Khardung La lie here.",
  "kargil": "Western Ladakh district flanking the LoC; home to Drass (one of the coldest inhabited places on Earth) and Zanskar Valley.",
  "koriya": "Classic UPSC PYQ: The Tropic of Cancer (23°30'N) and IST 82°30'E meridian intersect in northern Chhattisgarh (Koriya / Surajpur region).",
  "surajpur": "Northern Chhattisgarh district along the intersection zone of the Tropic of Cancer (23°30'N) and IST 82°30'E.",
  "singrauli": "Easternmost district of Madhya Pradesh — the ONLY district of MP crossed by the Indian Standard Time meridian (82°30'E); major coal & power hub.",
  "banswara": "Southern Rajasthan district crossed by the Tropic of Cancer (23°30'N); known as the 'City of Hundred Islands' along the Mahi River.",
  "dungarpur": "Southern Rajasthan district near the Tropic of Cancer; forms part of the Vagad region with Banswara.",
  "jaisalmer": "India's 3rd-largest district by area; heart of the Thar Desert hosting Desert National Park (Great Indian Bustard habitat).",
  "majuli": "India's first island district (formed 2016 in Assam) — the world's largest inhabited river island on the Brahmaputra, famed for Neo-Vaishnavite Satras.",
  "anjaw": "Easternmost district of India in Arunachal Pradesh; Kibithu and Dong receive India's earliest sunrise.",
  "tawang": "North-western Arunachal Pradesh bordering China & Bhutan; hosts Tawang Monastery (India's largest) and Bum La Pass.",
  "darjeeling": "Himalayan district in West Bengal bordering Nepal, Sikkim & Bhutan; forms the northern gateway to the strategic Siliguri Corridor.",
  "south 24 parganas": "Contains the Indian Sundarbans — the world's largest mangrove forest, a UNESCO World Heritage Site, Biosphere Reserve & Ramsar Wetland.",
  "sheopur": "Madhya Pradesh district housing Kuno National Park, the primary release site for Project Cheetah.",
  "buldhana": "Maharashtra district housing Lonar Lake — a saline soda lake formed by a meteor impact in Deccan basalt (Ramsar Site).",
  "mulugu": "Telangana district (formed 2019) home to the UNESCO World Heritage Kakatiya Rudreshwara (Ramappa) Temple.",
  "idukki": "Kerala district housing Anamudi (2,695 m, highest peak in Peninsular India), Periyar Tiger Reserve, and Munnar.",
  "wayanad": "Kerala district in the Western Ghats forming a vital corridor of the Nilgiri Biosphere Reserve linking KA, KL & TN.",
  "palakkad": "Contains the Palghat Gap (major mountain pass in Western Ghats) and Silent Valley National Park.",
  "nilgiris": "Tamil Nadu district where the Western Ghats and Eastern Ghats converge; tri-junction of TN, KL & KA.",
  "kanyakumari": "Southernmost mainland district of India — meeting point of the Arabian Sea, Bay of Bengal, and Indian Ocean.",
  "ramanathapuram": "Tamil Nadu coastal district containing Rameswaram (Pamban Island) and parts of the Gulf of Mannar Marine National Park.",
  "nicobars": "Southernmost district of India; houses Indira Point (Pygmalion Point, 6°45'N) and the Great Nicobar Biosphere Reserve.",
  "south andaman": "Houses Sri Vijaya Puram (renamed from Port Blair in Sep 2024), capital of Andaman & Nicobar Islands.",
  "kendrapara": "Odisha coastal district hosting Bhitarkanika National Park (saltwater crocodiles) and Gahirmatha Olive Ridley turtle rookery.",
  "golaghat": "Upper Assam district housing the core of Kaziranga National Park & Tiger Reserve (one-horned rhinoceros).",
  "pithoragarh": "Uttarakhand district bordering BOTH China (Tibet) and Nepal; encompasses the Lipulekh / Kalapani tri-junction sector.",
  "chamoli": "Uttarakhand district containing Nanda Devi National Park, Valley of Flowers (UNESCO), and the Alaknanda river system.",
  "ranchi": "Capital district of Jharkhand crossed directly by the Tropic of Cancer (near Kanke / Ormanjhi).",
  "bishnupur": "Manipur district home to Loktak Lake (Montreux Record Ramsar site) and Keibul Lamjao, the world's only floating national park.",
  "east khasi hills": "Meghalaya district housing Shillong as well as Mawsynram and Cherrapunji — the wettest inhabited places on Earth."
};

const DISTRICTS_PRELIMS_QS = [
  {
    id: "DISTQ_1",
    stateId: "UP",
    districtName: "Sonbhadra",
    region: "North India",
    question: "Which is the ONLY district in India that shares a land border with four different Indian states?",
    options: ["Sonbhadra (UP)", "Bastar (CG)", "Singrauli (MP)", "Nandurbar (MH)"],
    answer: "Sonbhadra (UP)",
    explanation: "Sonbhadra in south-eastern Uttar Pradesh touches Madhya Pradesh, Chhattisgarh, Jharkhand, and Bihar."
  },
  {
    id: "DISTQ_2",
    stateId: "GJ",
    districtName: "Kutch",
    region: "West India",
    question: "Which is the largest district of India by geographical area?",
    options: ["Leh (Ladakh)", "Jaisalmer (Rajasthan)", "Kutch (Gujarat)", "Bikaner (Rajasthan)"],
    answer: "Kutch (Gujarat)",
    explanation: "Kutch (~45,674 km²) edges out Leh (~45,110 km² administered) and Jaisalmer (~38,401 km²) as India's largest district."
  },
  {
    id: "DISTQ_3",
    stateId: "PY",
    districtName: "Mahe",
    region: "South India",
    question: "Which is the smallest district of India by geographical area?",
    options: ["Central Delhi", "Mahe (Puducherry)", "Yanam (Puducherry)", "Diu (DNH & DD)"],
    answer: "Mahe (Puducherry)",
    explanation: "Mahe (~9 km²), an enclave of Puducherry UT located inside Kerala, is India's smallest district by area."
  },
  {
    id: "DISTQ_4",
    stateId: "CG",
    districtName: "Koriya",
    region: "Central India",
    question: "The Tropic of Cancer (23°30'N) and the IST meridian (82°30'E) intersect in which district belt?",
    options: ["Banswara (Rajasthan)", "Singrauli (MP)", "Koriya / Surajpur (CG)", "Ranchi (Jharkhand)"],
    answer: "Koriya / Surajpur (CG)",
    explanation: "They intersect in northern Chhattisgarh (Koriya / Surajpur district), while IST passes through Singrauli in MP."
  },
  {
    id: "DISTQ_5",
    stateId: "AS",
    districtName: "Majuli",
    region: "North-East India",
    question: "Which district of Assam became India's first river-island district in 2016?",
    options: ["Dhubri", "Majuli", "Goalpara", "Dibrugarh"],
    answer: "Majuli",
    explanation: "Majuli on the Brahmaputra River is India's first island district and the world's largest inhabited river island."
  },
  {
    id: "DISTQ_6",
    stateId: "AR",
    districtName: "Anjaw",
    region: "North-East India",
    question: "Kibithu and Dong, among the easternmost inhabited points of India, lie in which district of Arunachal Pradesh?",
    options: ["Tawang", "Changlang", "Anjaw", "Tirap"],
    answer: "Anjaw",
    explanation: "Anjaw district lies in far-eastern Arunachal Pradesh along the Lohit River Valley near the India–China–Myanmar tri-junction."
  },
  {
    id: "DISTQ_7",
    stateId: "LA",
    districtName: "Leh",
    region: "North India",
    question: "In August 2024, how many NEW districts were announced for the Union Territory of Ladakh (in addition to Leh & Kargil)?",
    options: ["3", "4", "5", "6"],
    answer: "5",
    explanation: "Five new districts — Zanskar, Drass, Sham, Nubra, and Changthang — were announced to improve governance across Ladakh."
  },
  {
    id: "DISTQ_8",
    stateId: "MP",
    districtName: "Sheopur",
    region: "Central India",
    question: "Kuno National Park, the primary site for India's Cheetah reintroduction project, is situated in which district?",
    options: ["Panna", "Sheopur", "Mandla", "Umaria"],
    answer: "Sheopur",
    explanation: "Kuno National Park lies in Sheopur district (with a portion extending into Morena) in north-western Madhya Pradesh."
  },
  {
    id: "DISTQ_9",
    stateId: "MH",
    districtName: "Buldhana",
    region: "West India",
    question: "Lonar Lake, a unique basaltic meteorite impact crater and Ramsar wetland, is located in which district?",
    options: ["Satara", "Buldhana", "Nagpur", "Gadchiroli"],
    answer: "Buldhana",
    explanation: "Lonar Lake lies in Buldhana district in the Vidarbha region of Maharashtra."
  },
  {
    id: "DISTQ_10",
    stateId: "MN",
    districtName: "Bishnupur",
    region: "North-East India",
    question: "Loktak Lake and Keibul Lamjao National Park are located primarily in which district of Manipur?",
    options: ["Ukhrul", "Bishnupur", "Tamenglong", "Chandel"],
    answer: "Bishnupur",
    explanation: "Loktak Lake, famed for its floating phumdis and Sangai deer, lies largely in Bishnupur district."
  },
  {
    id: "DISTQ_11",
    stateId: "KL",
    districtName: "Idukki",
    region: "South India",
    question: "Anamudi (2,695 m), the highest peak in Peninsular India, is located in which district?",
    options: ["Wayanad", "Nilgiris", "Idukki", "Palakkad"],
    answer: "Idukki",
    explanation: "Anamudi stands inside Eravikulam National Park in Kerala's Idukki district."
  },
  {
    id: "DISTQ_12",
    stateId: "TN",
    districtName: "Nilgiris",
    region: "South India",
    question: "At which district region do the Western Ghats and Eastern Ghats converge across TN, KL & KA?",
    options: ["Kanyakumari", "Nilgiris", "Thanjavur", "Kasaragod"],
    answer: "Nilgiris",
    explanation: "The Nilgiris hill complex forms the knot where the Western and Eastern Ghats meet and anchors the Nilgiri Biosphere Reserve."
  },
  {
    id: "DISTQ_13",
    stateId: "AN",
    districtName: "Nicobars",
    region: "South India",
    question: "Indira Point (6°45'N), India's southernmost point, falls under which district?",
    options: ["South Andaman", "North and Middle Andaman", "Nicobars", "Kanyakumari"],
    answer: "Nicobars",
    explanation: "Indira Point is located on Great Nicobar Island within the Nicobars district of Andaman & Nicobar Islands UT."
  },
  {
    id: "DISTQ_14",
    stateId: "UK",
    districtName: "Pithoragarh",
    region: "North India",
    question: "Which Uttarakhand district borders BOTH China (Tibet) and Nepal?",
    options: ["Chamoli", "Uttarkashi", "Pithoragarh", "Almora"],
    answer: "Pithoragarh",
    explanation: "Pithoragarh in eastern Kumaon borders Tibet (China) to the north and Nepal to the east, encompassing the Lipulekh Pass region."
  },
  {
    id: "DISTQ_15",
    stateId: "TS",
    districtName: "Mulugu",
    region: "South India",
    question: "The UNESCO World Heritage Ramappa (Kakatiya Rudreshwara) Temple is located in which Telangana district?",
    options: ["Adilabad", "Mulugu", "Nalgonda", "Khammam"],
    answer: "Mulugu",
    explanation: "Ramappa Temple is in Palampet, Mulugu district (carved out in 2019 in north-eastern Telangana)."
  },
  {
    id: "DISTQ_16",
    stateId: "OD",
    districtName: "Kendrapara",
    region: "East India",
    question: "Bhitarkanika National Park and the Gahirmatha Olive Ridley turtle rookery are located in which Odisha district?",
    options: ["Puri", "Kendrapara", "Ganjam", "Koraput"],
    answer: "Kendrapara",
    explanation: "Kendrapara district on the Odisha coast houses the Brahmani–Baitarani mangrove delta of Bhitarkanika and Gahirmatha beach."
  }
];

function getDistrictRegionById(regionId) {
  return DISTRICT_REGIONS.find((r) => r.id === regionId) || null;
}

function getDistrictStateNotableFact(distName, stateId) {
  if (!distName) return "";
  const key = String(distName).trim().toLowerCase();
  if (stateId && typeof DISTRICT_FACTS_BY_STATE !== "undefined" && DISTRICT_FACTS_BY_STATE[stateId] && DISTRICT_FACTS_BY_STATE[stateId][key]) {
    return DISTRICT_FACTS_BY_STATE[stateId][key];
  }
  if (DISTRICTS_NOTABLE_FACTS[key]) return DISTRICTS_NOTABLE_FACTS[key];
  return "";
}
