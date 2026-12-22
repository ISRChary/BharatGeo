const MODULE_DIVISIONS = [
  { id: "div_political", title: "Political & Administrative", shortTitle: "Political", subtitle: "States, UTs, capitals, emblems, districts, international borders, IST & tribes", icon: "🗺️" },
  { id: "div_physical", title: "Physical Geography", shortTitle: "Physical", subtitle: "Rivers, glaciers, physiographic divisions, mountains, passes, plateaus, lakes, waterfalls, coasts & soils", icon: "🏔️" },
  { id: "div_nature", title: "Ecology, Wildlife & Wetlands", shortTitle: "Ecology", subtitle: "Tiger & elephant reserves, national parks, biosphere reserves, 103 Ramsar wetlands, mangroves & coral reefs", icon: "🌿" },
  { id: "div_resources", title: "Resources, Mining & Infrastructure", shortTitle: "Resources", subtitle: "Dams, nuclear plants, ports, airports, critical minerals, coal/iron/oil, industrial corridors & waterways", icon: "🏭" },
  { id: "div_history", title: "History, Heritage & Culture", shortTitle: "History", subtitle: "UNESCO Heritage, classical dances, GI tags, Indus Valley, Ashoka's edicts, temple architecture & geo-monuments", icon: "🏛️" }
];

const MODULES_CONFIG = [
  // 1. Political & Administrative (10 modules)
  { id: "states", division: "div_political", title: "States & Union Territories", subtitle: "28 States & 8 UTs • 6 UPSC Modes", icon: "🗺️", color: "from-teal-600 to-emerald-600", count: STATES_META.length, xpReward: 15, active: true },
  { id: "state_details", division: "div_political", title: "States Details", subtitle: "Area, Population, Density & Languages", icon: "🔎", color: "from-sky-600 to-blue-600", count: 36, xpReward: 15, active: false },
  { id: "capitals_quiz", division: "div_political", title: "Capitals & High Courts", subtitle: "2026 Capitals, Dual Seats & Courts", icon: "🏛️", color: "from-amber-600 to-yellow-600", count: CAPITALS_DATA.length, xpReward: 15, active: true, directDirectory: "capitals" },
  { id: "emblems", division: "div_political", title: "Emblems", subtitle: "Official State & UT Seals (NLC Bharat)", icon: "🦁", color: "from-orange-600 to-red-600", count: EMBLEMS_DATA.length, xpReward: 20, active: true, directDirectory: "emblems" },
  { id: "districts", division: "div_political", title: "Districts", subtitle: "36 States & UTs • 723 Districts, Regions & Multi-State Quiz", icon: "🏘️", color: "from-indigo-600 to-violet-600", count: DISTRICT_TOTAL_MAPPED, xpReward: 20, active: true, directDirectory: "districts" },
  { id: "cities", division: "div_political", title: "Cities", subtitle: "Major Metros & Smart Urban Centers", icon: "🏙️", color: "from-slate-600 to-zinc-700", count: 50, xpReward: 15, active: false },
  { id: "tropic_cancer", division: "div_political", title: "Tropic of Cancer & IST", subtitle: "8 Tropic & 5 IST States (82°30'E)", icon: "☀️", color: "from-amber-500 to-orange-600", count: 13, xpReward: 15, active: false },
  {
    id: "intl_borders",
    division: "div_political",
    title: "International Borders & Disputes",
    subtitle: "Land Borders, Maritime IMBLs, LAC, LoC, Treaties & Tri-junctions",
    icon: "🚧",
    color: "from-rose-700 to-red-800",
    count: INTL_BORDERS_DATA.length,
    xpReward: 25,
    active: true,
    dataVar: "INTL_BORDERS_DATA",
    prelimsVar: "INTL_BORDERS_PRELIMS_QS",
    pinColor: "#E11D48",
    hasDirectory: true,
    studyFilters: [
      { key: "lines", label: "📜 Historical & Control Lines (8)", field: "category", value: "Historical & Control Line" },
      { key: "treaty", label: "🤝 Treaty Borders (3)", field: "category", value: "Neighboring Treaty Border" },
      { key: "maritime", label: "🌊 Maritime & Water (7)", field: "category", value: "Maritime & Water Border" },
      { key: "disputes", label: "⚠️ Disputes & Flashpoints (8)", field: "category", value: "Dispute & Flashpoint" },
      { key: "trijunction", label: "🔺 Tri-Junctions & VVP (4)", field: "category", value: "Tri-Junction & Strategic" },
      { key: "china", label: "🏔️ China LAC / Sector", field: "chinaSector", value: true },
      { key: "recent", label: "🆕 2024–26 Updates", field: "recentUpdate", value: true }
    ]
  },
  {
    id: "maritime_channels",
    division: "div_political",
    title: "Channels, Straits & Bays",
    subtitle: "6°/8°/9°/10°/11° Channels, Straits, Gulfs, Bays, Creeks & Seas",
    icon: "⛵",
    color: "from-cyan-700 to-blue-800",
    count: MARITIME_CHANNELS_DATA.length,
    xpReward: 25,
    active: true,
    dataVar: "MARITIME_CHANNELS_DATA",
    prelimsVar: "MARITIME_CHANNELS_PRELIMS_QS",
    pinColor: "#0284C7",
    hasDirectory: true,
    studyFilters: [
      { key: "degree", label: "🧭 Degree Channels (5)", field: "category", value: "Degree Channel" },
      { key: "strait", label: "⛵ Straits & Passages (15)", field: "category", value: "Strait & Passage" },
      { key: "gulf", label: "🌊 Gulfs (3)", field: "category", value: "Gulf" },
      { key: "bay", label: "🏖️ Bays & Inlets (8)", field: "category", value: "Bay & Inlet" },
      { key: "creek", label: "🌿 Creeks & Harbours (4)", field: "category", value: "Creek & Harbour" },
      { key: "sea", label: "🌐 Marginal Seas (3)", field: "category", value: "Marginal Sea" },
      { key: "intl", label: "🚧 International (14)", field: "isInternational", value: true }
    ]
  },
  { id: "tribes_pvtg", division: "div_political", title: "Tribes & PVTGs of India", subtitle: "75 PVTGs, FRA Habitat & PM-JANMAN", icon: "🪶", color: "from-rose-600 to-pink-700", count: TRIBES_DATA.length, xpReward: 20, active: true, directDirectory: "tribes" },

  // 2. Physical Geography (12 modules)
  { id: "rivers", division: "div_physical", title: "Rivers", subtitle: "Himalayan & Peninsular River Basins", icon: "🌊", color: "from-blue-600 to-cyan-600", count: RIVERS_DATA.length, xpReward: 20, active: true },
  { id: "river_confluences", division: "div_physical", title: "Panch Prayag & Confluences", subtitle: "Devprayag, Triveni & Tributary Junctions", icon: "🔱", color: "from-sky-600 to-indigo-600", count: 15, xpReward: 20, active: false },
  {
    id: "glaciers",
    division: "div_physical",
    title: "Major Glaciers",
    subtitle: "36 Himalayan, Karakoram, Zanskar & River-Origin Glaciers • Photos & GLOFs",
    icon: "🧊",
    color: "from-cyan-500 to-sky-700",
    count: GLACIERS_DATA.length,
    xpReward: 25,
    active: true,
    dataVar: "GLACIERS_DATA",
    prelimsVar: "GLACIERS_PRELIMS_QS",
    pinColor: "#0891B2",
    hasDirectory: true,
    studyFilters: [
      { key: "karakoram", label: "❄️ Karakoram (7)", field: "category", value: "Karakoram" },
      { key: "zanskar_jk", label: "🏔️ Zanskar & J&K (6)", field: "category", value: "Zanskar & Kashmir" },
      { key: "hp", label: "🌲 Himachal Pradesh (7)", field: "category", value: "Himachal Pradesh" },
      { key: "uk", label: "🙏 Uttarakhand (9)", field: "category", value: "Uttarakhand" },
      { key: "eastern", label: "🌄 Eastern Himalaya (4)", field: "category", value: "Eastern Himalaya" },
      { key: "trans_origin", label: "🌊 River-Origin Tibet (3)", field: "category", value: "Trans-Himalaya (Tibet)" },
      { key: "glof", label: "⚠️ GLOF / Hazard Watch", field: "glofRisk", value: true },
      { key: "benchmark", label: "🔬 Benchmark / Retreat", field: "isBenchmark", value: true }
    ]
  },
  { id: "physiographic", division: "div_physical", title: "Physiographic Divisions", subtitle: "Mountains, Plains, Plateaus, Deserts & Islands", icon: "🗾", color: "from-teal-600 to-cyan-700", count: 12, xpReward: 20, active: false },
  { id: "mountains", division: "div_physical", title: "Mountain Ranges", subtitle: "Ranges & Summits (K2 to Anamudi)", icon: "⛰️", color: "from-amber-600 to-orange-600", count: MOUNTAINS_DATA.length, xpReward: 20, active: true },
  { id: "passes", division: "div_physical", title: "Mountain Passes", subtitle: "Himalayan & Western Ghats Passes", icon: "🛤️", color: "from-stone-600 to-amber-700", count: 36, xpReward: 25, active: false },
  { id: "plateaus", division: "div_physical", title: "Plateaus & Hills", subtitle: "Deccan, Malwa, Chota Nagpur & Purvanchal", icon: "🪨", color: "from-stone-600 to-neutral-700", count: 16, xpReward: 20, active: false },
  { id: "lakes", division: "div_physical", title: "Lakes", subtitle: "Lagoons, Glacial & Crater Lakes", icon: "💧", color: "from-cyan-600 to-sky-600", count: LAKES_DATA.length, xpReward: 20, active: true },
  { id: "waterfalls", division: "div_physical", title: "Waterfalls", subtitle: "Highest & Famous Cascades", icon: "🏞️", color: "from-blue-500 to-teal-500", count: 25, xpReward: 20, active: false },
  { id: "coastal_plains", division: "div_physical", title: "Coasts & Islands", subtitle: "Konkan, Malabar, Coromandel & Archipelagos", icon: "🏝️", color: "from-teal-500 to-emerald-600", count: 14, xpReward: 20, active: false },
  { id: "soils", division: "div_physical", title: "Soils", subtitle: "Alluvial, Black, Red, Laterite, Arid & Forest", icon: "🌱", color: "from-lime-600 to-emerald-700", count: 8, xpReward: 15, active: false },
  { id: "monsoon_climate", division: "div_physical", title: "Climate & Rainfall Zones", subtitle: "Köppen Zones, Western Disturbances & Local Winds", icon: "🌦️", color: "from-indigo-500 to-sky-600", count: 12, xpReward: 20, active: false },

  // 3. Ecology, Wildlife & Wetlands (9 modules)
  { id: "reserves", division: "div_nature", title: "Tiger Reserves", subtitle: "Project Tiger & UNESCO Sanctuaries", icon: "🐅", color: "from-emerald-600 to-green-700", count: RESERVES_DATA.length, xpReward: 25, active: true },
  { id: "elephant_reserves", division: "div_nature", title: "Elephant Reserves", subtitle: "Project Elephant Corridors", icon: "🐘", color: "from-lime-700 to-green-800", count: 33, xpReward: 20, active: false },
  { id: "national_parks", division: "div_nature", title: "National Parks", subtitle: "Protected Wildlife Sanctuaries", icon: "🌲", color: "from-green-600 to-emerald-700", count: 106, xpReward: 20, active: false },
  { id: "biosphere", division: "div_nature", title: "Biosphere Reserves", subtitle: "18 Reserves (12 UNESCO MAB)", icon: "🌿", color: "from-teal-600 to-green-600", count: 18, xpReward: 20, active: false },
  { id: "ramsar", division: "div_nature", title: "Ramsar Wetlands", subtitle: "103 Wetlands of International Importance (2026)", icon: "🌾", color: "from-emerald-600 to-teal-700", count: 103, xpReward: 20, active: false },
  { id: "bird_sanctuaries", division: "div_nature", title: "Bird Sanctuaries", subtitle: "Central Asian Flyway Stops & IBAs", icon: "🦩", color: "from-pink-600 to-rose-600", count: 30, xpReward: 20, active: false },
  { id: "mangroves", division: "div_nature", title: "Mangrove Ecosystems", subtitle: "Sundarbans, Bhitarkanika, Pichavaram & Coringa", icon: "🌳", color: "from-emerald-700 to-teal-900", count: 16, xpReward: 20, active: false },
  { id: "coral_reefs", division: "div_nature", title: "Coral Reefs & Marine Parks", subtitle: "Gulf of Mannar, Kutch, Lakshadweep & A&N", icon: "🪸", color: "from-rose-500 to-cyan-600", count: 10, xpReward: 20, active: false },
  { id: "species_news", division: "div_nature", title: "Endangered Species & Habitats", subtitle: "Cheetah (Kuno), GIB, Dugong, Hangul & Gharial", icon: "🐆", color: "from-amber-600 to-emerald-700", count: 24, xpReward: 25, active: false },

  // 4. Resources, Mining & Infrastructure (13 modules)
  { id: "dams", division: "div_resources", title: "Dams & River Projects", subtitle: "Hydroelectric & Multipurpose Projects", icon: "🚧", color: "from-cyan-700 to-teal-700", count: 38, xpReward: 20, active: false },
  { id: "nuclear_plants", division: "div_resources", title: "Nuclear Power Plants", subtitle: "Atomic Energy & Reactor Stations", icon: "⚛️", color: "from-purple-600 to-fuchsia-700", count: 10, xpReward: 20, active: false },
  { id: "renewable_parks", division: "div_resources", title: "Mega Solar & Wind Parks", subtitle: "Bhadla, Khavda, Pavagada & Muppandal", icon: "⚡", color: "from-yellow-500 to-amber-600", count: 16, xpReward: 20, active: false },
  { id: "sea_ports", division: "div_resources", title: "Major Sea Ports", subtitle: "13 Major Ports & Vadhavan / Galathea", icon: "⚓", color: "from-blue-700 to-indigo-700", count: 15, xpReward: 20, active: false },
  { id: "waterways", division: "div_resources", title: "National Waterways", subtitle: "NW-1 to NW-6 & Multimodal Terminals", icon: "🚢", color: "from-sky-700 to-blue-800", count: 12, xpReward: 20, active: false },
  { id: "airports", division: "div_resources", title: "Airports", subtitle: "International & Strategic Hubs", icon: "✈️", color: "from-sky-500 to-indigo-600", count: 35, xpReward: 15, active: false },
  { id: "industrial_corridors", division: "div_resources", title: "Industrial & Defence Corridors", subtitle: "DMIC, CBIC, UP/TN Defence & Freight Corridors", icon: "🚄", color: "from-slate-700 to-indigo-800", count: 14, xpReward: 20, active: false },
  { id: "critical_minerals", division: "div_resources", title: "Critical & Atomic Minerals", subtitle: "Lithium, Rare Earths, Monazite & Uranium", icon: "💎", color: "from-violet-600 to-purple-800", count: 18, xpReward: 25, active: false },
  { id: "coal_mines", division: "div_resources", title: "Coal Mines", subtitle: "Gondwana & Tertiary Coalfields", icon: "⛏️", color: "from-neutral-700 to-stone-800", count: 21, xpReward: 25, active: false },
  { id: "iron_mines", division: "div_resources", title: "Iron Ore Mines", subtitle: "Hematite & Magnetite Mineral Belts", icon: "🔩", color: "from-slate-600 to-red-800", count: 14, xpReward: 25, active: false },
  { id: "bauxite_mines", division: "div_resources", title: "Bauxite & Copper Mines", subtitle: "Aluminium & Copper Ore Deposits", icon: "🧱", color: "from-orange-700 to-amber-800", count: 37, xpReward: 25, active: false },
  { id: "manganese_mines", division: "div_resources", title: "Manganese & Mica Belts", subtitle: "Ferro-Alloy & Non-Metallic Belts", icon: "🔋", color: "from-emerald-700 to-zinc-700", count: 29, xpReward: 25, active: false },
  { id: "oil_refineries", division: "div_resources", title: "Oil Fields & Refineries", subtitle: "Onshore/Offshore Basins & Refineries", icon: "🛢️", color: "from-zinc-700 to-amber-800", count: 30, xpReward: 25, active: false },

  // 5. History, Heritage & Culture (9 modules)
  { id: "heritage_sites", division: "div_history", title: "UNESCO World Heritage", subtitle: "Cultural, Natural & Mixed Sites", icon: "🏛️", color: "from-rose-600 to-amber-700", count: 44, xpReward: 20, active: false },
  { id: "dances", division: "div_history", title: "Classical & Folk Dances", subtitle: "8 Classical & Regional Performing Arts", icon: "💃", color: "from-pink-600 to-purple-700", count: 24, xpReward: 20, active: false },
  { id: "gi_tags", division: "div_history", title: "GI Tags & Folk Crafts", subtitle: "Textiles, Paintings & Agricultural GIs", icon: "🎨", color: "from-fuchsia-600 to-rose-700", count: 40, xpReward: 20, active: false },
  {
    id: "indus_valley",
    division: "div_history",
    title: "Indus Valley Sites",
    subtitle: "Harappan Towns, Dockyards & Excavations",
    icon: "🏺",
    color: "from-amber-700 to-orange-800",
    count: INDUS_VALLEY_DATA.length,
    xpReward: 25,
    active: true,
    dataVar: "INDUS_VALLEY_DATA",
    prelimsVar: "INDUS_VALLEY_PRELIMS_QS",
    pinColor: "#B45309",
    hasDirectory: true,
    studyFilters: [
      { key: "metropolis", label: "🏙️ Metropolises (7)", field: "category", value: "Metropolis" },
      { key: "port", label: "⚓ Ports & Craft (11)", field: "category", value: "Port & Craft Hub" },
      { key: "boundary", label: "🧭 Cardinal Extents (4)", field: "category", value: "Boundary Extent" },
      { key: "early_late", label: "🏺 Early / Late (12)", field: "category", value: "Early / Late Harappan" },
      { key: "ghaggar", label: "🌊 Ghaggar-Saraswati", field: "ghaggarBasin", value: true },
      { key: "iconic", label: "🏛️ UNESCO / Iconic", field: "isIconic", value: true }
    ]
  },
  { id: "mahajanapadas", division: "div_history", title: "16 Mahajanapadas & Buddhism", subtitle: "Ancient Capitals, Councils & Stupas", icon: "☸️", color: "from-orange-600 to-amber-700", count: 24, xpReward: 25, active: false },
  { id: "ashoka_edicts", division: "div_history", title: "Ashoka's Edicts", subtitle: "Major & Minor Rock and Pillar Edicts", icon: "📜", color: "from-yellow-700 to-stone-700", count: 18, xpReward: 25, active: false },
  { id: "temple_arch", division: "div_history", title: "Temple & Cave Architecture", subtitle: "Nagara, Dravida, Vesara & Rock-Cut Caves", icon: "🛕", color: "from-red-700 to-amber-700", count: 28, xpReward: 25, active: false },
  { id: "stone_age", division: "div_history", title: "Stone Age & Megalithic", subtitle: "Paleolithic, Mesolithic & Neolithic Sites", icon: "🪓", color: "from-amber-800 to-stone-800", count: 25, xpReward: 25, active: false },
  { id: "geological", division: "div_history", title: "Geological Monuments", subtitle: "GSI Geo-Heritage & Fossil Sites", icon: "🐚", color: "from-purple-600 to-indigo-700", count: 34, xpReward: 25, active: false }
];
