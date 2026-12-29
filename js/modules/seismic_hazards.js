// =========================================================================
// SEISMIC ZONES, VOLCANOES & NATURAL HAZARDS OF INDIA (26 UPSC ITEMS)
// BIS IS 1893 (Part 1): 2016 • Active/Dormant/Mud Volcanoes • Major Faults
// Cyclone Hotspots • Flood, Landslide & GLOF Sites • Drought-Prone Belts
// Verified late-2026 baseline:
//   IS 1893 (Part 1): 2025 (proposed Zone VI along Himalayan arc) was
//   WITHDRAWN by BIS on 3 March 2026; MoES informed Parliament on 1 April 2026
//   that IS 1893 (Part 1): 2016 (Zones II, III, IV, V — Zone I merged into
//   Zone II in 2002) remains the official current standard.
// =========================================================================

const SEISMIC_HAZARDS_DATA = [
  // --- 1. SEISMIC ZONES — IS 1893 (Part 1): 2016 (4) ---
  {
    id: "SH_ZONE_V",
    name: "Seismic Zone V (Very Severe Risk)",
    stateId: "AS",
    state: "NE India / Kutch / N. Bihar / J&K / HP / UK / A&N",
    region: "North-Eastern",
    category: "Seismic Zone (IS 1893:2016)",
    officialCode: "ZONE V • Z = 0.36",
    coords: [92.9300, 26.2000],
    fillColor: "#DC2626",
    polyCoords: [
      [[89.55, 29.60], [97.60, 29.60], [97.60, 26.70], [95.60, 24.80], [94.80, 23.40], [93.20, 21.85], [91.90, 22.80], [91.10, 24.10], [89.80, 25.10], [89.55, 26.90], [89.55, 29.60]],
      [[85.10, 26.85], [87.45, 26.65], [87.55, 25.95], [86.95, 25.85], [86.00, 25.90], [85.20, 26.15], [85.10, 26.85]],
      [[68.00, 24.45], [71.35, 24.40], [71.15, 23.65], [70.75, 23.15], [70.05, 22.85], [68.85, 22.75], [68.00, 23.20], [68.00, 24.45]],
      [[75.85, 32.85], [76.95, 32.45], [77.65, 31.85], [78.40, 31.15], [79.45, 30.85], [80.75, 30.35], [81.10, 29.75], [80.25, 29.45], [79.25, 29.95], [78.35, 30.45], [77.25, 31.15], [76.35, 31.75], [75.65, 32.30], [75.85, 32.85]],
      [[73.50, 34.95], [75.25, 34.75], [75.60, 33.85], [75.05, 33.35], [73.95, 33.65], [73.45, 34.35], [73.50, 34.95]],
      [[91.90, 14.00], [94.50, 14.00], [94.50, 6.40], [91.90, 6.40], [91.90, 14.00]]
    ],
    localImg: "assets/images/seismic_hazards/SH_ZONE_V.webp",
    fact: "Highest active hazard zone under BIS IS 1893 (Part 1): 2016 — Zone Factor Z = 0.36 (0.36g design MCE PGA), MSK Intensity IX or higher, covering ~10.9% (~11%) of India's landmass. Encompasses all North-Eastern states, Rann of Kutch (Bhuj), North Bihar (Darbhanga–Madhubani–Saharsa), Kashmir Valley (Srinagar), pockets of HP/UK (Kangra, Mandi, Chamoli), and Andaman & Nicobar Islands (Sri Vijaya Puram).",
    upscNote: "PRELIMS 2027 TRAP: BIS notified IS 1893 (Part 1): 2025 (Nov 2025) proposing a new 'Zone VI' over the Himalayan arc, BUT WITHDREW it on 3 March 2026! MoES informed Parliament on 1 April 2026 that IS 1893 (Part 1): 2016 (Zones II–V) remains the OFFICIAL current standard. No Zone VI is in force!"
  },
  {
    id: "SH_ZONE_IV",
    name: "Seismic Zone IV (Severe Risk)",
    stateId: "DL",
    state: "Delhi NCR / Himalayas / Sikkim / N. Indo-Gangetic / Koyna",
    region: "Northern",
    category: "Seismic Zone (IS 1893:2016)",
    officialCode: "ZONE IV • Z = 0.24",
    coords: [77.2100, 28.6100],
    fillColor: "#EA580C",
    polyCoords: [
      [[72.40, 37.20], [75.80, 37.20], [78.60, 36.10], [80.50, 35.40], [79.80, 33.40], [79.10, 31.80], [81.20, 30.20], [80.60, 28.70], [81.80, 28.00], [81.50, 27.50], [79.50, 27.80], [78.10, 27.90], [77.10, 27.90], [76.30, 28.50], [75.80, 29.70], [74.40, 30.90], [73.60, 32.80], [72.40, 35.50], [72.40, 37.20]],
      [[81.50, 28.00], [84.20, 27.60], [86.80, 27.00], [88.20, 28.20], [89.10, 27.80], [89.65, 26.80], [89.65, 25.30], [88.10, 25.00], [87.40, 25.10], [86.00, 25.10], [84.30, 25.30], [83.20, 25.90], [82.00, 26.80], [81.50, 28.00]],
      [[73.10, 18.05], [74.05, 18.15], [74.35, 17.35], [74.15, 16.60], [73.25, 16.70], [73.05, 17.45], [73.10, 18.05]],
      [[69.00, 22.80], [70.05, 22.85], [70.75, 23.15], [71.15, 23.65], [71.35, 24.40], [72.25, 24.55], [72.00, 23.70], [71.15, 22.85], [69.95, 22.25], [68.85, 22.25], [69.00, 22.80]]
    ],
    localImg: "assets/images/seismic_hazards/SH_ZONE_IV.webp",
    fact: "High-damage-risk zone under IS 1893 (Part 1): 2016 — Zone Factor Z = 0.24, MSK Intensity VIII, covering ~17.3% (~18%) of India's landmass. Includes remaining J&K, Ladakh, HP and UK, Delhi NCR, Chandigarh, Ludhiana, Amritsar, Dehradun, Shimla, Sikkim (Gangtok), North Bengal (Siliguri), Patna, parts of NW Gujarat, and Maharashtra's Koyna–Satara pocket.",
    upscNote: "Thick soft Indo-Gangetic alluvium amplifies Himalayan seismic waves in Delhi NCR & Patna despite distance from the plate boundary! Reminder: IS 1893:2025 (proposed Zone VI) was withdrawn on 3 March 2026 — IS 1893:2016 (Zones II–V) remains official."
  },
  {
    id: "SH_ZONE_III",
    name: "Seismic Zone III (Moderate Risk)",
    stateId: "MH",
    state: "West Coast / Gujarat / Ganga Plains / SONATA / East Deltas",
    region: "Western",
    category: "Seismic Zone (IS 1893:2016)",
    officialCode: "ZONE III • Z = 0.16",
    coords: [72.8800, 19.0800],
    fillColor: "#CA8A04",
    polyCoords: [
      [[68.80, 22.30], [70.00, 22.30], [71.20, 22.90], [72.05, 23.80], [73.80, 23.60], [74.80, 22.70], [75.80, 22.60], [76.30, 21.80], [74.80, 20.60], [74.20, 19.30], [74.50, 18.30], [74.30, 17.00], [74.70, 15.00], [75.40, 13.50], [76.80, 11.40], [77.60, 8.00], [75.50, 8.00], [72.60, 15.00], [71.80, 19.50], [68.50, 21.00], [68.80, 22.30]],
      [[69.00, 24.45], [71.35, 24.40], [72.25, 24.55], [72.45, 25.15], [72.00, 26.25], [71.75, 27.35], [71.35, 28.15], [69.40, 28.15], [69.00, 26.40], [69.00, 24.45]],
      [[75.80, 22.60], [78.50, 23.30], [80.80, 23.80], [82.30, 24.45], [82.95, 25.30], [84.30, 25.30], [87.40, 25.10], [89.65, 25.30], [89.20, 21.40], [86.00, 19.60], [85.00, 19.50], [84.80, 21.30], [85.60, 22.60], [84.20, 23.50], [82.50, 23.40], [80.40, 22.60], [77.80, 21.90], [76.30, 21.80], [75.80, 22.60]],
      [[77.30, 26.90], [77.60, 27.90], [79.80, 27.70], [81.65, 27.45], [82.00, 26.65], [83.20, 25.95], [83.10, 25.15], [82.45, 25.15], [82.10, 25.95], [80.80, 26.05], [79.20, 26.35], [77.30, 26.90]],
      [[79.40, 10.10], [80.60, 13.50], [80.40, 15.60], [82.40, 16.90], [81.60, 17.30], [79.80, 16.20], [79.50, 14.30], [79.10, 12.60], [78.60, 11.40], [78.60, 10.20], [79.40, 10.10]],
      [[71.50, 12.00], [73.90, 12.00], [73.90, 8.00], [71.50, 8.00], [71.50, 12.00]]
    ],
    localImg: "assets/images/seismic_hazards/SH_ZONE_III.webp",
    fact: "Moderate-damage-risk zone under IS 1893 (Part 1): 2016 — Zone Factor Z = 0.16, MSK Intensity VII, covering ~30.4% (~30%) of India's landmass. Houses major coastal, western-border, and alluvial cities: Mumbai, Pune, Ahmedabad, Surat, Jaisalmer, Barmer, Goa (Panaji), Kochi, Mangaluru, Lakshadweep, Chennai, Kolkata, Bhubaneswar, Vijayawada, Lucknow, Kanpur, Agra, and Jabalpur.",
    upscNote: "After the 1993 Killari–Latur quake (Mw 6.2), BIS 2002 upgraded Chennai & Killari from Zone II/I to Zone III and mandated IS 13920 ductile detailing for RC frames in Zones III–V. Note: Bhuj (Zone V) carries 2.25× the Z-factor design force of Mumbai (0.36 vs 0.16)."
  },
  {
    id: "SH_ZONE_II",
    name: "Seismic Zone II (Low Risk)",
    stateId: "TS",
    state: "Deccan Shield / Interior KA–TS–AP–TN / MP / CG / East & Central RJ",
    region: "Southern",
    category: "Seismic Zone (IS 1893:2016)",
    officialCode: "ZONE II • Z = 0.10",
    coords: [78.4900, 17.3900],
    fillColor: "#16A34A",
    polyCoords: [
      [[69.40, 28.20], [72.60, 29.90], [73.90, 30.85], [75.35, 30.45], [76.30, 28.50], [77.60, 26.80], [79.20, 26.30], [82.00, 25.80], [84.30, 25.10], [85.80, 23.80], [85.80, 20.50], [84.80, 18.80], [83.20, 17.50], [81.20, 16.50], [79.80, 15.20], [79.20, 12.60], [78.60, 10.20], [77.60, 8.00], [76.80, 11.40], [75.40, 13.50], [74.70, 15.00], [74.30, 17.00], [74.50, 18.30], [74.20, 19.30], [74.80, 20.60], [76.30, 21.80], [75.80, 22.60], [74.80, 22.70], [73.80, 23.60], [72.05, 24.50], [71.20, 25.80], [70.20, 27.10], [69.40, 28.20]]
    ],
    localImg: "assets/images/seismic_hazards/SH_ZONE_II.webp",
    fact: "Lowest official hazard zone under IS 1893 (Part 1): 2016 — Zone Factor Z = 0.10, MSK Intensity VI or less, covering ~41.4% (~41%) of India's landmass. Spans the ancient Precambrian Peninsular Shield & interior Rajasthan: Bengaluru, Hyderabad, Nagpur, Raipur, Bhopal, Jaipur, Jodhpur, Bikaner, Prayagraj, Visakhapatnam, Madurai, and interior plateaus of KA, TS, AP, TN, CG, MP, OD & RJ.",
    upscNote: "There is NO Zone I in India! Zone I was merged into Zone II in the 2002 revision (IS 1893:2002) after intraplate quakes proved no part of India is quake-free. Together, Zones III + IV + V cover ~58.6% (~59%) of India's land area."
  },

  // --- 2. VOLCANOES OF INDIA (3) ---
  {
    id: "SH_VOL_BARREN",
    name: "Barren Island Volcano",
    stateId: "AN",
    state: "Andaman & Nicobar Islands",
    region: "Island UTs",
    category: "Volcano",
    officialCode: "ACTIVE • 354 m",
    coords: [93.8583, 12.2778],
    fillColor: "#EF4444",
    localImg: "assets/images/seismic_hazards/SH_VOL_BARREN.webp",
    fact: "India's and South Asia's ONLY confirmed active stratovolcano (~135–138 km NE of Sri Vijaya Puram in the Andaman Sea). First recorded eruption occurred in 1787; major modern eruptions occurred in 1991, 2005 (two days after the 2004 Sumatra–Andaman earthquake), 2008, 2017, and intermittent pulses through 2022.",
    upscNote: "Formed along the active convergent subduction arc where the Indian Plate dives beneath the Burma Microplate (extension of the Indonesian Sunda Arc). Contrast carefully with Narcondam (dormant) & Baratang (mud volcano)!"
  },
  {
    id: "SH_VOL_NARCONDAM",
    name: "Narcondam Island Volcano",
    stateId: "AN",
    state: "Andaman & Nicobar Islands",
    region: "Island UTs",
    category: "Volcano",
    officialCode: "DORMANT • 710 m",
    coords: [94.2800, 13.4300],
    fillColor: "#F97316",
    localImg: "assets/images/seismic_hazards/SH_VOL_NARCONDAM.webp",
    fact: "Forested volcanic stratovolcano rising 710 m in the Andaman Sea (~140 km NE of Barren Island and ~114 km east of North Andaman). Classified as a DORMANT volcano by the Geological Survey of India (no historical eruptions, though Holocene volcanic rocks and subduction tectonics persist).",
    upscNote: "Biodiversity Prelims overlap: SOLE natural habitat of the Endangered Narcondam Hornbill (Rhyticeros narcondami), protected within Narcondam Island Wildlife Sanctuary! Lies easternmost among India's volcanic arc islands."
  },
  {
    id: "SH_VOL_BARATANG",
    name: "Baratang Mud Volcano (Jalki)",
    stateId: "AN",
    state: "Andaman & Nicobar Islands",
    region: "Island UTs",
    category: "Volcano",
    officialCode: "MUD VOLCANO",
    coords: [92.7625, 12.1703],
    fillColor: "#A855F7",
    localImg: "assets/images/seismic_hazards/SH_VOL_BARATANG.webp",
    fact: "India's ONLY known cluster of active mud volcanoes (locally called 'Jalki'), located on Baratang Island between South and Middle Andaman (~100 km north of Sri Vijaya Puram). Erupts pressurized clay, mud, brine, and methane gas — NOT molten magma. Major eruptions occurred in Feb 2003, post-2004 quake (2005), and on 2 October 2025 (destroying the visitor trail).",
    upscNote: "Classic Prelims conceptual trap: Mud volcanoes are sedimentary/diapiric gas-driven vents along accretionary wedges — NOT igneous magma volcanoes like Barren or Narcondam Island!"
  },

  // --- 3. MAJOR FAULTS & LINEAMENTS (5) ---
  {
    id: "SH_FLT_HFT_MBT",
    name: "Himalayan Frontal Thrust (HFT/MFT) & MBT Arc",
    stateId: "UK",
    state: "J&K / HP / UK / Nepal–Bihar / SK / AR",
    region: "Northern",
    category: "Major Fault / Lineament",
    officialCode: "THRUST ARC",
    coords: [80.1000, 29.1000],
    fillColor: "#DC2626",
    lineColor: "#DC2626",
    lineWidth: 3.0,
    lineDash: "8 4",
    noClip: true,
    lineCoords: [
      [74.15, 33.15], [75.20, 32.65], [76.15, 32.05], [77.10, 31.15], [78.05, 30.30],
      [79.10, 29.65], [80.10, 29.10], [81.35, 28.45], [82.65, 27.85], [84.10, 27.45],
      [85.60, 27.05], [87.05, 26.80], [88.45, 26.75], [89.85, 26.80], [91.30, 26.95],
      [92.75, 27.05], [94.15, 27.55], [95.35, 28.05], [96.35, 28.25]
    ],
    localImg: "assets/images/seismic_hazards/SH_FLT_HFT_MBT.webp",
    fact: "Active ~2,400-km continental collision boundary where the northward-moving Indian Plate (~45–50 mm/yr) underthrusts beneath the Eurasian Plate along the Main Himalayan Thrust (MHT), emerging at the surface via HFT/MFT (separating Siwaliks from Indo-Gangetic Plains) and MBT (Lesser Himalaya from Siwaliks). Generated Great quakes: 1897 Shillong, 1905 Kangra, 1934 Bihar–Nepal, and 1950 Assam–Tibet.",
    upscNote: "North-to-South Himalayan structural boundaries (classic PYQ): ITSZ (Indus–Tsangpo Suture Zone) → MCT (Main Central Thrust) → MBT (Main Boundary Thrust) → HFT/MFT (Himalayan Frontal Thrust). Central Himalaya holds a dangerous 'Seismic Gap' between 1905 Kangra & 1934 Bihar ruptures."
  },
  {
    id: "SH_FLT_SONATA",
    name: "Son–Narmada–Tapi (SONATA) Lineament",
    stateId: "MP",
    state: "Gujarat / Madhya Pradesh / Jharkhand",
    region: "Central",
    category: "Major Fault / Lineament",
    officialCode: "RIFT LINEAMENT",
    coords: [78.6000, 22.8500],
    fillColor: "#B91C1C",
    lineColor: "#B91C1C",
    lineWidth: 2.6,
    lineDash: "6 3",
    lineCoords: [
      [72.60, 21.65], [73.80, 21.95], [75.40, 22.25], [77.10, 22.65],
      [78.60, 22.85], [79.95, 23.15], [81.65, 24.05], [83.10, 24.55],
      [84.60, 24.80], [86.20, 25.00]
    ],
    localImg: "assets/images/seismic_hazards/SH_FLT_SONATA.webp",
    fact: "Prominent ~1,600-km ENE–WSW Precambrian crustal suture and rift zone dividing India into the Northern Bundelkhand craton and Southern Peninsular block. Controls the west-flowing Narmada & Tapi rift valleys (rare Peninsular rivers without deltas — forming estuaries!) and east-flowing Son River.",
    upscNote: "Reactivated deep fault zone responsible for intraplate shocks like 1927 Son Valley, 1938 Satpura, 1970 Bharuch, and the 1997 Jabalpur earthquake (Mw 5.8). Explains why the Narmada–Tapi belt sits in Seismic Zone III inside an otherwise low-risk Shield!"
  },
  {
    id: "SH_FLT_KUTCH",
    name: "Allah Bund & Kutch Mainland Fault",
    stateId: "GJ",
    state: "Gujarat (Kutch)",
    region: "Western",
    category: "Major Fault / Lineament",
    officialCode: "INTRAPLATE FAULT",
    coords: [69.9500, 23.5800],
    fillColor: "#991B1B",
    lineColor: "#991B1B",
    lineWidth: 2.8,
    lineDash: "5 3",
    lineCoords: [
      [68.45, 23.85], [69.15, 23.72], [69.95, 23.58], [70.60, 23.42], [71.25, 23.22]
    ],
    localImg: "assets/images/seismic_hazards/SH_FLT_KUTCH.webp",
    fact: "East–West active reverse-thrust fault system crossing a failed Mesozoic rift basin now under N–S compressive stress from the Indian Plate collision. Produced the 1819 Rann of Kutch earthquake (creating the ~90–100 km uplifted earthen scarp 'Allah Bund' — 'Dam of God', ~3–6 m high) and the devastating 26 January 2001 Bhuj earthquake (Mw 7.7, >20,000 deaths).",
    upscNote: "Unique exception to the 'stable Peninsular shield': Kutch is the ONLY non-Himalayan / non-island mainland region placed in Seismic Zone V (Z = 0.36). Soft-storey RC collapses in Ahmedabad (400 km away) led directly to IS 1893:2002 & NDMA (2005)!"
  },
  {
    id: "SH_FLT_KOYNA",
    name: "Koyna–Warna Seismic Zone (RIS)",
    stateId: "MH",
    state: "Maharashtra (Satara–Sangli)",
    region: "Western",
    category: "Major Fault / Lineament",
    officialCode: "RIS ZONE • 1967",
    coords: [73.7500, 17.4000],
    fillColor: "#C2410C",
    lineColor: "#C2410C",
    lineWidth: 2.8,
    lineDash: "4 3",
    lineCoords: [
      [73.68, 17.78], [73.75, 17.40], [73.80, 17.12], [73.92, 16.82]
    ],
    localImg: "assets/images/seismic_hazards/SH_FLT_KOYNA.webp",
    fact: "World's most intensively studied site of anthropogenic Reservoir-Induced Seismicity (RIS), centered on concealed NNE–SSW basement faults beneath the Deccan Traps near Koyna Dam (Shivaji Sagar Lake) and Warna Reservoir. Impoundment in 1962 preceded the destructive 11 December 1967 Koynanagar earthquake (~M 6.5), with continuous triggered shocks ever since.",
    upscNote: "Elevated the Koyna pocket to Seismic Zone IV (Z = 0.24) surrounded by Zone III/II. Borehole seismology observatories run here by MoES/CSIR-NGRI monitor pore-fluid pressure diffusion along deep fractures."
  },
  {
    id: "SH_FLT_KOPILI",
    name: "Kopili Fault Zone",
    stateId: "AS",
    state: "Assam / Meghalaya / Arunachal",
    region: "North-Eastern",
    category: "Major Fault / Lineament",
    officialCode: "STRIKE-SLIP FAULT",
    coords: [92.6500, 26.0500],
    fillColor: "#DC2626",
    lineColor: "#DC2626",
    lineWidth: 2.8,
    lineDash: "6 3",
    lineCoords: [
      [91.75, 26.95], [92.30, 26.35], [92.85, 25.85], [93.35, 25.25], [93.85, 24.75]
    ],
    localImg: "assets/images/seismic_hazards/SH_FLT_KOPILI.webp",
    fact: "Active ~300–400 km NW–SE right-lateral (dextral) strike-slip fault stretching from western Manipur/Cachar across Assam's Nagaon–Kopili valley toward the Bhutan–Arunachal–Assam tri-junction. Separates the Shillong (Meghalaya) Plateau in the west from the Mikir Hills (Karbi Anglong) block in the east.",
    upscNote: "Generated two M > 7 earthquakes: 1869 Cachar (~M 7.5–7.8) and 1943 Assam (M 7.3), plus recurring moderate shocks near Morigaon/Nagaon. Frequently cited alongside the Dauki Fault (southern scarp of Shillong Plateau) & Churachandpur–Mao Fault."
  },

  // --- 4. CYCLONE HOTSPOTS (5) ---
  {
    id: "SH_CYC_ODISHA",
    name: "Odisha Coast (Kendrapara–Paradip–Puri)",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Cyclone Hotspot",
    officialCode: "BOB • HIGHEST RISK",
    coords: [86.6000, 20.2500],
    fillColor: "#0284C7",
    localImg: "assets/images/seismic_hazards/SH_CYC_ODISHA.webp",
    fact: "India's most severe tropical-cyclone landfall corridor facing the Bay of Bengal, hammered by the 1999 Odisha Super Cyclone (~10,000 deaths), Phailin (2013), Fani (2019 — rare pre-monsoon Category 4), Yaas (2021), and Dana (Oct 2024). Low-lying Mahanadi–Brahmani–Baitarani delta terrain magnifies storm surge.",
    upscNote: "UPSC Disaster Management benchmark: Post-1999 Odisha created OSDMA, cyclone shelters & 'Zero Casualty' early warning protocols praised by UNDRR. Also note: Venkatraipur & Noliasahi (Odisha) became India's first UNESCO-IOC 'Tsunami Ready' villages (2020)!"
  },
  {
    id: "SH_CYC_AP_DELTA",
    name: "Andhra Pradesh Coast (Godavari–Krishna Delta)",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Cyclone Hotspot",
    officialCode: "BOB • DELTA SURGE",
    coords: [81.9500, 16.5500],
    fillColor: "#0369A1",
    localImg: "assets/images/seismic_hazards/SH_CYC_AP_DELTA.webp",
    fact: "Gentle continental shelf along the fertile Godavari–Krishna delta makes AP highly vulnerable to extreme storm surge and saline inundation — struck by the 1977 Diviseema Super Cyclone (>10,000 deaths), Hudhud (2014, Visakhapatnam), Titli (2018), Gulab (2021), and Michaung (Dec 2023).",
    upscNote: "East Coast faces ~4× more cyclones than West Coast due to warmer Bay of Bengal SSTs, freshwater river-discharge stratification trapping surface heat, weaker vertical wind shear, and remnant Pacific typhoons crossing into the Bay."
  },
  {
    id: "SH_CYC_SUNDARBANS",
    name: "Sundarbans & West Bengal Coast",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Cyclone Hotspot",
    officialCode: "BOB • FUNNEL SURGE",
    coords: [88.4500, 21.6500],
    fillColor: "#0E7490",
    localImg: "assets/images/seismic_hazards/SH_CYC_SUNDARBANS.webp",
    fact: "Funnel-shaped northern apex of the Bay of Bengal amplifies cyclonic storm surges over the low-lying Ganga–Brahmaputra delta islands (Sagar, Mousuni, Ghoramara). Repeatedly battered by Aila (2009), Bulbul (2019), Super Cyclone Amphan (May 2020), Yaas (2021), and Remal (May 2024).",
    upscNote: "Bioshield insight: Sundarbans mangroves (largest halophytic mangrove forest globally) dissipate ~30–50% of wave energy, buffering Kolkata — yet face sea-level rise, delta subsidence, and embankment salinization."
  },
  {
    id: "SH_CYC_TN_COROMANDEL",
    name: "Tamil Nadu Coromandel Coast",
    stateId: "TN",
    state: "Tamil Nadu / Puducherry",
    region: "Southern",
    category: "Cyclone Hotspot",
    officialCode: "BOB • NE MONSOON",
    coords: [79.8500, 11.4500],
    fillColor: "#2563EB",
    localImg: "assets/images/seismic_hazards/SH_CYC_TN_COROMANDEL.webp",
    fact: "Peak cyclone activity strikes in the Oct–Dec post-monsoon season alongside the Retreating (North-East) Monsoon — notably Thane (2011), Vardah (2016), Gaja (2018, Cauvery delta), Nivar (2020), Michaung (2023, Chennai urban deluge), and Fengal (Nov 2024 near Puducherry).",
    upscNote: "Double hazard link: Coromandel Coast is India's sole Köppen 'As' (dry summer, winter rain) climate zone — Bay depressions deliver vital Cauvery delta rain but trigger flash urban flooding when wetlands/pallikaranai buffers are encroached."
  },
  {
    id: "SH_CYC_GUJARAT",
    name: "Gujarat & Saurashtra Coast (Arabian Sea)",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Cyclone Hotspot",
    officialCode: "ARABIAN SEA SURGE",
    coords: [69.0500, 22.1500],
    fillColor: "#1D4ED8",
    localImg: "assets/images/seismic_hazards/SH_CYC_GUJARAT.webp",
    fact: "Historically calmer Arabian Sea coast now witnessing rapid warming-driven intensification & poleward shift of storms — struck by the 1998 Kandla Cyclone, Vayu (2019), Tauktae (May 2021 — strongest Arabian Sea pre-monsoon landfall in decades), and Biparjoy (June 2023, Kutch/Jakhau).",
    upscNote: "MAJOR climate-change trend PYQ: Since ~2001, Arabian Sea cyclone frequency (+52%) and very severe cyclonic storm duration (+80%) rose sharply due to rapid Indian Ocean warming, threatening offshore oil rigs, LNG ports (Mundra/Kandla) & Gir ecosystems."
  },

  // --- 5. FLOOD, LANDSLIDE & GLOF SITES (5) ---
  {
    id: "SH_FLG_KOSI",
    name: "Kosi Basin ('Sorrow of Bihar')",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Flood, Landslide & GLOF",
    officialCode: "AVULSION FLOOD",
    coords: [86.6000, 25.9500],
    fillColor: "#0EA5E9",
    localImg: "assets/images/seismic_hazards/SH_FLG_KOSI.webp",
    fact: "Braided transboundary Himalayan river (Saptakoshi, draining Mt. Everest & Kanchenjunga massifs) building a colossal inland alluvial megafan in North Bihar. Heavy siltation raises the riverbed inside embankments, causing catastrophic avulsions (e.g., 2008 Kusaha breach displaced >3 million people).",
    upscNote: "Migrated ~120 km westward over 250 years! Current Affairs anchor: Union Cabinet approved the Kosi–Mechi Intra-State Link Project (~₹6,282 Cr) under PMKSY-AIBP in 2025 to divert surplus Kosi floodwater into the Mahananda basin."
  },
  {
    id: "SH_FLG_MAJULI",
    name: "Majuli & Brahmaputra Floodplain",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Flood, Landslide & GLOF",
    officialCode: "EROSION & FLOOD",
    coords: [94.1700, 26.9500],
    fillColor: "#0284C7",
    localImg: "assets/images/seismic_hazards/SH_FLG_MAJULI.webp",
    fact: "World's largest inhabited river island (declared India's first island district in 2016), framed by the braided Brahmaputra and Subansiri rivers. Extreme monsoon discharge, heavy Himalayan sediment load, and seismic uplift (post-1950 Assam quake) have eroded over half of Majuli's area since the early 20th century.",
    upscNote: "Classic riverine erosion + flood Mains/Prelims case study: seat of 15th-century Neo-Vaishnavite Satras founded by Srimanta Sankardev! Contrast braided alluvial channels with coastal deltas."
  },
  {
    id: "SH_FLG_JOSHIMATH",
    name: "Joshimath & Chamoli (Subsidence & GLOF)",
    stateId: "UK",
    state: "Uttarakhand",
    region: "Northern",
    category: "Flood, Landslide & GLOF",
    officialCode: "SUBSIDENCE / GLOF",
    coords: [79.5600, 30.5600],
    fillColor: "#B45309",
    localImg: "assets/images/seismic_hazards/SH_FLG_JOSHIMATH.webp",
    fact: "Historic gateway town to Badrinath/Niti Pass perched on ancient landslide debris above the Alaknanda–Dhauliganga confluence (near Vishnuprayag). Suffered alarming land subsidence & building cracks in Jan 2023 (triggered by unplanned construction, poor drainage & subsurface aquifer seepage) and followed the Feb 2021 Rishi Ganga–Chamoli ice-rock avalanche disaster.",
    upscNote: "Tectonically sits directly on the fragile Main Central Thrust (MCT) zone in Seismic Zone V! Echoes the 1976 Mishra Committee warning against heavy tunneling, blasting & unregulated construction on moraine/debris slopes."
  },
  {
    id: "SH_FLG_WAYANAD",
    name: "Wayanad–Western Ghats Landslide Belt",
    stateId: "KL",
    state: "Kerala (Chooralmala–Mundakkai)",
    region: "Southern",
    category: "Flood, Landslide & GLOF",
    officialCode: "DEBRIS FLOW • 2024",
    coords: [76.1350, 11.4650],
    fillColor: "#9A3412",
    localImg: "assets/images/seismic_hazards/SH_FLG_WAYANAD.webp",
    fact: "On 30 July 2024, extreme monsoon rainfall (>570 mm in 48 hrs) saturated steep weathered overburden on the Meppadi–Vellarimala crest, unleashing catastrophic debris flows that buried Mundakkai and Chooralmala villages (>230 confirmed dead — Kerala's worst landslide disaster), along with earlier 2019 Puthumala and 2020 Pettimudi slides.",
    upscNote: "Governance Prelims/Mains flashpoint: Renewed urgent debate over Gadgil (WGEEP 2011) vs Kasturirangan (HLWG 2013) Western Ghats Ecologically Sensitive Area (ESA) notifications! Note ~12.6% of India's landmass is landslide-prone (GSI)."
  },
  {
    id: "SH_FLG_SOUTH_LHONAK",
    name: "South Lhonak Lake GLOF (Teesta Basin)",
    stateId: "SK",
    state: "Sikkim",
    region: "North-Eastern",
    category: "Flood, Landslide & GLOF",
    officialCode: "GLOF • OCT 2023",
    coords: [88.1900, 27.9100],
    fillColor: "#4F46E5",
    localImg: "assets/images/seismic_hazards/SH_FLG_SOUTH_LHONAK.webp",
    fact: "On 3–4 October 2023, permafrost-thawed lateral moraine collapsed (~14.7 million m³) into proglacial South Lhonak Lake (~5,200 m asl, NW Sikkim), generating a ~20-m impact wave that breached its terminal moraine dam, draining ~50 million m³ down the Teesta River and destroying the 1,200 MW Teesta III dam at Chungthang plus 15 bridges.",
    upscNote: "Multi-hazard cascade landmark study (Science, 2025)! Showed why NDMA's National GLOF Risk Mitigation Programme prioritizes early warning sensors & bathymetry across high-risk Himalayan glacial lakes — note NDMA is chaired by the PRIME MINISTER (not Home Minister!)."
  },

  // --- 6. DROUGHT-PRONE BELTS (4) ---
  {
    id: "SH_DRT_MARATHWADA",
    name: "Marathwada–Vidarbha Rain-Shadow Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Drought-Prone Belt",
    officialCode: "DPAP • RAIN-SHADOW",
    coords: [76.2500, 19.3500],
    fillColor: "#D97706",
    polyCoords: [
      [[74.55, 20.65], [76.20, 21.15], [77.85, 21.00], [78.65, 20.30], [78.15, 19.25], [77.35, 18.00], [76.10, 17.55], [75.00, 17.95], [74.45, 19.20], [74.55, 20.65]]
    ],
    localImg: "assets/images/seismic_hazards/SH_DRT_MARATHWADA.webp",
    fact: "Chronic agricultural-drought belt across the leeward Deccan Trap rain-shadow east of the Sahyadris (Chhatrapati Sambhajinagar, Jalna, Beed, Latur, Dharashiv, Solapur & western Vidarbha). High rainfall variability (~55–80 cm/yr), hard basaltic aquifers with low storage, and water-intensive sugarcane cultivation trigger acute distress (e.g., 2016 Latur 'water trains').",
    upscNote: "Contrast with coastal Konkan just ~150 km west (>300 cm/yr)! Classic example of orographic rain-shadow compounded by hydrological/agricultural mismanagement (Jalyukt Shivar & micro-irrigation reforms)."
  },
  {
    id: "SH_DRT_BUNDELKHAND",
    name: "Bundelkhand Drought Belt (UP–MP)",
    stateId: "UP",
    state: "Uttar Pradesh / Madhya Pradesh",
    region: "Central",
    category: "Drought-Prone Belt",
    officialCode: "SEMI-ARID • HARD ROCK",
    coords: [79.5500, 25.1500],
    fillColor: "#CA8A04",
    polyCoords: [
      [[78.10, 26.25], [79.50, 26.15], [81.15, 25.55], [81.30, 24.45], [80.05, 23.85], [78.65, 24.05], [78.10, 24.85], [78.10, 26.25]]
    ],
    localImg: "assets/images/seismic_hazards/SH_DRT_BUNDELKHAND.webp",
    fact: "Spans 13 hard-rock granitic districts (7 UP: Jhansi, Lalitpur, Jalaun, Hamirpur, Mahoba, Banda, Chitrakoot + 6 MP: Datia, Tikamgarh, Niwari, Chhatarpur, Panna, Damoh/Sagar fringe). Underlying impervious granite produces rapid runoff and poor groundwater recharge, causing frequent meteorological & hydrological droughts (13 drought years in 16 during early 2000s).",
    upscNote: "Key policy link: Ken–Betwa River Linking Project (India's first National Perspective Plan inter-linking project) aims to transfer surplus Ken water into the water-stressed Betwa basin — intersecting Panna Tiger Reserve!"
  },
  {
    id: "SH_DRT_RAYALASEEMA",
    name: "Rayalaseema & North Interior Karnataka",
    stateId: "AP",
    state: "Andhra Pradesh / Karnataka",
    region: "Southern",
    category: "Drought-Prone Belt",
    officialCode: "BShw • <60 cm/yr",
    coords: [77.6000, 14.6800],
    fillColor: "#B45309",
    polyCoords: [
      [[75.40, 17.55], [77.40, 17.40], [78.90, 16.00], [79.20, 14.00], [78.10, 13.30], [76.20, 13.60], [75.35, 14.85], [75.20, 16.30], [75.40, 17.55]]
    ],
    localImg: "assets/images/seismic_hazards/SH_DRT_RAYALASEEMA.webp",
    fact: "Core Southern Peninsular rain-shadow drought region encompassing Anantapur, Sri Sathya Sai, Kurnool, Kadapa (AP) and Ballari, Chitradurga, Raichur, Koppal, Kalaburagi & Vijayapura (KA). Falls squarely inside Köppen's BShw semi-arid steppe belt receiving only 40–60 cm annual rain — Anantapur is among South India's driest districts!",
    upscNote: "Why so dry? Western Ghats strip SW monsoon moisture, while inland Bay of Bengal NE monsoon currents weaken before crossing the Eastern Ghats. Focus area for DPAP (Drought Prone Areas Programme) & millet/dryland revival."
  },
  {
    id: "SH_DRT_KBK",
    name: "Kalahandi–Bolangir–Koraput (KBK, Odisha)",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Drought-Prone Belt",
    officialCode: "CHRONIC DROUGHT",
    coords: [83.1000, 19.8500],
    fillColor: "#92400E",
    polyCoords: [
      [[81.40, 18.00], [82.65, 18.15], [83.95, 19.20], [84.10, 20.65], [83.20, 21.15], [82.25, 20.75], [82.10, 19.60], [81.40, 18.70], [81.40, 18.00]]
    ],
    localImg: "assets/images/seismic_hazards/SH_DRT_KBK.webp",
    fact: "Undivided KBK region (now 8 districts: Kalahandi, Nuapada, Balangir, Subarnapur, Koraput, Malkangiri, Nabarangpur & Rayagada) in SW Odisha. Paradoxically receives ~1,200–1,400 mm annual rain, yet suffers recurrent severe agricultural & socio-economic drought due to erratic monsoon breaks, hilly runoff, deforestation, and historically weak irrigation storage.",
    upscNote: "Textbook UPSC Mains distinction: KBK exemplifies 'STRUCTURAL / SCARCITY-OF-STORAGE DROUGHT' (unlike Thar's meteorological aridity!). Highlighted in the 1980s Kalahandi crisis and subsequent Odisha Millets Mission & Upper Indravati irrigation."
  }
];

const SEISMIC_HAZARDS_PRELIMS_QS = [
  {
    id: "SHQ_1",
    stateId: "DL",
    question: "Following BIS's 3 March 2026 withdrawal of IS 1893 (Part 1): 2025 and the Ministry of Earth Sciences' 1 April 2026 statement to Parliament, how many official seismic zones are currently in force in India?",
    options: [
      "Five zones (Zones I to V) under IS 1893:1970",
      "Four zones (Zones II, III, IV and V) under IS 1893 (Part 1): 2016",
      "Six zones (Zones I to VI) under IS 1893:2025",
      "Five zones (Zones II to VI) including the Himalayan Zone VI"
    ],
    answer: "Four zones (Zones II, III, IV and V) under IS 1893 (Part 1): 2016",
    explanation: "BIS briefly notified IS 1893 (Part 1): 2025 (Nov 2025) adding a Zone VI over the Himalayan arc, but withdrew it on 3 March 2026. MoES confirmed in Parliament on 1 April 2026 that IS 1893 (Part 1): 2016 (Zones II–V) remains the official current standard."
  },
  {
    id: "SHQ_2",
    stateId: "AS",
    question: "Under BIS IS 1893 (Part 1): 2016, which seismic zone carries the highest Zone Factor (Z = 0.36, MSK Intensity IX and above) and covers roughly 11% of India's landmass?",
    options: ["Zone II", "Zone III", "Zone IV", "Zone V"],
    answer: "Zone V",
    explanation: "Zone V (Z = 0.36, ~10.9% of India) covers the entire North-East, Rann of Kutch, North Bihar, Kashmir Valley, pockets of HP/UK, and Andaman & Nicobar Islands."
  },
  {
    id: "SHQ_3",
    stateId: "MH",
    question: "Which seismic zone was eliminated and merged into Zone II in the 2002 revision of IS 1893 after the 1993 Killari–Latur earthquake demonstrated Peninsular intraplate risk?",
    options: ["Zone I", "Zone III", "Zone VI", "Zone 0"],
    answer: "Zone I",
    explanation: "IS 1893:2002 merged the lowest Zone I into Zone II (leaving four zones: II–V) and upgraded Killari (Latur) and Chennai into Zone III."
  },
  {
    id: "SHQ_4",
    stateId: "DL",
    question: "Which of the following combinations of Indian cities and their IS 1893 (Part 1): 2016 seismic zones is correctly matched?",
    options: [
      "Delhi NCR — Zone IV; Mumbai & Chennai — Zone III; Bengaluru & Hyderabad — Zone II",
      "Delhi NCR — Zone V; Kolkata — Zone IV; Bengaluru — Zone III",
      "Bhuj — Zone III; Mumbai — Zone IV; Hyderabad — Zone V",
      "Srinagar — Zone IV; Chennai — Zone II; Nagpur — Zone III"
    ],
    answer: "Delhi NCR — Zone IV; Mumbai & Chennai — Zone III; Bengaluru & Hyderabad — Zone II",
    explanation: "Per IS 1893:2016 Annex E: Guwahati/Bhuj/Srinagar = Zone V; Delhi NCR/Patna/Dehradun/Shimla = Zone IV; Mumbai/Chennai/Kolkata/Lucknow/Kochi = Zone III; Bengaluru/Hyderabad/Nagpur/Bhopal = Zone II."
  },
  {
    id: "SHQ_5",
    stateId: "AN",
    question: "Which island in the Andaman Sea hosts India's and South Asia's ONLY confirmed active stratovolcano?",
    options: ["Narcondam Island", "Barren Island", "Baratang Island", "Great Nicobar Island"],
    answer: "Barren Island",
    explanation: "Barren Island (~135–138 km NE of Sri Vijaya Puram) sits along the Indian–Burma subduction arc and has erupted repeatedly since 1787 (incl. 1991, 2005, 2008, 2017 & 2022). Narcondam is dormant."
  },
  {
    id: "SHQ_6",
    stateId: "AN",
    question: "Locally known as 'Jalki', India's only known mud volcano cluster — which also erupted on 2 October 2025 — is situated on:",
    options: ["Baratang Island (Andaman)", "Dhinodhar Hill (Kutch)", "Dhosi Hill (Haryana)", "Narcondam Island (Andaman)"],
    answer: "Baratang Island (Andaman)",
    explanation: "Baratang Island hosts gas- and mud-expelling sedimentary mud volcanoes (not molten-magma volcanoes) driven by tectonic compression along the Andaman accretionary wedge."
  },
  {
    id: "SHQ_7",
    stateId: "MH",
    question: "The destructive 1967 Koynanagar earthquake (~M 6.5) in Maharashtra is the classic Indian textbook case of:",
    options: [
      "Deep-focus subduction seismicity",
      "Reservoir-Induced Seismicity (RIS)",
      "Volcanic caldera collapse",
      "Glacial isostatic rebound"
    ],
    answer: "Reservoir-Induced Seismicity (RIS)",
    explanation: "Impoundment of Shivaji Sagar Lake behind Koyna Dam increased pore-fluid pressure along concealed Deccan basement faults, triggering the 1967 quake and ongoing seismicity."
  },
  {
    id: "SHQ_8",
    stateId: "GJ",
    question: "The 'Allah Bund' — an ~90–100 km uplifted earthen fault scarp created during the great 1819 earthquake — is located in:",
    options: ["Brahmaputra Valley, Assam", "Rann of Kutch, Gujarat", "Kangra Valley, Himachal Pradesh", "Chamoli, Uttarakhand"],
    answer: "Rann of Kutch, Gujarat",
    explanation: "The failed Mesozoic Kutch rift basin sits under N–S plate compression, producing both the 1819 Allah Bund earthquake and the 2001 Bhuj earthquake (Mw 7.7) in Seismic Zone V."
  },
  {
    id: "SHQ_9",
    stateId: "AS",
    question: "Which active NW–SE right-lateral strike-slip fault in Northeast India separates the Shillong (Meghalaya) Plateau from the Mikir Hills (Karbi Anglong massif)?",
    options: ["SONATA Lineament", "Kopili Fault", "Kutch Mainland Fault", "Main Central Thrust"],
    answer: "Kopili Fault",
    explanation: "The ~300–400 km Kopili Fault cuts between the Shillong Plateau (west) and Mikir Hills (east) and generated the devastating 1869 Cachar and 1943 Assam earthquakes."
  },
  {
    id: "SHQ_10",
    stateId: "SK",
    question: "The catastrophic October 2023 Glacial Lake Outburst Flood (GLOF) from South Lhonak Lake washed away the Teesta III dam at Chungthang along which river basin?",
    options: ["Subansiri River basin", "Teesta River basin", "Alaknanda River basin", "Chenab River basin"],
    answer: "Teesta River basin",
    explanation: "A permafrost-thawed moraine landslide into proglacial South Lhonak Lake (~5,200 m, NW Sikkim) triggered a ~20-m wave that breached the terminal moraine down the Teesta River."
  },
  {
    id: "SHQ_11",
    stateId: "KL",
    question: "Mundakkai and Chooralmala, struck by Kerala's deadliest debris-flow landslides on 30 July 2024, are located in which district?",
    options: ["Idukki", "Wayanad", "Pathanamthitta", "Kottayam"],
    answer: "Wayanad",
    explanation: "Extreme monsoon rain (>570 mm in 48 hrs) saturated steep weathered slopes of the Meppadi–Vellarimala range in Wayanad, renewing debate over Western Ghats ESA notifications."
  },
  {
    id: "SHQ_12",
    stateId: "BR",
    question: "Why is the Kosi River ('Sorrow of Bihar') notoriously prone to sudden catastrophic avulsion floods across the North Bihar plains?",
    options: [
      "Tidal bores travelling inland from the Bay of Bengal",
      "Heavy Himalayan silt load forming a braided alluvial fan causing ~120 km westward shifting in 250 years",
      "Volcanic lahars originating in the Rajmahal Hills",
      "Retreating North-East Monsoon storm surges"
    ],
    answer: "Heavy Himalayan silt load forming a braided alluvial fan causing ~120 km westward shifting in 250 years",
    explanation: "Entering flat plains from steep Everest/Kanchenjunga catchments, the Kosi drops immense silt, elevating its bed and breaching embankments (e.g., 2008 Kusaha breach). The Kosi–Mechi Link (2025) aims to divert surplus floodwaters."
  },
  {
    id: "SHQ_13",
    stateId: "OD",
    question: "Why does India's East Coast (Odisha, Andhra Pradesh, West Bengal, Tamil Nadu) historically experience far more tropical cyclones than the West Coast?",
    options: [
      "East Coast lies closer to the Equator than Kerala",
      "Higher Bay of Bengal SSTs, lower wind shear, freshwater stratification & remnant Pacific typhoons",
      "The Western Ghats deflect cyclones directly toward Odisha",
      "Arabian Sea water is frozen below 15°N in summer"
    ],
    answer: "Higher Bay of Bengal SSTs, lower wind shear, freshwater stratification & remnant Pacific typhoons",
    explanation: "While Bay of Bengal cyclones remain ~4× more frequent (e.g., 1999 Odisha Super Cyclone, Fani, Dana), rapid Arabian Sea warming is sharply intensifying West Coast storms like Tauktae (2021) and Biparjoy (2023)."
  },
  {
    id: "SHQ_14",
    stateId: "AP",
    question: "Which chronically drought-prone belt of peninsular India lies in the deep rain-shadow of the Western Ghats under Köppen's BShw semi-arid steppe climate (<60 cm/yr), contrasting with high-rainfall KBK in Odisha?",
    options: [
      "Sundarbans Delta",
      "Rayalaseema & North Interior Karnataka",
      "Brahmaputra Floodplain",
      "Bundelkhand (UP–MP)"
    ],
    answer: "Rayalaseema & North Interior Karnataka",
    explanation: "Anantapur, Kurnool, Ballari & Chitradurga sit in the deep Western Ghats rain-shadow (BShw, 40–60 cm/yr). By contrast, KBK (Odisha) receives ~1,200–1,400 mm/yr yet suffers structural/storage drought."
  }
];
