// =========================================================================
// FOREST TYPES, BIODIVERSITY HOTSPOTS & SACRED GROVES OF INDIA (26 ITEMS)
// Champion & Seth 16 Forest Groups (ISFR 2023 Baseline) • 4 CI Hotspots • 6 Sacred Groves
// Verified ISFR 2023 (published Dec 2024):
//   Total Forest + Tree Cover: 8,27,357 km² (25.17%)
//     • Net Forest Cover:      7,15,343 km² (21.76%)
//     • Net Tree Cover:        1,12,014 km² (3.41%)
//   Largest Forest+Tree Cover (Area): MP (85,724) > Arunachal (67,083) > Maharashtra (65,383) km²
//   Largest Forest+Tree Cover (%):    Lakshadweep (92%) > Mizoram (88.03%) > A&N Islands (81.95%)
//   Forest Cover Only (Area):         MP (77,073) > Arunachal (65,882) > Chhattisgarh (55,812) km²
//   Mangrove Cover (ISFR 2023):       4,992 km² (−7.43 km² vs ISFR 2021)
// =========================================================================

const FOREST_TYPES_DATA = [
  // =========================================================================
  // 1. FOREST TYPE (CHAMPION & SETH, 1968) — ALL 16 MAJOR GROUPS
  // =========================================================================
  {
    id: "FT_TROPICAL_WET_EVERGREEN",
    name: "Tropical Wet Evergreen Forests",
    stateId: "KL",
    state: "Western Ghats / NE India / A&N Islands",
    region: "Southern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 1 (1A/1B)",
    coords: [75.35, 12.45],
    fillColor: "#14532D",
    polyCoords: [
      [[73.65, 16.40], [74.08, 16.35], [74.40, 15.65], [74.85, 14.85], [75.28, 13.75], [75.78, 12.65], [76.25, 11.45], [76.85, 10.25], [77.28, 9.25], [77.45, 8.28], [77.15, 8.32], [76.72, 9.20], [76.35, 10.25], [75.95, 11.35], [75.35, 12.45], [74.72, 13.65], [74.30, 14.75], [73.85, 15.60], [73.55, 16.30], [73.65, 16.40]],
      [[90.65, 25.25], [91.90, 25.20], [92.60, 24.45], [93.10, 24.05], [93.45, 24.75], [94.35, 25.85], [95.45, 26.85], [96.65, 27.35], [96.95, 27.85], [96.15, 28.25], [94.95, 27.95], [94.10, 27.35], [93.10, 26.90], [92.15, 26.15], [91.10, 25.75], [90.45, 25.55], [90.65, 25.25]],
      [[92.55, 13.55], [93.02, 13.55], [93.05, 12.60], [92.88, 11.45], [92.62, 10.50], [92.42, 10.62], [92.55, 11.65], [92.62, 12.80], [92.55, 13.55]],
      [[92.68, 9.28], [92.88, 9.28], [93.55, 8.20], [93.98, 7.20], [93.88, 6.72], [93.62, 6.80], [93.18, 7.80], [92.68, 9.28]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_WET_EVERGREEN.webp",
    fact: "Rainfall >250 cm (2,000–3,000+ mm), temp 25–27°C, humidity >77%. Multi-layered 30–45 m closed canopy with zero simultaneous leaf-shedding. Indicators: Rosewood, Mahogany, Ebony, White Cedar, Hollong (Assam state tree), Dipterocarpus & Vateria indica.",
    upscNote: "Accounts for ~2.6–2.9% of India's forest types (FSI). Classic Prelims fact: poor humus despite lush biomass (heavy leaching + rapid decomposition) and sparse ground herbs/grasses due to blocked sunlight; rich in epiphytes, lianas & buttressed roots. ISFR 2023: A&N Islands rank #3 nationally in Forest+Tree Cover % (81.95%)."
  },
  {
    id: "FT_TROPICAL_SEMI_EVERGREEN",
    name: "Tropical Semi-Evergreen Forests",
    stateId: "OD",
    state: "Western Ghats / Odisha / Eastern WB / NE Valleys",
    region: "Eastern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 2 (2A/2B)",
    coords: [86.35, 21.85],
    fillColor: "#166534",
    polyCoords: [
      [[73.15, 20.65], [73.65, 20.55], [73.95, 19.35], [74.18, 17.85], [74.45, 16.45], [75.15, 15.10], [75.65, 13.75], [76.25, 12.15], [76.00, 12.10], [75.20, 13.55], [74.75, 14.90], [74.05, 16.35], [73.68, 17.80], [73.32, 19.25], [73.05, 20.50], [73.15, 20.65]],
      [[84.45, 19.95], [85.35, 20.65], [86.35, 21.45], [87.05, 22.30], [86.55, 22.65], [85.75, 22.05], [84.95, 21.25], [84.10, 20.30], [84.45, 19.95]],
      [[88.25, 26.25], [89.80, 26.40], [91.45, 26.20], [93.15, 26.55], [94.75, 27.15], [95.65, 27.55], [95.25, 27.95], [93.75, 27.25], [91.95, 26.75], [90.15, 26.85], [88.55, 26.90], [88.15, 26.45], [88.25, 26.25]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_SEMI_EVERGREEN.webp",
    fact: "Rainfall 200–250 cm (1,500–2,500 mm); transitional ecotone between Wet Evergreen & Moist Deciduous. Upper canopy drops leaves briefly while lower storey stays evergreen. Indicators: White Cedar, Hollock, Kail, Mesua ferrea (Nagkesar), Semul, Terminalia & canes/bamboos.",
    upscNote: "Covers ~9.27–13.79% of India's forest area (FSI). Epiphytes, orchids, ferns & buttressed trunks thrive here. Remember Odisha's Similipal & Eastern Ghats pockets plus Assam–Brahmaputra valley margins represent Subgroup 2B (Northern Semi-Evergreen)."
  },
  {
    id: "FT_TROPICAL_MOIST_DECIDUOUS",
    name: "Tropical Moist Deciduous Forests",
    stateId: "CG",
    state: "Shiwaliks / Terai / OD / CG / JH / Western Ghats Leeward",
    region: "Central",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 3 (3A/3B/3C)",
    coords: [81.65, 20.95],
    fillColor: "#22C55E",
    polyCoords: [
      [[76.95, 30.85], [78.45, 29.95], [80.35, 28.95], [82.15, 27.85], [84.35, 27.25], [86.85, 26.65], [88.65, 26.45], [88.55, 25.95], [86.45, 26.15], [84.15, 26.65], [81.85, 27.25], [79.85, 28.25], [77.85, 29.35], [76.55, 30.45], [76.95, 30.85]],
      [[80.15, 18.25], [82.35, 18.35], [84.35, 19.65], [85.85, 21.35], [86.25, 23.05], [84.45, 23.85], [82.35, 23.35], [80.65, 22.15], [79.85, 20.45], [80.15, 18.25]],
      [[74.95, 15.65], [75.85, 14.35], [76.75, 12.15], [77.45, 10.65], [77.55, 9.35], [77.05, 9.45], [76.45, 10.95], [75.65, 12.85], [74.65, 14.95], [74.95, 15.65]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_MOIST_DECIDUOUS.webp",
    fact: "Rainfall 100–200 cm with a distinct 3–4 month dry season; classic monsoon forest shedding leaves in spring/late winter. Indicators: Teak (Tectona grandis), Sal (Shorea robusta), Shisham, Sandalwood, Mahua, Amla, Semul, Kusum & Hurra.",
    upscNote: "Largest-vs-Moist UPSC TRAP: Under FSI/Champion & Seth mapping, Tropical Dry Deciduous (~40.86–41.87%) is the LARGEST forest type — Moist Deciduous is #2 (~17.65–19.73%). Older NCERT texts sometimes quote ~37% for Moist Deciduous by clubbing broad deciduous belts. Commercially the most valuable timber forests in India! ISFR 2023: Chhattisgarh is #3 in Forest Cover ONLY (55,812 km²)."
  },
  {
    id: "FT_LITTORAL_SWAMP",
    name: "Littoral & Swamp Forests (Mangroves)",
    stateId: "WB",
    state: "Sundarbans (WB) / Bhitarkanika (OD) / AP / TN / GJ / A&N",
    region: "Eastern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 4 (4A/4B/4C)",
    coords: [88.78, 21.95],
    fillColor: "#0F766E",
    polyCoords: [
      [[88.02, 21.62], [89.08, 21.58], [89.18, 22.38], [88.25, 22.45], [88.02, 21.62]],
      [[86.58, 20.42], [87.15, 20.48], [87.12, 20.92], [86.62, 20.88], [86.58, 20.42]],
      [[80.88, 15.72], [82.38, 16.58], [82.35, 17.08], [80.85, 16.22], [80.88, 15.72]],
      [[79.68, 10.25], [80.02, 10.35], [79.96, 11.55], [79.62, 11.45], [79.68, 10.25]],
      [[68.25, 22.42], [70.45, 22.38], [70.55, 23.15], [68.45, 23.75], [68.25, 22.42]],
      [[92.55, 11.35], [93.02, 11.40], [93.05, 12.65], [92.62, 12.62], [92.55, 11.35]]
    ],
    localImg: "assets/images/forest_types/FT_LITTORAL_SWAMP.webp",
    fact: "Salt-tolerant (halophytic) tidal & coastal ecosystems with pneumatophores (breathing roots), stilt roots & vivipary. Indicators: Sundari (Heritiera fomes), Rhizophora, Avicennia, Bruguiera, Sonneratia, Casuarina & freshwater Myristica swamps (Kerala).",
    upscNote: "ISFR 2023 Mangrove Cover = 4,992 km² (~0.15% of India; −7.43 km² vs ISFR 2021; Gujarat −36.39 km², AP +13.01 km²!). Top 3 states/UTs: West Bengal (Sundarbans ~42%) > Gujarat > A&N Islands. Note MISHTI initiative (Budget 2023) for shoreline mangrove restoration."
  },
  {
    id: "FT_TROPICAL_DRY_DECIDUOUS",
    name: "Tropical Dry Deciduous Forests",
    stateId: "MP",
    state: "MP / MH / RJ / UP / TS / AP / KA / TN / JH",
    region: "Central",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 5 (5A/5B)",
    coords: [78.65, 21.85],
    fillColor: "#65A30D",
    polyCoords: [
      [[73.65, 23.15], [75.05, 24.75], [76.95, 26.85], [79.25, 26.75], [82.65, 25.85], [85.35, 25.15], [85.25, 23.65], [83.65, 22.85], [81.65, 21.45], [80.85, 19.35], [80.25, 17.55], [79.35, 15.65], [79.15, 13.45], [78.65, 11.25], [77.75, 10.65], [77.35, 12.15], [76.45, 14.05], [75.45, 16.05], [74.65, 18.05], [74.15, 20.15], [73.45, 21.85], [73.65, 23.15]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_DRY_DECIDUOUS.webp",
    fact: "Rainfall 70–100 cm (up to 120 cm); trees shed leaves completely in dry winter/summer creating parkland landscapes. Indicators: Tendu (Diospyros melanoxylon), Palas (Flame of the Forest), Amaltas, Bel, Khair (Acacia catechu), Axlewood (Anogeissus latifolia) & Red Sanders (Pterocarpus santalinus — AP!).",
    upscNote: "SINGLE LARGEST forest type in India (~40.86% in ISFR/FSI 2019; ~41.87% in FSI 2011). Crucial ISFR 2023 baseline: Total Forest+Tree Cover = 25.17% (8,27,357 km²) | Net Forest Cover = 21.76% (7,15,343 km²) | Tree Cover = 3.41% (1,12,014 km²). Area top 3 (Forest+Tree): MP (85,724) > Arunachal (67,083) > Maharashtra (65,383 km²)."
  },
  {
    id: "FT_TROPICAL_THORN",
    name: "Tropical Thorn Forests",
    stateId: "RJ",
    state: "W. Rajasthan / N. Gujarat / S. Punjab–Haryana / Deccan Rain-Shadow",
    region: "Western",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 6 (6A/6B)",
    coords: [72.65, 26.35],
    fillColor: "#D97706",
    polyCoords: [
      [[69.45, 23.25], [71.85, 23.35], [73.95, 24.45], [75.85, 26.95], [76.55, 28.85], [75.85, 30.35], [73.85, 29.85], [71.35, 28.15], [69.65, 26.65], [69.15, 24.45], [69.45, 23.25]],
      [[74.75, 18.95], [76.35, 18.65], [77.85, 16.95], [78.65, 14.85], [78.25, 13.45], [76.85, 14.05], [75.55, 15.85], [74.45, 17.55], [74.75, 18.95]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_THORN.webp",
    fact: "Rainfall <50–75 cm; xerophytic stunted trees (6–9 m) with deep taproots, fleshy stems, waxy small leaves & thorns to cut transpiration. Indicators: Babool, Ber (Ziziphus), Wild Date Palm, Khair, Neem, Khejri (Prosopis cineraria), Palas & Euphorbia (cactus-like) scrub.",
    upscNote: "~2.25–2.72% of India's forest types (FSI). Classic Prelims trap: Khejri (Rajasthan state tree) is native & lifeline of Thar; invasive Prosopis juliflora (Vilayati Babool) threatens Banni grasslands (Kutch) & Great Indian Bustard habitats. Notice the SECOND belt in the Deccan rain-shadow (MH–KA–Rayalaseema)!"
  },
  {
    id: "FT_TROPICAL_DRY_EVERGREEN",
    name: "Tropical Dry Evergreen Forests",
    stateId: "TN",
    state: "Coromandel Coast (Tamil Nadu & South Andhra Pradesh)",
    region: "Southern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 7 (7/C1)",
    coords: [79.95, 12.35],
    fillColor: "#047857",
    polyCoords: [
      [[79.45, 10.25], [80.02, 10.35], [80.35, 12.85], [80.22, 14.55], [79.82, 14.50], [79.85, 12.85], [79.45, 11.45], [79.35, 10.55], [79.45, 10.25]]
    ],
    localImg: "assets/images/forest_types/FT_TROPICAL_DRY_EVERGREEN.webp",
    fact: "Restricted uniquely to the Coromandel Coast (TN & southern AP) receiving ~85–125 cm rainfall mainly in Oct–Dec from the NORTHEAST (retreating) monsoon, with a long hot dry summer. Low closed canopy (9–12 m), fragrant hard-leaved evergreens. Indicators: Khirni (Manilkara hexandra), Jamun, Tamarind, Neem, Toddy Palm & Memecylon edule.",
    upscNote: "Tiny ~0.12% share (FSI) — ONE OF UPSC's ALL-TIME FAVOURITE Prelims exceptions! Unlike wet evergreen forests, bamboo is virtually absent here and summer is intensely dry; surviving patches are preserved inside Tamil Nadu's temple 'Kovil Kadu' sacred groves (e.g., Point Calimere)."
  },
  {
    id: "FT_SUBTROPICAL_BROADLEAVED",
    name: "Sub-Tropical Broad-Leaved Hill Forests",
    stateId: "ML",
    state: "Eastern Himalaya / Khasi Hills / Nilgiris / Pachmarhi",
    region: "North-Eastern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 8 (8A/8B)",
    coords: [91.85, 25.55],
    fillColor: "#15803D",
    polyCoords: [
      [[88.15, 26.85], [90.25, 25.35], [92.35, 25.25], [93.95, 25.45], [95.25, 26.45], [94.85, 27.15], [92.65, 26.05], [90.15, 25.95], [88.35, 27.25], [88.15, 26.85]],
      [[76.25, 11.60], [77.15, 11.65], [77.55, 10.15], [77.05, 10.05], [76.25, 11.15], [76.25, 11.60]],
      [[78.08, 22.30], [78.82, 22.32], [78.82, 22.72], [78.08, 22.70], [78.08, 22.30]]
    ],
    localImg: "assets/images/forest_types/FT_SUBTROPICAL_BROADLEAVED.webp",
    fact: "Elevation 1,000–1,700 m across humid hill slopes (Eastern Himalaya, Meghalaya Khasi/Jaintia Hills, Nilgiris, Palani, Mahabaleshwar & Satpura/Pachmarhi). Transitional mix of evergreen & deciduous broad-leaved trees. Indicators: Oak (Quercus), Chestnut (Castanopsis), Alder, Schima wallichii, Eugenia & Syzygium.",
    upscNote: "~2.69–4.26% of India's forest area (FSI). Classic biogeography link: Pachmarhi (MP) & Parasnath (JH) host relict southern/Himalayan hill flora islands stranded above the dry Deccan plain."
  },
  {
    id: "FT_SUBTROPICAL_PINE",
    name: "Sub-Tropical Pine Forests (Chir Pine)",
    stateId: "UK",
    state: "W. & Central Himalaya (JK / HP / UK) & Khasi/Naga Hills",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 9 (9/C1–C2)",
    coords: [78.45, 30.25],
    fillColor: "#0D9488",
    polyCoords: [
      [[74.15, 33.45], [75.85, 32.85], [77.45, 31.35], [79.15, 30.25], [80.85, 29.45], [80.65, 29.15], [78.85, 29.85], [76.95, 31.05], [75.25, 32.45], [73.95, 33.05], [74.15, 33.45]],
      [[91.55, 25.45], [92.45, 25.40], [94.65, 25.15], [94.85, 25.85], [93.95, 26.05], [92.05, 25.85], [91.55, 25.45]]
    ],
    localImg: "assets/images/forest_types/FT_SUBTROPICAL_PINE.webp",
    fact: "Elevation 1,000–1,800 m on dry slopes of Western & Central Himalaya and Northeast hills. Dominated by Chir Pine (Pinus roxburghii) in the west/central belt and Khasi Pine (Pinus kesiya) in Meghalaya/Nagaland/Manipur.",
    upscNote: "~2.36–2.63% of India's forests. Major Prelims Current Affairs link: dry resin-rich Chir Pine needles (Pirul) fuel catastrophic summer forest fires in Uttarakhand (#1 fire-prone state in ISFR 2023 ahead of Odisha & Chhattisgarh) and suppress groundwater recharge vs native Banj Oak (Quercus leucotrichophora)!"
  },
  {
    id: "FT_SUBTROPICAL_DRY_EVERGREEN",
    name: "Sub-Tropical Dry Evergreen Forests",
    stateId: "HP",
    state: "Shivalik & Bhabar Foothills (Jammu / HP / NW UK)",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 10 (10/C1)",
    coords: [75.85, 32.15],
    fillColor: "#84CC16",
    polyCoords: [
      [[73.95, 33.15], [75.25, 32.55], [76.55, 31.85], [77.65, 30.85], [77.45, 30.55], [76.25, 31.45], [74.85, 32.15], [73.80, 32.85], [73.95, 33.15]]
    ],
    localImg: "assets/images/forest_types/FT_SUBTROPICAL_DRY_EVERGREEN.webp",
    fact: "Low xerophytic scrub-forests of the Shivalik hills, Bhabar belt & western Himalayan foothills (<1,000 m) experiencing hot dry summers and chilly winters with 50–100 cm rainfall (incl. winter Western Disturbances). Indicators: Wild Olive (Olea cuspidata), Phulai (Acacia modesta) & Pistacia.",
    upscNote: "SMALLEST forest type group in India (~0.02–0.03% of total forest types in FSI)! Classic pairing check: Sub-Tropical Dry Evergreen = Shivaliks/Jammu–HP foothills (Wild Olive) vs Tropical Dry Evergreen = Coromandel Coast TN (Khirni/Jamun)."
  },
  {
    id: "FT_MONTANE_WET_TEMPERATE",
    name: "Montane Wet Temperate Forests (Sholas)",
    stateId: "TN",
    state: "Nilgiris / Anaimalai / Palani Hills & Eastern Himalaya",
    region: "Southern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 11 (11A/11B)",
    coords: [76.72, 11.40],
    fillColor: "#065F46",
    polyCoords: [
      [[76.42, 11.58], [76.98, 11.55], [77.45, 10.35], [77.32, 9.55], [76.88, 9.65], [76.55, 10.55], [76.35, 11.35], [76.42, 11.58]],
      [[88.05, 27.05], [88.95, 27.45], [91.85, 27.45], [94.85, 28.05], [96.65, 28.45], [96.45, 28.85], [94.45, 28.45], [91.65, 27.85], [88.65, 27.85], [87.95, 27.35], [88.05, 27.05]]
    ],
    localImg: "assets/images/forest_types/FT_MONTANE_WET_TEMPERATE.webp",
    fact: "High-rainfall (>200 cm) evergreen montane forests at 1,500–3,000 m. In South India (11A), stunted moss-draped evergreen forest pockets nestled inside rolling frost-prone grasslands are called SHOLAS (Nilgiris, Anaimalai, Palani, Silent Valley & Eravikulam). Indicators: Magnolia, Laurel, Cinchona, Wattle, Nilakurinji (grassland edge) & Rhododendron.",
    upscNote: "Covers ~0.69–2.66% of India's forest area (FSI). HIGH-YIELD UPSC Ecology note: Shola–grassland mosaic acts as a giant hydrological sponge feeding Cauvery/Periyar/Bhavani; endangered Nilgiri Tahr depends on it. Threatened by invasive Acacia mearnsii (Black Wattle), Eucalyptus & Lantana!"
  },
  {
    id: "FT_HIMALAYAN_MOIST_TEMPERATE",
    name: "Himalayan Moist Temperate Forests",
    stateId: "HP",
    state: "JK / HP / UK / Sikkim / Arunachal (1,500–3,300 m)",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 12 (12/C1–C3)",
    coords: [77.25, 31.35],
    fillColor: "#115E59",
    polyCoords: [
      [[74.05, 34.35], [75.85, 33.75], [77.55, 32.15], [79.45, 30.85], [80.95, 30.05], [80.75, 29.65], [78.95, 30.45], [77.05, 31.65], [75.25, 33.15], [73.85, 33.85], [74.05, 34.35]],
      [[88.05, 27.35], [88.95, 27.75], [92.15, 27.65], [95.25, 28.45], [96.55, 28.75], [96.35, 29.10], [94.85, 28.85], [91.85, 28.05], [88.55, 28.05], [87.95, 27.65], [88.05, 27.35]]
    ],
    localImg: "assets/images/forest_types/FT_HIMALAYAN_MOIST_TEMPERATE.webp",
    fact: "Rainfall 150–250 cm across the 1,500–3,300 m belt of the entire Himalaya. Tall evergreen conifers & sclerophyllous oaks. Indicators: Deodar (Cedrus deodara — Himachal state tree), Blue Pine/Kail (Pinus wallichiana), Spruce (Picea smithiana), Silver Fir, Banj Oak, Chestnut & Maple.",
    upscNote: "Largest temperate forest group in India (~3.35–4.12% of forest types). Deodar yields durable, termite-resistant railway sleeper & temple timber and is endemic to the Western Himalaya (absent in Sikkim/Arunachal!)."
  },
  {
    id: "FT_HIMALAYAN_DRY_TEMPERATE",
    name: "Himalayan Dry Temperate Forests",
    stateId: "HP",
    state: "Kinnaur / Lahaul–Pangi / Kishtwar / Nelang / N. Sikkim",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 13 (13/C1–C6)",
    coords: [78.32, 31.65],
    fillColor: "#B45309",
    polyCoords: [
      [[75.55, 34.45], [76.95, 33.75], [78.35, 32.35], [79.15, 31.45], [78.95, 31.10], [77.85, 31.55], [76.55, 32.95], [75.35, 33.95], [75.55, 34.45]],
      [[88.45, 27.72], [88.88, 27.75], [88.85, 28.08], [88.42, 28.02], [88.45, 27.72]]
    ],
    localImg: "assets/images/forest_types/FT_HIMALAYAN_DRY_TEMPERATE.webp",
    fact: "Rain-shadow inner Himalayan valleys (1,700–3,000 m) receiving <100 cm precipitation (mostly winter snow). Open coniferous stands mixed with xerophytic shrubs. Indicators: Chilgoza Pine (Pinus gerardiana — edible pine nut!), Deodar, Juniper, Dry Blue Pine, Ash & Olive.",
    upscNote: "~0.73–0.84% of India's forest area (FSI). Classic Prelims fact: Kinnaur (HP) holds India's iconic GI-tagged Chilgoza Pine forests (IUCN Near Threatened) — also present in Kishtwar (J&K) and Garhwal's Nelang Valley (UK)."
  },
  {
    id: "FT_SUB_ALPINE",
    name: "Sub-Alpine Forests",
    stateId: "UK",
    state: "High Himalaya (JK / HP / UK / SK / AR: 3,000–3,600 m)",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 14 (14/C1–C2)",
    coords: [79.45, 30.88],
    fillColor: "#4D7C0F",
    polyCoords: [
      [[74.65, 34.55], [76.65, 33.85], [78.35, 32.25], [80.05, 30.95], [80.95, 30.40], [80.75, 30.12], [79.45, 30.72], [77.75, 31.85], [76.15, 33.45], [74.45, 34.15], [74.65, 34.55]],
      [[88.15, 27.65], [88.95, 27.88], [92.35, 27.82], [95.45, 28.65], [96.65, 29.05], [96.45, 29.35], [94.95, 29.05], [92.05, 28.18], [88.55, 28.15], [88.05, 27.85], [88.15, 27.65]]
    ],
    localImg: "assets/images/forest_types/FT_SUB_ALPINE.webp",
    fact: "Uppermost tree zone spanning 3,000–3,600 m right up to the Himalayan timberline (higher in Eastern Himalaya!). Dense gnarled evergreens & broadleaf birch. Indicators: Himalayan Birch / Bhojpatra (Betula utilis), Silver Fir (Abies spectabilis / A. densa), Rhododendron & Juniper.",
    upscNote: "~1.89–1.96% of India's forest area. Remember the East-vs-West treeline trap: snowline & timberline lie HIGHER in the Eastern Himalaya (~3,800–4,000 m) than Western Himalaya (~3,300–3,500 m) due to lower latitude & higher moisture!"
  },
  {
    id: "FT_MOIST_ALPINE_SCRUB",
    name: "Moist Alpine Scrub",
    stateId: "UK",
    state: "Valley of Flowers / Bugyals (UK) / HP / SK / AR (>3,500 m)",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 15 (15/C1–C3)",
    coords: [79.62, 30.72],
    fillColor: "#059669",
    polyCoords: [
      [[75.05, 34.65], [77.15, 33.75], [78.65, 32.15], [80.25, 30.88], [80.98, 30.48], [80.78, 30.25], [79.65, 30.65], [78.15, 31.85], [76.55, 33.45], [74.85, 34.35], [75.05, 34.65]],
      [[88.20, 27.85], [88.95, 28.05], [92.45, 27.95], [95.55, 28.85], [96.65, 29.22], [96.45, 29.48], [94.95, 29.25], [92.15, 28.35], [88.55, 28.25], [88.10, 27.98], [88.20, 27.85]]
    ],
    localImg: "assets/images/forest_types/FT_MOIST_ALPINE_SCRUB.webp",
    fact: "Low, dense evergreen scrub (~1 m tall) & summer flower meadows above the timberline (3,500–4,500 m) fed by monsoon mist & snowmelt. Indicators: Dwarf Rhododendron, Birch, Honeysuckle (Lonicera), Potentilla & Brahma Kamal (Saussurea obvallata).",
    upscNote: "~0.13–0.23% of India's forest types. Uttarakhand's iconic meadow pastures ('Bugyals' — Bedni, Dayara, Valley of Flowers UNESCO site) & Kashmir's 'Margs' (Gulmarg, Sonamarg) belong to this alpine zone, grazed seasonally by transhumant Gaddis, Bakarwals & Bhotiyas."
  },
  {
    id: "FT_DRY_ALPINE_SCRUB",
    name: "Dry Alpine Scrub",
    stateId: "LA",
    state: "Ladakh / Zanskar / Spiti Valley / Aksai Chin",
    region: "Northern",
    category: "Forest Type (Champion & Seth)",
    officialCode: "Group 16 (16/C1, E1)",
    coords: [77.65, 33.95],
    fillColor: "#CA8A04",
    polyCoords: [
      [[75.75, 34.75], [76.95, 35.65], [78.95, 35.85], [79.85, 34.45], [79.25, 32.65], [78.45, 31.85], [77.45, 32.25], [76.45, 33.35], [75.65, 34.15], [75.75, 34.75]]
    ],
    localImg: "assets/images/forest_types/FT_DRY_ALPINE_SCRUB.webp",
    fact: "Extreme cold-desert xerophytic scrub (>3,500 m to 5,000 m) receiving <370 mm annual precipitation (mostly snow). Sparse dwarf cushions & thorny river-bank bushes. Indicators: Juniper (Juniperus wallichiana), Sea Buckthorn / Leh Berry (Hippophae rhamnoides), Caragana, Artemisia & Potentilla.",
    upscNote: "~0.38–0.43% of India's forest types (FSI). Habitat of Snow Leopard, Tibetan Wild Ass (Kiang), Himalayan Marmot & Black-necked Crane (Tso Kar/Tso Moriri). Ladakh's GI-tagged Sea Buckthorn ('Ladakh Gold') is a nitrogen-fixing cold-desert super-berry!"
  },

  // =========================================================================
  // 2. BIODIVERSITY HOTSPOTS (ALL 4 OFFICIAL CONSERVATION INTERNATIONAL HOTSPOTS)
  // =========================================================================
  {
    id: "BH_WESTERN_GHATS",
    name: "Western Ghats & Sri Lanka",
    stateId: "KL",
    state: "GJ / MH / GA / KA / KL / TN (Sahyadri Escarpment)",
    region: "Southern",
    category: "Biodiversity Hotspot",
    officialCode: "CI Hotspot #1",
    coords: [75.85, 11.42],
    fillColor: "#10B981",
    polyCoords: [
      [[73.15, 21.15], [74.05, 21.05], [74.25, 19.35], [74.45, 17.45], [74.85, 15.85], [75.85, 13.85], [76.75, 12.05], [77.55, 10.25], [77.65, 8.20], [76.95, 8.15], [76.15, 9.85], [75.25, 11.95], [74.45, 14.05], [73.65, 15.95], [73.05, 18.25], [72.85, 20.15], [73.15, 21.15]]
    ],
    localImg: "assets/images/forest_types/BH_WESTERN_GHATS.webp",
    fact: "One of the world's 8 'hottest hotspots' of biodiversity (UNESCO Serial Site — 39 properties, 2012). Spans ~1,600 km from Tapi Valley (GJ) to Kanyakumari (TN), broken only by the Palakkad Gap. High endemism: Lion-tailed Macaque, Nilgiri Tahr, Malabar Civet & purple frog (Nasikabatrachus sahyadrensis).",
    upscNote: "Conservation International Hotspot criteria (Norman Myers): ≥1,500 endemic vascular plant species (>0.5% of global total) AND ≥70% loss of original primary vegetation! Committees to revise: Gadgil (WGEEP, 2011) vs Kasturirangan (HLWG, 2013 — 37% ESA)."
  },
  {
    id: "BH_EASTERN_HIMALAYA",
    name: "Eastern Himalaya",
    stateId: "AR",
    state: "AR / SK / Darjeeling WB (+ Entire Himalaya Arc)",
    region: "North-Eastern",
    category: "Biodiversity Hotspot",
    officialCode: "CI Hotspot #2",
    coords: [92.85, 27.55],
    fillColor: "#0EA5E9",
    polyCoords: [
      [[87.95, 26.85], [88.95, 26.85], [91.55, 26.85], [94.35, 27.05], [96.95, 27.65], [97.45, 28.45], [96.35, 29.45], [93.85, 29.15], [91.65, 27.85], [88.85, 28.25], [87.95, 28.05], [87.95, 26.85]],
      [[73.65, 34.45], [76.25, 33.45], [78.35, 31.85], [80.95, 30.25], [80.55, 28.95], [78.15, 29.85], [75.85, 31.85], [73.45, 33.15], [73.65, 34.45]]
    ],
    localImg: "assets/images/forest_types/BH_EASTERN_HIMALAYA.webp",
    fact: "Part of CI's official Himalaya Hotspot (entire Indian Himalayan arc; Eastern Himalaya is its hyper-diverse core with >3,500 endemic plants). Houses ~163 globally threatened species including Red Panda, Takin, Namdapha Flying Squirrel, Golden Langur, White-winged Wood Duck & Snow Leopard.",
    upscNote: "Why is Eastern Himalaya richer than Western Himalaya? Lower latitude (closer to Equator), higher monsoon rainfall, and convergence of Indo-Malayan, Palaearctic & Sino-Japanese realms. Note: Arunachal Pradesh ranks #2 nationally in BOTH Forest+Tree Cover (67,083 km²) & Forest Cover only (65,882 km²) in ISFR 2023!"
  },
  {
    id: "BH_INDO_BURMA",
    name: "Indo-Burma",
    stateId: "MZ",
    state: "NE India (South of Brahmaputra) & Andaman Islands",
    region: "North-Eastern",
    category: "Biodiversity Hotspot",
    officialCode: "CI Hotspot #3",
    coords: [93.05, 23.65],
    fillColor: "#14B8A6",
    polyCoords: [
      [[89.85, 25.25], [91.95, 25.15], [91.25, 23.15], [92.35, 22.05], [93.45, 22.05], [94.35, 24.05], [95.25, 25.65], [96.65, 27.15], [95.85, 27.55], [93.95, 26.75], [91.85, 26.15], [89.85, 25.85], [89.85, 25.25]],
      [[92.18, 13.75], [93.25, 13.75], [93.22, 10.35], [92.22, 10.35], [92.18, 13.75]]
    ],
    localImg: "assets/images/forest_types/BH_INDO_BURMA.webp",
    fact: "One of Earth's most biologically diverse & threatened hotspots: in India it covers ALL of Northeast India south of the Brahmaputra (incl. Garo–Khasi–Jaintia, Naga, Manipur, Lushai hills) PLUS the Andaman Islands (north of 10°N)! Iconic fauna: Hoolock Gibbon (India's only ape), Sangai Deer (Loktak), Clouded Leopard & Narcondam Hornbill.",
    upscNote: "CRITICAL UPSC TRAP: ANDAMAN Islands = Indo-Burma hotspot, whereas NICOBAR Islands = Sundaland hotspot (divided cleanly by the Ten Degree Channel!). ISFR 2023: Mizoram has the #2 highest Forest+Tree Cover % in India (88.03%; #1 among states!)."
  },
  {
    id: "BH_SUNDALAND",
    name: "Sundaland",
    stateId: "AN",
    state: "Nicobar Group of Islands (A&N UT)",
    region: "Southern",
    category: "Biodiversity Hotspot",
    officialCode: "CI Hotspot #4",
    coords: [93.78, 7.02],
    fillColor: "#F59E0B",
    polyCoords: [
      [[92.55, 9.38], [93.08, 9.38], [94.12, 7.45], [94.08, 6.62], [93.45, 6.62], [92.52, 8.95], [92.55, 9.38]]
    ],
    localImg: "assets/images/forest_types/BH_SUNDALAND.webp",
    fact: "India's ONLY entry into the Southeast Asian Sundaland Biodiversity Hotspot is the Nicobar Group of Islands (south of Ten Degree Channel — Car Nicobar down to Great Nicobar / Indira Point). World-class endemics: Nicobar Megapode, Nicobar Long-tailed Macaque, Nicobar Treeshrew, Saltwater Crocodile & Giant Leatherback Turtle nesting beaches (Galathea Bay).",
    upscNote: "Declared part of Sundaland hotspot in 2013 (added alongside Great Nicobar UNESCO MAB Biosphere Reserve!). Frequently tested against the Great Nicobar Infrastructure Project (transhipment port at Galathea Bay, airport & Shompen PVTG concerns). Remember: India hosts 4 of the world's 36 biodiversity hotspots!"
  },

  // =========================================================================
  // 3. SACRED GROVE TRADITIONS (6 CLASSIC UPSC PRELIMS MATCHING ENTRIES)
  // =========================================================================
  {
    id: "SG_DEVRAI",
    name: "Devrai / Deorai (Maharashtra)",
    stateId: "MH",
    state: "Maharashtra (Western Ghats & Konkan)",
    region: "Western",
    category: "Sacred Grove Tradition",
    officialCode: "SG-MH",
    coords: [73.68, 17.92],
    fillColor: "#16A34A",
    localImg: "assets/images/forest_types/SG_DEVRAI.webp",
    fact: "Community-protected virgin forest patches dedicated to folk deities ('Dev' = god, 'Rai' = forest) across Pune, Satara, Ratnagiri, Raigad & Kolhapur districts in the Sahyadris. Over 2,800+ recorded Devrais act as last refuges for wild medicinal flora, hornbills & perennial hill springs.",
    upscNote: "Classic Prelims Matching Trap — compare cousins: Maharashtra = Devrai/Deorai | Karnataka = Devarakadu (especially Kodagu!) | Goa = Devarai/Pann | Uttarakhand = Dev Van / Hariyali Devi | Himachal = Dev Van | Rajasthan = Oran."
  },
  {
    id: "SG_KAVU",
    name: "Kavu / Sarpa Kavu (Kerala)",
    stateId: "KL",
    state: "Kerala (Travancore / Malabar / Ernakulam)",
    region: "Southern",
    category: "Sacred Grove Tradition",
    officialCode: "SG-KL",
    coords: [76.50, 10.11],
    fillColor: "#15803D",
    localImg: "assets/images/forest_types/SG_KAVU.webp",
    fact: "Traditional sacred groves embedded around ancestral homes (Tharavadu) and temples — famously Iringole Kavu (Ernakulam) and coastal Sarpa Kavus (serpent groves) preserving miniature lowland evergreen forests, Myristica swamp pockets, bats, king cobras & freshwater ponds.",
    upscNote: "Compare Tamil Nadu's 'Kovil Kadu' (temple forests — last stronghold of Tropical Dry Evergreen vegetation on the Coromandel Coast!) vs Kerala's 'Kavu'. Recognised under Biological Diversity Act, 2002 as eligible Community Reserves / Biodiversity Heritage Sites."
  },
  {
    id: "SG_ORAN",
    name: "Oran (Rajasthan)",
    stateId: "RJ",
    state: "Rajasthan (Thar Desert / Jaisalmer / Barmer / Bishnoi Belt)",
    region: "Western",
    category: "Sacred Grove Tradition",
    officialCode: "SG-RJ",
    coords: [71.16, 26.85],
    fillColor: "#D97706",
    localImg: "assets/images/forest_types/SG_ORAN.webp",
    fact: "Desert community-conserved commons (~25,000+ Orans across Rajasthan, e.g., Degrai Oran & Rasla Oran in Jaisalmer) linked to local deities & the Bishnoi tradition (1730 Khejarli sacrifice). Preserve Khejri (Prosopis cineraria), Rohida, Ker, Chinkara & critically endangered Great Indian Bustard!",
    upscNote: "MASSIVE Prelims Current Affairs link (2024–25): Supreme Court directed Rajasthan to classify Orans as 'Deemed Forests' / Community Reserves to shield them from rampant solar-park & wind-farm diversion! Also note 'Johads' & 'Nadis' water structures inside Orans."
  },
  {
    id: "SG_SARNA",
    name: "Sarna / Jaher (Jharkhand)",
    stateId: "JH",
    state: "Jharkhand / Chota Nagpur (also BR / OD / WB)",
    region: "Eastern",
    category: "Sacred Grove Tradition",
    officialCode: "SG-JH",
    coords: [85.32, 23.36],
    fillColor: "#65A30D",
    localImg: "assets/images/forest_types/SG_SARNA.webp",
    fact: "Unfelled Sal (Shorea robusta) sacred groves worshipped by Munda, Oraon, Ho & Santhal communities across the Chota Nagpur Plateau (called 'Jaher' / 'Jaher Than' by Santhals and 'Jahera' in Odisha). Central to the spring Sarhul festival celebrating Sal blossoms & earth worship.",
    upscNote: "Sarna Dharam / Sarna Code frequently surfaces in Polity & Culture current affairs. Note: Sacred groves can receive statutory backing as 'Community Reserves' under the Wildlife (Protection) Amendment Act, 2002 (Section 36C) — only when voluntarily notified with local consent."
  },
  {
    id: "SG_LAW_KYNTANG",
    name: "Law Kyntang / Law Lyngdoh (Meghalaya)",
    stateId: "ML",
    state: "Meghalaya (East Khasi Hills — Mawphlang)",
    region: "North-Eastern",
    category: "Sacred Grove Tradition",
    officialCode: "SG-ML",
    coords: [91.75, 25.44],
    fillColor: "#047857",
    localImg: "assets/images/forest_types/SG_LAW_KYNTANG.webp",
    fact: "Ancient Khasi–Jaintia sacred forests ('Law Kyntang', 'Law Lyngdoh' & 'Law Niam') guarded under strict taboo ('nothing may be taken out — not even a leaf or twig'). Mawphlang Sacred Grove (78 ha) hosts 400+ plant species, rare orchids, sacred monoliths & Rudraksha trees.",
    upscNote: "Mawphlang is one of India's MOST cited sacred groves in NCERT & Prelims PYQs! Meghalaya also houses unique Living Root Bridges ('Jingkieng Jri', Khasi/Jaintia — Ficus elastica) on the UNESCO Tentative List."
  },
  {
    id: "SG_UMANG_LAI",
    name: "Umang Lai (Manipur)",
    stateId: "MN",
    state: "Manipur (Imphal Valley — Meitei Tradition)",
    region: "North-Eastern",
    category: "Sacred Grove Tradition",
    officialCode: "SG-MN",
    coords: [93.94, 24.81],
    fillColor: "#0D9488",
    localImg: "assets/images/forest_types/SG_UMANG_LAI.webp",
    fact: "Over 365+ Meitei sacred groves ('Umang' = forest, 'Lai' = deity) scattered across the Imphal Valley protecting ancestral forest spirits, medicinal herbs, bamboo clumps & rare epiphytic orchids. Focal point of Manipur's celebrated Lai Haraoba ritual dance-festival.",
    upscNote: "Exact UPSC pair recall: Manipur = Umang Lai | Meghalaya = Law Kyntang / Law Lyngdoh | Kerala = Kavu | Maharashtra = Devrai | Rajasthan = Oran | Jharkhand = Sarna / Jaher | Karnataka = Devarakadu | Odisha = Jahera / Thakuramma!"
  }
];

const FOREST_TYPES_PRELIMS_QS = [
  {
    id: "FTQ_1",
    stateId: "MP",
    question: "According to the India State of Forest Report (ISFR) 2023 (published December 2024), what is India's TOTAL Forest and Tree Cover as a percentage of geographical area?",
    options: ["21.76% (7,15,343 km²)", "24.62% (8,09,537 km²)", "25.17% (8,27,357 km²)", "33.00% (10,84,829 km²)"],
    answer: "25.17% (8,27,357 km²)",
    explanation: "ISFR 2023 recorded total Forest + Tree Cover at 25.17% (8,27,357 km²): Net Forest Cover = 21.76% (7,15,343 km²) and Net Tree Cover = 3.41% (1,12,014 km²), up 1,445 km² vs ISFR 2021. The National Forest Policy 1988 target remains 33%."
  },
  {
    id: "FTQ_2",
    stateId: "LD",
    question: "As per ISFR 2023, which is the correct descending order of States/UTs by PERCENTAGE of Total Forest and Tree Cover relative to geographical area?",
    options: ["Mizoram > Arunachal Pradesh > Lakshadweep", "Lakshadweep > Mizoram > Andaman & Nicobar Islands", "Arunachal Pradesh > Mizoram > Meghalaya", "Andaman & Nicobar Islands > Lakshadweep > Mizoram"],
    answer: "Lakshadweep > Mizoram > Andaman & Nicobar Islands",
    explanation: "In ISFR 2023 (Forest + Tree Cover %): Lakshadweep (92%) > Mizoram (88.03%) > A&N Islands (81.95%). Among States alone, Mizoram leads nationally."
  },
  {
    id: "FTQ_3",
    stateId: "MP",
    question: "In ISFR 2023, which three States hold the largest TOTAL Forest AND Tree Cover by area?",
    options: ["MP > Arunachal Pradesh > Chhattisgarh", "MP > Arunachal Pradesh > Maharashtra", "Arunachal Pradesh > MP > Odisha", "MP > Maharashtra > Odisha"],
    answer: "MP > Arunachal Pradesh > Maharashtra",
    explanation: "Classic trap! For Forest + Tree Cover combined: MP (85,724 km²) > Arunachal Pradesh (67,083 km²) > Maharashtra (65,383 km²). For Forest Cover ONLY, Chhattisgarh (55,812 km²) replaces Maharashtra at #3!"
  },
  {
    id: "FTQ_4",
    stateId: "MP",
    question: "Under Forest Survey of India (FSI) mapping of Champion & Seth forest types, which single forest type occupies the LARGEST share of India's forest cover?",
    options: ["Tropical Wet Evergreen Forests", "Tropical Moist Deciduous Forests", "Tropical Dry Deciduous Forests", "Sub-Tropical Broad-Leaved Hill Forests"],
    answer: "Tropical Dry Deciduous Forests",
    explanation: "FSI maps Tropical Dry Deciduous (Group 5) as India's largest forest type (~40.86–41.87%), ahead of Tropical Moist Deciduous (~17.65–19.73%). Note that older NCERT textbooks sometimes cite ~37% for Moist Deciduous by combining broader deciduous zones."
  },
  {
    id: "FTQ_5",
    stateId: "TN",
    question: "Which forest type of India occurs along a narrow Coromandel Coast belt receiving rainfall mainly from the Northeast (retreating) monsoon, has a complete low evergreen canopy, and lacks bamboos?",
    options: ["Tropical Wet Evergreen Forests", "Tropical Dry Evergreen Forests", "Littoral & Swamp Forests", "Sub-Tropical Dry Evergreen Forests"],
    answer: "Tropical Dry Evergreen Forests",
    explanation: "Champion & Seth Group 7 (Tropical Dry Evergreen) occurs uniquely along the Tamil Nadu & south Andhra coast (Oct–Dec NE monsoon rain), characterised by Manilkara hexandra (Khirni), Jamun & Neem — preserved in Kovil Kadu sacred groves."
  },
  {
    id: "FTQ_6",
    stateId: "TN",
    question: "The temperate evergreen 'Shola' forest patches nestled inside rolling high-altitude grasslands of the Nilgiris, Anaimalai, and Palani Hills belong to which Champion & Seth group?",
    options: ["Tropical Semi-Evergreen (Group 2)", "Sub-Tropical Pine (Group 9)", "Montane Wet Temperate (Group 11)", "Sub-Alpine Forests (Group 14)"],
    answer: "Montane Wet Temperate (Group 11)",
    explanation: "Southern Montane Wet Temperate Forests (Group 11A) form the iconic Shola–grassland mosaic above ~1,500 m in the southern Western Ghats — vital for Nilgiri Tahr and perennial river hydrology."
  },
  {
    id: "FTQ_7",
    stateId: "HP",
    question: "Edible Chilgoza Pine (Pinus gerardiana) is an indicator tree species of which Indian forest type?",
    options: ["Sub-Tropical Pine Forests", "Himalayan Moist Temperate Forests", "Himalayan Dry Temperate Forests", "Moist Alpine Scrub"],
    answer: "Himalayan Dry Temperate Forests",
    explanation: "Chilgoza Pine defines the rain-shadow inner valleys of Group 13 (Himalayan Dry Temperate Forests) such as Kinnaur, Lahaul & Pangi in Himachal Pradesh and Kishtwar in J&K."
  },
  {
    id: "FTQ_8",
    stateId: "AN",
    question: "India's Andaman Islands and Nicobar Islands fall into TWO different global Biodiversity Hotspots. Which pairing is CORRECT?",
    options: ["Andaman = Sundaland; Nicobar = Indo-Burma", "Andaman = Indo-Burma; Nicobar = Sundaland", "Both belong to Sundaland", "Andaman = Eastern Himalaya; Nicobar = Sundaland"],
    answer: "Andaman = Indo-Burma; Nicobar = Sundaland",
    explanation: "Separated by the Ten Degree Channel, the Andaman Islands belong to the Indo-Burma hotspot, while the Nicobar group (Car Nicobar to Great Nicobar) is India's sole foothold in the Sundaland hotspot!"
  },
  {
    id: "FTQ_9",
    stateId: "KL",
    question: "Which of the following regions of India is NOT part of the four officially recognized global Biodiversity Hotspots?",
    options: ["Western Ghats & Sri Lanka", "Indo-Burma", "Sundaland", "Eastern Ghats"],
    answer: "Eastern Ghats",
    explanation: "India's 4 official Conservation International Biodiversity Hotspots are: (1) Western Ghats & Sri Lanka, (2) Himalaya (incl. Eastern Himalaya), (3) Indo-Burma, and (4) Sundaland (Nicobar Islands). The Eastern Ghats are NOT a global hotspot."
  },
  {
    id: "FTQ_10",
    stateId: "ML",
    question: "Consider the following Sacred Grove–State pairs: 1. Law Kyntang – Meghalaya, 2. Kavu – Kerala, 3. Umang Lai – Assam, 4. Sarna – Jharkhand. How many pairs are correctly matched?",
    options: ["Only one pair", "Only two pairs", "Only three pairs", "All four pairs"],
    answer: "Only three pairs",
    explanation: "Pairs 1 (Law Kyntang – Meghalaya), 2 (Kavu – Kerala), and 4 (Sarna – Jharkhand) are CORRECT. Pair 3 is incorrect: Umang Lai sacred groves belong to MANIPUR (Meitei tradition / Lai Haraoba), not Assam!"
  },
  {
    id: "FTQ_11",
    stateId: "RJ",
    question: "In Rajasthan's Thar Desert, community-protected sacred groves that shelter Khejri trees, Chinkara, and the Great Indian Bustard (and were spotlighted in 2024–25 Supreme Court orders) are known as:",
    options: ["Devrai", "Orans", "Devarakadu", "Bugyals"],
    answer: "Orans",
    explanation: "Orans (such as Degrai Oran in Jaisalmer) are Rajasthan's sacred desert commons — protected traditionally by Bishnoi & pastoral communities and flagged by the Supreme Court for recognition as Deemed Forests."
  },
  {
    id: "FTQ_12",
    stateId: "WB",
    question: "According to ISFR 2023, what is India's total Mangrove Cover (Littoral & Swamp Group 4B)?",
    options: ["2,450 km²", "4,992 km²", "7,890 km²", "11,201 km²"],
    answer: "4,992 km²",
    explanation: "ISFR 2023 estimated India's Mangrove Cover at 4,992 km² (~0.15% of geographical area), showing a slight net decrease of 7.43 km² compared to ISFR 2021 (led by Gujarat −36.39 km² vs Andhra Pradesh +13.01 km²)."
  },
  {
    id: "FTQ_13",
    stateId: "UK",
    question: "Which Sub-Tropical Pine species forms flammable resin-needle carpets linked to severe summer forest fires in Uttarakhand, as opposed to Pinus kesiya of the Khasi Hills?",
    options: ["Cedrus deodara (Deodar)", "Pinus roxburghii (Chir Pine)", "Abies spectabilis (Silver Fir)", "Pinus gerardiana (Chilgoza Pine)"],
    answer: "Pinus roxburghii (Chir Pine)",
    explanation: "Chir Pine (Pinus roxburghii) dominates Group 9/C1 across 1,000–1,800 m in Uttarakhand, HP & J&K. Its resinous fallen needles ('Pirul') fuel intense summer fires; Uttarakhand ranked #1 nationally in forest fire alerts in ISFR 2023."
  },
  {
    id: "FTQ_14",
    stateId: "LA",
    question: "Dry Alpine Scrub (Champion & Seth Group 16), featuring dwarf Juniper and Sea Buckthorn (Hippophae rhamnoides) under <370 mm annual precipitation, is best represented in:",
    options: ["Nilgiris and Cardamom Hills", "Ladakh and Spiti Valley", "Coromandel Coast", "Western Ghats windward slopes"],
    answer: "Ladakh and Spiti Valley",
    explanation: "Group 16 (Dry Alpine Scrub) forms the cold-desert high-altitude shrublands of Ladakh, Zanskar & Spiti Valley above ~3,500 m — home to GI-tagged Sea Buckthorn ('Ladakh Gold') and Snow Leopard habitat."
  }
];
