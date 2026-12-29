// =========================================================================
// PIPELINES, THERMAL & HYDRO POWER STATIONS OF INDIA (32 ITEMS)
// 9 Oil & Gas Pipelines • 14 Thermal Power Stations • 9 Hydro & Pumped Storage
// Strictly zero ES imports/exports; all coordinates within India (68°–97°E, 8°–36°N)
// =========================================================================

const PIPELINES_POWER_DATA = [
  // --- OIL & GAS PIPELINE (9) ---
  {
    id: "PP_HVJ",
    name: "HVJ / HBJ Natural Gas Pipeline",
    stateId: "MP",
    state: "Gujarat • Madhya Pradesh • Rajasthan • Uttar Pradesh",
    region: "Central",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-01",
    operator: "GAIL (India) Ltd",
    lengthKm: 1800,
    districts: ["Hazira (Surat)", "Bharuch", "Jhabua", "Vijaipur (Guna)", "Jhansi", "Auraiya", "Jagdishpur (Amethi)"],
    coords: [77.2660, 24.4430],
    fillColor: "#F59E0B",
    routePaths: [
      {
        name: "HVJ Main Trunk (Hazira → Vijaipur → Jagdishpur)",
        color: "#F59E0B",
        width: 3.2,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [72.6480, 21.1160],
          [72.9959, 21.7051],
          [73.1812, 22.3072],
          [74.5910, 22.7675],
          [75.0367, 23.3315],
          [77.2660, 24.4430],
          [78.5685, 25.4484],
          [79.5120, 26.4650],
          [81.6150, 26.4470]
        ]
      },
      {
        name: "Northern Spur (Vijaipur → Kota → Babrala / Dadri)",
        color: "#D97706",
        width: 2.2,
        dash: "4 3",
        opacity: 0.85,
        coords: [
          [77.2660, 24.4430],
          [75.8648, 25.2138],
          [76.3480, 26.0173],
          [77.6737, 27.4924],
          [78.3800, 28.2500],
          [77.6110, 28.5980]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_HVJ.webp",
    fact: "India's first cross-state natural gas trunkline (commissioned 1987–89 by GAIL) linking Hazira (Gujarat) through Vijaipur (MP) to Jagdishpur (UP); originally ~1,800 km, now expanded via HVJ/VDPL/GREP to ~3,474 km.",
    upscNote: "Classic NCERT & Prelims staple! Built to feed 6 major fertilizer plants (incl. Bijapur/Vijaipur, Sawai Madhopur, Jagdishpur, Shahjahanpur, Aonla, Babrala) and gas power stations (Auraiya, Anta, Dadri). Anchored India's western-to-northern industrial gas corridor."
  },
  {
    id: "PP_URJA_GANGA",
    name: "Pradhan Mantri Urja Ganga (JHBDPL)",
    stateId: "BR",
    state: "UP • Bihar • Jharkhand • West Bengal • Odisha (BGPL → Assam)",
    region: "Eastern",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-02",
    operator: "GAIL (India) Ltd",
    lengthKm: 3306,
    districts: ["Jagdishpur (Amethi)", "Varanasi", "Gaya (Dobhi)", "Bokaro", "Durgapur", "Haldia", "Angul", "Dhamra", "Barauni", "Guwahati"],
    coords: [85.1376, 25.5941],
    fillColor: "#0EA5E9",
    routePaths: [
      {
        name: "JHBDPL Mainline (Jagdishpur → Varanasi → Gaya → Bokaro → Haldia)",
        color: "#0EA5E9",
        width: 3.2,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [81.6150, 26.4470],
          [82.0600, 25.5500],
          [83.0104, 25.3176],
          [84.9100, 24.5300],
          [86.1511, 23.6693],
          [87.3119, 23.5204],
          [88.0700, 22.0667]
        ]
      },
      {
        name: "Odisha / Dhamra Spur (Bokaro → Ranchi → Angul → Paradip → Dhamra)",
        color: "#0284C7",
        width: 2.3,
        dash: "4 3",
        opacity: 0.86,
        coords: [
          [86.1511, 23.6693],
          [85.3096, 23.3441],
          [85.1012, 20.8409],
          [86.6085, 20.3165],
          [86.9560, 20.8080]
        ]
      },
      {
        name: "BGPL Extension (Dobhi → Patna → Barauni → Guwahati)",
        color: "#38BDF8",
        width: 2.3,
        dash: "4 4",
        opacity: 0.85,
        coords: [
          [84.9100, 24.5300],
          [85.1376, 25.5941],
          [86.0200, 25.4700],
          [87.4753, 25.7771],
          [88.4318, 26.7271],
          [91.7362, 26.1445]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_URJA_GANGA.webp",
    fact: "Flagship Jagdishpur–Haldia–Bokaro–Dhamra Natural Gas Pipeline (JHBDPL) bringing piped gas to Eastern India, with a ~729 km Barauni–Guwahati (BGPL) link feeding the North-East Gas Grid.",
    upscNote: "GAIL had laid over 97.6% of the integrated Urja Ganga system by April 2025 (~3,272 km operational). Revives closed fertilizer plants at Gorakhpur, Barauni, Sindri & Talcher and connects directly to Dhamra LNG terminal and IGGL at Guwahati."
  },
  {
    id: "PP_IGGL",
    name: "Indradhanush North-East Gas Grid (IGGL)",
    stateId: "AS",
    state: "Assam • Arunachal • Nagaland • Manipur • Mizoram • Tripura • Meghalaya • Sikkim",
    region: "North-Eastern",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-03",
    operator: "IGGL (JV: IOCL, ONGC, GAIL, OIL, NRL)",
    lengthKm: 1656,
    districts: ["Guwahati", "Itanagar", "Numaligarh", "Dibrugarh", "Kohima", "Imphal", "Aizawl", "Agartala", "Shillong", "Gangtok"],
    coords: [91.7362, 26.1445],
    fillColor: "#10B981",
    routePaths: [
      {
        name: "Assam Valley Trunk (Guwahati → Numaligarh → Dibrugarh)",
        color: "#10B981",
        width: 3.1,
        dash: "6 3",
        opacity: 0.92,
        coords: [
          [91.7362, 26.1445],
          [92.6840, 26.3480],
          [93.7240, 26.6310],
          [94.2167, 26.7509],
          [94.9120, 27.4728]
        ]
      },
      {
        name: "Arunachal Spur (Numaligarh → Gohpur → Itanagar)",
        color: "#059669",
        width: 2.3,
        dash: "4 3",
        opacity: 0.88,
        coords: [
          [93.7240, 26.6310],
          [93.6300, 26.8800],
          [93.6053, 27.0844]
        ]
      },
      {
        name: "Eastern Hills Spur (Numaligarh → Dimapur → Kohima → Imphal)",
        color: "#34D399",
        width: 2.3,
        dash: "4 3",
        opacity: 0.88,
        coords: [
          [93.7240, 26.6310],
          [93.7266, 25.9091],
          [94.1086, 25.6751],
          [93.9368, 24.8170]
        ]
      },
      {
        name: "Barak–Tripura–Meghalaya Arc (Guwahati → Shillong → Silchar → Agartala)",
        color: "#047857",
        width: 2.4,
        dash: "5 3",
        opacity: 0.88,
        coords: [
          [91.7362, 26.1445],
          [91.8933, 25.5788],
          [92.7789, 24.8333],
          [92.2000, 24.3000],
          [91.2868, 23.8315]
        ]
      },
      {
        name: "Mizoram Spur (Panisagar → Aizawl)",
        color: "#10B981",
        width: 2.0,
        dash: "3 3",
        opacity: 0.85,
        coords: [
          [92.2000, 24.3000],
          [92.7176, 23.7271]
        ]
      },
      {
        name: "Sikkim Feeder (Siliguri → Gangtok)",
        color: "#059669",
        width: 2.2,
        dash: "4 3",
        opacity: 0.85,
        coords: [
          [88.4318, 26.7271],
          [88.6138, 27.3314]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_IGGL.webp",
    fact: "Ambitious 1,656 km North-East Gas Grid (NEGG) interconnecting the capitals & demand centres of all 8 North-Eastern states (including Sikkim) with the National Gas Grid via BGPL.",
    upscNote: "Memorize the 5-PSU Joint Venture behind IGGL: IOCL, ONGC, GAIL, OIL & NRL (equal 20% stake). Reached ~88.6% physical progress by Sept 2026, supplying gas to Numaligarh Refinery and first-ever national grid gas to Nagaland (Aug 2026); Aizawl spur underway."
  },
  {
    id: "PP_SMPL",
    name: "Salaya–Mathura Crude Pipeline (SMPL)",
    stateId: "RJ",
    state: "Gujarat • Rajasthan • Uttar Pradesh • Haryana • Punjab",
    region: "Western",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-04",
    operator: "IOCL",
    lengthKm: 2663,
    districts: ["Vadinar / Salaya", "Viramgam", "Koyali (Vadodara)", "Chaksu (Jaipur)", "Mathura", "Panipat", "Jalandhar"],
    coords: [75.9500, 26.6000],
    fillColor: "#8B5CF6",
    routePaths: [
      {
        name: "SMPL Crude Mainline (Salaya/Vadinar → Viramgam → Chaksu → Mathura → Panipat → Jalandhar)",
        color: "#8B5CF6",
        width: 3.1,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [69.6960, 22.4440],
          [72.0500, 23.1200],
          [72.7800, 24.4800],
          [73.3234, 25.7711],
          [74.6399, 26.4499],
          [75.9500, 26.6000],
          [77.6737, 27.4924],
          [76.9635, 29.3909],
          [75.5762, 31.3260]
        ]
      },
      {
        name: "Koyali Refinery Spur (Viramgam → Koyali / Vadodara)",
        color: "#7C3AED",
        width: 2.2,
        dash: "4 3",
        opacity: 0.85,
        coords: [
          [72.0500, 23.1200],
          [73.1100, 22.3600]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_SMPL.webp",
    fact: "IndianOil's longest crude oil pipeline system (2,663 km, 25 MMTPA), carrying imported crude unloaded via offshore SPM buoys at Vadinar/Salaya to inland refineries at Koyali, Mathura & Panipat.",
    upscNote: "Key Prelims trap: SMPL carries CRUDE OIL (not natural gas or LPG) using offshore Single Point Mooring (SPM) facilities at Vadinar (Gulf of Kutch) that handle VLCC tankers; tank farms sit at Vadinar, Viramgam & Chaksu (Jaipur)."
  },
  {
    id: "PP_MPPL",
    name: "Mundra–Panipat Crude Pipeline (MPPL)",
    stateId: "GJ",
    state: "Gujarat • Rajasthan • Haryana",
    region: "Western",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-05",
    operator: "IOCL",
    lengthKm: 1194,
    districts: ["Mundra", "Gandhidham (Churwa)", "Palanpur", "Ajmer", "Rewari", "Panipat"],
    coords: [74.6399, 26.4499],
    fillColor: "#6366F1",
    routePaths: [
      {
        name: "MPPL Crude Corridor (Mundra → Palanpur → Ajmer → Rewari → Panipat)",
        color: "#6366F1",
        width: 3.0,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [69.7213, 22.8394],
          [70.1337, 23.0753],
          [72.4383, 24.1724],
          [74.6399, 26.4499],
          [76.6346, 27.5530],
          [76.6191, 28.1990],
          [76.9635, 29.3909]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_MPPL.webp",
    fact: "1,194 km IOCL crude oil pipeline (8.4 MMTPA) transporting imported crude from Mundra port (Gulf of Kutch) via Churwa/Gandhidham, Palanpur, Ajmer & Rewari to Panipat Refinery (Haryana).",
    upscNote: "Hooks up to the former Kandla–Bhatinda corridor near Churwa (Gandhidham). Distinct from SMPL — originates on the northern shore of Gulf of Kutch (Mundra) rather than southern shore (Vadinar/Salaya)."
  },
  {
    id: "PP_PHPL",
    name: "Paradip–Hyderabad Product Pipeline (PHPL)",
    stateId: "AP",
    state: "Odisha • Andhra Pradesh • Telangana",
    region: "Southern",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-06",
    operator: "IOCL",
    lengthKm: 1212,
    districts: ["Paradip", "Berhampur", "Visakhapatnam", "Rajahmundry", "Vijayawada", "Hyderabad"],
    coords: [83.2185, 17.6868],
    fillColor: "#14B8A6",
    routePaths: [
      {
        name: "PHPL Product Trunk (Paradip → Berhampur → Vizag → Vijayawada → Hyderabad)",
        color: "#14B8A6",
        width: 3.1,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [86.6085, 20.3165],
          [84.7941, 19.3150],
          [83.2185, 17.6868],
          [81.8040, 17.0005],
          [80.6480, 16.5062],
          [79.6239, 17.1415],
          [78.4867, 17.3850]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_PHPL.webp",
    fact: "1,212 km cross-country petroleum product pipeline (multi-product: petrol, diesel, ATF) evacuating refined fuel from IOCL's Paradip Refinery along the East Coast to Hyderabad.",
    upscNote: "Runs parallel to the eastern coastal plain across Odisha & AP before turning inland along the Krishna–Musi corridor to Telangana; serves major fuel depots at Berhampur, Visakhapatnam, Atchutapuram, Rajahmundry & Vijayawada."
  },
  {
    id: "PP_JLPL",
    name: "Jamnagar–Loni LPG Pipeline (JLPL)",
    stateId: "RJ",
    state: "Gujarat • Rajasthan • Haryana • Uttar Pradesh",
    region: "Western",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-07",
    operator: "GAIL (India) Ltd",
    lengthKm: 1410,
    districts: ["Jamnagar", "Ahmedabad", "Abu Road", "Ajmer", "Jaipur", "Loni (Ghaziabad)"],
    coords: [75.7873, 26.9124],
    fillColor: "#EC4899",
    routePaths: [
      {
        name: "JLPL Main LPG Line (Jamnagar → Ahmedabad → Ajmer → Jaipur → Loni)",
        color: "#EC4899",
        width: 3.1,
        dash: "6 3",
        opacity: 0.92,
        coords: [
          [70.0577, 22.4707],
          [72.0500, 23.1200],
          [72.5714, 23.0225],
          [72.4383, 24.1724],
          [72.7800, 24.4800],
          [74.6399, 26.4499],
          [75.7873, 26.9124],
          [76.6346, 27.5530],
          [77.2400, 28.2700],
          [77.2850, 28.7520]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_JLPL.webp",
    fact: "World's longest dedicated LPG pipeline (~1,410 km incl. feeder loops; ~1,269 km main trunk), operated by GAIL from Jamnagar (Gujarat) through Rajasthan & Haryana to Loni (Ghaziabad, UP).",
    upscNote: "Frequent Prelims MCQ! Distinguish from SMPL (crude) and HVJ (natural gas): Jamnagar–Loni exclusively transports Liquefied Petroleum Gas (LPG), replacing thousands of hazardous road/rail LPG tankers daily."
  },
  {
    id: "PP_KKMBPL",
    name: "Kochi–Koottanad–Mangaluru–Bengaluru Gas Pipeline",
    stateId: "KL",
    state: "Kerala • Karnataka • Tamil Nadu",
    region: "Southern",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-08",
    operator: "GAIL (India) Ltd",
    lengthKm: 925,
    districts: ["Kochi (Puthuvype)", "Koottanad", "Kozhikode", "Kannur", "Mangaluru", "Palakkad", "Coimbatore", "Bengaluru"],
    coords: [76.1000, 10.8000],
    fillColor: "#06B6D4",
    routePaths: [
      {
        name: "Coastal Leg (Kochi LNG → Koottanad → Kozhikode → Mangaluru)",
        color: "#06B6D4",
        width: 3.1,
        dash: "6 3",
        opacity: 0.92,
        coords: [
          [76.2200, 9.9900],
          [76.2144, 10.5276],
          [76.1000, 10.8000],
          [75.7804, 11.2588],
          [75.3704, 11.8745],
          [74.9869, 12.4996],
          [74.8560, 12.9141]
        ]
      },
      {
        name: "Inland Palakkad–Bengaluru Spur (Koottanad → Palakkad → Coimbatore → Bengaluru)",
        color: "#0891B2",
        width: 2.3,
        dash: "4 3",
        opacity: 0.85,
        coords: [
          [76.1000, 10.8000],
          [76.6548, 10.7867],
          [76.9558, 11.0168],
          [78.1460, 11.6643],
          [78.1582, 12.1211],
          [77.8253, 12.7409],
          [77.5946, 12.9716]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_KKMBPL.webp",
    fact: "Evacuates regasified LNG from Petronet's Puthuvype terminal (Kochi) north along the Malabar coast to Mangaluru (~450 km, dedicated Jan 2021) and east through the Palakkad Gap toward Bengaluru.",
    upscNote: "Key Southern gas grid link passing Kerala, Tamil Nadu & Karnataka! Koottanad (Palakkad) is the crucial bifurcation node. Supplies FACT (Kochi) and MCF (Mangaluru) fertilizer plants and Malabar CGD networks."
  },
  {
    id: "PP_MBPL",
    name: "Mehsana–Bhatinda Gas Pipeline (MBPL)",
    stateId: "RJ",
    state: "Gujarat • Rajasthan • Haryana • Punjab",
    region: "Western",
    category: "Oil & Gas Pipeline",
    officialCode: "PIP-09",
    operator: "GSPL India Gasnet Ltd (GIGL)",
    lengthKm: 1940,
    districts: ["Mehsana", "Palanpur", "Pali", "Ajmer", "Sikar", "Hanumangarh", "Bathinda"],
    coords: [75.1398, 27.6094],
    fillColor: "#EAB308",
    routePaths: [
      {
        name: "MBPL Mainline (Mehsana → Palanpur → Ajmer → Sikar → Hanumangarh → Bathinda)",
        color: "#EAB308",
        width: 3.1,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [72.3693, 23.5880],
          [72.4383, 24.1724],
          [73.3234, 25.7711],
          [74.6399, 26.4499],
          [75.1398, 27.6094],
          [74.3200, 29.5800],
          [74.9455, 30.2110]
        ]
      }
    ],
    localImg: "assets/images/pipelines_power/PP_MBPL.webp",
    fact: "PNGRB-authorized 1,940 km natural gas pipeline network (~1,200+ km operational) connecting Gujarat's LNG hubs north across arid western & northern Rajasthan into Bathinda, Punjab.",
    upscNote: "Implemented by GIGL (GSPL-led JV with IOCL, BPCL & HPCL). Forms the western spine linking Gujarat LNG imports and Barmer gas fields northward — extended toward J&K via the Bhatinda–Jammu–Srinagar line."
  },

  // --- THERMAL POWER STATION (14) ---
  {
    id: "TPS_VINDHYACHAL",
    name: "Vindhyachal Super Thermal Power Station",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Thermal Power Station",
    officialCode: "TPS-01",
    operator: "NTPC Ltd",
    capacityMW: 4760,
    fuelType: "Coal (Bituminous, Pithead)",
    coords: [82.6719, 24.0983],
    fillColor: "#DC2626",
    localImg: "assets/images/pipelines_power/TPS_VINDHYACHAL.webp",
    fact: "India's largest thermal power plant (4,760 MW), situated in Singrauli district (MP) using coal from Nigahi mines and cooling water from the Rihand (Govind Ballabh Pant Sagar) reservoir.",
    upscNote: "Singrauli is famed as the 'Energy Capital of India' — Vindhyachal (MP), Sasan (MP), Singrauli & Rihand (UP) together pack >13,700 MW of coal generation around a single reservoir!"
  },
  {
    id: "TPS_MUNDRA",
    name: "Mundra Ultra Mega Power Project (CGPL)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Thermal Power Station",
    officialCode: "TPS-02",
    operator: "Tata Power (CGPL)",
    capacityMW: 4000,
    fuelType: "Imported Coal (Supercritical)",
    coords: [69.5530, 22.8250],
    fillColor: "#EA580C",
    localImg: "assets/images/pipelines_power/TPS_MUNDRA.webp",
    fact: "India's first operational Ultra Mega Power Project (5 × 800 MW = 4,000 MW), a coastal supercritical station on the Gulf of Kutch (Kutch dist., GJ) powered by imported coal and seawater cooling.",
    upscNote: "Right next door lies Adani Power's Mundra TPS (4,620 MW) — India's largest PRIVATE thermal plant! Both illustrate the coastal imported-coal UMPP model (alongside Sasan pithead UMPP)."
  },
  {
    id: "TPS_SASAN",
    name: "Sasan Ultra Mega Power Project",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Thermal Power Station",
    officialCode: "TPS-03",
    operator: "Reliance Power",
    capacityMW: 3960,
    fuelType: "Coal (Pithead Supercritical)",
    coords: [82.6250, 23.9780],
    fillColor: "#B91C1C",
    localImg: "assets/images/pipelines_power/TPS_SASAN.webp",
    fact: "Pithead Ultra Mega Power Project (6 × 660 MW = 3,960 MW) in Singrauli district (MP), supplied by captive Moher & Moher-Amlohri coal blocks and Rihand reservoir water.",
    upscNote: "Classic Prelims contrast: Sasan (MP, pithead domestic coal) vs. Mundra (GJ, coastal imported coal) — the two flagship operational UMPPs built under India's 4,000 MW UMPP policy."
  },
  {
    id: "TPS_TALCHER",
    name: "Talcher Kaniha Super Thermal Power Station",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Thermal Power Station",
    officialCode: "TPS-04",
    operator: "NTPC Ltd",
    capacityMW: 3000,
    fuelType: "Coal (Pithead)",
    coords: [85.0860, 21.0960],
    fillColor: "#C2410C",
    localImg: "assets/images/pipelines_power/TPS_TALCHER.webp",
    fact: "3,000 MW (6 × 500 MW) pithead super thermal station in Angul district (Odisha), drawing coal from the Talcher coalfield (Gondwana) and water from the Brahmani / Samal Barrage.",
    upscNote: "Talcher coalfield sits in the Brahmani River valley — one of India's largest coal reserves by tonnage. Don't confuse Talcher Kaniha STPS (3,000 MW) with the separate historic Talcher TPS expansion."
  },
  {
    id: "TPS_SIPAT",
    name: "Sipat Super Thermal Power Station",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Thermal Power Station",
    officialCode: "TPS-05",
    operator: "NTPC Ltd",
    capacityMW: 2980,
    fuelType: "Coal (Supercritical)",
    coords: [82.2900, 22.1380],
    fillColor: "#D97706",
    localImg: "assets/images/pipelines_power/TPS_SIPAT.webp",
    fact: "2,980 MW (3 × 660 MW supercritical + 2 × 500 MW) NTPC station in Bilaspur district (Chhattisgarh), sourced from Dipka mines (SECL) and Hasdeo Right Bank Canal.",
    upscNote: "Historic milestone: Sipat Stage-I hosted NTPC's FIRST 660 MW supercritical boiler units in India — supercritical plants operate above water's critical point (22.1 MPa, 374°C) for higher thermal efficiency & lower CO₂/kWh."
  },
  {
    id: "TPS_RAMAGUNDAM",
    name: "Ramagundam Super Thermal Power Station",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Thermal Power Station",
    officialCode: "TPS-06",
    operator: "NTPC Ltd",
    capacityMW: 2600,
    fuelType: "Coal (+ 100 MW Floating Solar)",
    coords: [79.4540, 18.7580],
    fillColor: "#DC2626",
    localImg: "assets/images/pipelines_power/TPS_RAMAGUNDAM.webp",
    fact: "2,600 MW NTPC flagship plant in Peddapalli district (Telangana) using Singareni (Godavari valley) coal, paired with a 100 MW floating solar PV plant on its cooling reservoir.",
    upscNote: "High-yield Prelims combo! Ramagundam's 100 MW floating solar plant was India's largest operational floating solar plant upon full commissioning (2022) — zero land acquisition, reduced reservoir evaporation & higher PV cooling efficiency."
  },
  {
    id: "TPS_KORBA",
    name: "Korba Super Thermal Power Station",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Thermal Power Station",
    officialCode: "TPS-07",
    operator: "NTPC Ltd",
    capacityMW: 2600,
    fuelType: "Coal (Pithead)",
    coords: [82.6810, 22.3870],
    fillColor: "#B91C1C",
    localImg: "assets/images/pipelines_power/TPS_KORBA.webp",
    fact: "2,600 MW pithead station in Korba district (Chhattisgarh), powered by Gevra & Kusmunda open-cast mines (among Asia's largest) with cooling water from the Hasdeo River.",
    upscNote: "Korba sits in the Hasdeo–Arand coal basin ('Power Capital of Chhattisgarh'). Note the frequent UPSC environment link: Hasdeo Aranya forests lie just upstream/adjacent to this coal belt."
  },
  {
    id: "TPS_SINGRAULI",
    name: "Singrauli Super Thermal Power Station",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Thermal Power Station",
    officialCode: "TPS-08",
    operator: "NTPC Ltd",
    capacityMW: 2000,
    fuelType: "Coal (Pithead)",
    coords: [82.7070, 24.1040],
    fillColor: "#991B1B",
    localImg: "assets/images/pipelines_power/TPS_SINGRAULI.webp",
    fact: "2,000 MW (5 × 200 MW + 2 × 500 MW) pithead station at Shaktinagar, Sonbhadra district (UP) — NTPC's very first power project (first unit commissioned Feb 1982).",
    upscNote: "Classic Prelims location trap! Singrauli STPS is in UTTAR PRADESH (Sonbhadra dist.), whereas Vindhyachal STPS & Sasan UMPP sit just across the state border in Singrauli dist. of MADHYA PRADESH."
  },
  {
    id: "TPS_RIHAND",
    name: "Rihand Super Thermal Power Station",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Thermal Power Station",
    officialCode: "TPS-09",
    operator: "NTPC Ltd",
    capacityMW: 3000,
    fuelType: "Coal (Pithead)",
    coords: [82.7900, 24.0270],
    fillColor: "#DC2626",
    localImg: "assets/images/pipelines_power/TPS_RIHAND.webp",
    fact: "3,000 MW (6 × 500 MW) NTPC pithead thermal plant at Rihandnagar, Sonbhadra district (UP), fed by Amlohri coal mines and Govind Ballabh Pant Sagar (Rihand Dam reservoir).",
    upscNote: "Connected directly to Delhi/NCR via India's iconic ±500 kV HVDC Rihand–Dadri bipole transmission line — a landmark of bulk long-distance power evacuation."
  },
  {
    id: "TPS_FARAKKA",
    name: "Farakka Super Thermal Power Station",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Thermal Power Station",
    officialCode: "TPS-10",
    operator: "NTPC Ltd",
    capacityMW: 2100,
    fuelType: "Coal",
    coords: [87.8930, 24.7730],
    fillColor: "#EA580C",
    localImg: "assets/images/pipelines_power/TPS_FARAKKA.webp",
    fact: "2,100 MW (3 × 200 MW + 3 × 500 MW) NTPC station in Murshidabad district (WB), drawing cooling water from the Farakka Barrage Feeder Canal off the Ganga River.",
    upscNote: "Coal comes primarily from the Rajmahal coalfield (Jharkhand) via dedicated Merry-Go-Round (MGR) rail. Strategic eastern grid node close to the India–Bangladesh border and the 1996 Ganga Water Treaty barrage."
  },
  {
    id: "TPS_KAHALGAON",
    name: "Kahalgaon Super Thermal Power Station",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Thermal Power Station",
    officialCode: "TPS-11",
    operator: "NTPC Ltd",
    capacityMW: 2340,
    fuelType: "Coal",
    coords: [87.2620, 25.2420],
    fillColor: "#C2410C",
    localImg: "assets/images/pipelines_power/TPS_KAHALGAON.webp",
    fact: "2,340 MW (4 × 210 MW + 3 × 500 MW) NTPC plant in Bhagalpur district (Bihar), drawing Ganga water and Rajmahal coalfield coal (ECL).",
    upscNote: "Note its ecological proximity: Vikramshila Gangetic Dolphin Sanctuary (India's only notified dolphin sanctuary along a 60 km Ganga stretch in Bhagalpur) lies immediately nearby."
  },
  {
    id: "TPS_NEYVELI",
    name: "Neyveli Lignite Thermal Power Complex",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Thermal Power Station",
    officialCode: "TPS-12",
    operator: "NLC India Ltd",
    capacityMW: 2490,
    fuelType: "Lignite (Brown Coal, Pithead)",
    coords: [79.4860, 11.5560],
    fillColor: "#B45309",
    localImg: "assets/images/pipelines_power/TPS_NEYVELI.webp",
    fact: "India's largest lignite-based pithead thermal complex (TPS-II + Exp + NNTPP; flagship complex ~2,490 MW) in Cuddalore district (TN), operated by Navratna PSU NLC India Ltd.",
    upscNote: "Tamil Nadu holds ~80% of India's lignite reserves (Tertiary deposits, NOT Gondwana coal!), concentrated at Neyveli. Low calorific value & high moisture make mine-mouth thermal generation essential."
  },
  {
    id: "TPS_DADRI",
    name: "Dadri National Capital Power Station (NCPS)",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Thermal Power Station",
    officialCode: "TPS-13",
    operator: "NTPC Ltd",
    capacityMW: 2637,
    fuelType: "Dual: Coal (1,820 MW) + Gas (817 MW)",
    coords: [77.6110, 28.5980],
    fillColor: "#EA580C",
    localImg: "assets/images/pipelines_power/TPS_DADRI.webp",
    fact: "Multi-fuel NTPC station at Vidyut Nagar, Gautam Buddh Nagar (UP), combining 1,820 MW coal units (4×210 + 2×490 MW) and an ~817 MW combined-cycle natural gas plant (+ solar).",
    upscNote: "Uniquely known as a 'three-in-one' energy hub (Coal + HVJ-fed Gas + Solar) serving Delhi/NCR peak demand; coal hauled from Piparwar mines (Jharkhand) and water from Upper Ganga Canal."
  },
  {
    id: "TPS_KRISHNAPATNAM",
    name: "Sri Damodaram Sanjeevaiah TPS (Krishnapatnam)",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Thermal Power Station",
    officialCode: "TPS-14",
    operator: "APGENCO / APPDCL",
    capacityMW: 2400,
    fuelType: "Coastal Coal (Supercritical)",
    coords: [80.1180, 14.3240],
    fillColor: "#DC2626",
    localImg: "assets/images/pipelines_power/TPS_KRISHNAPATNAM.webp",
    fact: "2,400 MW (3 × 800 MW) coastal supercritical thermal power station at Nelatur near Krishnapatnam Port in Nellore district (Andhra Pradesh), using blended domestic & imported coal.",
    upscNote: "Located on the Bay of Bengal coast next to Krishnapatnam deep-water port for coal import logistics (distinct from the delayed 4,000 MW Krishnapatnam UMPP site nearby). Uses seawater for condenser cooling."
  },

  // --- HYDRO & PUMPED STORAGE (9) ---
  {
    id: "HPS_TEHRI",
    name: "Tehri Hydro Power Complex",
    stateId: "UK",
    state: "Uttarakhand",
    region: "Northern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-01",
    operator: "THDC India Ltd (NTPC subsidiary)",
    capacityMW: 2400,
    river: "Bhagirathi (Ganga system)",
    coords: [78.4800, 30.3780],
    fillColor: "#0284C7",
    localImg: "assets/images/pipelines_power/HPS_TEHRI.webp",
    fact: "2,400 MW multi-stage complex on the Bhagirathi (Tehri Garhwal): 1,000 MW Tehri HPP + 400 MW Koteshwar + 1,000 MW variable-speed Pumped Storage Plant (fully commissioned 12 Apr 2026).",
    upscNote: "India's TALLEST dam (260.5 m earth-and-rockfill dam, Seismic Zone IV/V) & India's FIRST 1,000 MW Variable-Speed PSP (4×250 MW reversible units, using Tehri & Koteshwar as upper/lower reservoirs)!"
  },
  {
    id: "HPS_KOYNA",
    name: "Koyna Hydroelectric Project",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-02",
    operator: "MAHAGENCO",
    capacityMW: 1960,
    river: "Koyna (Krishna tributary)",
    coords: [73.7510, 17.4020],
    fillColor: "#2563EB",
    localImg: "assets/images/pipelines_power/HPS_KOYNA.webp",
    fact: "India's largest completed hydroelectric power station (1,960 MW across 4 stages), harnessing the Shivsagar reservoir on the Koyna River in Satara district (Western Ghats, MH).",
    upscNote: "Westward diversion across the Sahyadri escarpment gives huge hydraulic head (~500 m) into the Vashisthi river basin. Classic Geography PYQ: textbook example of Reservoir-Induced Seismicity (1967 M6.6 earthquake)!"
  },
  {
    id: "HPS_SRISAILAM",
    name: "Srisailam Hydroelectric Project",
    stateId: "AP",
    state: "Andhra Pradesh / Telangana",
    region: "Southern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-03",
    operator: "APGENCO (RBPH) & TSGENCO (LBPH)",
    capacityMW: 1670,
    river: "Krishna",
    coords: [78.8970, 16.0870],
    fillColor: "#0369A1",
    localImg: "assets/images/pipelines_power/HPS_SRISAILAM.webp",
    fact: "1,670 MW mega Krishna gorge project in the Nallamala Hills: Right Bank (770 MW, AP) and underground Left Bank (900 MW, TS — 6 × 150 MW reversible pumped-storage units).",
    upscNote: "Sits adjacent to Nagarjunasagar–Srisailam Tiger Reserve (India's largest Tiger Reserve by area!). Note the Krishna River dispute & reversible pumping cycle using Nagarjuna Sagar tail-pond downstream."
  },
  {
    id: "HPS_NATHPA_JHAKRI",
    name: "Nathpa Jhakri Hydroelectric Station",
    stateId: "HP",
    state: "Himachal Pradesh",
    region: "Northern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-04",
    operator: "SJVN Ltd",
    capacityMW: 1500,
    river: "Sutlej",
    coords: [77.7050, 31.5000],
    fillColor: "#0891B2",
    localImg: "assets/images/pipelines_power/HPS_NATHPA_JHAKRI.webp",
    fact: "1,500 MW (6 × 250 MW) run-of-the-river hydroelectric station on the Sutlej River (Kinnaur & Shimla districts, HP) — India's largest underground hydropower station.",
    upscNote: "Features a 27.4 km head-race tunnel (one of the world's longest hydro tunnels) and massive underground desilting chambers to cope with heavy Himalayan glacial silt from the Sutlej (trans-Himalayan river entering via Shipki La)."
  },
  {
    id: "HPS_SARDAR_SAROVAR",
    name: "Sardar Sarovar Hydroelectric Project",
    stateId: "GJ",
    state: "Gujarat (MP • MH • RJ Beneficiary)",
    region: "Western",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-05",
    operator: "SSNNL",
    capacityMW: 1450,
    river: "Narmada",
    coords: [73.7490, 21.8300],
    fillColor: "#1D4ED8",
    localImg: "assets/images/pipelines_power/HPS_SARDAR_SAROVAR.webp",
    fact: "1,450 MW terminal dam project on the Narmada at Kevadia (Narmada dist., GJ): 1,200 MW River Bed Power House (reversible) + 250 MW Canal Head Power House.",
    upscNote: "Inter-state beneficiary sharing (MP 57%, MH 27%, GJ 16%, power only — while Gujarat gets majority irrigation water!). Located 3.2 km upstream of the 182 m Statue of Unity (Sadhuket Island)."
  },
  {
    id: "HPS_BHAKRA_NANGAL",
    name: "Bhakra–Nangal Hydroelectric Project",
    stateId: "HP",
    state: "Himachal Pradesh / Punjab",
    region: "Northern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-06",
    operator: "BBMB (PB • HR • RJ)",
    capacityMW: 1325,
    river: "Sutlej",
    coords: [76.4330, 31.4110],
    fillColor: "#0284C7",
    localImg: "assets/images/pipelines_power/HPS_BHAKRA_NANGAL.webp",
    fact: "Iconic 226 m concrete straight-gravity Bhakra Dam (Bilaspur, HP) forming Gobind Sagar reservoir, paired with downstream Nangal Dam (Punjab) — 1,325 MW joint multi-purpose scheme.",
    upscNote: "Hailed by PM Nehru as a 'New Temple of Resurgent India' (1963). Bhakra is India's highest straight-gravity concrete dam (distinct from Tehri, which is highest rock-fill/embankment dam!). Gobind Sagar is a Ramsar? No — Pong/Harike are!"
  },
  {
    id: "HPS_SUBANSIRI_LOWER",
    name: "Subansiri Lower Hydroelectric Project",
    stateId: "AR",
    state: "Arunachal Pradesh / Assam",
    region: "North-Eastern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-07",
    operator: "NHPC Ltd",
    capacityMW: 2000,
    river: "Subansiri (Brahmaputra tributary)",
    coords: [94.2570, 27.5530],
    fillColor: "#0D9488",
    localImg: "assets/images/pipelines_power/HPS_SUBANSIRI_LOWER.webp",
    fact: "2,000 MW (8 × 250 MW) concrete gravity run-of-the-river dam at Gerukamukh on the Arunachal–Assam border — India's single largest hydropower project undergoing final phased commissioning.",
    upscNote: "First 250 MW units entered commercial operation by Dec 2025, with remaining units phasing in during 2026–27. Subansiri is the largest right-bank tributary of the Brahmaputra (antecedent river)."
  },
  {
    id: "HPS_IDUKKI",
    name: "Idukki Hydroelectric Project",
    stateId: "KL",
    state: "Kerala",
    region: "Southern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-08",
    operator: "KSEBL",
    capacityMW: 780,
    river: "Periyar",
    coords: [76.9760, 9.8430],
    fillColor: "#0E7490",
    localImg: "assets/images/pipelines_power/HPS_IDUKKI.webp",
    fact: "780 MW (6 × 130 MW) powerhouse fed by three dams (Idukki, Cheruthoni, Kulamavu) on the Periyar River; Idukki is a 168.9 m double-curvature parabolic concrete arch dam.",
    upscNote: "India's ONLY major double-curvature arch dam (spanning the Kuravan & Kurathi granite hills), built with Canadian collaboration (1976). Powerhouse lies underground at Moolamattom, ~670 m below the reservoir."
  },
  {
    id: "HPS_PINNAPURAM",
    name: "Pinnapuram Integrated Renewable & Pumped Storage",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Hydro & Pumped Storage",
    officialCode: "HPS-09",
    operator: "Greenko Group",
    capacityMW: 1680,
    river: "Off-stream Closed-Loop PSP",
    coords: [78.1500, 15.6300],
    fillColor: "#4F46E5",
    localImg: "assets/images/pipelines_power/HPS_PINNAPURAM.webp",
    fact: "Landmark 1,680 MW off-stream closed-loop Pumped Storage Plant in Kurnool district (AP), integrated with ~3,000–4,000 MW solar and wind capacity to deliver dispatchable round-the-clock green power.",
    upscNote: "Hailed as the world's first Integrated Renewable Energy Storage Project (IREP)! Unlike river dams, off-stream closed-loop PSPs recycle water between two man-made upland reservoirs — minimal river ecology disruption & ideal grid battery for solar/wind."
  }
];

const PIPELINES_POWER_PRELIMS_QS = [
  {
    id: "PPQ_1",
    stateId: "MP",
    question: "Which was India's first cross-state natural gas trunkline, commissioned by GAIL in the late 1980s to supply western offshore gas to northern fertilizer plants?",
    options: ["Salaya–Mathura Pipeline (SMPL)", "HVJ / HBJ Pipeline", "Jamnagar–Loni LPG Pipeline", "Pradhan Mantri Urja Ganga (JHBDPL)"],
    answer: "HVJ / HBJ Pipeline",
    explanation: "The Hazira–Vijaipur–Jagdishpur (HVJ/HBJ) pipeline (~1,800 km originally, expanded to ~3,474 km) was India's first interstate gas trunkline, catalyzing industrial and fertilizer growth in MP, Rajasthan & UP."
  },
  {
    id: "PPQ_2",
    stateId: "AS",
    question: "Indradhanush Gas Grid Limited (IGGL), building the 1,656 km North-East Gas Grid across all eight North-Eastern states, is a Joint Venture of which five oil & gas PSUs?",
    options: [
      "IOCL, ONGC, GAIL, OIL and NRL",
      "BPCL, HPCL, ONGC, GAIL and CIL",
      "IOCL, BPCL, HPCL, ONGC and EIL",
      "GAIL, ONGC, NTPC, NHPC and OIL"
    ],
    answer: "IOCL, ONGC, GAIL, OIL and NRL",
    explanation: "IGGL is an equal-stake JV of 5 petroleum PSUs: IndianOil (IOCL), ONGC, GAIL, Oil India Ltd (OIL) and Numaligarh Refinery Ltd (NRL), connecting all 8 NE state capitals (incl. Gangtok, Sikkim) to the National Gas Grid via BGPL."
  },
  {
    id: "PPQ_3",
    stateId: "BR",
    question: "The Pradhan Mantri Urja Ganga (JHBDPL) natural gas pipeline extends through UP, Bihar, Jharkhand, West Bengal and Odisha, and links to Assam via which feeder line?",
    options: ["Barauni–Guwahati Pipeline (BGPL)", "Paradip–Hyderabad Pipeline (PHPL)", "Mehsana–Bhatinda Pipeline (MBPL)", "Mundra–Panipat Pipeline (MPPL)"],
    answer: "Barauni–Guwahati Pipeline (BGPL)",
    explanation: "The ~729 km Barauni–Guwahati Gas Pipeline (BGPL) acts as the gateway extending JHBDPL (Urja Ganga, >97.6% laid by Apr 2025) from Bihar into Assam, where it integrates with the Indradhanush NE Gas Grid."
  },
  {
    id: "PPQ_4",
    stateId: "RJ",
    question: "Which of the following pipelines is correctly matched with the commodity it primarily transports?",
    options: [
      "Salaya–Mathura (SMPL) — Natural Gas",
      "Jamnagar–Loni (JLPL) — Liquefied Petroleum Gas (LPG)",
      "Mundra–Panipat (MPPL) — Refined Aviation Fuel only",
      "Kochi–Mangaluru (KKMBPL) — Crude Oil"
    ],
    answer: "Jamnagar–Loni (JLPL) — Liquefied Petroleum Gas (LPG)",
    explanation: "JLPL (~1,410 km, GAIL) is the world's longest dedicated LPG pipeline. SMPL & MPPL carry crude oil to inland refineries, while KKMBPL carries regasified LNG (natural gas)."
  },
  {
    id: "PPQ_5",
    stateId: "GJ",
    question: "IndianOil's Salaya–Mathura Pipeline (SMPL) utilizes offshore Single Point Mooring (SPM) buoys at Vadinar/Salaya to supply imported crude to which trio of inland refineries?",
    options: [
      "Koyali, Mathura and Panipat",
      "Jamnagar, Barauni and Haldia",
      "Bina, Bathinda and Digboi",
      "Numaligarh, Paradip and Mathura"
    ],
    answer: "Koyali, Mathura and Panipat",
    explanation: "SMPL (2,663 km, IOCL) branches at Viramgam to feed Koyali (Gujarat) and at Chaksu (Jaipur) to feed Mathura (UP) and Panipat (Haryana) refineries."
  },
  {
    id: "PPQ_6",
    stateId: "KL",
    question: "At which junction in Kerala does the Kochi–Mangaluru–Bengaluru natural gas pipeline split into its coastal leg (to Mangaluru) and inland leg (via Palakkad toward Bengaluru)?",
    options: ["Koottanad", "Kozhikode", "Alappuzha", "Kollam"],
    answer: "Koottanad",
    explanation: "Koottanad (Palakkad district) is the bifurcation hub where GAIL's pipeline from Puthuvype (Kochi LNG terminal) branches north along the Malabar coast to Mangaluru and east through the Palakkad Gap."
  },
  {
    id: "PPQ_7",
    stateId: "AP",
    question: "Which cross-country petroleum product pipeline carries refined fuels from Odisha's east coast via Visakhapatnam, Rajahmundry and Vijayawada to Telangana?",
    options: [
      "Paradip–Hyderabad Product Pipeline (PHPL)",
      "Paradip–Haldia–Barauni Pipeline (PHBPL)",
      "HVJ Gas Pipeline",
      "Mehsana–Bhatinda Pipeline (MBPL)"
    ],
    answer: "Paradip–Hyderabad Product Pipeline (PHPL)",
    explanation: "The 1,212 km IOCL-operated PHPL evacuates multi-product fuels from Paradip Refinery (Odisha) along coastal Andhra Pradesh inland to Hyderabad."
  },
  {
    id: "PPQ_8",
    stateId: "MP",
    question: "Which is India's single largest thermal power station by installed capacity (4,760 MW), drawing cooling water from the Rihand reservoir?",
    options: [
      "Vindhyachal STPS (Singrauli, MP)",
      "Sasan UMPP (Singrauli, MP)",
      "Talcher Kaniha STPS (Angul, OD)",
      "Sipat STPS (Bilaspur, CG)"
    ],
    answer: "Vindhyachal STPS (Singrauli, MP)",
    explanation: "Operated by NTPC in Singrauli district (Madhya Pradesh), Vindhyachal STPS has 4,760 MW capacity — ahead of Adani Mundra (4,620 MW, largest private plant) and Tata Mundra UMPP (4,000 MW)."
  },
  {
    id: "PPQ_9",
    stateId: "UP",
    question: "Which of the following pairs regarding Singrauli power cluster locations is INCORRECT?",
    options: [
      "Vindhyachal STPS — Madhya Pradesh",
      "Sasan UMPP — Madhya Pradesh",
      "Singrauli STPS — Madhya Pradesh",
      "Rihand STPS — Uttar Pradesh"
    ],
    answer: "Singrauli STPS — Madhya Pradesh",
    explanation: "Classic location trap! Despite its name, NTPC's oldest plant — Singrauli STPS (2,000 MW, 1982) — is located in Shaktinagar, Sonbhadra district of UTTAR PRADESH, not Madhya Pradesh."
  },
  {
    id: "PPQ_10",
    stateId: "TS",
    question: "NTPC's Ramagundam Super Thermal Power Station (2,600 MW) in Telangana is notable for pairing coal generation with which renewable milestone on its cooling reservoir?",
    options: [
      "100 MW Floating Solar PV Plant",
      "500 MW Offshore Wind Farm",
      "250 MW Green Hydrogen Electrolyzer",
      "400 MW Geothermal Binary Plant"
    ],
    answer: "100 MW Floating Solar PV Plant",
    explanation: "Ramagundam (Peddapalli dist., TS) hosts a landmark 100 MW floating solar PV installation — cutting reservoir evaporation and improving solar panel efficiency via water cooling."
  },
  {
    id: "PPQ_11",
    stateId: "TN",
    question: "India's largest lignite-based (brown coal) pithead thermal power complex, operated by NLC India Ltd, is located at:",
    options: [
      "Neyveli (Cuddalore, Tamil Nadu)",
      "Korba (Chhattisgarh)",
      "Talcher (Angul, Odisha)",
      "Kahalgaon (Bhagalpur, Bihar)"
    ],
    answer: "Neyveli (Cuddalore, Tamil Nadu)",
    explanation: "Tamil Nadu accounts for ~80% of India's lignite reserves (Tertiary deposits). Because lignite has high moisture and lower calorific value than bituminous Gondwana coal, Neyveli plants sit right at the mine-mouth."
  },
  {
    id: "PPQ_12",
    stateId: "CG",
    question: "Which NTPC plant in Chhattisgarh pioneered India's first 660 MW supercritical coal-fired boiler units?",
    options: [
      "Sipat STPS (Bilaspur)",
      "Korba STPS (Korba)",
      "Farakka STPS (Murshidabad)",
      "Dadri NCPS (Gautam Buddh Nagar)"
    ],
    answer: "Sipat STPS (Bilaspur)",
    explanation: "Sipat STPS Stage-I (3 × 660 MW supercritical + 2 × 500 MW = 2,980 MW) introduced 660 MW supercritical steam technology to NTPC, boosting thermal efficiency and lowering CO₂ intensity."
  },
  {
    id: "PPQ_13",
    stateId: "UK",
    question: "Which milestone was achieved by THDC's 1,000 MW Tehri Pumped Storage Plant (PSP) in Uttarakhand in April 2026?",
    options: [
      "Full commissioning of all 4 × 250 MW variable-speed reversible units",
      "Conversion of the Bhagirathi dam into a concrete arch dam",
      "Shutdown of the 1,000 MW Tehri HPP Stage-I",
      "Relocation of the dam to the Alaknanda river"
    ],
    answer: "Full commissioning of all 4 × 250 MW variable-speed reversible units",
    explanation: "Unit-4 of Tehri PSP achieved commercial operation on 12 April 2026, making the 1,000 MW Tehri PSP India's first fully commissioned variable-speed pumped storage plant (using Tehri & Koteshwar reservoirs)."
  },
  {
    id: "PPQ_14",
    stateId: "MH",
    question: "Which hydroelectric project in the Western Ghats is India's largest completed hydro station (1,960 MW) and a textbook case of Reservoir-Induced Seismicity (1967)?",
    options: [
      "Koyna Hydroelectric Project (Maharashtra)",
      "Idukki Hydroelectric Project (Kerala)",
      "Nathpa Jhakri HEP (Himachal Pradesh)",
      "Sardar Sarovar HEP (Gujarat)"
    ],
    answer: "Koyna Hydroelectric Project (Maharashtra)",
    explanation: "Koyna (Satara dist., MH) diverts Krishna-basin water westward across the Sahyadri escarpment for high-head power generation; the M6.6 earthquake of December 1967 made it the classic global case of RIS."
  },
  {
    id: "PPQ_15",
    stateId: "AR",
    question: "The 2,000 MW Subansiri Lower Hydroelectric Project — India's single largest hydropower plant undergoing phased unit commissioning (first units Dec 2025) — sits on the border of:",
    options: [
      "Arunachal Pradesh and Assam",
      "Sikkim and West Bengal",
      "Himachal Pradesh and Uttarakhand",
      "Manipur and Mizoram"
    ],
    answer: "Arunachal Pradesh and Assam",
    explanation: "Built by NHPC at Gerukamukh on the Subansiri River (largest right-bank tributary of the Brahmaputra), this 8 × 250 MW run-of-the-river gravity dam straddles the Arunachal Pradesh–Assam border."
  },
  {
    id: "PPQ_16",
    stateId: "AP",
    question: "Why is Greenko's 1,680 MW Pinnapuram project in Kurnool district (Andhra Pradesh) described as a landmark off-stream closed-loop Pumped Storage Project (PSP)?",
    options: [
      "It recycles water between two man-made reservoirs paired with solar & wind, avoiding river damming",
      "It uses tidal surges directly from the Bay of Bengal",
      "It burns green ammonia inside steam boilers",
      "It is India's tallest rock-fill dam across the Godavari gorge"
    ],
    answer: "It recycles water between two man-made reservoirs paired with solar & wind, avoiding river damming",
    explanation: "Pinnapuram IREP pairs 1,680 MW closed-loop pumped storage with GW-scale solar and wind to supply dispatchable, round-the-clock renewable energy without damming a perennial river."
  }
];
