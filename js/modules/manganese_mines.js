// =========================================================================
// MANGANESE & MICA BELTS OF INDIA — 29 DEPOSITS + 12 UPSC PRELIMS MCQs
// 17 Manganese Ferro-Alloy Belts + 12 Non-Metallic Mica Belts
// =========================================================================

const MANGANESE_MINES_DATA = [
  // --- MANGANESE BELTS (17) ---
  {
    id: "MN_BALAGHAT_BHARWELI",
    name: "Balaghat / Bharweli Manganese Mine",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Manganese",
    coords: [80.2200, 21.8400],
    localImg: "assets/images/manganese_mines/MN_BALAGHAT_BHARWELI.webp",
    fact: "Asia's largest underground manganese ore mine (MOIL), operating in the Gondite series of the Sausar Belt in Balaghat district.",
    upscNote: "Madhya Pradesh is India's #1 manganese ore PRODUCER (~31–33%), whereas Odisha holds the largest RESERVES! Balaghat accounts for ~80% of MP's output."
  },
  {
    id: "MN_CHHINDWARA",
    name: "Chhindwara (Sausar) Manganese Belt",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Manganese",
    coords: [78.9400, 21.6500],
    localImg: "assets/images/manganese_mines/MN_CHHINDWARA.webp",
    fact: "Western wing of the famed Sausar–Balaghat manganese belt around Sausar (Pandhurna/Chhindwara), hosted in metamorphosed Dharwar gondites.",
    upscNote: "Together with Balaghat, Nagpur and Bhandara, this crescent yields >55% of India's total manganese production."
  },
  {
    id: "MN_BHANDARA_TIRODI",
    name: "Bhandara / Tirodi Manganese Belt",
    stateId: "MH",
    state: "Maharashtra / Madhya Pradesh",
    region: "Western",
    category: "Manganese",
    coords: [79.7200, 21.6800],
    localImg: "assets/images/manganese_mines/MN_BHANDARA_TIRODI.webp",
    fact: "High-grade manganese corridor straddling Bhandara (Chikla, Sitasaongi) and adjoining Tirodi (Balaghat border), operated largely by MOIL.",
    upscNote: "Maharashtra is India's 2nd largest manganese producer (~25–27%). Note: Tirodi mine itself lies just across the MP border in Balaghat!"
  },
  {
    id: "MN_NAGPUR_DONGRI",
    name: "Nagpur / Dongri Buzurg Belt",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Manganese",
    coords: [79.6800, 21.5500],
    localImg: "assets/images/manganese_mines/MN_NAGPUR_DONGRI.webp",
    fact: "MOIL's premier high-grade manganese dioxide (battery-grade) mining cluster spanning Nagpur (Mansar, Kandri, Gumgaon) and Bhandara's Dongri Buzurg.",
    upscNote: "Dongri Buzurg (Bhandara, east of Nagpur's Mansar) is India's leading source of electrolytic manganese dioxide (EMD) used in dry-cell batteries!"
  },
  {
    id: "MN_SUNDARGARH_BONAI",
    name: "Sundargarh / Bonai Manganese Belt",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Manganese",
    coords: [84.9700, 21.8300],
    localImg: "assets/images/manganese_mines/MN_SUNDARGARH_BONAI.webp",
    fact: "Northern Odisha Iron-and-Manganese horseshoe belt (Koira, Bonai, Gangpur) hosted in Dharwar/Iron Ore Group rocks alongside iron ore.",
    upscNote: "Odisha holds India's largest manganese ore RESERVES (~44% of total), even though MP & MH surpass it in annual output."
  },
  {
    id: "MN_KENDUJHAR_JODA",
    name: "Kendujhar / Joda–Barbil Belt",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Manganese",
    coords: [85.4300, 22.0200],
    localImg: "assets/images/manganese_mines/MN_KENDUJHAR_JODA.webp",
    fact: "Odisha's richest producing manganese belt around Joda, Barbil and Jamda, co-mined beside Tata Steel & OMC iron ore leases.",
    upscNote: "Classic metallurgical advantage: iron ore + manganese occur together in Kendujhar–Sundargarh, feeding Rourkela, Jamshedpur & Kalinganagar."
  },
  {
    id: "MN_KORAPUT",
    name: "Koraput Manganese Belt",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Manganese",
    coords: [82.7200, 18.8200],
    localImg: "assets/images/manganese_mines/MN_KORAPUT.webp",
    fact: "Southern Odisha kodurite-series manganese occurrences across Koraput (Nishikhal, Kutinga), adjacent to Rayagada and Vizianagaram.",
    upscNote: "Geological contrast: MP–MH = 'Gondite' series; Odisha (southern)/AP = 'Kodurite' series manganese deposits."
  },
  {
    id: "MN_RAYAGADA",
    name: "Rayagada Manganese Deposit",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Manganese",
    coords: [83.4200, 19.1700],
    localImg: "assets/images/manganese_mines/MN_RAYAGADA.webp",
    fact: "Eastern Ghats khondalite–kodurite manganese zone spanning Rayagada and adjacent Kalahandi, linking Odisha to Andhra's Srikakulam belt.",
    upscNote: "Produces lower-to-medium grade ore blended for ferro-manganese smelters in Odisha and Andhra Pradesh."
  },
  {
    id: "MN_SANDUR",
    name: "Sandur Manganese Belt",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Manganese",
    coords: [76.5400, 15.0800],
    localImg: "assets/images/manganese_mines/MN_SANDUR.webp",
    fact: "Major Dharwar-belt manganese–iron deposit in Ballari district, historically operated by SMIORE (Sandur Manganese & Iron Ores Ltd).",
    upscNote: "Karnataka holds ~22% of India's manganese reserves; Sandur & Hospet supply ferro-alloys across South India."
  },
  {
    id: "MN_SHIVAMOGGA",
    name: "Shivamogga (Shimoga) Manganese Belt",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Manganese",
    coords: [75.5681, 13.9299],
    localImg: "assets/images/manganese_mines/MN_SHIVAMOGGA.webp",
    fact: "Western Karnataka schist-belt manganese deposits (Kumsi, Shankargudda, Shikaripura), historically feeding VISL Bhadravati.",
    upscNote: "Forms part of Karnataka's classic NCERT trio: Sandur (Ballari), Shivamogga, and Uttara Kannada (North Kanara)."
  },
  {
    id: "MN_NORTH_KANARA",
    name: "North Kanara / Karwar (Supa) Belt",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Manganese",
    coords: [74.5000, 14.9500],
    localImg: "assets/images/manganese_mines/MN_NORTH_KANARA.webp",
    fact: "Lateritic/schist-hosted manganese deposits in Uttara Kannada (Supa, Joida, Dandeli, Karwar), linked historically to Dandeli ferro-manganese plant.",
    upscNote: "Often overlaps forested Western Ghats tiger habitat (Kali Tiger Reserve), limiting new opencast leases."
  },
  {
    id: "MN_PANCHMAHAL",
    name: "Panchmahal / Shivrajpur Belt",
    stateId: "GJ",
    state: "Gujarat",
    region: "Western",
    category: "Manganese",
    coords: [73.6000, 22.4200],
    localImg: "assets/images/manganese_mines/MN_PANCHMAHAL.webp",
    fact: "Gujarat's best-known historic manganese mine at Shivrajpur (Panchmahal district near Champaner–Pavagadh), alongside Vadodara (Pani).",
    upscNote: "Shivrajpur was famously worked for over a century inside Aravalli-age phyllite ridges; classic western India NCERT dot."
  },
  {
    id: "MN_BANSWARA",
    name: "Banswara Manganese Belt",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Manganese",
    coords: [74.4400, 23.5400],
    localImg: "assets/images/manganese_mines/MN_BANSWARA.webp",
    fact: "Southern Rajasthan manganese occurrences (Kalakhunta, Talwara, Itala, Tambesra) in the Aravalli–Vagad region.",
    upscNote: "Banswara + Dungarpur + Udaipur hold Rajasthan's primary manganese occurrences, right across the border from Panchmahal (GJ) & Jhabua (MP)."
  },
  {
    id: "MN_VIZIANAGARAM",
    name: "Vizianagaram / Garividi Belt",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Manganese",
    coords: [83.5500, 18.2900],
    localImg: "assets/images/manganese_mines/MN_VIZIANAGARAM.webp",
    fact: "Oldest commercial manganese-producing belt in India (mining began 1892 at Koduru/Garividi) hosting FACOR's ferro-manganese plant.",
    upscNote: "Type locality of 'Kodurite' manganese rocks (named after Koduru village, Vizianagaram)! Andhra Pradesh is a top-4 manganese producer."
  },
  {
    id: "MN_SRIKAKULAM",
    name: "Srikakulam Manganese Belt",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Manganese",
    coords: [83.9000, 18.3000],
    localImg: "assets/images/manganese_mines/MN_SRIKAKULAM.webp",
    fact: "Coastal northern Andhra kodurite belt adjacent to Vizianagaram, exporting and supplying ferro-alloys through Visakhapatnam.",
    upscNote: "Note high phosphorus content in AP kodurite ores — requires blending with low-phosphorus MP/MH gondite ore for steelmaking."
  },
  {
    id: "MN_JHABUA",
    name: "Jhabua Manganese Belt",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Manganese",
    coords: [74.5900, 22.7700],
    localImg: "assets/images/manganese_mines/MN_JHABUA.webp",
    fact: "Western MP manganese occurrences (Kajlidongri, Rambhapur) bridging Gujarat's Panchmahal and Rajasthan's Banswara belts.",
    upscNote: "Kajlidongri is noted in mineralogy for rare manganese minerals; distinct from MP's eastern Balaghat–Chhindwara main belt."
  },
  {
    id: "MN_ADILABAD",
    name: "Adilabad Manganese Deposit",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Manganese",
    coords: [78.5300, 19.6700],
    localImg: "assets/images/manganese_mines/MN_ADILABAD.webp",
    fact: "Sedimentary/limestone-associated manganese occurrences (Penganga beds) in northern Telangana's Adilabad district.",
    upscNote: "Located in the Wardha–Penganga–Godavari border zone south of Maharashtra's Vidarbha mineral belt."
  },

  // --- MICA BELTS (12) ---
  {
    id: "MICA_KODERMA",
    name: "Koderma Mica Belt (Mica Capital)",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Mica",
    coords: [85.5900, 24.4700],
    localImg: "assets/images/manganese_mines/MICA_KODERMA.webp",
    fact: "World-famous 'Ruby Muscovite' pegmatite belt in northern Jharkhand (Jhumri Telaiya–Domchanch–Koderma), historically called India's 'Mica Capital'.",
    upscNote: "CRITICAL PYQ TRAP: Today Andhra Pradesh (Nellore) dominates INDIA's official mica production; Koderma declined after Forest Conservation Act 1980 & synthetic substitutes."
  },
  {
    id: "MICA_GIRIDIH",
    name: "Giridih Mica Belt",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Mica",
    coords: [86.3000, 24.1900],
    localImg: "assets/images/manganese_mines/MICA_GIRIDIH.webp",
    fact: "Eastern wing of the 150-km-long Jharkhand–Bihar ruby mica pegmatite belt (Tisri, Gawan, Giridih).",
    upscNote: "India's sheet/scrap mica historically powered global electrical insulation & radio electronics; mica is now also tracked under critical/strategic minerals."
  },
  {
    id: "MICA_HAZARIBAGH",
    name: "Hazaribagh Mica Belt",
    stateId: "JH",
    state: "Jharkhand",
    region: "Eastern",
    category: "Mica",
    coords: [85.3600, 23.9900],
    localImg: "assets/images/manganese_mines/MICA_HAZARIBAGH.webp",
    fact: "Classic Chota Nagpur pegmatite belt south-west of Koderma producing clear ruby muscovite mica sheets and flakes.",
    upscNote: "Forms the famous Koderma–Gaya–Hazaribagh triangle spanning the Jharkhand–Bihar border!"
  },
  {
    id: "MICA_NAWADA",
    name: "Nawada Mica Belt",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Mica",
    coords: [85.5400, 24.8800],
    localImg: "assets/images/manganese_mines/MICA_NAWADA.webp",
    fact: "Rajauli hills pegmatite belt in southern Nawada district forming the Bihar northern continuation of Koderma's ruby mica veins.",
    upscNote: "Notable in social-policy current affairs for ongoing 'Dhibra' (mica scrap picking) child-labour remediation & legalization initiatives."
  },
  {
    id: "MICA_GAYA",
    name: "Gaya Mica Belt",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Mica",
    coords: [85.0000, 24.8000],
    localImg: "assets/images/manganese_mines/MICA_GAYA.webp",
    fact: "Historic western anchor of the Gaya–Nawada–Munger–Koderma muscovite mica belt along southern Bihar's crystalline margin.",
    upscNote: "Muscovite (potassium-rich white/ruby mica) is prized over biotite (black mica) because it resists high voltage without breaking down."
  },
  {
    id: "MICA_MUNGER",
    name: "Munger / Jamui Mica Belt",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Mica",
    coords: [86.4700, 25.3700],
    localImg: "assets/images/manganese_mines/MICA_MUNGER.webp",
    fact: "Easternmost Bihar mica belt extending through Jamui (Chakai/Sono) and Munger crystalline hills adjacent to Jharkhand's Giridih.",
    upscNote: "Note: Jamui district (carved from Munger) also made headlines for holding India's largest primary gold ore resource estimates."
  },
  {
    id: "MICA_NELLORE_GUDUR",
    name: "Nellore / Gudur Mica Belt",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Mica",
    coords: [79.8500, 14.1500],
    localImg: "assets/images/manganese_mines/MICA_NELLORE_GUDUR.webp",
    fact: "India's largest active mica-producing belt today (~70%+ of reported output), stretching ~90 km around Gudur, Rapur and Podalakur.",
    upscNote: "Produces distinct greenish muscovite ('green mica', distinct from Jharkhand's ruby mica). Andhra Pradesh = #1 mica producer & reserve holder!"
  },
  {
    id: "MICA_VISAKHAPATNAM",
    name: "Visakhapatnam (Borra) Mica Belt",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Mica",
    coords: [83.0500, 18.2800],
    localImg: "assets/images/manganese_mines/MICA_VISAKHAPATNAM.webp",
    fact: "Eastern Ghats phlogopite (amber/magnesium) mica occurrences near Borra Caves and Anantagiri in the Visakhapatnam–ASR hills.",
    upscNote: "India's rare source of PHLOGOPITE mica (heat-resistant amber mica), contrasting with muscovite in Nellore and Koderma!"
  },
  {
    id: "MICA_AJMER",
    name: "Ajmer Mica Belt",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Mica",
    coords: [74.6400, 26.4500],
    localImg: "assets/images/manganese_mines/MICA_AJMER.webp",
    fact: "Northern anchor of Rajasthan's ~320-km Aravalli pegmatite mica belt stretching from Jaipur/Ajmer down to Udaipur.",
    upscNote: "Rajasthan ranks 2nd in mica production/reserves in India, supplying decorative mica flake & cosmetic-grade pearl pigments."
  },
  {
    id: "MICA_BHILWARA",
    name: "Bhilwara Mica Belt",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Mica",
    coords: [74.6400, 25.3500],
    localImg: "assets/images/manganese_mines/MICA_BHILWARA.webp",
    fact: "Heart of Rajasthan's mica mining (Mandal, Jahazpur, Shahpura, Asind), famous for black-spotted and ruby muscovite mica.",
    upscNote: "Bhilwara is also celebrated as the 'Textile City of Rajasthan' (Manchester of Rajasthan) and sits beside the Agucha Pb–Zn belt."
  },
  {
    id: "MICA_UDAIPUR",
    name: "Udaipur Mica Belt",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Mica",
    coords: [73.7100, 24.5900],
    localImg: "assets/images/manganese_mines/MICA_UDAIPUR.webp",
    fact: "Southern Aravalli pegmatite belt (Amet, Rajsamand, Udaipur) yielding muscovite mica alongside feldspar and quartz.",
    upscNote: "Pegmatite rock veins host India's triad of industrial minerals together: mica, feldspar, and quartz (plus lithium/beryl rare earths)."
  },
  {
    id: "MICA_KHAMMAM",
    name: "Khammam Mica Belt",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Mica",
    coords: [80.1500, 17.2500],
    localImg: "assets/images/manganese_mines/MICA_KHAMMAM.webp",
    fact: "Minor Eastern Ghats margin mica occurrences (muscovite/phlogopite) in Khammam district (Madhira, Kallur area).",
    upscNote: "Links southern Bihar/AP mica terminology with Telangana's rich industrial mineral belt (barite, garnet, granite, coal)."
  }
];

const MANGANESE_MINES_PRELIMS_QS = [
  {
    id: "MMQ_1",
    stateId: "MP",
    question: "Which state is India's largest PRODUCER of manganese ore (~31–33%), and which state holds the largest RESERVES?",
    options: ["Producer: Odisha | Reserves: Madhya Pradesh", "Producer: Madhya Pradesh | Reserves: Odisha", "Producer: Karnataka | Reserves: Maharashtra", "Producer: Maharashtra | Reserves: Gujarat"],
    answer: "Producer: Madhya Pradesh | Reserves: Odisha",
    explanation: "Madhya Pradesh (Balaghat–Chhindwara) leads manganese output (~31–33%), followed by Maharashtra (~25–27%); Odisha holds the largest reserves (~44%)."
  },
  {
    id: "MMQ_2",
    stateId: "MP",
    question: "Bharweli Mine (MOIL), famed as Asia's largest underground manganese ore mine, is located in which district?",
    options: ["Jhabua", "Balaghat", "Nagpur", "Sundargarh"],
    answer: "Balaghat",
    explanation: "Bharweli in Balaghat (MP) sits in the Dharwar-age Gondite series and supplies roughly 80% of Madhya Pradesh's manganese ore."
  },
  {
    id: "MMQ_3",
    stateId: "AP",
    question: "Which Indian state currently dominates domestic MICA production and reserves, anchored by the Gudur–Nellore belt?",
    options: ["Jharkhand", "Andhra Pradesh", "Bihar", "Rajasthan"],
    answer: "Andhra Pradesh",
    explanation: "Nellore (Gudur–Rapur) produces ~70%+ of India's officially reported mica today, overtaking the historic Koderma belt."
  },
  {
    id: "MMQ_4",
    stateId: "MH",
    question: "Which mine in the Maharashtra–MP manganese belt is especially famed for battery-grade manganese dioxide (used in dry cells)?",
    options: ["Shivrajpur", "Dongri Buzurg", "Kajlidongri", "Banswara"],
    answer: "Dongri Buzurg",
    explanation: "MOIL's Dongri Buzurg mine (Bhandara district, MH) produces high-grade manganese dioxide (EMD) used in batteries and chemicals."
  },
  {
    id: "MMQ_5",
    stateId: "JH",
    question: "The historic Koderma–Gaya–Hazaribagh mica belt is celebrated worldwide for which mineral variety?",
    options: ["Ruby muscovite mica", "Green mica", "Phlogopite amber mica", "Lepidolite lithium mica"],
    answer: "Ruby muscovite mica",
    explanation: "Koderma–Gaya–Hazaribagh = Ruby muscovite; Nellore = Green muscovite; Visakhapatnam (Borra) = Phlogopite (amber) mica."
  },
  {
    id: "MMQ_6",
    stateId: "AP",
    question: "What is the primary industrial difference between 'Gondite' (MP–MH) and 'Kodurite' (AP–South Odisha) manganese ores?",
    options: ["Kodurite is formed in marine limestone", "Kodurite ores generally contain higher phosphorus, needing blending for steelmaking", "Gondite contains only 5% manganese", "Kodurite is radioactive"],
    answer: "Kodurite ores generally contain higher phosphorus, needing blending for steelmaking",
    explanation: "Named after Koduru (Vizianagaram, AP), kodurite manganese deposits typically carry elevated phosphorus compared to low-P gondite ores."
  },
  {
    id: "MMQ_7",
    stateId: "KA",
    question: "Which property makes Mica uniquely indispensable in electrical and electronic insulation?",
    options: ["High electrical conductivity & magnetism", "Very low melting point", "Perfect basal cleavage into thin flexible sheets + high dielectric strength & heat resistance", "Solubility in water"],
    answer: "Perfect basal cleavage into thin flexible sheets + high dielectric strength & heat resistance",
    explanation: "Mica splits cleanly into ultra-thin sheets that withstand extreme voltages and temperatures without melting or losing insulation."
  },
  {
    id: "MMQ_8",
    stateId: "MP",
    question: "Manganese is classified as a 'ferro-alloy' metal primarily because:",
    options: ["It replaces iron completely in bridges", "Small additions (~10 kg/tonne) remove sulphur/oxygen and harden steel", "It occurs exclusively inside coal seams", "It makes steel radioactive"],
    answer: "Small additions (~10 kg/tonne) remove sulphur/oxygen and harden steel",
    explanation: "Nearly 90% of manganese goes into steelmaking as a deoxidizer, desulphurizer, and alloying agent for toughness and wear resistance."
  },
  {
    id: "MMQ_9",
    stateId: "GJ",
    question: "Match the classic western India manganese mine to its correct state: Shivrajpur.",
    options: ["Rajasthan", "Gujarat", "Maharashtra", "Madhya Pradesh"],
    answer: "Gujarat",
    explanation: "Shivrajpur lies in Panchmahal district of eastern Gujarat (near Champaner–Pavagadh)."
  },
  {
    id: "MMQ_10",
    stateId: "RJ",
    question: "In which igneous rock type do India's major commercial muscovite mica deposits (Koderma, Nellore, Bhilwara) occur?",
    options: ["Deccan Trap basalt", "Coarse-grained granite pegmatites", "Gondwana sandstone", "Alluvial river gravel"],
    answer: "Coarse-grained granite pegmatites",
    explanation: "Slow-cooling magma pockets form giant-crystal granite pegmatites rich in sheet mica, feldspar, quartz, and rare metals."
  },
  {
    id: "MMQ_11",
    stateId: "OD",
    question: "Which pair of Odisha districts anchors the northern iron-and-manganese horseshoe belt?",
    options: ["Puri & Khordha", "Kendujhar & Sundargarh (Bonai–Joda)", "Bhadrak & Balasore", "Bargarh & Nuapada"],
    answer: "Kendujhar & Sundargarh (Bonai–Joda)",
    explanation: "Bonai–Sundargarh and Joda–Kendujhar form India's richest co-located iron-and-manganese belt."
  },
  {
    id: "MMQ_12",
    stateId: "AP",
    question: "Where in India is heat-resistant amber-coloured PHLOGOPITE mica characteristically reported?",
    options: ["Borra / Anantagiri (Visakhapatnam, AP)", "Koderma (Jharkhand)", "Munger (Bihar)", "Ajmer (Rajasthan)"],
    answer: "Borra / Anantagiri (Visakhapatnam, AP)",
    explanation: "Visakhapatnam's Eastern Ghats belt near Borra hosts magnesium-rich phlogopite mica, distinct from muscovite belts elsewhere."
  }
];
