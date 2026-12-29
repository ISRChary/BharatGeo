// =========================================================================
// AGRICULTURE, AGRO-CLIMATIC ZONES & MAJOR CROP BELTS OF INDIA (30 ITEMS)
// 15 Planning Commission (1989) Agro-Climatic Zones
// 10 Major Crop Belts (GI & High-Yield UPSC Prelims Regions)
//  5 Major Irrigation Canals & River Interlinking Projects
// Strictly zero ES imports/exports; all coordinates within India
// (68.2°–97.4°E, 6.7°–36.9°N)
// =========================================================================

const AGRO_CLIMATIC_DATA = [
  // =========================================================================
  // 1. AGRO-CLIMATIC ZONES (PLANNING COMMISSION, 1989) — ALL 15 OFFICIAL ZONES
  // =========================================================================
  {
    id: "ACZ_01",
    name: "Western Himalayan Region",
    stateId: "JK",
    state: "Jammu & Kashmir, Ladakh, Himachal Pradesh & Uttarakhand",
    region: "Northern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-01",
    coords: [76.55, 32.85],
    fillColor: "#0284C7",
    rainfall: "150–200 cm (valley/outer slopes); <15 cm (Ladakh cold desert)",
    majorCrops: "Apple, Saffron, Walnut, Almond, Rajma, Barley, Buckwheat, Rice & Maize",
    polyCoords: [
      [
        [73.85, 34.45], [74.45, 35.15], [75.85, 36.25], [77.55, 35.95],
        [79.25, 34.85], [79.85, 33.45], [80.95, 30.85], [80.25, 29.15],
        [78.95, 29.55], [77.55, 30.35], [76.25, 31.35], [74.95, 32.55],
        [73.95, 33.45], [73.85, 34.45]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_01.webp",
    fact: "Covers the Western Himalayas across J&K, Ladakh, HP and Uttarakhand with steep altitudinal zonation, skeletal mountain soils, alluvial valley floors (Karewas/Duns) and cold arid trans-Himalayan plateaus.",
    upscNote: "Accounts for India's temperate horticulture monopoly (apples in J&K/HP, GI-tagged Kashmir saffron, Ladakh Sea Buckthorn). Vulnerable to flash floods, landslides, glacier retreat and soil erosion; terrace farming & watershed management are key Planning Commission prescriptions."
  },
  {
    id: "ACZ_02",
    name: "Eastern Himalayan Region",
    stateId: "AR",
    state: "Sikkim, Arunachal, Assam, Meghalaya, Nagaland, Manipur, Mizoram, Tripura & N. Bengal",
    region: "North-Eastern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-02",
    coords: [93.15, 26.85],
    fillColor: "#059669",
    rainfall: "200–400 cm+ (Mawsynram/Cherrapunji >1,100 cm)",
    majorCrops: "Tea, Rice (Jhum & Wet), Orange, Ginger, Large Cardamom, Pineapple, Bamboo",
    polyCoords: [
      [
        [88.15, 27.95], [88.95, 27.90], [89.45, 26.95], [91.45, 26.95],
        [92.85, 27.95], [95.05, 29.15], [97.15, 28.05], [96.65, 27.05],
        [95.25, 26.25], [94.35, 24.75], [93.25, 22.15], [91.35, 23.05],
        [90.25, 25.15], [88.15, 26.45], [88.15, 27.95]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_02.webp",
    fact: "Encompasses Sikkim, North Bengal hills/Duars and all seven North-Eastern states featuring high humidity, steep slopes, acidic lateritic/red-loam soils and the flood-prone Brahmaputra–Barak valleys.",
    upscNote: "Classic Prelims theme: Shifting cultivation (Jhum) shortens fallow cycles here, causing land degradation; policy pushes terrace/horticulture, organic farming (Sikkim became India's 1st fully organic state in 2016), and Mission Organic Value Chain Development for NER."
  },
  {
    id: "ACZ_03",
    name: "Lower Gangetic Plains",
    stateId: "WB",
    state: "West Bengal (Deltaic & Coastal Plains)",
    region: "Eastern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-03",
    coords: [88.15, 23.35],
    fillColor: "#0D9488",
    rainfall: "130–180 cm (humid tropical monsoon)",
    majorCrops: "Rice (Aus, Aman, Boro), Jute, Potato, Mustard, Betel Vine, Fisheries",
    polyCoords: [
      [
        [87.65, 26.25], [88.85, 26.15], [88.75, 24.75], [89.15, 23.15],
        [89.05, 21.65], [87.65, 21.65], [86.85, 22.45], [86.75, 23.85],
        [87.35, 25.05], [87.65, 26.25]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_03.webp",
    fact: "Spans the lower alluvial–deltaic Ganga–Hooghly plains of West Bengal with fertile new alluvium (Khadar), high water table and intense triple-cropping of rice (Aus, Aman, Boro).",
    upscNote: "Accounts for India's highest jute output and top rice production share. Chronic challenges: groundwater arsenic contamination in Bengal Basin, waterlogging, cyclone/salinity ingress in Sundarbans, and tiny fragmented landholdings."
  },
  {
    id: "ACZ_04",
    name: "Middle Gangetic Plains",
    stateId: "BR",
    state: "Eastern Uttar Pradesh & Bihar",
    region: "Eastern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-04",
    coords: [84.15, 25.75],
    fillColor: "#10B981",
    rainfall: "100–140 cm (sub-humid)",
    majorCrops: "Rice, Wheat, Maize, Sugarcane, Pulses (Arhar/Masur), Litchi, Makhana",
    polyCoords: [
      [
        [80.95, 27.65], [83.45, 27.45], [85.85, 26.85], [87.55, 26.25],
        [87.45, 24.65], [85.45, 24.55], [83.25, 24.35], [81.65, 25.05],
        [80.95, 26.25], [80.95, 27.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_04.webp",
    fact: "Fertile alluvial plains of Bihar and Eastern UP drained by snow-fed Ganga tributaries (Ghaghara, Gandak, Kosi, Son), split by the Ganga into north flood-prone plains and south fertile tracts.",
    upscNote: "High population density with low agricultural productivity relative to potential (target of 'Bringing Green Revolution to Eastern India'). Home to GI-tagged Shahi Litchi (Muzaffarpur) and Mithila Makhana (Fox Nut — Bihar accounts for ~85–90% of global supply)."
  },
  {
    id: "ACZ_05",
    name: "Upper Gangetic Plains",
    stateId: "UP",
    state: "Western & Central Uttar Pradesh",
    region: "Northern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-05",
    coords: [79.15, 27.75],
    fillColor: "#22C55E",
    rainfall: "75–120 cm (sub-humid continental)",
    majorCrops: "Wheat, Sugarcane, Rice, Mustard, Potato, Mentha (Mint), Mango",
    polyCoords: [
      [
        [77.25, 29.85], [78.65, 29.55], [80.95, 28.15], [81.15, 26.45],
        [80.25, 25.85], [78.75, 26.45], [77.65, 27.25], [77.15, 28.45],
        [77.25, 29.85]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_05.webp",
    fact: "Extends across the Ganga–Yamuna Doab and Rohilkhand–Awadh plains of Western and Central UP, characterised by deep alluvial loams, dense canal networks (Upper/Lower Ganga, Sharda) and high irrigation intensity.",
    upscNote: "Core Green Revolution extension zone producing the bulk of India's wheat and sugarcane. Key UPSC issues: declining groundwater, soil salinity/alkalinity (Usar/Reh tracts), and imbalanced NPK fertiliser application."
  },
  {
    id: "ACZ_06",
    name: "Trans-Gangetic Plains",
    stateId: "PB",
    state: "Punjab, Haryana, Delhi, Chandigarh & Northern Rajasthan",
    region: "Northern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-06",
    coords: [75.65, 30.15],
    fillColor: "#65A30D",
    rainfall: "45–75 cm (semi-arid; Western Disturbances add winter rain)",
    majorCrops: "Wheat, Rice (Basmati & Non-Basmati), Cotton, Sugarcane, Mustard, Kinnow",
    polyCoords: [
      [
        [73.85, 30.25], [74.55, 31.85], [75.95, 32.15], [77.15, 30.85],
        [77.45, 28.95], [76.95, 27.85], [75.45, 28.25], [73.95, 28.75],
        [73.25, 29.55], [73.85, 30.25]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_06.webp",
    fact: "Heartland of the 1960s Green Revolution covering Punjab, Haryana, Delhi, Chandigarh and Sri Ganganagar–Hanumangarh (N. Rajasthan). Records India's HIGHEST net sown area %, irrigation coverage & cropping intensity (~190%+).",
    upscNote: "Classic Prelims trap: Although semi-arid (<75 cm), it dominates water-guzzling paddy via canal + tube-well extraction, causing severe groundwater depletion ('Dark Zones'), waterlogging/salinity in SW Punjab, and post-kharif stubble burning (PM2.5 crisis in NCR)."
  },
  {
    id: "ACZ_07",
    name: "Eastern Plateau & Hills",
    stateId: "JH",
    state: "Jharkhand, Chhattisgarh, E. MP, Interior Odisha & E. Maharashtra",
    region: "Eastern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-07",
    coords: [83.25, 21.85],
    fillColor: "#84CC16",
    rainfall: "120–150 cm (monsoonal)",
    majorCrops: "Paddy (Rainfed), Millets (Ragi/Kodo), Pulses, Oilseeds, Lac, Tendu, Mahua",
    polyCoords: [
      [
        [80.25, 22.95], [82.65, 24.15], [85.25, 24.45], [86.65, 22.95],
        [85.55, 20.65], [84.15, 19.25], [81.65, 18.25], [79.85, 19.25],
        [79.75, 21.15], [80.25, 22.95]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_07.webp",
    fact: "Spans Chota Nagpur Plateau, Bastar, Chhattisgarh Basin ('Rice Bowl of Central India'), eastern MP, interior Odisha and Gadchiroli/Gondia. Dominated by shallow red-yellow & lateritic soils over Archean granite-gneiss.",
    upscNote: "Rich in forests and tribal population (PVTGs), low irrigation ratio, high rainfed monocrop paddy risk. Planning Commission recommends tank/check-dam irrigation, horticulture, minor forest produce (MFP/MSP scheme) and inland fisheries."
  },
  {
    id: "ACZ_08",
    name: "Central Plateau & Hills",
    stateId: "MP",
    state: "Madhya Pradesh, SE Rajasthan & Bundelkhand (UP)",
    region: "Central",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-08",
    coords: [77.65, 24.45],
    fillColor: "#EAB308",
    rainfall: "60–110 cm (semi-arid to sub-humid)",
    majorCrops: "Wheat, Soybean, Gram (Chana), Lentil, Mustard, Coriander, Til (Sesame)",
    polyCoords: [
      [
        [73.85, 24.85], [75.85, 26.85], [77.95, 26.85], [79.95, 25.55],
        [81.85, 24.95], [81.15, 23.05], [79.35, 22.15], [76.95, 22.65],
        [74.95, 23.35], [73.85, 24.85]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_08.webp",
    fact: "Covers the largest spatial spread among the interior plateau zones across central MP, Bundelkhand (UP/MP) and SE Rajasthan (Hadoti/Mewar), featuring mixed red, yellow and medium black soils with undulating Vindhyan topography.",
    upscNote: "Key pulse and oilseed bowl (MP leads India in chickpea/gram and competes with MH in soybean!). Contains chronic drought-prone Bundelkhand — beneficiary of the Ken–Betwa Link Project."
  },
  {
    id: "ACZ_09",
    name: "Western Plateau & Hills",
    stateId: "MH",
    state: "Interior Maharashtra & Western MP (Malwa Plateau)",
    region: "Western",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-09",
    coords: [76.15, 20.15],
    fillColor: "#D97706",
    rainfall: "55–90 cm (Deccan rain-shadow semi-arid)",
    majorCrops: "Cotton, Soybean, Sugarcane, Jowar, Tur (Arhar), Onion, Grapes, Nagpur Orange",
    polyCoords: [
      [
        [74.15, 22.55], [76.65, 22.55], [78.95, 21.65], [79.45, 20.25],
        [78.25, 18.85], [76.25, 17.55], [74.45, 16.95], [73.95, 18.65],
        [73.85, 20.85], [74.15, 22.55]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_09.webp",
    fact: "Defined by the Cretaceous basaltic Deccan Trap generating deep black cotton soils (Regur / Vertisols) across Malwa, Khandesh, Vidarbha, Marathwada and western Maharashtra plateau.",
    upscNote: "High-yield Prelims contrast: Region lies in the Western Ghats rain-shadow, so Marathwada & Vidarbha face acute agrarian distress despite rich moisture-retentive black soils. Drip irrigation boosts horticulture (Nashik grapes/onions, Jalgaon bananas, Nagpur mandarin)."
  },
  {
    id: "ACZ_10",
    name: "Southern Plateau & Hills",
    stateId: "TS",
    state: "Telangana, Interior AP, Interior Karnataka & Interior Tamil Nadu",
    region: "Southern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-10",
    coords: [77.85, 14.85],
    fillColor: "#EA580C",
    rainfall: "50–100 cm (dry semi-arid rain-shadow)",
    majorCrops: "Cotton, Chilli, Groundnut, Ragi, Jowar, Maize, Red Gram, Coffee (SW edge), Silk",
    polyCoords: [
      [
        [74.95, 16.65], [77.25, 18.65], [79.85, 18.45], [80.15, 16.65],
        [79.25, 14.65], [78.85, 12.15], [78.05, 10.15], [77.25, 9.65],
        [76.75, 11.45], [75.85, 13.45], [74.65, 15.25], [74.95, 16.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_10.webp",
    fact: "Semi-arid crystalline gneissic plateau spanning Telangana, Rayalaseema (AP), Maidan Karnataka and Kongu/interior Tamil Nadu. Traditionally reliant on cascading irrigation tanks (Cheruvus/Keres) and red sandy-loam soils.",
    upscNote: "Includes classic dry-farming & drought-prone regions (Rayalaseema, North Interior KA). Mission Kakatiya (TS) & watershed programmes revive ancient tank chains; major hub for turmeric, dry chillies (Guntur/Warangal), groundnut and mulberry sericulture (Karnataka)."
  },
  {
    id: "ACZ_11",
    name: "East Coast Plains & Hills",
    stateId: "AP",
    state: "Coastal Odisha, Andhra Pradesh, Tamil Nadu & Puducherry",
    region: "Southern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-11",
    coords: [80.65, 15.25],
    fillColor: "#0891B2",
    rainfall: "80–150 cm (SW monsoon in OD/N.AP; Oct–Dec NE monsoon in TN/S.AP)",
    majorCrops: "Rice, Tobacco, Groundnut, Sugarcane, Coconut, Cashew, Aquaculture/Shrimp",
    polyCoords: [
      [
        [86.95, 21.55], [85.35, 19.65], [83.35, 17.65], [81.95, 16.45],
        [80.25, 14.45], [80.35, 12.45], [79.85, 10.35], [78.05, 8.25],
        [77.55, 8.45], [79.15, 10.65], [79.45, 13.25], [79.95, 15.85],
        [82.65, 18.25], [85.85, 21.25], [86.95, 21.55]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_11.webp",
    fact: "Alluvial coastal strip and fertile deltas of the Mahanadi, Godavari, Krishna and Kaveri ('Granary of South India') along the Bay of Bengal, plus narrow Eastern Ghats foothills.",
    upscNote: "Frequent Prelims distinction: East Coast deltas are broader and more depositional than the West Coast; Tamil Nadu's Kaveri delta gets peak rains from the Northeast (retreating) monsoon (Oct–Dec). Cyclone-prone coast demanding saline-tolerant paddy & mangrove shelterbelts."
  },
  {
    id: "ACZ_12",
    name: "West Coast Plains & Ghats",
    stateId: "KL",
    state: "Kerala, Coastal Karnataka, Goa & Konkan Maharashtra",
    region: "Southern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-12",
    coords: [75.35, 13.05],
    fillColor: "#15803D",
    rainfall: "200–400 cm (intense SW orographic monsoon)",
    majorCrops: "Rice, Coconut, Rubber, Spices (Pepper, Cardamom), Coffee, Arecanut, Cashew, Mango",
    polyCoords: [
      [
        [72.85, 20.35], [73.45, 20.25], [73.95, 17.65], [74.45, 15.25],
        [75.45, 13.45], [76.55, 11.45], [77.35, 9.65], [77.45, 8.15],
        [76.85, 8.45], [76.15, 10.15], [74.85, 12.85], [73.75, 15.55],
        [72.75, 18.85], [72.85, 20.35]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_12.webp",
    fact: "Narrow windward littoral plain and Western Ghats (Sahyadri) escarpment across Konkan, Goa, Karavali (KA) and Kerala with heavy orographic rain, acidic lateritic soils and high plantation diversity.",
    upscNote: "Supports India's spice, rubber, coconut and Alphonso mango economies; also home to Kuttanad below-sea-level farming (GIAHS globally important agricultural heritage system, Kerala) and Kaipad/Pokkali saline-tolerant rice."
  },
  {
    id: "ACZ_13",
    name: "Gujarat Plains & Hills",
    stateId: "GJ",
    state: "Gujarat & Dadra and Nagar Haveli and Daman and Diu",
    region: "Western",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-13",
    coords: [71.65, 22.45],
    fillColor: "#CA8A04",
    rainfall: "35–100 cm (arid Kutch to sub-humid S. Gujarat)",
    majorCrops: "Groundnut, Cotton, Cumin (Jeera), Fennel, Bajra, Wheat, Dairy, Banana",
    polyCoords: [
      [
        [68.35, 23.45], [70.25, 24.35], [72.45, 24.45], [73.95, 23.05],
        [73.85, 21.15], [72.85, 20.35], [72.15, 21.45], [71.05, 20.75],
        [69.45, 21.85], [68.95, 22.55], [70.15, 22.95], [68.35, 23.45]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_13.webp",
    fact: "Covers Kutch, Saurashtra peninsula, mainland Gujarat alluvial plains and DNH/DD, spanning shallow saline coastal soils, medium black regur soils and semi-arid sandy loams.",
    upscNote: "Gujarat leads India in groundnut, cotton (historically competing with MH), cumin (Unjha mandi) & castor seed, plus hosts the Amul cooperative White Revolution epicentre (Anand) and Sardar Sarovar / Narmada Canal desert-greening corridor."
  },
  {
    id: "ACZ_14",
    name: "Western Dry Region",
    stateId: "RJ",
    state: "Western Rajasthan (Thar Desert)",
    region: "Western",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-14",
    coords: [71.65, 26.85],
    fillColor: "#B45309",
    rainfall: "<25–40 cm (arid; extreme evapotranspiration)",
    majorCrops: "Bajra (Pearl Millet), Guar (Cluster Bean), Moth Bean, Moong, Mustard, Cumin",
    polyCoords: [
      [
        [69.55, 26.85], [70.65, 28.15], [72.55, 29.25], [74.05, 29.25],
        [74.95, 27.65], [74.15, 25.75], [72.65, 24.75], [70.95, 25.05],
        [69.55, 26.85]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_14.webp",
    fact: "Hot arid Marusthali desert west of the Aravalli Range featuring shifting dunes, saline playas (Ranns/Sambhar), sparse vegetation (Khejri, Sewan grass) and extreme diurnal/seasonal temperature swings.",
    upscNote: "India's largest Bajra and Guar-gum producing zone; traditional rainwater harvesting (Tanka, Khadin, Johad) + Indira Gandhi Canal transformed parts of Bikaner & Jaisalmer, though canal overuse creates secondary soil salinity and waterlogging ('Sem' problem)."
  },
  {
    id: "ACZ_15",
    name: "The Islands Region",
    stateId: "AN",
    state: "Andaman & Nicobar Islands and Lakshadweep",
    region: "Southern",
    category: "Agro-Climatic Zone",
    officialCode: "ACZ-15",
    coords: [92.75, 11.65],
    fillColor: "#0E7490",
    rainfall: "250–300 cm+ (equatorial humid, ~8–9 rainy months)",
    majorCrops: "Coconut, Arecanut, Oil Palm, Black Pepper, Clove, Nutmeg, Cinnamon, Fisheries",
    polyCoords: [
      [
        [92.45, 13.65], [93.15, 13.55], [93.25, 11.45], [93.05, 9.85],
        [93.98, 7.25], [93.65, 6.72], [92.75, 8.95], [92.35, 11.55],
        [92.45, 13.65]
      ],
      [
        [71.85, 11.95], [72.85, 12.25], [73.65, 10.95], [73.45, 8.25],
        [72.65, 8.25], [72.15, 10.05], [71.85, 11.95]
      ]
    ],
    localImg: "assets/images/agro_climatic/ACZ_15.webp",
    fact: "Equatorial humid islands spanning the volcanic/sedimentary Andaman & Nicobar arc (Bay of Bengal) and coral atolls of Lakshadweep (Arabian Sea), with high tree-cover ratios and coastal salinity constraints.",
    upscNote: "ISFR 2023: Lakshadweep #1 (92%) and A&N #3 (81.95%) in Forest+Tree Cover %. Coconut + marine fisheries anchor livelihoods; National Mission on Edible Oils – Oil Palm (NMEO-OP) targets A&N alongside NE India, though biodiversity trade-offs draw scrutiny."
  },

  // =========================================================================
  // 2. MAJOR CROP BELTS (10 HIGH-YIELD UPSC PRELIMS REGIONS)
  // =========================================================================
  {
    id: "CROP_BASMATI_WHEAT",
    name: "Basmati & Paddy–Wheat Bowl",
    stateId: "PB",
    state: "Punjab, Haryana & Western Uttar Pradesh",
    region: "Northern",
    category: "Major Crop Belt",
    officialCode: "CROP-01",
    cropType: "Cereal (Kharif Paddy + Rabi Wheat)",
    leadingStates: "UP (Wheat #1), Punjab & Haryana (Procurement/Yield), West Bengal/UP (Rice)",
    coords: [75.85, 30.15],
    fillColor: "#16A34A",
    polyCoords: [
      [
        [74.25, 31.85], [75.85, 32.15], [77.15, 30.85], [78.45, 29.75],
        [79.15, 28.75], [78.05, 27.65], [76.85, 28.15], [75.45, 28.85],
        [74.25, 29.95], [74.25, 31.85]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_BASMATI_WHEAT.webp",
    fact: "India's premier double-cropped alluvial grain belt combining Kharif paddy (incl. GI-tagged aromatic Basmati) with Rabi wheat, supported by assured canals, tube wells, cold winters & Western Disturbance showers.",
    upscNote: "GI Tag covers Basmati strictly from 7 northern states/UTs (PB, HR, HP, UK, DL, W.UP & parts of J&K) — MP's claim was rejected! Also remember Punjab's groundwater extraction exceeds 160% of recharge, driving DSR (Direct Seeded Rice) & crop-diversification nudges."
  },
  {
    id: "CROP_COTTON_BLACK",
    name: "Black-Soil Cotton Belt",
    stateId: "GJ",
    state: "Gujarat, Maharashtra & Telangana (Deccan Trap)",
    region: "Western",
    category: "Major Crop Belt",
    officialCode: "CROP-02",
    cropType: "Fibre Cash Crop (Kharif)",
    leadingStates: "Gujarat & Maharashtra (top 2), Telangana (#3)",
    coords: [74.85, 21.15],
    fillColor: "#F59E0B",
    polyCoords: [
      [
        [69.65, 22.85], [71.85, 23.15], [74.45, 22.45], [77.65, 21.75],
        [79.45, 20.65], [79.65, 18.65], [78.25, 17.65], [75.85, 18.25],
        [73.25, 20.45], [70.65, 21.05], [69.65, 22.85]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_COTTON_BLACK.webp",
    fact: "Overlays the basaltic Deccan Trap Vertisols (Regur / Black Cotton Soil), prized for high clay content, swell-shrink 'self-ploughing' cracks and superior moisture retention; requires 210 frost-free days & bright sunshine at boll opening.",
    upscNote: "India is a leading global cotton producer and consumer (only country growing all 4 cultivated cotton species, notably Bt cotton hybrids). Key pest alert: Pink Bollworm (Pectinophora gossypiella) resistance in Bt cotton across Gujarat, MH & TS."
  },
  {
    id: "CROP_JUTE_BENGAL",
    name: "Golden Fibre Jute Belt",
    stateId: "WB",
    state: "West Bengal, Assam & Bihar",
    region: "Eastern",
    category: "Major Crop Belt",
    officialCode: "CROP-03",
    cropType: "Fibre Cash Crop (Kharif)",
    leadingStates: "West Bengal (~75–80%), Assam, Bihar",
    coords: [88.45, 23.75],
    fillColor: "#0D9488",
    polyCoords: [
      [
        [87.45, 26.25], [90.65, 26.35], [91.45, 25.85], [89.45, 25.15],
        [89.05, 22.35], [87.85, 22.35], [87.35, 23.95], [86.85, 25.45],
        [87.45, 26.25]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_JUTE_BENGAL.webp",
    fact: "Concentrated in the hot, humid alluvial floodplains of the Ganga–Brahmaputra delta (temp 24–35°C, rain >150 cm, soft flowing water needed for microbial retting). Known as the 'Golden Fibre'.",
    upscNote: "Partition (1947) left most jute mills in West Bengal and ~80% raw jute farms in East Pakistan (now Bangladesh). UPSC statutory fact: Jute Packaging Materials (Compulsory Use in Packing Commodities) Act, 1987 mandates 100% foodgrain & 20% sugar reservation in jute bags."
  },
  {
    id: "CROP_TEA_ASSAM_DARJ",
    name: "Darjeeling & Assam Tea Belt",
    stateId: "AS",
    state: "Assam & North West Bengal (Darjeeling / Dooars)",
    region: "North-Eastern",
    category: "Major Crop Belt",
    officialCode: "CROP-04",
    cropType: "Plantation Beverage Crop",
    leadingStates: "Assam (>50%), West Bengal, Tamil Nadu & Kerala",
    coords: [94.45, 26.95],
    fillColor: "#15803D",
    polyCoords: [
      [
        [92.75, 26.55], [94.25, 26.25], [95.65, 27.15], [95.95, 27.65],
        [94.95, 27.75], [93.65, 27.15], [92.65, 26.85], [92.75, 26.55]
      ],
      [
        [88.02, 26.65], [88.95, 26.65], [89.45, 26.95], [88.65, 27.15],
        [88.05, 27.12], [87.95, 26.85], [88.02, 26.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_TEA_ASSAM_DARJ.webp",
    fact: "Two iconic northern tea zones: gentle acidic hill-slopes of Darjeeling/Dooars (West Bengal) and raised riverbank terraces of the Brahmaputra Valley (Upper Assam), requiring 150–300 cm rain, warm humid air & zero waterlogging.",
    upscNote: "Darjeeling Tea was India's VERY FIRST Geographical Indication (GI) tagged product (2004)! Tea Board of India (HQ: Kolkata) is a statutory body under the Tea Act, 1953 (Ministry of Commerce & Industry). Distinguish Assam's strong malty CTC tea vs Darjeeling's floral 'Champagne of Teas'."
  },
  {
    id: "CROP_COFFEE_WG",
    name: "Coffee Belt of Western Ghats",
    stateId: "KA",
    state: "Karnataka, Kerala & Tamil Nadu (Baba Budan–Kodagu–Wayanad–Nilgiris)",
    region: "Southern",
    category: "Major Crop Belt",
    officialCode: "CROP-05",
    cropType: "Plantation Beverage Crop",
    leadingStates: "Karnataka (~70%), Kerala (~20%), Tamil Nadu",
    coords: [75.85, 12.65],
    fillColor: "#92400E",
    polyCoords: [
      [
        [75.35, 13.75], [76.05, 13.55], [76.45, 12.35], [76.95, 11.45],
        [76.85, 10.95], [76.15, 11.25], [75.65, 12.15], [75.25, 13.15],
        [75.35, 13.75]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_COFFEE_WG.webp",
    fact: "Nestled along shade-grown Western Ghats slopes (600–1,600 m) across Chikmagalur, Hassan, Kodagu (KA), Wayanad (KL) and Nilgiris/Shevaroy/Pulney (TN). Requires warm 15–28°C climate, 150–250 cm rain & rich humus well-drained loams.",
    upscNote: "Historically introduced to the Baba Budan Giri hills (Chikmagalur) by Baba Budan from Yemen! India uniquely grows both Arabica (higher altitude, milder flavour) and Robusta (lower elevation, ~70% of Indian output). Non-traditional hub: Araku Valley (AP/OD GI-tagged tribal organic Arabica)."
  },
  {
    id: "CROP_RUBBER_KL",
    name: "Natural Rubber Belt",
    stateId: "KL",
    state: "Kerala & Kanyakumari (Tamil Nadu)",
    region: "Southern",
    category: "Major Crop Belt",
    officialCode: "CROP-06",
    cropType: "Industrial Plantation Crop",
    leadingStates: "Kerala (~70–75%), Tripura (#2), Karnataka & Tamil Nadu",
    coords: [76.75, 9.45],
    fillColor: "#065F46",
    polyCoords: [
      [
        [76.35, 10.35], [76.95, 10.15], [77.35, 9.15], [77.55, 8.18],
        [77.05, 8.22], [76.45, 9.05], [76.15, 9.85], [76.35, 10.35]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_RUBBER_KL.webp",
    fact: "Equatorial tree crop (Hevea brasiliensis) thriving across central/south Kerala foothills (Kottayam, Pathanamthitta, Ernakulam, Kollam) and Kanyakumari (TN) on deep, acidic, well-drained lateritic soils (>200 cm rain, >25°C year-round).",
    upscNote: "Kottayam houses the statutory Rubber Board HQ (Ministry of Commerce & Industry). Rapidly expanding in Tripura & NE India (second-largest producer state!) to narrow domestic tyre-sector import deficits."
  },
  {
    id: "CROP_SUGARCANE_UP_MH",
    name: "Sugarcane Belt (UP & Western MH)",
    stateId: "UP",
    state: "Uttar Pradesh & Western Maharashtra",
    region: "Northern",
    category: "Major Crop Belt",
    officialCode: "CROP-07",
    cropType: "Annual Cash / Biofuel Crop",
    leadingStates: "Uttar Pradesh (Area/Cane #1), Maharashtra, Karnataka",
    coords: [78.85, 28.45],
    fillColor: "#84CC16",
    polyCoords: [
      [
        [77.15, 30.15], [78.75, 29.65], [81.25, 28.25], [83.25, 27.35],
        [82.85, 26.55], [80.45, 26.95], [78.45, 27.95], [77.15, 28.85],
        [77.15, 30.15]
      ],
      [
        [73.95, 19.65], [74.95, 19.65], [75.25, 18.25], [74.75, 16.75],
        [74.05, 16.45], [73.65, 17.55], [73.75, 18.85], [73.95, 19.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_SUGARCANE_UP_MH.webp",
    fact: "Two classic contrasting belts: sub-tropical alluvial UP (highest cane volume, shorter crushing season) and tropical peninsular Western Maharashtra (Kolhapur–Sangli–Satara–Pune–Ahmednagar, higher sucrose recovery & longer crushing window).",
    upscNote: "Frequent Prelims Mains/MCQ question: WHY is the sugar industry shifting southwards? Answer: Marine/tropical climate boosts sucrose content, frost-free longer crushing season (7–8 vs 4–5 months), and efficient cooperative mills! Backed by FRP (Fair & Remunerative Price) and E20 Ethanol Blending."
  },
  {
    id: "CROP_SPICE_COAST",
    name: "Spice Coast (Malabar Cardamom–Pepper–Cinnamon)",
    stateId: "KL",
    state: "Kerala & Southern Tamil Nadu (Cardamom Hills)",
    region: "Southern",
    category: "Major Crop Belt",
    officialCode: "CROP-08",
    cropType: "Plantation Spice Belt",
    leadingStates: "Kerala (Black Pepper, Cardamom — Idukki), TN, KA",
    coords: [76.95, 9.85],
    fillColor: "#DC2626",
    polyCoords: [
      [
        [75.85, 11.65], [76.65, 11.15], [77.25, 10.25], [77.35, 9.05],
        [77.05, 8.65], [76.45, 9.55], [75.95, 10.55], [75.65, 11.25],
        [75.85, 11.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_SPICE_COAST.webp",
    fact: "Historic Malabar Spice Coast ascending into the misty Anaimalai and Cardamom Hills (Idukki, Wayanad, Theni). Warm humid rainforest canopy produces India's black pepper ('Black Gold' / Yavanapriya), green cardamom, cinnamon & nutmeg.",
    upscNote: "Spices Board of India (HQ: Kochi) regulates exports and quality. Compare Kerala's Small/Green Cardamom (Elattaria cardamomum, GI: Alleppey Green) with Sikkim/Arunachal's Large Black Cardamom (Amomum subulatum, Eastern Himalaya)."
  },
  {
    id: "CROP_MILLETS_SHREE_ANNA",
    name: "Millets (Shree Anna) Belt",
    stateId: "RJ",
    state: "Rajasthan, Maharashtra & Karnataka (Semi-Arid Belt)",
    region: "Western",
    category: "Major Crop Belt",
    officialCode: "CROP-09",
    cropType: "Nutri-Cereals (Climate-Resilient Dryland)",
    leadingStates: "Rajasthan (Bajra #1), Maharashtra (Jowar), Karnataka (Ragi #1)",
    coords: [73.65, 26.65],
    fillColor: "#D97706",
    polyCoords: [
      [
        [71.15, 25.85], [72.65, 27.95], [75.15, 28.05], [75.85, 26.65],
        [74.45, 25.35], [72.25, 24.95], [71.15, 25.85]
      ],
      [
        [74.45, 18.65], [76.65, 18.45], [77.65, 16.55], [77.85, 12.65],
        [76.15, 12.65], [75.15, 14.95], [74.45, 16.85], [74.45, 18.65]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_MILLETS_SHREE_ANNA.webp",
    fact: "Climate-resilient dryland nutri-cereals spanning arid Rajasthan (Bajra / Pearl Millet) and the semi-arid Deccan plateau of Maharashtra (Jowar / Sorghum) & Karnataka (Ragi / Finger Millet) — growing in <50–70 cm rainfall on poor soils.",
    upscNote: "UN declared 2023 the International Year of Millets (at India's proposal); Indian Institute of Millets Research (IIMR, Hyderabad) designated a Global Centre of Excellence. Low glycemic index, high Fe/Ca/fibre, and tiny water footprint vs paddy/wheat!"
  },
  {
    id: "CROP_SAFFRON_KAREWAS",
    name: "Saffron (Kesar / Zafran) Karewas Belt",
    stateId: "JK",
    state: "Jammu & Kashmir (Pampore–Pulwama, Kashmir Valley)",
    region: "Northern",
    category: "Major Crop Belt",
    officialCode: "CROP-10",
    cropType: "GI-Tagged High-Value Spice",
    leadingStates: "Jammu & Kashmir (>95% of India's output)",
    coords: [74.94, 34.00],
    fillColor: "#9333EA",
    polyCoords: [
      [
        [74.76, 34.14], [74.98, 34.15], [75.18, 34.04], [75.16, 33.86],
        [74.92, 33.82], [74.74, 33.92], [74.71, 34.04], [74.76, 34.14]
      ]
    ],
    localImg: "assets/images/agro_climatic/CROP_SAFFRON_KAREWAS.webp",
    fact: "Concentrated on the elevated Pleistocene lacustrine (lake-bed) plateau sediments called 'Karewas' around Pampore (Pulwama), Budgam & Srinagar (plus Kishtwar). Yields Crocus sativus stigmas harvested in October–November.",
    upscNote: "All-time UPSC Prelims PYQ! Karewas = thick glacio-fluvial/lacustrine deposits of clay, silt & gravel ideal for Saffron (GI-tagged 'Kashmir Saffron': Lachha, Mongra, Guchhi varieties), almonds & apples. Protected under National Saffron Mission (sprinklers, India International Kashmir Saffron Trading Centre)."
  },

  // =========================================================================
  // 3. CANAL & RIVER LINK PROJECTS (5 MAJOR IRRIGATION CORRIDORS)
  // =========================================================================
  {
    id: "CANAL_INDIRA_GANDHI",
    name: "Indira Gandhi Canal (Rajasthan Canal)",
    stateId: "RJ",
    state: "Punjab & Rajasthan (Harike Barrage → Gadra Road)",
    region: "Western",
    category: "Canal & River Link",
    officialCode: "CANAL-01",
    coords: [72.65, 28.05],
    fillColor: "#0284C7",
    routePaths: [
      {
        name: "Indira Gandhi Feeder & Main Canal (649 km total)",
        color: "#0284C7",
        width: 3.4,
        dash: "7 3",
        opacity: 0.92,
        coords: [
          [74.95, 31.17],
          [74.62, 30.80],
          [74.38, 29.88],
          [74.22, 29.55],
          [73.90, 29.32],
          [73.20, 29.18],
          [72.85, 28.65],
          [72.42, 28.05],
          [71.88, 27.58],
          [71.22, 27.28],
          [70.92, 26.92],
          [70.61, 25.75]
        ]
      }
    ],
    localImg: "assets/images/agro_climatic/CANAL_INDIRA_GANDHI.webp",
    fact: "India's longest canal system (~649 km: 204 km feeder + 445 km main canal) drawing water from the Harike Barrage at the Sutlej–Beas confluence (Punjab) into arid Hanumangarh, Ganganagar, Bikaner, Jaisalmer & Barmer (Gadra Road).",
    upscNote: "Conceived by Kanwar Sain (1948) and launched in 1958; transformed Thar desert crop patterns toward wheat, mustard & cotton. Classic NCERT Prelims warning: intensive flood irrigation on impermeable sub-soil gypsum layers caused severe waterlogging ('Sem') & secondary salinisation."
  },
  {
    id: "CANAL_KEN_BETWA",
    name: "Ken–Betwa Link Project",
    stateId: "MP",
    state: "Madhya Pradesh & Uttar Pradesh (Bundelkhand)",
    region: "Central",
    category: "Canal & River Link",
    officialCode: "CANAL-02",
    coords: [79.45, 25.00],
    fillColor: "#0D9488",
    routePaths: [
      {
        name: "Ken–Betwa Link Canal (216.465 km)",
        color: "#0D9488",
        width: 3.4,
        dash: "6 3",
        opacity: 0.94,
        coords: [
          [79.92, 24.64],
          [79.68, 24.78],
          [79.45, 24.98],
          [79.12, 25.12],
          [78.84, 25.28],
          [78.66, 25.43]
        ]
      }
    ],
    localImg: "assets/images/agro_climatic/CANAL_KEN_BETWA.webp",
    fact: "India's FIRST project under the National Perspective Plan (NPP) for Interlinking of Rivers. Transfers surplus Ken water to the water-deficit Betwa via Daudhan Dam (96.7 m under construction) and a 216.465 km link canal to Barua Sagar near Jhansi.",
    upscNote: "Key 2024–2030 Baseline: Approved outlay ₹44,605 Cr; foundation stone laid December 2024; completion target 2030. Submerges parts of Panna Tiger Reserve (core & buffer habitats — Major UPSC Environment vs Development debate!). Both Ken and Betwa are right-bank tributaries of the Yamuna."
  },
  {
    id: "CANAL_SHARDA_SAHAYAK",
    name: "Sharda Sahayak Feeder Canal",
    stateId: "UP",
    state: "Uttar Pradesh (Awadh & Purvanchal)",
    region: "Northern",
    category: "Canal & River Link",
    officialCode: "CANAL-03",
    coords: [81.25, 26.90],
    fillColor: "#2563EB",
    routePaths: [
      {
        name: "Main Feeder (Girija Barrage → Barabanki → Jaunpur)",
        color: "#2563EB",
        width: 3.2,
        dash: "6 3",
        opacity: 0.9,
        coords: [
          [81.14, 28.25],
          [81.10, 27.78],
          [81.12, 27.28],
          [81.19, 26.93],
          [81.65, 26.52],
          [82.12, 26.18],
          [82.68, 25.75]
        ]
      },
      {
        name: "Prayagraj–Varanasi Tail Branch",
        color: "#3B82F6",
        width: 2.6,
        dash: "5 3",
        opacity: 0.85,
        coords: [
          [81.19, 26.93],
          [81.24, 26.22],
          [81.85, 25.68],
          [82.38, 25.45]
        ]
      }
    ],
    localImg: "assets/images/agro_climatic/CANAL_SHARDA_SAHAYAK.webp",
    fact: "One of Uttar Pradesh's largest irrigation systems (~258 km feeder diverting water from Ghaghara/Girija Barrage to augment the Sharda Canal network), irrigating ~17+ lakh hectares across Barabanki, Raebareli, Sultanpur, Jaunpur & Prayagraj.",
    upscNote: "Classic example of trans-basin supplementary augmentation inside the Upper/Middle Gangetic plain — relieves monsoon/winter deficits in the older Sharda Canal (built 1928) across Awadh & Purvanchal; high siltation and seepage raise waterlogging concerns in low-lying Doab pockets."
  },
  {
    id: "CANAL_POLAVARAM",
    name: "Polavaram Right & Left Main Canals",
    stateId: "AP",
    state: "Andhra Pradesh (Godavari–Krishna & Visakhapatnam)",
    region: "Southern",
    category: "Canal & River Link",
    officialCode: "CANAL-04",
    coords: [81.65, 17.27],
    fillColor: "#0891B2",
    routePaths: [
      {
        name: "Right Main Canal (Polavaram → Vijayawada / Krishna Link)",
        color: "#0891B2",
        width: 3.3,
        dash: "6 3",
        opacity: 0.92,
        coords: [
          [81.65, 17.27],
          [81.40, 17.05],
          [81.10, 16.72],
          [80.82, 16.56],
          [80.60, 16.51]
        ]
      },
      {
        name: "Left Main Canal (Polavaram → Visakhapatnam)",
        color: "#06B6D4",
        width: 3.1,
        dash: "6 3",
        opacity: 0.9,
        coords: [
          [81.65, 17.27],
          [82.02, 17.18],
          [82.55, 17.36],
          [82.98, 17.64],
          [83.25, 17.72]
        ]
      }
    ],
    localImg: "assets/images/agro_climatic/CANAL_POLAVARAM.webp",
    fact: "Dual main canals of the National-status Polavaram (Indira Sagar) multipurpose project on the Godavari River (AP): Right Main (~174 km) links Godavari to Prakasam Barrage on the Krishna, while Left Main (~181.5 km) supplies Visakhapatnam.",
    upscNote: "Declared a National Project under the AP Reorganisation Act, 2014 (Section 90). Right Main Canal operationalises Godavari–Krishna transfer (complemented earlier by the Pattiseema Lift Irrigation Scheme); submergence & displacement issues span AP, Odisha & Chhattisgarh (near Papikonda NP)."
  },
  {
    id: "CANAL_BUCKINGHAM",
    name: "Buckingham Canal",
    stateId: "TN",
    state: "Andhra Pradesh & Tamil Nadu (Kakinada → Marakkanam)",
    region: "Southern",
    category: "Canal & River Link",
    officialCode: "CANAL-05",
    coords: [80.28, 13.08],
    fillColor: "#0369A1",
    routePaths: [
      {
        name: "Buckingham Coastal Navigation Canal (~796 km, NW-4)",
        color: "#0369A1",
        width: 3.2,
        dash: "5 3",
        opacity: 0.92,
        coords: [
          [82.24, 16.95],
          [81.92, 16.58],
          [81.14, 16.18],
          [80.46, 15.88],
          [80.06, 15.50],
          [80.02, 14.92],
          [80.05, 14.44],
          [80.22, 13.68],
          [80.28, 13.08],
          [80.19, 12.62],
          [79.95, 12.19]
        ]
      }
    ],
    localImg: "assets/images/agro_climatic/CANAL_BUCKINGHAM.webp",
    fact: "Historic ~796 km man-made brackish-water coastal navigation canal (built 1806–1882) running parallel to the Coromandel Coast from Kakinada (AP) through Pulicat Lake & Chennai to Marakkanam (TN).",
    upscNote: "Constitutes a vital stretch of National Waterway-4 (NW-4, linking Kakinada–Puducherry canals with Godavari & Krishna rivers). Also acts as a flood-buffer & coastal storm-surge channel (proved protective during the 2004 Indian Ocean tsunami despite urban encroachment in Chennai)."
  }
];

const AGRO_CLIMATIC_PRELIMS_QS = [
  {
    id: "ACQ_1",
    stateId: "UP",
    question: "In 1989, the Planning Commission of India divided the country into how many Agro-Climatic Zones based on homogeneity in rainfall, temperature, soil, topography, cropping pattern, and water resources?",
    options: ["10 zones", "15 zones", "20 zones", "25 zones"],
    answer: "15 zones",
    explanation: "The Planning Commission (1989) delineated 15 Agro-Climatic Regions (ACZ-01 Western Himalaya through ACZ-15 The Islands Region) for decentralized regional agricultural planning. (By contrast, ICAR/NBSS&LUP delineates 20 Agro-Ecological Regions.)"
  },
  {
    id: "ACQ_2",
    stateId: "AN",
    question: "Which Planning Commission Agro-Climatic Zone receives >250 cm equatorial humid rainfall spread across 8–9 months and focuses predominantly on coconut, arecanut, spices, oil palm, and marine fisheries?",
    options: ["West Coast Plains & Ghats (ACZ-12)", "Eastern Himalayan Region (ACZ-02)", "The Islands Region (ACZ-15)", "Lower Gangetic Plains (ACZ-03)"],
    answer: "The Islands Region (ACZ-15)",
    explanation: "ACZ-15 covers Andaman & Nicobar Islands and Lakshadweep — characterised by equatorial humid climate, high forest/tree cover (Lakshadweep 92%, A&N 81.95% in ISFR 2023), and plantation-plus-fisheries livelihoods."
  },
  {
    id: "ACQ_3",
    stateId: "RJ",
    question: "Which physiographic divide broadly separates India's Western Dry Region (ACZ-14, <25–40 cm annual rain) from the Central Plateau & Hills (ACZ-08)?",
    options: ["Vindhya Range", "Aravalli Range", "Satpura Range", "Kaimur Hills"],
    answer: "Aravalli Range",
    explanation: "Running SW–NE roughly parallel to the Arabian Sea branch of the SW Monsoon, the Aravalli Range broadly tracks the 50 cm isohyet separating arid Marusthali (Thar) from semi-arid eastern Rajasthan/MP."
  },
  {
    id: "ACQ_4",
    stateId: "PB",
    question: "Which Agro-Climatic Zone records India's highest net sown area percentage and cropping intensity (>190%), yet faces critical groundwater depletion ('Dark Zones') due to rice–wheat monoculture?",
    options: ["Middle Gangetic Plains", "Lower Gangetic Plains", "Trans-Gangetic Plains", "East Coast Plains & Hills"],
    answer: "Trans-Gangetic Plains",
    explanation: "The Trans-Gangetic Plains (PB, HR, DL, CH, N-RJ) receive only 45–75 cm rainfall yet dominate water-intensive paddy cultivation via tube-well and canal irrigation, driving acute groundwater stress and post-harvest stubble burning."
  },
  {
    id: "ACQ_5",
    stateId: "MP",
    question: "With reference to the Ken–Betwa Link Project, which of the following statements is INCORRECT?",
    options: [
      "It is India's first river-interlinking project under the National Perspective Plan",
      "Both Ken and Betwa are right-bank tributaries of the Yamuna River",
      "The project includes the Daudhan Dam and submerges portions of Panna Tiger Reserve",
      "It diverts surplus water from the Betwa basin into the water-deficit Ken basin"
    ],
    answer: "It diverts surplus water from the Betwa basin into the water-deficit Ken basin",
    explanation: "Direction trap! Ken–Betwa transfers SURPLUS water FROM the Ken River (via Daudhan Dam) TO the water-deficit Betwa River (via a 216.465 km link canal) to irrigate drought-prone Bundelkhand (target 2030, ₹44,605 Cr, foundation Dec 2024)."
  },
  {
    id: "ACQ_6",
    stateId: "RJ",
    question: "The Indira Gandhi Canal draws its water from the Harike Barrage located at the confluence of which two Himalayan rivers?",
    options: ["Ravi and Beas", "Sutlej and Beas", "Chenab and Ravi", "Jhelum and Sutlej"],
    answer: "Sutlej and Beas",
    explanation: "Harike Barrage (Firozpur/Tarn Taran, Punjab) stands at the confluence of the Sutlej and Beas rivers, feeding the 649 km Indira Gandhi Canal into Ganganagar, Hanumangarh, Bikaner, Jaisalmer & Barmer (Gadra Road)."
  },
  {
    id: "ACQ_7",
    stateId: "AP",
    question: "The Right Main Canal of Andhra Pradesh's Polavaram (Indira Sagar) Project transfers surplus Godavari water to which river basin?",
    options: ["Pennar basin", "Krishna basin (Prakasam Barrage)", "Kaveri basin", "Vamsadhara basin"],
    answer: "Krishna basin (Prakasam Barrage)",
    explanation: "The ~174 km Polavaram Right Main Canal delivers Godavari water to Vijayawada/Prakasam Barrage on the Krishna River, while the ~181.5 km Left Main Canal serves Visakhapatnam."
  },
  {
    id: "ACQ_8",
    stateId: "TN",
    question: "The Buckingham Canal — a brackish-water coastal navigation channel stretching from Kakinada (AP) through Chennai to Marakkanam (TN) — forms a core segment of which National Waterway?",
    options: ["National Waterway-1 (NW-1)", "National Waterway-2 (NW-2)", "National Waterway-3 (NW-3)", "National Waterway-4 (NW-4)"],
    answer: "National Waterway-4 (NW-4)",
    explanation: "NW-4 connects Kakinada and Puducherry along the Coromandel Coast using the Kakinada, Eluru, Commamur & Buckingham canals along with stretches of the Godavari and Krishna rivers."
  },
  {
    id: "ACQ_9",
    stateId: "JK",
    question: "The famed GI-tagged Kashmir Saffron ('Kesar' / 'Zafran') of Pampore and Pulwama thrives uniquely on 'Karewas'. Geologically, Karewas are:",
    options: [
      "Basaltic lava plateaus formed during Cretaceous eruptions",
      "Thick Pleistocene lacustrine (lake-bed) deposits of clay, silt, and gravel",
      "Aeolian loess deposits blown from the Thar Desert",
      "Coral limestone terraces uplifted by tectonic faults"
    ],
    answer: "Thick Pleistocene lacustrine (lake-bed) deposits of clay, silt, and gravel",
    explanation: "Karewas are flat-topped, well-drained lacustrine and glacio-fluvial deposits unique to the Kashmir Valley — ideal for Crocus sativus (saffron), almonds, walnuts and apples."
  },
  {
    id: "ACQ_10",
    stateId: "KA",
    question: "Which state produces nearly 70% of India's total coffee output, famously pioneered on the Baba Budan Giri hills?",
    options: ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"],
    answer: "Karnataka",
    explanation: "Karnataka (Chikmagalur, Kodagu & Hassan districts) dominates India's shade-grown coffee output (~70%), ahead of Kerala (~20%) and Tamil Nadu."
  },
  {
    id: "ACQ_11",
    stateId: "KL",
    question: "Consider the following climatic requirements: >200 cm annual rainfall, temperatures consistently >25°C, acidic well-drained lateritic soils, and no frost. Which industrial plantation crop best matches these conditions?",
    options: ["Cotton", "Natural Rubber (Hevea brasiliensis)", "Jowar", "Saffron"],
    answer: "Natural Rubber (Hevea brasiliensis)",
    explanation: "Natural Rubber is an equatorial crop requiring hot humid conditions year-round. Kerala accounts for ~70–75% of India's production, with Tripura emerging as the fast-growing #2 producer state."
  },
  {
    id: "ACQ_12",
    stateId: "WB",
    question: "Why is India's 'Golden Fibre' Jute Belt heavily concentrated in the floodplains of West Bengal, Assam, and eastern Bihar?",
    options: [
      "Jute requires arid conditions and alkaline calcareous soils",
      "Jute requires frost-free slopes above 1,500 m elevation",
      "Jute thrives in warm, humid alluvial plains with abundant soft water for microbial retting",
      "Jute grows exclusively on basaltic black cotton soils (Vertisols)"
    ],
    answer: "Jute thrives in warm, humid alluvial plains with abundant soft water for microbial retting",
    explanation: "Jute needs 24–35°C temperature, >150 cm rainfall, fertile flood-renewed alluvium and calm fresh water for retting harvested stalks to separate fibres."
  },
  {
    id: "ACQ_13",
    stateId: "GJ",
    question: "Which characteristic of Deccan Trap Black Cotton Soils (Regur / Vertisols) makes them exceptionally suited for rainfed cotton cultivation?",
    options: [
      "Extreme sandiness ensuring rapid water drainage",
      "High iron oxide leaching creating acidic crusts",
      "High clay content causing moisture retention and deep cracks that aid natural aeration ('self-ploughing')",
      "Richness in nitrogen and phosphorus with zero swelling capacity"
    ],
    answer: "High clay content causing moisture retention and deep cracks that aid natural aeration ('self-ploughing')",
    explanation: "Vertisols swell when wet (locking in moisture during dry spells) and crack deeply when dry ('self-ploughing' aeration). They are rich in lime, iron, magnesia & alumina, though typically poor in phosphorus, nitrogen & organic matter."
  },
  {
    id: "ACQ_14",
    stateId: "UP",
    question: "Why has India's sugarcane and sugar-milling sector gradually expanded in Peninsular India (Maharashtra/Karnataka/TN) relative to Northern India (UP/Bihar)?",
    options: [
      "Peninsular India experiences severe winter frost that increases cane weight",
      "Tropical coastal-moderated climate yields higher sucrose content and a longer crushing season",
      "Peninsular India relies exclusively on snow-fed perennial rivers",
      "Northern India banned sugar cooperatives under the Essential Commodities Act"
    ],
    answer: "Tropical coastal-moderated climate yields higher sucrose content and a longer crushing season",
    explanation: "While UP remains #1 in total cane area & volume, tropical peninsular India records higher sucrose recovery %, longer frost-free crushing seasons (7–8 vs 4–5 months), and stronger cooperative sugar mill networks."
  },
  {
    id: "ACQ_15",
    stateId: "AS",
    question: "Which agricultural product became India's VERY FIRST recipient of a Geographical Indication (GI) tag (2004)?",
    options: ["Kashmir Saffron", "Malabar Black Pepper", "Darjeeling Tea", "Basmati Rice"],
    answer: "Darjeeling Tea",
    explanation: "Darjeeling Tea (West Bengal) was granted India's first GI tag in 2004 under the Geographical Indications of Goods (Registration and Protection) Act, 1999 — administered via the Tea Board of India."
  },
  {
    id: "ACQ_16",
    stateId: "RJ",
    question: "Match the dominant 'Shree Anna' (Millet) crop with its leading Indian producing state: 1. Bajra (Pearl Millet) – Rajasthan, 2. Jowar (Sorghum) – Maharashtra, 3. Ragi (Finger Millet) – Karnataka. Which pairs are correctly matched?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: "1, 2 and 3",
    explanation: "All three pairings are classic NCERT/Prelims facts! Arid Rajasthan leads Bajra, semi-arid Maharashtra anchors Jowar, and southern Karnataka dominates Ragi production. The UN declared 2023 the International Year of Millets."
  }
];
