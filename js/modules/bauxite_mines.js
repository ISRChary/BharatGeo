// =========================================================================
// BAUXITE & COPPER MINES OF INDIA — 37 DEPOSITS + 12 UPSC PRELIMS MCQs
// 20 Bauxite Deposits (Aluminium Ore) + 17 Copper Deposits
// =========================================================================

const BAUXITE_MINES_DATA = [
  // --- BAUXITE DEPOSITS (20) ---
  {
    id: "BAUX_PANCHPATMALI",
    name: "Panchpatmali Bauxite Mine",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Bauxite",
    coords: [83.0000, 18.8800],
    localImg: "assets/images/bauxite_mines/BAUX_PANCHPATMALI.webp",
    fact: "India's largest single bauxite deposit (~300+ MT), situated on a flat lateritic plateau in Koraput district and mined by NALCO.",
    upscNote: "Feeds NALCO's Damanjodi alumina refinery via a 14.6-km conveyor belt; Odisha alone produces ~74% of India's total bauxite (FY 2024–25)!"
  },
  {
    id: "BAUX_GANDHAMARDAN",
    name: "Gandhamardan Bauxite Hills",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Bauxite",
    coords: [82.8400, 20.8700],
    localImg: "assets/images/bauxite_mines/BAUX_GANDHAMARDAN.webp",
    fact: "Rich bauxite-capped Eastern Ghats plateau straddling Bargarh and Balangir districts, famous for medicinal flora and anti-mining movement.",
    upscNote: "Notified as a Biodiversity Heritage Site (BHS) by Odisha in 2023 after landmark 1980s tribal-ecological resistance against BALCO mining."
  },
  {
    id: "BAUX_KORAPUT",
    name: "Koraput Bauxite Plateau",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Bauxite",
    coords: [82.7100, 18.8100],
    localImg: "assets/images/bauxite_mines/BAUX_KORAPUT.webp",
    fact: "Core of the East Coast Bauxite (ECB) province spanning Koraput (including Pottangi and Mali Parbat hills), with high-alumina gibbsitic ore.",
    upscNote: "East Coast Bauxite deposits (Odisha + Andhra Pradesh) form the world's largest contiguous plateau bauxite belt, lying mostly >900 m elevation."
  },
  {
    id: "BAUX_KALAHANDI_NIYAMGIRI",
    name: "Kalahandi / Niyamgiri Hills",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Bauxite",
    coords: [83.3800, 19.6000],
    localImg: "assets/images/bauxite_mines/BAUX_KALAHANDI_NIYAMGIRI.webp",
    fact: "High-grade bauxite capping across Kalahandi and Rayagada (Baphlimali, Sasubohumali, Niyamgiri), adjacent to Lanjigarh alumina refinery.",
    upscNote: "Landmark 2013 Supreme Court 'Niyamgiri Judgment' empowered 12 Dongria Kondh (PVTG) Gram Sabhas under FRA 2006 — unanimously rejecting mining!"
  },
  {
    id: "BAUX_BALANGIR",
    name: "Balangir Bauxite Deposit",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Bauxite",
    coords: [83.4800, 20.7000],
    localImg: "assets/images/bauxite_mines/BAUX_BALANGIR.webp",
    fact: "Western Odisha bauxite occurrences along the Gandhamardan–Bolangir highland rim linked to Eastern Ghats khondalite weathering.",
    upscNote: "Remember: bauxite is formed by intense tropical lateritic leaching (desilication) of aluminium-rich rocks such as khondalites and Deccan basalts."
  },
  {
    id: "BAUX_LOHARDAGA",
    name: "Lohardaga (Pat) Bauxite Belt",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Bauxite",
    coords: [84.6800, 23.4300],
    localImg: "assets/images/bauxite_mines/BAUX_LOHARDAGA.webp",
    fact: "India's historic 'Pat' plateau bauxite belt on the Ranchi–Lohardaga highland (Bagru Hill), supplying Hindalco's Muri alumina refinery.",
    upscNote: "Classic NCERT mention: flat-topped lava-capped mesas of Chota Nagpur are locally called 'Pats' (e.g., Netarhat, Bagru) — rich in bauxite!"
  },
  {
    id: "BAUX_GUMLA",
    name: "Gumla Bauxite Plateau",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Bauxite",
    coords: [84.5400, 23.0400],
    localImg: "assets/images/bauxite_mines/BAUX_GUMLA.webp",
    fact: "South-western continuation of Jharkhand's Pat bauxite belt across Gumla and Latehar (Bishunpur/Serengdag plateaus).",
    upscNote: "Supplies alumina plants at Muri (JH) and Renukoot (UP) via railhead at Lohardaga."
  },
  {
    id: "BAUX_AMARKANTAK",
    name: "Amarkantak / Shahdol Plateau",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Bauxite",
    coords: [81.7500, 22.6800],
    localImg: "assets/images/bauxite_mines/BAUX_AMARKANTAK.webp",
    fact: "Lateritic bauxite deposits flanking the Amarkantak plateau (Anuppur–Shahdol), source region of the Narmada, Son and Johilla rivers.",
    upscNote: "Historically fed Hindalco (Renukoot) and BALCO (Korba); classic example of radial drainage sharing ground with plateau bauxite."
  },
  {
    id: "BAUX_MAIKAL",
    name: "Maikal Range Bauxite Belt",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Bauxite",
    coords: [80.9200, 22.3500],
    localImg: "assets/images/bauxite_mines/BAUX_MAIKAL.webp",
    fact: "High-altitude basalt-derived bauxite capping across Mandla, Dindori and Balaghat districts forming the eastern arm of the Satpura Range.",
    upscNote: "Home to Baiga (PVTG) communities; links Madhya Pradesh's Amarkantak plateau seamlessly into Chhattisgarh's Kawardha–Bilaspur bauxite zone."
  },
  {
    id: "BAUX_KATNI",
    name: "Katni Bauxite & Limestone Belt",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Bauxite",
    coords: [80.3900, 23.8300],
    localImg: "assets/images/bauxite_mines/BAUX_KATNI.webp",
    fact: "Well-known abrasive- and refractory-grade bauxite deposits in Katni district (formerly Jabalpur), alongside major cement limestone quarries.",
    upscNote: "Katni is a premier refractory bauxite hub (high alumina, low iron), distinct from metallurgical smelter-grade bauxite."
  },
  {
    id: "BAUX_BILASPUR_MAINPAT",
    name: "Bilaspur / Mainpat Plateau",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Bauxite",
    coords: [82.7500, 22.5500],
    localImg: "assets/images/bauxite_mines/BAUX_BILASPUR_MAINPAT.webp",
    fact: "Major bauxite belt spanning Phutkapahar (Bilaspur/Korba flank) and Mainpat plateau (Surguja), feeding BALCO's Korba smelter.",
    upscNote: "Mainpat ('Shimla of Chhattisgarh') is also famed for its Tibetan refugee settlement and high-altitude laterite-bauxite mesas."
  },
  {
    id: "BAUX_SURGUJA",
    name: "Surguja (Jamirpat) Bauxite Belt",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Bauxite",
    coords: [83.1900, 23.1200],
    localImg: "assets/images/bauxite_mines/BAUX_SURGUJA.webp",
    fact: "Northern Chhattisgarh Pat plateau belt (Samri, Jamirpat, Ambikapur) extending west from Jharkhand's Lohardaga–Gumla highland.",
    upscNote: "Feeds Hindalco's alumina refining circuit across eastern UP and Jharkhand alongside BALCO in Korba."
  },
  {
    id: "BAUX_JAMNAGAR_DWARKA",
    name: "Jamnagar / Devbhumi Dwarka",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Bauxite",
    coords: [69.6200, 22.2500],
    localImg: "assets/images/bauxite_mines/BAUX_JAMNAGAR_DWARKA.webp",
    fact: "Saurashtra coastal bauxite belt (Bhatia, Ranavav, Okhamandal), making Gujarat India's 2nd largest bauxite-producing state.",
    upscNote: "Derived from weathering of Eocene-Paleocene Deccan Traps along the Gulf of Kutch margin; exported heavily via Okha and Porbandar."
  },
  {
    id: "BAUX_KUTCH",
    name: "Kutch Bauxite Belt",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Bauxite",
    coords: [69.1000, 23.3800],
    localImg: "assets/images/bauxite_mines/BAUX_KUTCH.webp",
    fact: "Major high-grade chemical and refractory bauxite belt across Abdasa, Mandvi and Nakhatrana talukas in western Kutch.",
    upscNote: "Gujarat holds substantial non-metallurgical (abrasive/refractory/calcined) bauxite, contrasting with Odisha's metallurgical smelter-grade ore."
  },
  {
    id: "BAUX_KOLHAPUR",
    name: "Kolhapur / Radhanagari Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Bauxite",
    coords: [73.9900, 16.4100],
    localImg: "assets/images/bauxite_mines/BAUX_KOLHAPUR.webp",
    fact: "Western Ghats plateau-top bauxite deposits across Radhanagari, Shahuwadi and Chandgad (Udgiri, Dhangarwadi) capping Deccan basalt.",
    upscNote: "Lies close to Radhanagari Wildlife Sanctuary; feeds Hindalco's Belagavi alumina plant across the Karnataka border."
  },
  {
    id: "BAUX_RATNAGIRI",
    name: "Ratnagiri Bauxite Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Bauxite",
    coords: [73.3200, 16.9900],
    localImg: "assets/images/bauxite_mines/BAUX_RATNAGIRI.webp",
    fact: "Konkan coast lateritic bauxite deposits (Dapoli, Mandangad, Shriwardhan coast extending north toward Raigad).",
    upscNote: "Proximity to coastal ports aids bulk dispatch; high monsoon rainfall (>3,000 mm) drives deep tropical lateritization."
  },
  {
    id: "BAUX_BELAGAVI",
    name: "Belagavi (Belgaum) Bauxite Belt",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Bauxite",
    coords: [74.5000, 15.8500],
    localImg: "assets/images/bauxite_mines/BAUX_BELAGAVI.webp",
    fact: "Northern Western Ghats basalt-plateau deposits in Belagavi (Karle, Jamboti), anchored by Hindalco's historic alumina refinery at Belagavi.",
    upscNote: "Continuation of Maharashtra's Kolhapur–Ratnagiri Deccan Trap bauxite province southward into Karnataka."
  },
  {
    id: "BAUX_SHEVAROY",
    name: "Shevaroy Hills / Yercaud",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Bauxite",
    coords: [78.2100, 11.7800],
    localImg: "assets/images/bauxite_mines/BAUX_SHEVAROY.webp",
    fact: "Eastern Ghats charnockite-capped bauxite plateau near Yercaud in Salem district, historically feeding the Mettur alumina plant (MALCO).",
    upscNote: "Classic NCERT southern bauxite pin! Mettur hydel power + Shevaroy bauxite formed South India's pioneer aluminium cluster."
  },
  {
    id: "BAUX_KOLLI_HILLS",
    name: "Kolli Hills Bauxite Deposit",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Bauxite",
    coords: [78.3400, 11.2500],
    localImg: "assets/images/bauxite_mines/BAUX_KOLLI_HILLS.webp",
    fact: "Lateritic bauxite occurrences capping the Eastern Ghats outlier of Kolli Malai in Namakkal district.",
    upscNote: "Forms part of Tamil Nadu's hill-top bauxite group alongside Shevaroy, Nilgiris (Kotagiri) and Palani hills."
  },
  {
    id: "BAUX_ANANTAGIRI_ARAKU",
    name: "Anantagiri / Araku Bauxite Hills",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Bauxite",
    coords: [82.8800, 18.3300],
    localImg: "assets/images/bauxite_mines/BAUX_ANANTAGIRI_ARAKU.webp",
    fact: "Southern wing of the East Coast Bauxite belt in Alluri Sitharama Raju district (Saparla, Jerrela, Galikonda, Chintapalli).",
    upscNote: "Andhra Pradesh ranks 2nd in bauxite RESERVES (after Odisha), yet production stays restricted due to Fifth Schedule tribal & forest protections."
  },

  // --- COPPER DEPOSITS (17) ---
  {
    id: "COPP_KHETRI",
    name: "Khetri Copper Complex",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [75.7900, 27.9900],
    localImg: "assets/images/bauxite_mines/COPP_KHETRI.webp",
    fact: "India's iconic ancient-to-modern copper mining belt in the northern Aravallis (Jhunjhunu/Neem Ka Thana), operated by Hindustan Copper Ltd (HCL).",
    upscNote: "Indus Valley Civilization sourced copper from Khetri (Ganeshwar–Jodhpura culture)! Note: MP now leads copper ore PRODUCTION while RJ leads reserves."
  },
  {
    id: "COPP_KOLIHAN",
    name: "Kolihan Copper Mine (Jhunjhunu)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [75.7800, 28.0500],
    localImg: "assets/images/bauxite_mines/COPP_KOLIHAN.webp",
    fact: "Major deep underground copper mine inside HCL's Khetri Copper Complex just north of Khetri town in Jhunjhunu district.",
    upscNote: "Made national news in May 2024 during a mine-cage lift cable incident; produces ~0.9–1.1% Cu chalcopyrite ore."
  },
  {
    id: "COPP_KHO_DARIBA",
    name: "Kho-Dariba Copper Mine (Alwar)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [76.4100, 27.1800],
    localImg: "assets/images/bauxite_mines/COPP_KHO_DARIBA.webp",
    fact: "Historic Aravalli copper deposit located near Sariska Tiger Reserve in Alwar district, mined since medieval times.",
    upscNote: "Distinct from Rajpura–Dariba (Rajsamand, Pb–Zn) and Pur–Dariba (Bhilwara)! Kho-Dariba = Alwar copper."
  },
  {
    id: "COPP_AGUCHA",
    name: "Bhilwara / Rampura Agucha Belt",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [74.7400, 25.8300],
    localImg: "assets/images/bauxite_mines/COPP_AGUCHA.webp",
    fact: "Bhilwara mineral belt anchored by Rampura Agucha (Hindustan Zinc) with surrounding Pur–Banera copper–lead–zinc occurrences.",
    upscNote: "UPSC Trap: Rampura Agucha is primarily the world's largest ZINC–LEAD (+silver) mine; Pur–Banera in Bhilwara holds associated copper ore."
  },
  {
    id: "COPP_MALANJKHAND",
    name: "Malanjkhand Copper Project (MCP)",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Copper",
    coords: [80.7200, 22.0200],
    localImg: "assets/images/bauxite_mines/COPP_MALANJKHAND.webp",
    fact: "India's single largest copper deposit (~70% of India's extractable copper reserves under HCL) in Balaghat district, operated by Hindustan Copper Limited (HCL).",
    upscNote: "Transitioned from open-pit to fully UNDERGROUND mining (July 2025) to double capacity toward 5 MTPA! Makes MP India's #1 producer (while RJ leads total geological resources at ~52%)."
  },
  {
    id: "COPP_MOSABANI",
    name: "Singhbhum / Mosabani Copper Mine",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Copper",
    coords: [86.4400, 22.5200],
    localImg: "assets/images/bauxite_mines/COPP_MOSABANI.webp",
    fact: "Classic Singhbhum Shear Zone underground copper deposit in East Singhbhum district (worked historically since 1924 by ICC/HCL).",
    upscNote: "The Singhbhum Copper Belt stretches ~130 km (Duarpuram to Baharagora) and shares tectonic host rocks with Jaduguda uranium deposits!"
  },
  {
    id: "COPP_GHATSHILA",
    name: "Ghatshila (Moubhandar) Copper Belt",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Copper",
    coords: [86.4800, 22.5800],
    localImg: "assets/images/bauxite_mines/COPP_GHATSHILA.webp",
    fact: "East Singhbhum copper refining town beside the Subarnarekha River, home to HCL's Indian Copper Complex (ICC) smelter at Moubhandar.",
    upscNote: "Historically India's first modern copper smelter (1928); processes concentrates from Surda, Rakha & Kendadih mines."
  },
  {
    id: "COPP_RAKHA",
    name: "Rakha Copper Mine",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Copper",
    coords: [86.3800, 22.6300],
    localImg: "assets/images/bauxite_mines/COPP_RAKHA.webp",
    fact: "Large shear-zone copper deposit in East Singhbhum (between Jamshedpur and Ghatshila), undergoing HCL redevelopment.",
    upscNote: "Part of the Singhbhum quartet (Mosabani–Surda–Rakha–Kendadih) targeted under India's critical minerals & domestic copper push."
  },
  {
    id: "COPP_SURDA",
    name: "Surda Copper Mine",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Copper",
    coords: [86.4300, 22.5500],
    localImg: "assets/images/bauxite_mines/COPP_SURDA.webp",
    fact: "Active underground copper mine along the Subarnarekha bank in East Singhbhum, operating continuously in HCL's eastern sector.",
    upscNote: "Remember: Hindustan Copper Ltd (HCL) is India's sole vertically integrated PSU copper miner; Hindalco (Dahej) & Sterlite are imported-concentrate smelters."
  },
  {
    id: "COPP_AGNIGUNDALA",
    name: "Agnigundala Copper–Lead Belt",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Copper",
    coords: [79.7400, 16.1900],
    localImg: "assets/images/bauxite_mines/COPP_AGNIGUNDALA.webp",
    fact: "Oldest known Cuddapah-basin copper–lead mineralized belt in Palnadu (formerly Guntur) district — Bandalamottu, Nallakonda & Dhukonda blocks.",
    upscNote: "High-frequency NCERT Prelims name: Agnigundala = Andhra Pradesh (Guntur/Palnadu) copper–lead belt!"
  },
  {
    id: "COPP_INGALDHAL",
    name: "Chitradurga / Ingaldhal Copper Mine",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Copper",
    coords: [76.4500, 14.1800],
    localImg: "assets/images/bauxite_mines/COPP_INGALDHAL.webp",
    fact: "Dharwar-greenstone volcanic-hosted copper deposit in Chitradurga district (Ingaldhal), Karnataka's best-known copper locality.",
    upscNote: "Often paired with Kalyadi (Hassan) in Prelims 'match the state' copper lists for Karnataka."
  },
  {
    id: "COPP_MAILARAM",
    name: "Mailaram Copper Deposit",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Copper",
    coords: [80.6200, 17.7200],
    localImg: "assets/images/bauxite_mines/COPP_MAILARAM.webp",
    fact: "Proterozoic shear-zone copper occurrence in Bhadradri Kothagudem district, historically explored alongside Khammam's mineral belt.",
    upscNote: "Located just north of Kothagudem (Singareni coalfield) inside the Eastern Ghats/Pakhal margin."
  },
  {
    id: "COPP_KALYADI",
    name: "Kalyadi Copper Deposit",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Copper",
    coords: [76.1500, 13.2400],
    localImg: "assets/images/bauxite_mines/COPP_KALYADI.webp",
    fact: "Small Archean schist-belt copper deposit near Arsikere in Hassan district, historically worked by Hutti Gold Mines / Karnataka Mining.",
    upscNote: "Remember Karnataka's twin minor copper names: Ingaldhal (Chitradurga) & Kalyadi (Hassan)."
  },
  {
    id: "COPP_DIKCHU",
    name: "Dikchu Copper–Polymetallic Mine",
    stateId: "SK",
    state: "Sikkim",
    region: "North-Eastern",
    category: "Copper",
    coords: [88.5300, 27.3900],
    localImg: "assets/images/bauxite_mines/COPP_DIKCHU.webp",
    fact: "Himalayan copper–zinc–lead deposit in the Teesta valley at Dikchu (bordering Gangtok & Mangan districts), alongside Rangpo/Bhotang.",
    upscNote: "Classic Prelims North-East mineral pin: Sikkim Mining Corporation (SMC) historically mined Rangpo & Dikchu polymetallic ores."
  },
  {
    id: "COPP_ZANSKAR",
    name: "Zanskar Copper Occurrences",
    stateId: "LA",
    state: "Ladakh",
    region: "Northern",
    category: "Copper",
    coords: [76.8500, 33.4800],
    localImg: "assets/images/bauxite_mines/COPP_ZANSKAR.webp",
    fact: "Trans-Himalayan copper-mineralized belt along the Zanskar gorge and Stod/Tsarap river valleys (e.g., Phe Formation, Akche).",
    upscNote: "Name 'Zanskar' literally derives from 'Zangs-dkar' ('White Copper') in Tibetan/Ladakhi — famed since antiquity for copper smithing!"
  },
  {
    id: "COPP_MADHAN_KUDHAN",
    name: "Madhan–Kudhan Copper Mine",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [75.7850, 28.0800],
    localImg: "assets/images/bauxite_mines/COPP_MADHAN_KUDHAN.webp",
    fact: "Main deep underground copper ore block of HCL's Khetri Copper Complex in Jhunjhunu district, contiguous with Kolihan.",
    upscNote: "Rajasthan holds ~53% of India's total copper ore RESERVES (Khetri–Kolihan–Madhan–Kudhan–Chandmari belt), though MP leads production."
  },
  {
    id: "COPP_CHANDMARI",
    name: "Chandmari Copper Mine",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Copper",
    coords: [75.7600, 27.9700],
    localImg: "assets/images/bauxite_mines/COPP_CHANDMARI.webp",
    fact: "Opencast satellite copper deposit in the southern Khetri Copper Belt (Jhunjhunu district) developed under HCL.",
    upscNote: "Part of the iconic Khetri quartet in Rajasthan: Khetri, Kolihan, Madhan–Kudhan, and Chandmari."
  }
];

const BAUXITE_MINES_PRELIMS_QS = [
  {
    id: "BCQ_1",
    stateId: "OD",
    question: "Which state produces nearly three-quarters (~74%) of India's total bauxite ore?",
    options: ["Gujarat", "Odisha", "Jharkhand", "Maharashtra"],
    answer: "Odisha",
    explanation: "Odisha (Panchpatmali, Koraput, Kalahandi, Rayagada) produces ~74% of India's bauxite, followed by Gujarat and Jharkhand."
  },
  {
    id: "BCQ_2",
    stateId: "MP",
    question: "Which state is India's largest PRODUCER of copper ore, and which state holds the largest copper ore RESERVES?",
    options: ["Producer: Madhya Pradesh | Reserves: Rajasthan", "Producer: Rajasthan | Reserves: Jharkhand", "Producer: Jharkhand | Reserves: Madhya Pradesh", "Producer: Andhra Pradesh | Reserves: Odisha"],
    answer: "Producer: Madhya Pradesh | Reserves: Rajasthan",
    explanation: "Madhya Pradesh (Malanjkhand, Balaghat) leads domestic copper ore output, whereas Rajasthan (Khetri belt) holds >50% of reserves."
  },
  {
    id: "BCQ_3",
    stateId: "OD",
    question: "Panchpatmali, India's largest single bauxite deposit in Koraput (Odisha), feeds which public-sector alumina refinery?",
    options: ["BALCO (Korba)", "NALCO (Damanjodi)", "Hindalco (Muri)", "MALCO (Mettur)"],
    answer: "NALCO (Damanjodi)",
    explanation: "Ore travels from the Panchpatmali plateau via a 14.6-km single-flight conveyor directly to NALCO's Damanjodi refinery."
  },
  {
    id: "BCQ_4",
    stateId: "OD",
    question: "In the landmark 2013 Niyamgiri judgment, which tribal community's Gram Sabhas voted unanimously against bauxite mining under the Forest Rights Act?",
    options: ["Gond", "Dongria Kondh", "Bhil", "Nicobarese"],
    answer: "Dongria Kondh",
    explanation: "12 Gram Sabhas of the Dongria Kondh (a PVTG) in Rayagada & Kalahandi rejected mining on their sacred Niyamgiri Hills."
  },
  {
    id: "BCQ_5",
    stateId: "MP",
    question: "Malanjkhand Copper Project (MCP), India's single largest copper deposit operated by HCL, is located in which district of Madhya Pradesh?",
    options: ["Katni", "Balaghat", "Shahdol", "Chhindwara"],
    answer: "Balaghat",
    explanation: "Malanjkhand in Balaghat (MP) transitioned to fully underground mining in July 2025 and holds ~70%+ of India's extractable copper reserves."
  },
  {
    id: "BCQ_6",
    stateId: "JH",
    question: "What are the flat-topped laterite- and bauxite-capped mesas of Lohardaga and Gumla (Chota Nagpur Plateau) locally called?",
    options: ["Karewas", "Pats", "Duars", "Kayals"],
    answer: "Pats",
    explanation: "Pats (e.g., Bagru, Netarhat) are high basalt/laterite residual plateaus in western Jharkhand rich in bauxite."
  },
  {
    id: "BCQ_7",
    stateId: "RJ",
    question: "Match the copper belt to the correct state: Khetri–Kolihan–Madhan–Kudhan–Chandmari.",
    options: ["Jharkhand", "Rajasthan", "Madhya Pradesh", "Karnataka"],
    answer: "Rajasthan",
    explanation: "These blocks form HCL's historic Khetri Copper Complex in Jhunjhunu (northern Aravallis), Rajasthan."
  },
  {
    id: "BCQ_8",
    stateId: "AP",
    question: "Agnigundala (Palnadu/Guntur) in Andhra Pradesh is classically associated with which minerals?",
    options: ["Bauxite and chromite", "Copper and lead", "Coal and lignite", "Mica and graphite"],
    answer: "Copper and lead",
    explanation: "Agnigundala (Bandalamottu, Nallakonda, Dhukonda) is Andhra Pradesh's classic NCERT copper–lead belt."
  },
  {
    id: "BCQ_9",
    stateId: "SK",
    question: "Which Himalayan state hosts the Dikchu and Rangpo copper–polymetallic deposits?",
    options: ["Himachal Pradesh", "Sikkim", "Arunachal Pradesh", "Uttarakhand"],
    answer: "Sikkim",
    explanation: "Dikchu and Rangpo lie in the Teesta Valley of Sikkim and represent classic eastern Himalayan polymetallic (Cu–Zn–Pb) deposits."
  },
  {
    id: "BCQ_10",
    stateId: "TN",
    question: "Which hill range near Yercaud in Tamil Nadu supplied bauxite historically to the Mettur aluminium cluster?",
    options: ["Cardamom Hills", "Shevaroy Hills", "Pachamalai Hills", "Anaimalai Hills"],
    answer: "Shevaroy Hills",
    explanation: "The Shevaroy Hills (Salem district) and nearby Kolli Hills carry Eastern Ghats bauxite caps over charnockite rock."
  },
  {
    id: "BCQ_11",
    stateId: "OD",
    question: "Which mineral formation process concentrates bauxite (Al2O3·nH2O) on plateau tops across Odisha, Maharashtra and Gujarat?",
    options: ["Intense tropical lateritic leaching (desilication)", "Evaporation in arid playa lakes", "Alluvial flood-plain sorting", "Marine coral reef calcification"],
    answer: "Intense tropical lateritic leaching (desilication)",
    explanation: "Heavy monsoon rainfall leaches soluble silica and alkalies away, leaving insoluble hydrated aluminium oxides (gibbsite/boehmite) behind."
  },
  {
    id: "BCQ_12",
    stateId: "JH",
    question: "Which river runs beside the historic Ghatshila / Moubhandar copper smelter and Surda mine in the Singhbhum Shear Zone?",
    options: ["Damodar", "Subarnarekha", "Brahmani", "Son"],
    answer: "Subarnarekha",
    explanation: "East Singhbhum's copper mines (Mosabani, Surda, Rakha) and the Moubhandar smelter sit right along the Subarnarekha River."
  }
];
