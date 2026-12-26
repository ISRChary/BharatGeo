// =========================================================================
// OIL/GAS FIELDS & REFINERIES OF INDIA — 33 SITES + 12 UPSC PRELIMS MCQs
// 12 Onshore/Offshore Oil & Gas Fields + 21 Major Operational Refineries
// Includes late-2026 baseline: HRRL Pachpadra (commissioned June/July 2026).
// =========================================================================

const OIL_REFINERIES_DATA = [
  // --- OIL & GAS FIELDS (12) ---
  {
    id: "OIL_DIGBOI_FIELD",
    name: "Digboi Oilfield",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Oil/Gas Field",
    coords: [95.6200, 27.3900],
    localImg: "assets/images/oil_refineries/OIL_DIGBOI_FIELD.webp",
    fact: "Asia's oldest continuously producing oilfield (first commercial well drilled 1889–90) in Upper Assam's Tinsukia district (OIL/IOCL).",
    upscNote: "Classic Prelims anecdote: railway engineers spotted oil on elephants' feet ('Dig boy, dig!'). Marks the birth of India's petroleum industry."
  },
  {
    id: "OIL_NAHARKATIYA",
    name: "Naharkatiya Oilfield",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Oil/Gas Field",
    coords: [95.3300, 27.2800],
    localImg: "assets/images/oil_refineries/OIL_NAHARKATIYA.webp",
    fact: "Post-Independence landmark onshore discovery (1953) in Dibrugarh district along the Burhi Dihing River, operated by Oil India Ltd (OIL).",
    upscNote: "Sparked construction of India's first cross-country crude pipeline (Naharkatiya → Guwahati → Barauni, 1,152 km) in the early 1960s!"
  },
  {
    id: "OIL_MORAN",
    name: "Moran–Hugrijan Oilfield",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Oil/Gas Field",
    coords: [94.9300, 27.1800],
    localImg: "assets/images/oil_refineries/OIL_MORAN.webp",
    fact: "Key Upper Assam oil and associated-gas field located south-west of Naharkatiya across Dibrugarh and Charaideo districts (OIL).",
    upscNote: "Part of the Upper Assam Shelf quartet: Digboi, Naharkatiya, Moran–Hugrijan, and Rudrasagar/Lakwa (Sivasagar)."
  },
  {
    id: "OIL_ANKLESHWAR",
    name: "Ankleshwar Oilfield",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [72.9900, 21.6200],
    localImg: "assets/images/oil_refineries/OIL_ANKLESHWAR.webp",
    fact: "Historic Cambay Basin onshore oilfield south of the Narmada River in Bharuch district (discovered 1958–60, ONGC).",
    upscNote: "Famously dubbed the 'Fountain of Prosperity' ('Vasudhara') by PM Jawaharlal Nehru; supplies crude to Koyali (Vadodara) refinery."
  },
  {
    id: "OIL_KALOL",
    name: "Kalol Oil & Gas Field",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [72.4900, 23.2400],
    localImg: "assets/images/oil_refineries/OIL_KALOL.webp",
    fact: "Major onshore Cambay Basin oil and natural gas asset north of Ahmedabad in Gandhinagar district, operated by ONGC.",
    upscNote: "Recall Gujarat's N→S Cambay Basin onshore fields: Mehsana → Kalol → Sanand → Lunej/Cambay → Ankleshwar."
  },
  {
    id: "OIL_MEHSANA",
    name: "Mehsana Oilfield",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [72.3700, 23.5900],
    localImg: "assets/images/oil_refineries/OIL_MEHSANA.webp",
    fact: "ONGC's largest onshore oil-producing asset in Gujarat (northern Cambay Basin), producing heavy viscous crude using enhanced oil recovery (EOR).",
    upscNote: "Notable for thermal/steam flooding & in-situ combustion EOR technologies to extract heavy waxy crude from North Gujarat sands."
  },
  {
    id: "OIL_MUMBAI_HIGH",
    name: "Mumbai High (Bombay High)",
    stateId: "MH",
    state: "Maharashtra (Offshore)",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [71.3300, 19.4200],
    localImg: "assets/images/oil_refineries/OIL_MUMBAI_HIGH.webp",
    fact: "India's largest offshore oilfield (discovered 1974 by ONGC via Sagar Samrat), ~160 km NW of Mumbai in the Arabian Sea.",
    upscNote: "Despite maturing decline, Mumbai High + Western Offshore still dominate India's domestic crude oil output (~40%+ share), piped to Uran terminal."
  },
  {
    id: "OIL_BASSEIN",
    name: "Bassein (Vasai) Gas Field",
    stateId: "MH",
    state: "Maharashtra (Offshore)",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [72.0200, 19.3500],
    localImg: "assets/images/oil_refineries/OIL_BASSEIN.webp",
    fact: "India's largest offshore conventional natural gas field, lying south-east of Mumbai High in the Arabian Sea (ONGC).",
    upscNote: "Sour gas piped to Hazira (Surat) feeds the iconic HVJ (Hazira–Vijaipur–Jagdishpur) pipeline powering UP/MP/RJ fertilizer & power plants!"
  },
  {
    id: "OIL_KG_D6",
    name: "KG-D6 Deepwater Gas Basin",
    stateId: "AP",
    state: "Andhra Pradesh (Offshore)",
    region: "Southern",
    category: "Oil/Gas Field",
    coords: [82.3500, 16.4500],
    localImg: "assets/images/oil_refineries/OIL_KG_D6.webp",
    fact: "Ultra-deepwater Krishna–Godavari Basin gas block in the Bay of Bengal (Reliance–BP JV: R-Cluster, Satellite Cluster & MJ fields).",
    upscNote: "Cornerstone of India's East Coast gas grid (Kakinada–Bharuch pipeline); KG Basin also hosts India's promising methane hydrate research reserves!"
  },
  {
    id: "OIL_RAVVA",
    name: "Ravva Oil & Gas Field",
    stateId: "AP",
    state: "Andhra Pradesh (Offshore)",
    region: "Southern",
    category: "Oil/Gas Field",
    coords: [82.2700, 16.5800],
    localImg: "assets/images/oil_refineries/OIL_RAVVA.webp",
    fact: "Shallow-water KG Basin oil and gas field off Surasaniyanam (East Godavari coast), operated by Vedanta–Cairn with ONGC.",
    upscNote: "Classic NELP/Pre-NELP production-sharing contract case study alongside Barmer's Rajasthan block (RJ-ON-90/1)."
  },
  {
    id: "OIL_BARMER_MANGALA",
    name: "Barmer / Mangala Oilfield",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Oil/Gas Field",
    coords: [71.3900, 25.9500],
    localImg: "assets/images/oil_refineries/OIL_BARMER_MANGALA.webp",
    fact: "India's largest onshore oil discovery in 25 years (2004, Mangala–Bhagyam–Aishwariya fields in Barmer Basin), operated by Cairn–Vedanta & ONGC.",
    upscNote: "Connected by the world's longest continuously HEATED & insulated crude pipeline (Barmer → Salaya → Bhogat, ~670 km) because of high-wax crude!"
  },
  {
    id: "OIL_CAUVERY_NARIMANAM",
    name: "Cauvery / Narimanam Oilfield",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Oil/Gas Field",
    coords: [79.7900, 10.7500],
    localImg: "assets/images/oil_refineries/OIL_CAUVERY_NARIMANAM.webp",
    fact: "ONGC's main onshore oil and natural gas producing belt in the Cauvery Delta (Nagapattinam & Tiruvarur districts).",
    upscNote: "Note environmental sensitivity: lies inside Tamil Nadu's Protected Agricultural Zone (Delta rice bowl), triggering strict checks on coal-bed/hydrocarbon drilling."
  },

  // --- REFINERIES (21) ---
  {
    id: "REF_JAMNAGAR",
    name: "Jamnagar Refinery Complex (DTA & SEZ)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Refinery",
    coords: [69.8700, 22.3600],
    localImg: "assets/images/oil_refineries/REF_JAMNAGAR.webp",
    fact: "World's largest single-location refining hub (~68.2 MMTPA combined DTA + SEZ, ~1.24M bpd) owned by Reliance Industries Ltd in Jamnagar.",
    upscNote: "Private sector mega-hub with ultra-high Nelson Complexity Index (~21) — turns India into a net exporter of refined petroleum products despite ~88% crude imports!"
  },
  {
    id: "REF_VADINAR",
    name: "Vadinar Refinery (Nayara Energy)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Refinery",
    coords: [69.7000, 22.4000],
    localImg: "assets/images/oil_refineries/REF_VADINAR.webp",
    fact: "India's 2nd largest single-site private refinery (~20 MMTPA) on the Gulf of Kutch in Devbhumi Dwarka district (Nayara Energy).",
    upscNote: "Pairs directly with nearby Jamnagar and Mundra/Vadinar single-point mooring (SPM) buoys receiving giant VLCC crude tankers."
  },
  {
    id: "REF_KOYALI",
    name: "Koyali (Gujarat) Refinery",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Refinery",
    coords: [73.1100, 22.3600],
    localImg: "assets/images/oil_refineries/REF_KOYALI.webp",
    fact: "IOCL's flagship western refinery near Vadodara (~13.7 MMTPA, expanding to 18 MMTPA), refining Ankleshwar/Cambay & imported crude.",
    upscNote: "Commissioned 1965 with Soviet assistance; sits right next to India's petrochemical corridor (Vadodara–Dahej PCPIR)."
  },
  {
    id: "REF_PANIPAT",
    name: "Panipat Refinery & Petrochem Complex",
    stateId: "HR",
    state: "Haryana",
    region: "Northern",
    category: "Refinery",
    coords: [76.8900, 29.4700],
    localImg: "assets/images/oil_refineries/REF_PANIPAT.webp",
    fact: "IOCL's largest inland public-sector refinery (~15 MMTPA, expanding to 25 MMTPA), linked by crude pipeline from Salaya/Mundra on the Gujarat coast.",
    upscNote: "Also hosts IOCL's 2G Ethanol Plant (rice-straw feedstock, dedicated 2022) — key Prelims green-fuel/stubble-burning link!"
  },
  {
    id: "REF_MATHURA",
    name: "Mathura Refinery",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Refinery",
    coords: [77.6900, 27.4300],
    localImg: "assets/images/oil_refineries/REF_MATHURA.webp",
    fact: "Inland IOCL refinery (~8 MMTPA, commissioned 1982) in western UP, supplied via the Salaya–Mathura crude pipeline.",
    upscNote: "Classic Prelims Environment link: lies inside the Taj Trapezium Zone (TTZ) — strict SO2/NOx emission controls protect Taj Mahal marble from acid rain!"
  },
  {
    id: "REF_BARAUNI",
    name: "Barauni Refinery",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Refinery",
    coords: [86.0000, 25.4700],
    localImg: "assets/images/oil_refineries/REF_BARAUNI.webp",
    fact: "Historic IOCL refinery (commissioned 1964, ~6 MMTPA expanding to 9 MMTPA) in Begusarai district north of the Ganga.",
    upscNote: "Originally built specifically to refine Upper Assam crude via the Naharkatiya–Barauni pipeline; now also fed from Paradip/Haldia."
  },
  {
    id: "REF_BONGAIGAON",
    name: "Bongaigaon Refinery",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Refinery",
    coords: [90.5200, 26.5000],
    localImg: "assets/images/oil_refineries/REF_BONGAIGAON.webp",
    fact: "IOCL refinery-cum-petrochemical complex (~2.7 MMTPA) in western Assam (Chirang/Bongaigaon district), processing Assam & imported crude.",
    upscNote: "Remember Assam hosts FOUR refineries — the highest in any Indian state! (Digboi, Guwahati/Noonmati, Bongaigaon, Numaligarh)."
  },
  {
    id: "REF_NUMALIGARH",
    name: "Numaligarh Refinery (NRL)",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Refinery",
    coords: [93.7500, 26.5700],
    localImg: "assets/images/oil_refineries/REF_NUMALIGARH.webp",
    fact: "Known as the 'Assam Accord Refinery' (Golaghat district, 3.0 MMTPA expanding to 9.0 MMTPA), operated as an Oil India Ltd subsidiary.",
    upscNote: "2026 Current Affairs: NRL's 3→9 MMTPA expansion pairs with the 1,635-km Paradip–Numaligarh Crude Pipeline (PNCPL) & a bamboo-based 2G biorefinery!"
  },
  {
    id: "REF_GUWAHATI",
    name: "Guwahati (Noonmati) Refinery",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Refinery",
    coords: [91.8100, 26.1900],
    localImg: "assets/images/oil_refineries/REF_GUWAHATI.webp",
    fact: "India's very first PUBLIC-SECTOR refinery (commissioned 1 Jan 1962 with Romanian assistance, ~1.0–1.2 MMTPA) at Noonmati, Guwahati (IOCL).",
    upscNote: "Trap: Digboi (1901) is India's oldest refinery overall, while Guwahati/Noonmati (1962) is IOCL's & India's FIRST public-sector refinery!"
  },
  {
    id: "REF_DIGBOI",
    name: "Digboi Refinery",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Refinery",
    coords: [95.6300, 27.4000],
    localImg: "assets/images/oil_refineries/REF_DIGBOI.webp",
    fact: "India's oldest & Asia's oldest continuously operating refinery (commissioned Dec 1901, ~0.65 MMTPA expanding to 1 MMTPA), now under IOCL.",
    upscNote: "Nicknamed the 'Oil City of Assam' — houses the historic Digboi Centenary Oil Museum celebrating over 125 years of refining."
  },
  {
    id: "REF_HALDIA",
    name: "Haldia Refinery",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Refinery",
    coords: [88.1000, 22.0500],
    localImg: "assets/images/oil_refineries/REF_HALDIA.webp",
    fact: "IOCL coastal riverine refinery (~8.0 MMTPA) at the Hooghly–Haldi confluence in Purba Medinipur, West Bengal's sole refinery.",
    upscNote: "Key supplier of fuels and lube base oils across Eastern India, Nepal & Bhutan; linked to Haldia Dock Complex."
  },
  {
    id: "REF_PARADIP",
    name: "Paradip Refinery",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Refinery",
    coords: [86.6300, 20.2700],
    localImg: "assets/images/oil_refineries/REF_PARADIP.webp",
    fact: "IOCL's ultra-modern coastal refinery (~15 MMTPA, commissioned 2016) near Paradip Port in Jagatsinghpur district.",
    upscNote: "Major East Coast energy gateway — origin point of the 1,635-km Paradip–Numaligarh crude pipeline feeding Assam's NRL expansion!"
  },
  {
    id: "REF_VISAKHAPATNAM",
    name: "Visakhapatnam Refinery (HPCL)",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Refinery",
    coords: [83.2500, 17.6900],
    localImg: "assets/images/oil_refineries/REF_VISAKHAPATNAM.webp",
    fact: "HPCL's coastal East Coast flagship refinery (expanded to ~15 MMTPA under the Visakh Refinery Modernisation Project).",
    upscNote: "India's Strategic Petroleum Reserve (SPR) cavern at Visakhapatnam sits right beside this refinery & port complex!"
  },
  {
    id: "REF_CHENNAI_MANALI",
    name: "Chennai / Manali Refinery (CPCL)",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Refinery",
    coords: [80.2600, 13.1700],
    localImg: "assets/images/oil_refineries/REF_CHENNAI_MANALI.webp",
    fact: "Complex coastal refinery (~10.5 MMTPA) at Manali in North Chennai operated by Chennai Petroleum Corp Ltd (IOCL subsidiary).",
    upscNote: "One of South India's most complex PSU refineries — supplies fuels, lubricants, wax & petrochemical feedstocks via Ennore/Chennai ports."
  },
  {
    id: "REF_NAGAPATTINAM",
    name: "Nagapattinam / Cauvery Basin Refinery",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Refinery",
    coords: [79.8200, 10.7400],
    localImg: "assets/images/oil_refineries/REF_NAGAPATTINAM.webp",
    fact: "CPCL's coastal Cauvery Basin Refinery (existing ~1.0 MMTPA at Panangudi/Narimanam), earmarked for a planned 9 MMTPA IOCL–CPCL JV rebuild.",
    upscNote: "Directly refines onshore Cauvery Delta crude; 9 MMTPA greenfield expansion project (75% IOCL / 25% CPCL structure) under re-evaluation in 2026."
  },
  {
    id: "REF_KOCHI",
    name: "Kochi (Ambalamugal) Refinery",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Refinery",
    coords: [76.3800, 9.9600],
    localImg: "assets/images/oil_refineries/REF_KOCHI.webp",
    fact: "BPCL's largest refinery (~15.5 MMTPA) at Ambalamugal near Kochi Port — the largest public-sector single-site refinery in South India.",
    upscNote: "Integrates a major petrochemical complex (Propylene Derivative Petrochemical Project) producing acrylic acid, oxo-alcohols & acrylates!"
  },
  {
    id: "REF_MANGALURU",
    name: "Mangaluru Refinery (MRPL)",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Refinery",
    coords: [74.8400, 12.9900],
    localImg: "assets/images/oil_refineries/REF_MANGALURU.webp",
    fact: "ONGC-subsidiary coastal refinery (~15 MMTPA) at Kuthethur near New Mangalore Port, processing heavy/sour imported crudes.",
    upscNote: "Co-located near India's Strategic Petroleum Reserve (SPR) underground rock caverns at Mangaluru and Padur (Karnataka)!"
  },
  {
    id: "REF_MUMBAI_TROMBAY",
    name: "Mumbai / Trombay Refineries (BPCL & HPCL)",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Refinery",
    coords: [72.9000, 19.0100],
    localImg: "assets/images/oil_refineries/REF_MUMBAI_TROMBAY.webp",
    fact: "Historic twin PSU refineries at Mahul/Trombay (BPCL ~12 MMTPA + HPCL ~9.5 MMTPA), refining Mumbai High offshore & imported crude.",
    upscNote: "High-density coastal refining cluster commissioned in 1954–55 (formerly Esso & Burmah-Shell) directly linked to Mumbai Port's Marine Oil Terminal."
  },
  {
    id: "REF_BINA",
    name: "Bina Refinery (BPCL)",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Refinery",
    coords: [78.1800, 24.2200],
    localImg: "assets/images/oil_refineries/REF_BINA.webp",
    fact: "Inland BPCL refinery (~7.8 MMTPA, expanding to 11 MMTPA with an ethylene cracker) at Agasod near Bina in Sagar district.",
    upscNote: "Originally built with Oman Oil JV (BORL); receives crude via the 937-km Vadinar–Bina pipeline running from Gujarat's coast into Bundelkhand!"
  },
  {
    id: "REF_BATHINDA",
    name: "Bathinda Refinery (HMEL GGSR)",
    stateId: "PB",
    state: "Punjab",
    region: "Northern",
    category: "Refinery",
    coords: [74.8900, 30.0700],
    localImg: "assets/images/oil_refineries/REF_BATHINDA.webp",
    fact: "Guru Gobind Singh Refinery (~11.3 MMTPA), a JV of HPCL & Mittal Energy (HMEL) at Phulokhari near Bathinda, fed by Mundra–Bathinda pipeline.",
    upscNote: "Key landlocked northern refinery featuring a dual-feed petrochemical cracker producing polymers for North India's industrial belt."
  },
  {
    id: "REF_PACHPADRA",
    name: "Barmer / Pachpadra Refinery (HRRL)",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Refinery",
    coords: [72.2400, 25.9200],
    localImg: "assets/images/oil_refineries/REF_PACHPADRA.webp",
    fact: "Rajasthan's first-ever refinery — a 9 MMTPA greenfield integrated refinery + 2.4 MMTPA petrochemical complex (74% HPCL / 26% RJ Govt) in Balotra district.",
    upscNote: "2026 BREAKING UPDATE: Achieved commercial operations on 22 June 2026 & dedicated 4 July 2026! Processes 1.5 MMTPA local Mangala crude + 7.5 MMTPA imported crude."
  }
];

const OIL_REFINERIES_PRELIMS_QS = [
  {
    id: "ORQ_1",
    stateId: "RJ",
    question: "Which greenfield integrated refinery-cum-petrochemical complex achieved commercial operations in June 2026 as Rajasthan's first-ever refinery?",
    options: ["Bina Refinery", "Pachpadra Refinery (HRRL)", "Bathinda Refinery", "Vadinar Refinery"],
    answer: "Pachpadra Refinery (HRRL)",
    explanation: "HPCL Rajasthan Refinery Ltd (HRRL, 9 MMTPA + 2.4 MMTPA petrochem) in Balotra (formerly Barmer) started commercial operations on 22 June 2026."
  },
  {
    id: "ORQ_2",
    stateId: "AS",
    question: "Which Indian state hosts the LARGEST number of operating oil refineries (four refineries)?",
    options: ["Gujarat", "Maharashtra", "Assam", "Tamil Nadu"],
    answer: "Assam",
    explanation: "Assam has 4 refineries: Digboi, Guwahati (Noonmati), Bongaigaon, and Numaligarh (NRL). Gujarat leads in total CAPACITY (Jamnagar, Vadinar, Koyali)."
  },
  {
    id: "ORQ_3",
    stateId: "AS",
    question: "Which refinery is India's OLDEST overall (1901), and which was India's FIRST public-sector refinery (1962)?",
    options: ["Oldest: Digboi | First PSU: Guwahati (Noonmati)", "Oldest: Guwahati | First PSU: Barauni", "Oldest: Mumbai | First PSU: Koyali", "Oldest: Naharkatiya | First PSU: Digboi"],
    answer: "Oldest: Digboi | First PSU: Guwahati (Noonmati)",
    explanation: "Digboi (1901, Tinsukia) is Asia's oldest operating refinery; Guwahati/Noonmati (1 Jan 1962, IOCL) was India's first public-sector refinery."
  },
  {
    id: "ORQ_4",
    stateId: "GJ",
    question: "Arrange Gujarat's onshore oil & gas fields in the Cambay Basin from North to South: 1. Ankleshwar, 2. Mehsana, 3. Kalol.",
    options: ["2–3–1", "1–3–2", "3–2–1", "2–1–3"],
    answer: "2–3–1",
    explanation: "Mehsana (northernmost) → Kalol (Gandhinagar) → Ankleshwar (south of Narmada in Bharuch)."
  },
  {
    id: "ORQ_5",
    stateId: "MH",
    question: "Gas from the offshore Bassein (Vasai) field is piped to Hazira (Gujarat) to feed which landmark cross-country pipeline?",
    options: ["Paradip–Numaligarh Pipeline", "HVJ (Hazira–Vijaipur–Jagdishpur) Pipeline", "Naharkatiya–Barauni Pipeline", "Mundra–Bathinda Pipeline"],
    answer: "HVJ (Hazira–Vijaipur–Jagdishpur) Pipeline",
    explanation: "Built by GAIL, the HVJ pipeline transports Bassein/Bombay High gas into MP, Rajasthan, UP and NCR fertilizer & power clusters."
  },
  {
    id: "ORQ_6",
    stateId: "KA",
    question: "India's three operational Strategic Petroleum Reserve (SPR) underground rock-cavern sites are located at:",
    options: ["Jamnagar, Mumbai & Kochi", "Visakhapatnam, Mangaluru & Padur", "Paradip, Haldia & Chennai", "Mathura, Panipat & Bina"],
    answer: "Visakhapatnam, Mangaluru & Padur",
    explanation: "ISPRL operates ~5.33 MMT of strategic reserves in underground rock caverns at Visakhapatnam (AP), Mangaluru (KA) & Padur (KA)."
  },
  {
    id: "ORQ_7",
    stateId: "AS",
    question: "The 1,635-km Paradip–Numaligarh Crude Oil Pipeline (PNCPL) is being built to supply which expanding refinery?",
    options: ["Digboi Refinery", "Numaligarh Refinery (NRL, 3→9 MMTPA)", "Barauni Refinery", "Haldia Refinery"],
    answer: "Numaligarh Refinery (NRL, 3→9 MMTPA)",
    explanation: "As Upper Assam crude declines, imported crude from Paradip Port (OD) is piped 1,635 km directly to Numaligarh (AS) for its 9 MMTPA expansion."
  },
  {
    id: "ORQ_8",
    stateId: "UP",
    question: "Which inland IOCL refinery operates under strict SO2/NOx emission curbs inside the Taj Trapezium Zone (TTZ)?",
    options: ["Panipat Refinery", "Mathura Refinery", "Barauni Refinery", "Bina Refinery"],
    answer: "Mathura Refinery",
    explanation: "Mathura Refinery (UP) sits within the 10,400 sq km Taj Trapezium Zone to prevent acid-rain yellowing of the Taj Mahal's marble."
  },
  {
    id: "ORQ_9",
    stateId: "RJ",
    question: "Why does the ~670-km Barmer (Mangala) to Salaya/Bhogat crude oil pipeline require continuous heating and insulation?",
    options: ["Desert sand abrasion", "Barmer crude has very high wax content and solidifies at ambient temperatures", "High sulphur corrosion", "To prevent groundwater contamination"],
    answer: "Barmer crude has very high wax content and solidifies at ambient temperatures",
    explanation: "Mangala crude has a high pour point (~42°C) due to waxiness, making the Barmer–Bhogat line the world's longest continuously heated crude pipeline."
  },
  {
    id: "ORQ_10",
    stateId: "GJ",
    question: "India is the world's 3rd largest crude oil importer (after China and the US) yet exports massive refined fuels primarily due to:",
    options: ["Surplus domestic shale oil", "Massive complex refining capacity led by Jamnagar (DTA/SEZ) and Vadinar", "Zero domestic diesel consumption", "Strategic reserve releases"],
    answer: "Massive complex refining capacity led by Jamnagar (DTA/SEZ) and Vadinar",
    explanation: "India's ~257+ MMTPA refining capacity (anchored by Jamnagar's ~68 MMTPA complex) converts imported sour crude into high-value export fuels."
  },
  {
    id: "ORQ_11",
    stateId: "AP",
    question: "Which sedimentary basin in the Bay of Bengal hosts both the deepwater KG-D6 gas field and promising methane hydrate reserves?",
    options: ["Cambay Basin", "Krishna–Godavari (KG) Basin", "Upper Assam Basin", "Vindhyan Basin"],
    answer: "Krishna–Godavari (KG) Basin",
    explanation: "The KG Basin off Andhra Pradesh hosts Reliance–BP's deepwater KG-D6, Cairn's Ravva shallow-water field, and India's NGHP methane hydrate finds."
  },
  {
    id: "ORQ_12",
    stateId: "HR",
    question: "Which northern inland refinery hosts IOCL's flagship 2G Ethanol Plant converting paddy straw into fuel ethanol?",
    options: ["Bathinda Refinery", "Panipat Refinery", "Mathura Refinery", "Bina Refinery"],
    answer: "Panipat Refinery",
    explanation: "Dedicated in August 2022, IOCL's Panipat 2G Ethanol Plant tackles North India's stubble-burning challenge while blending ethanol into petrol."
  }
];
