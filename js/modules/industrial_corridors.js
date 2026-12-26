// =========================================================================
// INDUSTRIAL, DEFENCE & FREIGHT CORRIDORS (18 OFFICIAL ENTRIES — 2026)
// 11 NICDC Industrial Corridors • 2 DFC Rail Lines • 2 Defence • 3 Hubs
// Line Grammar: SOLID = NICDC | LONG-DASH (10 5) = DFC | DASH-DOT = Defence
// Sources: NICDC.in, DPIIT, DFCCIL, UPEIDA, TIDCO & PIB PRID=2232996 (Feb 2026)
// =========================================================================

const INDUSTRIAL_CORRIDORS_DATA = [
  // --- 11 OFFICIAL NICDC INDUSTRIAL CORRIDORS (SOLID LINES) ---
  {
    id: "COR_DMIC",
    name: "Delhi–Mumbai Industrial Corridor (DMIC)",
    stateId: "RJ",
    state: "UP, HR, RJ, MP, GJ, MH (6 States)",
    region: "Western",
    category: "NICDC Industrial Corridor",
    lengthKm: 1504,
    status: "Operational Nodes / Expanding",
    year: "2007",
    coords: [74.63, 26.45],
    fillColor: "#2563EB",
    routePaths: [
      { name: "DMIC Main Spine (Dadri–Jaipur–Ajmer–Palanpur–Ahmedabad–Surat–JNPA)", color: "#2563EB", width: 3.1, smooth: false, dash: "none", coords: [[77.55,28.55],[76.62,28.19],[76.38,27.99],[75.79,26.91],[74.73,26.58],[73.51,25.70],[72.78,24.76],[72.42,24.17],[72.37,23.60],[72.57,23.02],[73.18,22.31],[72.99,21.71],[72.83,21.17],[72.91,20.37],[72.95,18.95]] },
      { name: "DMIC Jodhpur–Pali–Marwar Node Spur (RJ)", color: "#2563EB", width: 2.0, smooth: false, dash: "3 2", coords: [[73.51,25.70],[73.02,26.24]] },
      { name: "DMIC Vikram Udyogpuri Node Spur (MP)", color: "#2563EB", width: 2.0, smooth: false, dash: "3 2", coords: [[73.18,22.31],[75.69,22.61],[75.78,23.18]] },
      { name: "DMIC Dholera SIR Spur (GJ)", color: "#2563EB", width: 2.0, smooth: false, dash: "3 2", coords: [[72.57,23.02],[72.19,22.25]] },
      { name: "DMIC AURIC (Shendra–Bidkin) Spur (MH)", color: "#2563EB", width: 2.0, smooth: false, dash: "3 2", coords: [[72.95,18.95],[73.79,19.99],[75.34,19.88]] }
    ],
    nodeCoords: [[77.55,28.55,"Dadri"],[76.62,28.19,"Rewari"],[76.38,27.99,"Neemrana–Alwar"],[75.79,26.91,"Jaipur"],[74.73,26.58,"Ajmer–Kishangarh"],[73.51,25.70,"Pali–Marwar"],[73.02,26.24,"Jodhpur (Spur)"],[72.42,24.17,"Palanpur"],[72.37,23.60,"Mehsana"],[72.57,23.02,"Ahmedabad"],[73.18,22.31,"Vadodara"],[75.78,23.18,"Vikram Udyogpuri (MP)"],[72.83,21.17,"Surat"],[73.79,19.99,"Nashik"],[75.34,19.88,"AURIC Shendra–Bidkin"],[72.95,18.95,"JNPA / Mumbai"]],
    localImg: "assets/images/industrial_corridors/COR_DMIC.webp",
    fact: "India's flagship 1st NICDC corridor aligned with WDFC across UP, HR, RJ, MP, GJ & MH with JICA partnership. Tracks Dadri–Jaipur–Ajmer–Palanpur–Ahmedabad–Vadodara–Surat–JNPA with spurs to Jodhpur, Vikram Udyogpuri (Ujjain), Dholera SIR & AURIC (Chhatrapati Sambhajinagar).",
    upscNote: "Distinguish cleanly: AURIC (Shendra–Bidkin) is an eastern DMIC spur in Maharashtra — NOT on the coastal WDFC rail line!"
  },
  {
    id: "COR_AKIC",
    name: "Amritsar–Kolkata Industrial Corridor (AKIC)",
    stateId: "PB",
    state: "PB, HR, UK, UP, BR, JH, WB (7 States)",
    region: "Northern",
    category: "NICDC Industrial Corridor",
    lengthKm: 1839,
    status: "Under Development (6 New NICDP IMCs)",
    year: "2014",
    coords: [80.33, 26.45],
    fillColor: "#059669",
    routePaths: [
      { name: "AKIC Main Spine (Amritsar–Kolkata)", color: "#059669", width: 3.1, smooth: false, dash: "none", coords: [[74.87,31.63],[75.58,31.21],[75.86,30.90],[76.59,30.48],[76.78,30.38],[77.55,29.96],[78.01,27.18],[80.33,26.45],[81.85,25.44],[82.97,25.32],[84.94,24.70],[86.00,23.70],[86.68,23.54],[87.31,23.52],[88.36,22.57]] },
      { name: "AKIC Hisar IMC Spur (HR)", color: "#059669", width: 2.0, smooth: false, dash: "3 2", coords: [[76.78,30.38],[75.72,29.15]] },
      { name: "AKIC Prag Khurpia IMC Spur (UK)", color: "#059669", width: 2.0, smooth: false, dash: "3 2", coords: [[77.55,29.96],[79.48,29.04]] }
    ],
    nodeCoords: [[74.87,31.63,"Amritsar"],[75.58,31.21,"Jalandhar"],[75.86,30.90,"Ludhiana"],[76.59,30.48,"Rajpura–Patiala IMC"],[76.78,30.38,"Ambala"],[75.72,29.15,"Hisar IMC (HR)"],[77.55,29.96,"Saharanpur"],[79.48,29.04,"Khurpia IMC (UK)"],[78.01,27.18,"Agra IMC"],[80.33,26.45,"Kanpur"],[81.85,25.44,"Prayagraj"],[82.97,25.32,"Varanasi"],[84.94,24.70,"Gaya IMC"],[86.00,23.70,"Bokaro"],[86.68,23.54,"Raghunathpur (WB)"],[87.31,23.52,"Durgapur"],[88.36,22.57,"Kolkata"]],
    localImg: "assets/images/industrial_corridors/COR_AKIC.webp",
    fact: "India's longest industrial corridor spanning 7 Indo-Gangetic states from AMRITSAR to Kolkata (aligned with EDFC east of Ludhiana). Key PIB 2026 IMCs: Rajpura–Patiala (PB), Hisar (HR), Prag Khurpia (UK), Agra & Kanpur (UP), Gaya (BR), Bokaro (JH) & Raghunathpur (WB).",
    upscNote: "Origin trap: AKIC starts at AMRITSAR (west of Jalandhar), whereas the EDFC railway starts at SAHNEWAL/LUDHIANA!"
  },
  {
    id: "COR_CBIC",
    name: "Chennai–Bengaluru Industrial Corridor (CBIC)",
    stateId: "TN",
    state: "TN, AP, KA (3 States)",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 560,
    status: "Under Development (3 Priority Nodes)",
    year: "2015",
    coords: [78.95, 12.90],
    fillColor: "#EA580C",
    routePaths: [
      { name: "CBIC Main Spine (Chennai–Bengaluru–Tumakuru)", color: "#EA580C", width: 3.1, smooth: false, dash: "none", coords: [[80.27,13.08],[79.99,12.97],[79.33,12.93],[78.95,12.90],[78.03,12.49],[77.59,12.97],[77.11,13.34]] },
      { name: "CBIC Krishnapatnam–Ponneri Coastal Node Spur", color: "#EA580C", width: 2.2, smooth: false, dash: "3 2", coords: [[80.12,14.25],[80.18,13.34],[80.27,13.08]] }
    ],
    nodeCoords: [[80.12,14.25,"Krishnapatnam (AP)"],[80.18,13.34,"Ponneri (TN)"],[80.27,13.08,"Chennai"],[79.33,12.93,"Ranipet"],[78.95,12.90,"Vellore"],[78.03,12.49,"Krishnagiri"],[77.59,12.97,"Bengaluru"],[77.11,13.34,"Tumakuru"]],
    localImg: "assets/images/industrial_corridors/COR_CBIC.webp",
    fact: "JICA-partnered manufacturing corridor uniting Chennai, Bengaluru & Tumakuru with 3 priority nodes: Tumakuru (KA), Krishnapatnam (AP) & Ponneri (TN). Separate NICDC corridor from its Coimbatore–Kochi extension (ECKC).",
    upscNote: "Partner check: DMIC & CBIC = Japan (JICA); VCIC & OEC (ECEC) = Asian Development Bank (ADB)!"
  },
  {
    id: "COR_ECKC",
    name: "CBIC Extension: Bengaluru–Coimbatore–Kochi (ECKC)",
    stateId: "KL",
    state: "KA, TN, KL (3 States)",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 550,
    status: "Under Development (Palakkad IMC)",
    year: "2020",
    coords: [76.96, 11.02],
    fillColor: "#9A3412",
    routePaths: [
      { name: "ECKC Spine (Hosur–Dharmapuri–Salem–Coimbatore–Palakkad–Kochi)", color: "#9A3412", width: 3.0, smooth: false, dash: "none", coords: [[77.59,12.97],[77.83,12.74],[78.16,12.13],[78.15,11.66],[77.72,11.34],[76.96,11.02],[76.65,10.79],[76.21,10.53],[76.27,9.93]] }
    ],
    nodeCoords: [[77.83,12.74,"Hosur"],[78.16,12.13,"Dharmapuri–Salem"],[78.15,11.66,"Salem"],[77.72,11.34,"Erode"],[76.96,11.02,"Coimbatore"],[76.65,10.79,"Palakkad IMC (KL)"],[76.21,10.53,"Thrissur"],[76.27,9.93,"Kochi"]],
    localImg: "assets/images/industrial_corridors/COR_CBIC.webp",
    fact: "Officially listed as a standalone NICDC corridor extending CBIC southward across the Palakkad Gap to Kochi port. Includes Palakkad Industrial Area (Kerala, NICDP Aug 2024) & Dharmapuri–Salem node (Tamil Nadu).",
    upscNote: "Do NOT confuse ECKC (civilian NICDC corridor reaching Kochi, Kerala) with TNDIC (Defence corridor strictly inside Tamil Nadu)!"
  },
  {
    id: "COR_VCIC",
    name: "Vizag–Chennai Industrial Corridor (VCIC)",
    stateId: "AP",
    state: "Andhra Pradesh, Tamil Nadu (ECIC Phase-1)",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 800,
    status: "Under Development (ADB-backed)",
    year: "2016",
    coords: [81.65, 16.95],
    fillColor: "#0891B2",
    routePaths: [
      { name: "VCIC Coastal Spine (Visakhapatnam–Chennai)", color: "#0891B2", width: 3.1, smooth: false, dash: "none", coords: [[83.30,17.69],[82.25,16.99],[81.14,16.19],[80.65,16.51],[79.49,15.84],[80.04,14.28],[79.70,13.75],[80.27,13.08]] },
      { name: "VCIC Kopparthy–Chittoor Inland Spur (AP)", color: "#0891B2", width: 2.0, smooth: false, dash: "3 2", coords: [[80.04,14.28],[78.79,14.50],[79.10,13.22],[80.27,13.08]] }
    ],
    nodeCoords: [[83.30,17.69,"Visakhapatnam"],[82.25,16.99,"Kakinada"],[81.14,16.19,"Machilipatnam"],[80.65,16.51,"Vijayawada"],[79.49,15.84,"Donakonda"],[80.04,14.28,"Nellore–Krishnapatnam"],[78.79,14.50,"Kopparthy (Kadapa)"],[79.10,13.22,"Chittoor"],[79.70,13.75,"Srikalahasti–Yerpedu"],[80.27,13.08,"Chennai"]],
    localImg: "assets/images/industrial_corridors/COR_VCIC.webp",
    fact: "India's FIRST coastal economic corridor (Phase-1 of ECIC), ADB-supported, beginning cleanly at VISAKHAPATNAM and hugging Andhra's coast south to Chennai. Key nodes: Visakhapatnam, Kakinada, Machilipatnam, Donakonda, Kopparthy (Kadapa) & Chittoor.",
    upscNote: "Starts at Visakhapatnam (AP) — NOT Kakinada/Vijayawada! Connects seamlessly with OEC to the north across the AP–Odisha border."
  },
  {
    id: "COR_OEC",
    name: "Odisha Economic Corridor (OEC)",
    stateId: "OD",
    state: "Odisha (Subarnarekha to Gopalpur)",
    region: "Eastern",
    category: "NICDC Industrial Corridor",
    lengthKm: 450,
    status: "Development Phase (ADB CDP / ECIC)",
    year: "2020",
    coords: [85.82, 20.30],
    fillColor: "#D97706",
    routePaths: [
      { name: "OEC Main Spine (Subarnarekha–Kalinganagar–Bhubaneswar–Gopalpur)", color: "#D97706", width: 3.1, smooth: false, dash: "none", coords: [[87.35,21.60],[86.93,21.49],[86.50,21.05],[86.02,20.97],[85.88,20.46],[85.82,20.30],[85.62,20.18],[84.91,19.26]] },
      { name: "OEC Port Arc (Bhadrak–Dhamra–Kendrapara–Paradip–Cuttack)", color: "#D97706", width: 2.3, smooth: false, dash: "3 2", coords: [[86.50,21.05],[86.95,20.80],[86.42,20.50],[86.62,20.32],[85.88,20.46]] }
    ],
    nodeCoords: [[87.35,21.60,"Subarnarekha"],[86.93,21.49,"Balasore"],[86.50,21.05,"Bhadrak"],[86.95,20.80,"Dhamra"],[86.02,20.97,"Kalinganagar"],[86.42,20.50,"Kendrapara"],[86.62,20.32,"Paradip"],[85.88,20.46,"Cuttack"],[85.82,20.30,"Bhubaneswar"],[84.91,19.26,"Gopalpur"]],
    localImg: "assets/images/industrial_corridors/COR_OEC.webp",
    fact: "Strictly Odisha-based northern arm of the East Coast Economic Corridor running north-to-south in monotone order: Subarnarekha–Balasore–Bhadrak–Kalinganagar–Cuttack–Bhubaneswar–Gopalpur, with a port arc linking Dhamra, Kendrapara & Paradip.",
    upscNote: "Stops at Gopalpur in southern Odisha (does NOT cross into Godavari delta); pairs with Budget 2026–27's Durgapur ECIC node to the north."
  },
  {
    id: "COR_BMIC",
    name: "Bengaluru–Mumbai Industrial Corridor (BMIC)",
    stateId: "KA",
    state: "KA, MH (2 States)",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 1000,
    status: "Under Development (Dharwad & Satara)",
    year: "2013",
    coords: [74.50, 15.85],
    fillColor: "#4F46E5",
    routePaths: [
      { name: "BMIC Spine (Bengaluru–Dharwad–Belagavi–Satara–Pune–Mumbai)", color: "#4F46E5", width: 3.1, smooth: false, dash: "none", coords: [[77.59,12.97],[77.11,13.34],[76.40,14.23],[75.92,14.46],[75.12,15.36],[74.50,15.85],[74.24,16.71],[74.00,17.68],[73.86,18.52],[72.88,19.08]] }
    ],
    nodeCoords: [[77.59,12.97,"Bengaluru"],[77.11,13.34,"Tumakuru"],[76.40,14.23,"Chitradurga"],[75.92,14.46,"Davanagere"],[75.12,15.36,"Dharwad Node"],[74.50,15.85,"Belagavi"],[74.24,16.71,"Kolhapur"],[74.00,17.68,"Satara Node"],[73.86,18.52,"Pune"],[72.88,19.08,"Mumbai"]],
    localImg: "assets/images/industrial_corridors/COR_BMEC.webp",
    fact: "Follows NH-48 connecting Mumbai & Bengaluru via Pune, Satara (approved MH node), Kolhapur, Belagavi, Hubballi–Dharwad (approved KA node), Davanagere, Chitradurga & Tumakuru.",
    upscNote: "Links India's financial & tech capitals; Dharwad & Satara are the two prominent PIB 2026 BMIC nodes."
  },
  {
    id: "COR_HNIC",
    name: "Hyderabad–Nagpur Industrial Corridor (HNIC)",
    stateId: "TS",
    state: "Telangana & Maharashtra",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 500,
    status: "Under Development (Zaheerabad NIMZ)",
    year: "2020",
    coords: [78.35, 19.10],
    fillColor: "#65A30D",
    routePaths: [
      { name: "HNIC Main Spine (Hyderabad–Nizamabad–Adilabad–Wardha–Nagpur)", color: "#65A30D", width: 3.0, smooth: false, dash: "none", coords: [[78.49,17.39],[78.27,18.04],[78.10,18.67],[78.53,19.67],[78.16,20.09],[78.60,20.75],[79.09,21.15]] },
      { name: "HNIC Zaheerabad Phase-1 Node Spur (TS)", color: "#65A30D", width: 2.1, smooth: false, dash: "3 2", coords: [[78.49,17.39],[77.61,17.68]] }
    ],
    nodeCoords: [[78.49,17.39,"Hyderabad"],[77.61,17.68,"Zaheerabad NIMZ"],[78.27,18.04,"Medak"],[78.10,18.67,"Nizamabad"],[78.53,19.67,"Adilabad"],[78.16,20.09,"Yavatmal"],[78.60,20.75,"Wardha"],[79.09,21.15,"Nagpur"]],
    localImg: "assets/images/industrial_corridors/COR_HBMIC.webp",
    fact: "Standalone NICDC corridor running north along NH-44 from Hyderabad through Medak, Nizamabad, Adilabad, Yavatmal & Wardha to Nagpur (MIHAN logistics hub), anchored by the flagship Zaheerabad Phase-1 NIMZ node (Sangareddy, TS).",
    upscNote: "One of THREE distinct Hyderabad corridors in NICDC — HNIC (Zaheerabad), HWIC (Hyderabad Phase-1) & HBIC (Orvakal)!"
  },
  {
    id: "COR_HWIC",
    name: "Hyderabad–Warangal Industrial Corridor (HWIC)",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 150,
    status: "Under Development (Hyderabad Phase-1)",
    year: "2020",
    coords: [79.05, 17.68],
    fillColor: "#0F766E",
    routePaths: [
      { name: "HWIC Spine (Hyderabad–Yadadri–Jangaon–Warangal)", color: "#0F766E", width: 3.1, smooth: false, dash: "none", coords: [[78.49,17.39],[78.89,17.51],[79.16,17.72],[79.59,17.97]] }
    ],
    nodeCoords: [[78.49,17.39,"Hyderabad Phase-1"],[78.89,17.51,"Bhuvanagiri–Yadadri"],[79.16,17.72,"Jangaon"],[79.59,17.97,"Warangal (Textile Park)"]],
    localImg: "assets/images/industrial_corridors/COR_HBMIC.webp",
    fact: "Dedicated Telangana NICDC corridor linking Hyderabad eastward along NH-163 through Bhuvanagiri (Yadadri) & Jangaon to Warangal — boosting Kakatiya Mega Textile Park (PM MITRA) & pharma/IT expansion.",
    upscNote: "Compact standalone NICDC corridor anchored by Hyderabad Phase-1 node and Warangal's PM MITRA mega textile park!"
  },
  {
    id: "COR_HBIC",
    name: "Hyderabad–Bengaluru Industrial Corridor (HBIC)",
    stateId: "AP",
    state: "TS, AP, KA (3 States)",
    region: "Southern",
    category: "NICDC Industrial Corridor",
    lengthKm: 570,
    status: "Under Development (Orvakal IMC)",
    year: "2020",
    coords: [77.95, 15.20],
    fillColor: "#CA8A04",
    routePaths: [
      { name: "HBIC Main Spine (Hyderabad–Mahbubnagar–Kurnool–Anantapur–Bengaluru)", color: "#CA8A04", width: 3.0, smooth: false, dash: "none", coords: [[78.49,17.39],[77.99,16.75],[78.04,15.83],[77.60,14.68],[77.73,13.43],[77.59,12.97]] }
    ],
    nodeCoords: [[78.49,17.39,"Hyderabad"],[77.99,16.75,"Mahbubnagar–Jadcherla"],[78.04,15.83,"Kurnool (Orvakal IMC)"],[77.60,14.68,"Anantapur"],[77.73,13.43,"Chikkaballapur"],[77.59,12.97,"Bengaluru"]],
    localImg: "assets/images/industrial_corridors/COR_HBMIC.webp",
    fact: "Southern NH-44 manufacturing corridor uniting Hyderabad & Bengaluru via Mahbubnagar/Jadcherla (TS), Orvakal Industrial Area in Kurnool (AP, approved under NICDP Aug 2024), Anantapur & Chikkaballapur (KA).",
    upscNote: "Remember AP holds TWO huge NICDP 2024 nodes: Orvakal (HBIC) and Kopparthy (VCIC)!"
  },
  {
    id: "COR_DNIC",
    name: "Delhi–Nagpur Industrial Corridor (DNIC)",
    stateId: "MP",
    state: "DL, UP, MP, MH (4 States)",
    region: "Central",
    category: "NICDC Industrial Corridor",
    lengthKm: 1050,
    status: "Concept / Feasibility (11th NICDC)",
    year: "2021",
    coords: [78.45, 23.60],
    fillColor: "#334155",
    routePaths: [
      { name: "DNIC Central Spine (Delhi–Agra–Gwalior–Jhansi–Sagar–Bhopal–Betul–Nagpur)", color: "#334155", width: 3.1, smooth: false, dash: "none", coords: [[77.21,28.61],[78.01,27.18],[78.18,26.22],[78.57,25.45],[78.74,23.84],[77.41,23.26],[77.90,21.90],[79.09,21.15]] },
      { name: "DNIC Sagar–Narsimhapur–Chhindwara East Link", color: "#334155", width: 2.0, smooth: false, dash: "3 2", coords: [[78.74,23.84],[79.19,22.95],[78.94,22.06],[79.09,21.15]] }
    ],
    nodeCoords: [[77.21,28.61,"Delhi"],[78.01,27.18,"Agra"],[78.18,26.22,"Gwalior"],[78.57,25.45,"Jhansi"],[78.74,23.84,"Sagar"],[77.41,23.26,"Bhopal–Mandideep"],[77.90,21.90,"Betul"],[78.94,22.06,"Chhindwara"],[79.09,21.15,"Nagpur"]],
    localImg: "assets/images/industrial_corridors/COR_DMIC.webp",
    fact: "India's central North–South NICDC backbone running roughly along NH-44 from Delhi through Agra, Gwalior, Jhansi, Sagar, Bhopal/Narmadapuram, Chhindwara & Betul straight into Nagpur — connecting AKIC/DMIC with HNIC.",
    upscNote: "Completes all 11 official NICDC Industrial Corridors! Nagpur acts as the central 'Zero Mile' multimodal logistics nexus."
  },

  // --- 2 DEDICATED FREIGHT CORRIDORS (LONG-DASHED 10 5 RAIL LINES) ---
  {
    id: "COR_WDFC",
    name: "Western Dedicated Freight Corridor (WDFC)",
    stateId: "GJ",
    state: "UP, HR, RJ, GJ, MH (Coastal Rail Spine)",
    region: "Western",
    category: "Dedicated Freight Corridor",
    lengthKm: 1506,
    status: "93%+ Operational (Final JNPT 2026)",
    year: "2006",
    coords: [72.83, 21.17],
    fillColor: "#0284C7",
    routePaths: [
      { name: "WDFC Coastal Rail (Dadri–Rewari–Phulera–Marwar–Palanpur–Vadodara–Surat–Vapi–Vasai–JNPA)", color: "#0284C7", width: 2.8, smooth: false, dash: "10 5", coords: [[77.55,28.55],[76.62,28.19],[75.25,26.86],[73.60,25.72],[72.42,24.17],[72.37,23.60],[72.47,23.00],[73.18,22.31],[72.99,21.71],[72.83,21.17],[72.91,20.37],[72.82,19.39],[72.95,18.95]] }
    ],
    nodeCoords: [[77.55,28.55,"Dadri"],[76.62,28.19,"Rewari"],[75.25,26.86,"Phulera"],[73.60,25.72,"Marwar"],[72.42,24.17,"Palanpur"],[72.47,23.00,"Sanand"],[73.18,22.31,"Vadodara"],[72.83,21.17,"Surat"],[72.91,20.37,"Vapi"],[72.82,19.39,"Vasai / Vaitarna"],[72.95,18.95,"JNPA"]],
    localImg: "assets/images/industrial_corridors/COR_WDFC.webp",
    fact: "1,506-km heavy-haul electrified double-line freight railway by DFCCIL (JICA-funded) running strictly along the western coast south of Gujarat: Vadodara → Bharuch → Surat → Vapi → Vasai/Vaitarna → JNPA. Engineered for double-stack containers (7.57 m OHE).",
    upscNote: "Zero inland detour in Maharashtra! Compare with EDFC (1,337 km, World Bank, Sahnewal/Ludhiana–Sonnagar)."
  },
  {
    id: "COR_EDFC",
    name: "Eastern Dedicated Freight Corridor (EDFC)",
    stateId: "BR",
    state: "PB, HR, UP, BR (Sahnewal–Sonnagar)",
    region: "Eastern",
    category: "Dedicated Freight Corridor",
    lengthKm: 1337,
    status: "Fully Commissioned (100%)",
    year: "2006",
    coords: [81.85, 25.44],
    fillColor: "#16A34A",
    routePaths: [
      { name: "EDFC Rail Spine (Sahnewal/Ludhiana–Ambala–Khurja–Kanpur–Prayagraj–DDU–Sonnagar)", color: "#16A34A", width: 2.8, smooth: false, dash: "10 5", coords: [[75.95,30.84],[76.78,30.38],[77.55,29.96],[77.71,28.98],[77.84,28.25],[80.33,26.45],[80.81,25.92],[81.85,25.44],[83.12,25.28],[84.02,24.95],[84.18,24.91]] },
      { name: "EDFC Khurja–Dadri Link Line", color: "#16A34A", width: 2.2, smooth: false, dash: "10 5", coords: [[77.84,28.25],[77.55,28.55]] }
    ],
    nodeCoords: [[75.95,30.84,"Sahnewal (Ludhiana)"],[76.78,30.38,"Ambala"],[77.55,29.96,"Saharanpur"],[77.84,28.25,"Khurja"],[80.33,26.45,"Kanpur"],[81.85,25.44,"Prayagraj"],[83.12,25.28,"Pt. DDU Jn"],[84.18,24.91,"Sonnagar (BR)"]],
    localImg: "assets/images/industrial_corridors/COR_EDFC.webp",
    fact: "1,337-km fully commissioned electrified freight spine starting at SAHNEWAL (Ludhiana, Punjab — NOT Amritsar!) through Ambala, Saharanpur, Khurja, Kanpur, Prayagraj & DDU to Sonnagar (Bihar). Links to WDFC at Dadri via the Khurja–Dadri feeder line.",
    upscNote: "World Bank-assisted bulk/coal freight corridor; combined operational DFC network (WDFC+EDFC) totals ~2,843 km!"
  },

  // --- 2 DEFENCE INDUSTRIAL CORRIDORS (BOLD DASH-DOT 7 3 2 3) ---
  {
    id: "COR_UPDIC",
    name: "UP Defence Industrial Corridor (UPDIC)",
    stateId: "UP",
    state: "Uttar Pradesh (6 Official Nodes)",
    region: "Northern",
    category: "Defence Corridor",
    lengthKm: 600,
    status: "Operational / Expanding (6 Nodes)",
    year: "2018",
    coords: [79.85, 26.25],
    fillColor: "#BE123C",
    routePaths: [
      { name: "UP Defence 6-Node Ring (Aligarh–Agra–Jhansi–Chitrakoot–Kanpur–Lucknow)", color: "#BE123C", width: 3.1, smooth: false, dash: "7 3 2 3", coords: [[78.08,27.89],[78.01,27.18],[78.57,25.45],[80.91,25.20],[80.33,26.45],[80.95,26.85],[78.08,27.89]] },
      { name: "UP Defence Kanpur–Jhansi Spine", color: "#BE123C", width: 2.3, smooth: false, dash: "7 3 2 3", coords: [[80.33,26.45],[78.57,25.45]] }
    ],
    nodeCoords: [[78.08,27.89,"Aligarh"],[78.01,27.18,"Agra"],[78.57,25.45,"Jhansi"],[80.91,25.20,"Chitrakoot"],[80.33,26.45,"Kanpur"],[80.95,26.85,"Lucknow"]],
    localImg: "assets/images/industrial_corridors/COR_UPDIC.webp",
    fact: "India's northern Defence Industrial Corridor (managed by UPEIDA) comprising strictly 6 Uttar Pradesh nodes: Aligarh, Agra, Jhansi, Chitrakoot, Kanpur & Lucknow (BrahMos missile unit, ammunition complex, Bharat Dynamics).",
    upscNote: "All 6 UPDIC nodes are in UP — Varanasi & Prayagraj are NOT notified defence nodes!"
  },
  {
    id: "COR_TNDIC",
    name: "Tamil Nadu Defence Industrial Corridor (TNDIC)",
    stateId: "TN",
    state: "Tamil Nadu (5 Official Nodes — TN Only)",
    region: "Southern",
    category: "Defence Corridor",
    lengthKm: 400,
    status: "Operational / Expanding (5 Nodes)",
    year: "2018",
    coords: [78.70, 11.45],
    fillColor: "#DB2777",
    routePaths: [
      { name: "TN Defence 5-Node Pentagon (Chennai–Hosur–Salem–Coimbatore–Trichy)", color: "#DB2777", width: 3.1, smooth: false, dash: "7 3 2 3", coords: [[80.27,13.08],[77.83,12.74],[78.15,11.66],[76.96,11.02],[78.70,10.79],[80.27,13.08]] },
      { name: "TN Defence Salem–Tiruchirappalli Axis", color: "#DB2777", width: 2.3, smooth: false, dash: "7 3 2 3", coords: [[78.15,11.66],[78.70,10.79]] }
    ],
    nodeCoords: [[80.27,13.08,"Chennai (Coastal)"],[77.83,12.74,"Hosur"],[78.15,11.66,"Salem"],[76.96,11.02,"Coimbatore"],[78.70,10.79,"Tiruchirappalli"]],
    localImg: "assets/images/industrial_corridors/COR_TNDIC.webp",
    fact: "India's southern Defence Industrial Corridor (managed by TIDCO) forming a 5-node pentagon STRICTLY WITHIN TAMIL NADU: Chennai, Hosur, Salem, Coimbatore & Tiruchirappalli (leveraging Avadi HVF, Ordnance Factories & BHEL).",
    upscNote: "All 5 TNDIC nodes lie in Tamil Nadu — Kerala is NOT part of TNDIC (only ECKC/CBIC extends to Palakkad & Kochi)!"
  },

  // --- 3 FLAGSHIP HUBS (UNIFORM CRISP DIAMOND/RING HUB PINS) ---
  {
    id: "COR_DHOLERA",
    name: "Dholera Special Investment Region (SIR)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Flagship Industrial Hub",
    lengthKm: 920,
    status: "Operational Phase-I (920 sq km)",
    year: "2009",
    coords: [72.1945, 22.2485],
    fillColor: "#0EA5E9",
    isFlagshipHub: true,
    polyCoords: [[[72.42,22.25],[72.39,22.14],[72.31,22.05],[72.19,22.02],[72.07,22.05],[71.99,22.14],[71.97,22.25],[71.99,22.36],[72.07,22.45],[72.19,22.48],[72.31,22.45],[72.39,22.36],[72.42,22.25]]],
    localImg: "assets/images/industrial_corridors/COR_DHOLERA.webp",
    fact: "India's first greenfield smart industrial city under DMIC (~920 sq km along Gulf of Khambhat, Ahmedabad district). Hosts India's FIRST commercial semiconductor fab (Tata Electronics–PSMC JV) + Dholera Solar Park & greenfield airport.",
    upscNote: "Managed by DSIRDA/DICDL; ancient Harappan port city Lothal sits ~25 km north of Dholera!"
  },
  {
    id: "COR_GIFT",
    name: "GIFT City (Gujarat Intl Finance Tec-City)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Flagship Industrial Hub",
    lengthKm: 4,
    status: "Operational (India's 1st IFSC)",
    year: "2015",
    coords: [72.6833, 23.1605],
    fillColor: "#F59E0B",
    isFlagshipHub: true,
    polyCoords: [[[72.88,23.16],[72.85,23.06],[72.78,22.99],[72.68,22.96],[72.58,22.99],[72.51,23.06],[72.48,23.16],[72.51,23.26],[72.58,23.33],[72.68,23.36],[72.78,23.33],[72.85,23.26],[72.88,23.16]]],
    localImg: "assets/images/industrial_corridors/COR_GIFT.webp",
    fact: "India's first operational International Financial Services Centre (IFSC) on the Sabarmati River near Gandhinagar, regulated by unified authority IFSCA (est. 2020) combining RBI, SEBI, IRDAI & PFRDA powers.",
    upscNote: "Hosts IIBX (India International Bullion Exchange) and India's offshore aircraft leasing & green finance hub."
  },
  {
    id: "COR_DADRI",
    name: "Greater Noida / Dadri Multimodal Logistics Hub",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Flagship Industrial Hub",
    lengthKm: 823,
    status: "Under Development (WDFC–EDFC Junction)",
    year: "2020",
    coords: [77.5586, 28.5503],
    fillColor: "#14B8A6",
    isFlagshipHub: true,
    polyCoords: [[[77.78,28.55],[77.75,28.44],[77.67,28.36],[77.56,28.33],[77.45,28.36],[77.37,28.44],[77.34,28.55],[77.37,28.66],[77.45,28.74],[77.56,28.77],[77.67,28.74],[77.75,28.66],[77.78,28.55]]],
    localImg: "assets/images/industrial_corridors/COR_DADRI.webp",
    fact: "Integrated Industrial Township Greater Noida (IITGNL) housing the mega MMLH & MMTH at Dadri — the northern junction where WDFC (JNPA–Dadri) meets EDFC (Sahnewal/Ludhiana–Sonnagar).",
    upscNote: "Directly connected to Noida International Airport (Jewar DXN, operational June 2026) and Yamuna Expressway."
  }
];

const INDUSTRIAL_CORRIDORS_PRELIMS_QS = [
  { id: "CORQ_1", stateId: "GJ", question: "Which two flagship National Industrial Corridors are developed with Japanese (JICA) collaboration?", options: ["DMIC and CBIC", "VCIC and OEC", "BMIC and AKIC", "OEC and HBIC"], answer: "DMIC and CBIC", explanation: "DMIC & CBIC have JICA/Japanese partnerships; VCIC & OEC (East Coast) are supported by ADB." },
  { id: "CORQ_2", stateId: "UP", question: "At which strategic hub do WDFC and EDFC converge in northern India?", options: ["Kanpur", "Dadri (Greater Noida)", "Ahmedabad", "Nagpur"], answer: "Dadri (Greater Noida)", explanation: "Dadri hosts the northern MMLH/MMTH junction connecting WDFC (to JNPA) and EDFC (via the Khurja–Dadri feeder)." },
  { id: "CORQ_3", stateId: "UP", question: "Which city is NOT one of the six notified nodes of the Uttar Pradesh Defence Industrial Corridor (UPDIC)?", options: ["Aligarh", "Jhansi", "Varanasi", "Chitrakoot"], answer: "Varanasi", explanation: "UPDIC's 6 nodes are Aligarh, Agra, Jhansi, Chitrakoot, Kanpur, and Lucknow (NOT Varanasi or Prayagraj)." },
  { id: "CORQ_4", stateId: "TN", question: "The five-node pentagon of the Tamil Nadu Defence Industrial Corridor (TNDIC) comprises Chennai, Hosur, Salem, Coimbatore, and:", options: ["Madurai", "Thoothukudi", "Tiruchirappalli", "Palakkad"], answer: "Tiruchirappalli", explanation: "All 5 TNDIC nodes lie strictly within Tamil Nadu (Chennai, Hosur, Salem, Coimbatore, Tiruchirappalli)." },
  { id: "CORQ_5", stateId: "PB", question: "Which pair accurately matches the western/northern terminal points of AKIC and EDFC?", options: ["AKIC: Amritsar | EDFC: Ludhiana (Sahnewal)", "AKIC: Ludhiana | EDFC: Amritsar", "Both start at Amritsar", "Both start at Dadri"], answer: "AKIC: Amritsar | EDFC: Ludhiana (Sahnewal)", explanation: "AKIC spans Amritsar to Kolkata (7 states), while the commissioned EDFC freight rail starts at Sahnewal (Ludhiana) to Sonnagar (1,337 km)." },
  { id: "CORQ_6", stateId: "GJ", question: "Which statutory unified regulator headquartered at GIFT City oversees India's IFSC?", options: ["PFRDA", "IFSCA", "IBBI", "TRAI"], answer: "IFSCA", explanation: "IFSCA unifies RBI, SEBI, IRDAI & PFRDA powers inside GIFT City IFSC (Gandhinagar, Gujarat)." },
  { id: "CORQ_7", stateId: "GJ", question: "India's first commercial semiconductor fab (Tata Electronics–PSMC) is situated in:", options: ["AURIC (Shendra–Bidkin)", "Dholera SIR", "Tumakuru", "Gaya IMC"], answer: "Dholera SIR", explanation: "Dholera SIR (~920 sq km on the Gulf of Khambhat) anchors DMIC's semiconductor & solar hub." },
  { id: "CORQ_8", stateId: "WB", question: "Union Budget 2026–27 announced an integrated East Coast Industrial Corridor with a key anchor node at:", options: ["Shillong", "Durgapur", "Bikaner", "Surat"], answer: "Durgapur", explanation: "Union Budget 2026–27 highlighted Durgapur (West Bengal) as an anchor node on the East Coast Industrial Corridor." },
  { id: "CORQ_9", stateId: "AP", question: "Which multilateral bank backed the Vizag–Chennai Industrial Corridor (VCIC) & Odisha Economic Corridor (OEC) CDP?", options: ["African Development Bank", "Asian Development Bank (ADB)", "European Investment Bank", "IMF"], answer: "Asian Development Bank (ADB)", explanation: "ADB supports India's East Coast Economic Corridor comprising VCIC (starting at Visakhapatnam) and OEC (in Odisha)." },
  { id: "CORQ_10", stateId: "KL", question: "Which state received the Palakkad Industrial Area node (NICDP Aug 2024) under the extension of CBIC to Kochi via Coimbatore (ECKC)?", options: ["Karnataka", "Kerala", "Goa", "Telangana"], answer: "Kerala", explanation: "ECKC extends CBIC across the Palakkad Gap to Kochi; Palakkad is Kerala's flagship NICDP smart city node." },
  { id: "CORQ_11", stateId: "MP", question: "How many official Industrial Corridors are being developed under the Government of India's NICDC programme?", options: ["7", "9", "11", "15"], answer: "11", explanation: "GoI approved 11 NICDC corridors: DMIC, AKIC, CBIC, ECKC, VCIC, OEC, BMIC, HNIC, HWIC, HBIC & DNIC." },
  { id: "CORQ_12", stateId: "TS", question: "Which flagship NIMZ / industrial node anchors the Hyderabad–Nagpur Industrial Corridor (HNIC)?", options: ["Orvakal", "Zaheerabad", "Kopparthy", "Gopalpur"], answer: "Zaheerabad", explanation: "Zaheerabad Phase-1 (Telangana) anchors HNIC; Orvakal (AP) anchors HBIC; Kopparthy (AP) anchors VCIC." },
  { id: "CORQ_13", stateId: "MH", question: "Along Maharashtra, which alignment accurately describes WDFC vs DMIC's AURIC (Shendra–Bidkin) node?", options: ["WDFC hugs the coast to JNPA; AURIC is an eastern DMIC spur", "WDFC detours through Aurangabad", "AURIC is part of EDFC", "WDFC terminates at Pune"], answer: "WDFC hugs the coast to JNPA; AURIC is an eastern DMIC spur", explanation: "DFCCIL's WDFC runs directly along Vadodara → Surat → Vapi → Vasai/Vaitarna → JNPA; AURIC is a separate inland DMIC node." },
  { id: "CORQ_14", stateId: "MP", question: "Which 11th NICDC corridor passes through Gwalior, Jhansi, Sagar, Bhopal, and Betul to link Delhi directly with Nagpur?", options: ["BMIC", "DNIC (Delhi–Nagpur)", "OEC", "VCIC"], answer: "DNIC (Delhi–Nagpur)", explanation: "DNIC runs roughly north–south along NH-44 connecting Delhi/Agra through MP to Nagpur's central multimodal hub." }
];
