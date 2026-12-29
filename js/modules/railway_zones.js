// =========================================================================
// INDIAN RAILWAYS — 19 ZONAL HQs & 9 STRATEGIC LINKS / BRIDGES (28 ITEMS)
// Late-2026 Verified Baseline:
//   • 19 Zones: 17 pre-existing (incl. Metro Railway Kolkata & KRCL PSU
//     administrative zone) + South Coast Railway (SCoR, Visakhapatnam —
//     final gazette 4 May 2026, operational 1 June 2026)
//   • New Pamban Bridge (6 Apr 2025) • USBRL / Chenab / Anji Khad / T-50
//     (6 Jun 2025) • Bairabi–Sairang, Mizoram (13 Sep 2025) • Sevoke–Rangpo
//     T-10 breakthrough (Nov 2026) • MAHSR Budget 2026-27 update
// Sources: Ministry of Railways Gazette (May 2026), PIB PRIDs 2118895,
//   2209199, 2309650, 2324629, 2355519
// =========================================================================

const RAILWAY_ZONES_DATA = [
  // =========================================================================
  // CATEGORY 1: RAILWAY ZONE HQ (19 ITEMS)
  // Note: Mumbai (CR, WR, KRCL) & Kolkata (ER, SER, MRK) coords are slightly
  // offset by ~0.06–0.08° so pins never stack invisibly when zoomed in.
  // =========================================================================
  {
    id: "RZ_NR",
    name: "Northern Railway (NR) — New Delhi",
    stateId: "DL",
    state: "Delhi",
    region: "Northern",
    category: "Railway Zone HQ",
    officialCode: "NR",
    year: "1952",
    coords: [77.2295, 28.6155],
    fillColor: "#2563EB",
    localImg: "assets/images/railway_zones/RZ_NR.webp",
    fact: "HQ: Baroda House, New Delhi (formed 14 April 1952). Largest Indian Railways zone by route length (~7,500+ km); now has 6 divisions: Delhi, Ambala, Firozpur, Lucknow (NR), Moradabad, and Jammu (new, effective 1 June 2025).",
    upscNote: "Trap check: Jammu Division (carved from Firozpur Division, virtually inaugurated 6 Jan 2025 & notified from 1 Jun 2025) is NR's 6th division and oversees the 272-km USBRL corridor! Lucknow hosts dual divisional HQs (NR & NER)."
  },
  {
    id: "RZ_WR",
    name: "Western Railway (WR) — Mumbai Churchgate",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Railway Zone HQ",
    officialCode: "WR",
    year: "1951",
    coords: [72.7850, 18.9200],
    fillColor: "#0284C7",
    localImg: "assets/images/railway_zones/RZ_WR.webp",
    fact: "HQ: Churchgate, Mumbai (formed 5 November 1951). Serves Maharashtra, Gujarat, MP & Rajasthan across 6 divisions: Mumbai Central, Vadodara, Ahmedabad, Ratlam, Rajkot, and Bhavnagar.",
    upscNote: "One of two full zones based in Mumbai island (alongside CR at CSMT; KRCL HQ sits at CBD Belapur, Navi Mumbai). Map pin slightly offset SW from CR for clarity. Mumbai Central–Virar commissioned Kavach 4.0 in 2026."
  },
  {
    id: "RZ_CR",
    name: "Central Railway (CR) — Mumbai CSMT",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Railway Zone HQ",
    officialCode: "CR",
    year: "1951",
    coords: [72.8500, 18.9600],
    fillColor: "#4F46E5",
    localImg: "assets/images/railway_zones/RZ_CR.webp",
    fact: "HQ: Chhatrapati Shivaji Maharaj Terminus (CSMT), Mumbai (formed 5 November 1951). Operates 5 divisions: Mumbai (CSMT), Bhusawal, Pune, Solapur, and Nagpur (CR).",
    upscNote: "CSMT (formerly Victoria Terminus) is a UNESCO World Heritage Site (2004). CR operates India's first passenger rail route heritage (1853 Bombay–Thane) & climbs the Sahyadris via Thal Ghat & Bhor Ghat."
  },
  {
    id: "RZ_ER",
    name: "Eastern Railway (ER) — Kolkata (Fairlie Place)",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Railway Zone HQ",
    officialCode: "ER",
    year: "1952",
    coords: [88.3650, 22.5950],
    fillColor: "#0D9488",
    localImg: "assets/images/railway_zones/RZ_ER.webp",
    fact: "HQ: Fairlie Place, Kolkata (formed 14 April 1952). Covers West Bengal, Jharkhand & Bihar with 4 divisions: Howrah, Sealdah, Asansol, and Malda.",
    upscNote: "Kolkata uniquely hosts 3 Railway Zone HQs: ER (Fairlie Place), SER (Garden Reach), and Metro Railway Kolkata (Park Street). Map pins are slightly offset around Kolkata for visibility."
  },
  {
    id: "RZ_SR",
    name: "Southern Railway (SR) — Chennai",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Railway Zone HQ",
    officialCode: "SR",
    year: "1951",
    coords: [80.2707, 13.0827],
    fillColor: "#DC2626",
    localImg: "assets/images/railway_zones/RZ_SR.webp",
    fact: "HQ: Park Town, Chennai (formed 14 April 1951 — India's FIRST & oldest railway zone!). Manages 6 divisions: Chennai, Tiruchirappalli, Madurai, Palakkad, Salem, and Thiruvananthapuram.",
    upscNote: "Classic Prelims fact: SR was formed first (April 1951) by merging Madras & Southern Mahratta, South Indian, and Mysore State Railways. Operates both the New Pamban Bridge (2025) & UNESCO Nilgiri Mountain Railway."
  },
  {
    id: "RZ_NER",
    name: "North Eastern Railway (NER) — Gorakhpur",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Railway Zone HQ",
    officialCode: "NER",
    year: "1952",
    coords: [83.3732, 26.7606],
    fillColor: "#EA580C",
    localImg: "assets/images/railway_zones/RZ_NER.webp",
    fact: "HQ: Gorakhpur, UP (formed 14 April 1952). Serves eastern UP, Uttarakhand Terai & western Bihar with 3 divisions: Izzatnagar, Lucknow (NER), and Varanasi.",
    upscNote: "Non-capital HQ trap! Gorakhpur (not Lucknow) heads NER. Gorakhpur Junction held the world's longest platform (1,366 m) until Hubballi (SWR, 1,507 m) surpassed it in 2023."
  },
  {
    id: "RZ_NFR",
    name: "Northeast Frontier Railway (NFR) — Maligaon, Guwahati",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Railway Zone HQ",
    officialCode: "NFR",
    year: "1958",
    coords: [91.7032, 26.1610],
    fillColor: "#059669",
    localImg: "assets/images/railway_zones/RZ_NFR.webp",
    fact: "HQ: Maligaon, Guwahati, Assam (carved out of NER on 15 January 1958). Links all NE states plus north WB & eastern Bihar across 5 divisions: Alipurduar, Katihar, Rangiya, Lumding, and Tinsukia.",
    upscNote: "Most strategic border zone! Executes Bairabi–Sairang (Mizoram, Sep 2025), Sevoke–Rangpo (Sikkim), Bogibeel Bridge, and UNESCO Darjeeling Himalayan Railway."
  },
  {
    id: "RZ_SER",
    name: "South Eastern Railway (SER) — Kolkata (Garden Reach)",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Railway Zone HQ",
    officialCode: "SER",
    year: "1955",
    coords: [88.2850, 22.5550],
    fillColor: "#7C3AED",
    localImg: "assets/images/railway_zones/RZ_SER.webp",
    fact: "HQ: Garden Reach, Kolkata (carved out of ER on 1 August 1955). Major steel, coal & iron-ore freight backbone covering WB, Jharkhand & Odisha with 4 divisions: Adra, Chakradharpur, Kharagpur, and Ranchi.",
    upscNote: "Nicknamed the 'Blue Chip' railway of India due to heavy mineral & steel plant traffic (Jamshedpur, Bokaro, Rourkela). Offset slightly WSW of ER Fairlie Place on map."
  },
  {
    id: "RZ_SCR",
    name: "South Central Railway (SCR) — Secunderabad",
    stateId: "TS",
    state: "Telangana",
    region: "Southern",
    category: "Railway Zone HQ",
    officialCode: "SCR",
    year: "1966",
    coords: [78.4983, 17.4399],
    fillColor: "#B91C1C",
    localImg: "assets/images/railway_zones/RZ_SCR.webp",
    fact: "HQ: Secunderabad, Telangana (formed 2 October 1966). Effective 1 June 2026 (post-SCoR bifurcation), SCR dropped from 6 to 3 divisions: Secunderabad, Hyderabad, and Nanded.",
    upscNote: "HUGE 2026 UPSC UPDATE: Vijayawada, Guntur & Guntakal divisions moved to the new South Coast Railway (SCoR) on 1 June 2026! The Raichur–Wadi (108 km) section moved from Guntakal to Secunderabad division."
  },
  {
    id: "RZ_ECR",
    name: "East Central Railway (ECR) — Hajipur",
    stateId: "BR",
    state: "Bihar",
    region: "Eastern",
    category: "Railway Zone HQ",
    officialCode: "ECR",
    year: "2002",
    coords: [85.2125, 25.6892],
    fillColor: "#0F766E",
    localImg: "assets/images/railway_zones/RZ_ECR.webp",
    fact: "HQ: Hajipur, Bihar — across the Ganga from Patna (operational 1 October 2002). Has 5 divisions: Danapur, Dhanbad, Pt. Deen Dayal Upadhyaya (formerly Mughalsarai), Samastipur, and Sonpur.",
    upscNote: "Frequent Prelims trap: HQ is HAJIPUR (not Patna)! Only Railway Zone HQ located in Bihar. Remember 2002–03 batch hook: 'Hajipur–Jaipur in 2002; five others in 2003'."
  },
  {
    id: "RZ_ECoR",
    name: "East Coast Railway (ECoR) — Bhubaneswar",
    stateId: "OD",
    state: "Odisha",
    region: "Eastern",
    category: "Railway Zone HQ",
    officialCode: "ECoR",
    year: "2003",
    coords: [85.8245, 20.2961],
    fillColor: "#0369A1",
    localImg: "assets/images/railway_zones/RZ_ECoR.webp",
    fact: "HQ: Bhubaneswar, Odisha (operational 1 April 2003). India's top freight-loading zone (259.25 MT in FY25). Effective 1 June 2026, ECoR has 3 divisions: Khurda Road, Sambalpur, and the NEW Rayagada Division.",
    upscNote: "2026 bifurcation: Erstwhile Waltair Division split into Visakhapatnam Division (SCoR) & new Rayagada Division (~696 route km, ECoR) retaining the lucrative Kottavalasa–Kirandul (KK) iron-ore line from Bastar!"
  },
  {
    id: "RZ_NCR",
    name: "North Central Railway (NCR) — Prayagraj",
    stateId: "UP",
    state: "Uttar Pradesh",
    region: "Northern",
    category: "Railway Zone HQ",
    officialCode: "NCR",
    year: "2003",
    coords: [81.8463, 25.4358],
    fillColor: "#1D4ED8",
    localImg: "assets/images/railway_zones/RZ_NCR.webp",
    fact: "HQ: Prayagraj (formerly Allahabad), UP (operational 1 April 2003). Controls the ultra-busy Golden Quadrilateral trunk across 3 divisions: Prayagraj, Agra, and Jhansi.",
    upscNote: "Highest traffic-density corridor connecting Delhi–Howrah & Delhi–Mumbai lines; non-capital HQ in UP (distinct from NER at Gorakhpur)."
  },
  {
    id: "RZ_NWR",
    name: "North Western Railway (NWR) — Jaipur",
    stateId: "RJ",
    state: "Rajasthan",
    region: "Western",
    category: "Railway Zone HQ",
    officialCode: "NWR",
    year: "2002",
    coords: [75.7873, 26.9124],
    fillColor: "#0284C7",
    localImg: "assets/images/railway_zones/RZ_NWR.webp",
    fact: "HQ: Jaipur, Rajasthan (operational 1 October 2002). Covers Rajasthan plus parts of Punjab, Haryana & Gujarat with 4 divisions: Jaipur, Ajmer, Bikaner, and Jodhpur.",
    upscNote: "Formed the same day (1 Oct 2002) as East Central Railway (Hajipur). Manages strategic Thar border rail connectivity including the Munabao–Khokhrapar corridor."
  },
  {
    id: "RZ_SECR",
    name: "South East Central Railway (SECR) — Bilaspur",
    stateId: "CG",
    state: "Chhattisgarh",
    region: "Central",
    category: "Railway Zone HQ",
    officialCode: "SECR",
    year: "2003",
    coords: [82.1409, 22.0797],
    fillColor: "#D97706",
    localImg: "assets/images/railway_zones/RZ_SECR.webp",
    fact: "HQ: Bilaspur, Chhattisgarh (operational 1 April 2003). Top coal-and-steel freight earner carved out of SER across 3 divisions: Bilaspur, Raipur, and Nagpur (SECR).",
    upscNote: "Non-capital HQ trap: Bilaspur (not Raipur) hosts SECR HQ! Note that Nagpur hosts dual divisional HQs — CR and SECR (just as Lucknow hosts NR & NER)."
  },
  {
    id: "RZ_SWR",
    name: "South Western Railway (SWR) — Hubballi",
    stateId: "KA",
    state: "Karnataka",
    region: "Southern",
    category: "Railway Zone HQ",
    officialCode: "SWR",
    year: "2003",
    coords: [75.1240, 15.3647],
    fillColor: "#E11D48",
    localImg: "assets/images/railway_zones/RZ_SWR.webp",
    fact: "HQ: Hubballi (formerly Hubli), Karnataka (operational 1 April 2003). Serves Karnataka & adjoining AP/TN/Goa stretches with 3 divisions: Hubballi, Bengaluru, and Mysuru.",
    upscNote: "Non-capital HQ trap: Hubballi (NOT Bengaluru)! Siddharoodha Swamiji Hubballi Junction holds the world's longest railway platform (1,507 m, inaugurated March 2023)."
  },
  {
    id: "RZ_WCR",
    name: "West Central Railway (WCR) — Jabalpur",
    stateId: "MP",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Railway Zone HQ",
    officialCode: "WCR",
    year: "2003",
    coords: [79.9864, 23.1815],
    fillColor: "#6366F1",
    localImg: "assets/images/railway_zones/RZ_WCR.webp",
    fact: "HQ: Jabalpur, Madhya Pradesh (operational 1 April 2003). First fully electrified railway zone of India (2021). Manages 3 divisions: Jabalpur, Bhopal, and Kota.",
    upscNote: "Non-capital HQ trap: Jabalpur (NOT Bhopal)! Kota Division (Rajasthan) falls under WCR rather than NWR."
  },
  {
    id: "RZ_MRK",
    name: "Metro Railway, Kolkata (MRK) — Park Street",
    stateId: "WB",
    state: "West Bengal",
    region: "Eastern",
    category: "Railway Zone HQ",
    officialCode: "MRK",
    year: "2010",
    coords: [88.3520, 22.5250],
    fillColor: "#9333EA",
    localImg: "assets/images/railway_zones/RZ_MRK.webp",
    fact: "HQ: Metro Rail Bhavan, Park Street, Kolkata. India's first metro (opened 1984) & ONLY metro system constituted as a full Railway Zone (notified Dec 2010). Has 0 divisions.",
    upscNote: "Key distinction: Delhi, Mumbai, Bengaluru & Hyderabad Metros are joint-venture corporations — NOT Indian Railways zones! Only Kolkata Metro is a zone (zero divisions), offsetting the 17 vs 18 vs 19 count."
  },
  {
    id: "RZ_KRCL",
    name: "Konkan Railway (KRCL) — Navi Mumbai (CBD Belapur)",
    stateId: "MH",
    state: "Maharashtra",
    region: "Western",
    category: "Railway Zone HQ",
    officialCode: "KRCL",
    year: "1990",
    coords: [73.0380, 19.0180],
    fillColor: "#0891B2",
    localImg: "assets/images/railway_zones/RZ_KRCL.webp",
    fact: "HQ: CBD Belapur, Navi Mumbai. Public-sector undertaking (incorporated 1990; line opened 1998) administered as a zonal-level operating unit with 2 regions: Ratnagiri & Karwar.",
    upscNote: "Exam trap (17 vs 18 vs 19 zones): Ministry of Railways' statutory count lists 18 zones incl. Kolkata Metro & SCoR; many atlases & exam guides count 19 zones by adding KRCL's independent operational zone. KRCL also executed the Chenab Rail Bridge!"
  },
  {
    id: "RZ_SCoR",
    name: "South Coast Railway (SCoR) — Visakhapatnam",
    stateId: "AP",
    state: "Andhra Pradesh",
    region: "Southern",
    category: "Railway Zone HQ",
    officialCode: "SCoR",
    year: "2026",
    coords: [83.2185, 17.6868],
    fillColor: "#BE123C",
    localImg: "assets/images/railway_zones/RZ_SCoR.webp",
    fact: "HQ: Visakhapatnam (Mudasarlova), Andhra Pradesh. India's NEWEST Railway Zone — announced Feb 2019 (AP Reorganisation Act 2014 mandate), final gazette notified 4 May 2026, operational 1 June 2026! Has 4 divisions: Visakhapatnam, Vijayawada, Guntur & Guntakal.",
    upscNote: "CRITICAL 2026 CURRENT AFFAIRS: Count clarification — 17 zones before Jun 2026 (excl. KRCL) → 18 statutory zones with SCoR → 19 zones incl. KRCL! Erstwhile Waltair Division was renamed Visakhapatnam Division (SCoR) while its northern Odisha/KK-line half became Rayagada Division (ECoR)."
  },

  // =========================================================================
  // CATEGORY 2: STRATEGIC RAIL LINK & BRIDGE (9 ITEMS)
  // Includes curved routePaths for map rendering
  // =========================================================================
  {
    id: "RL_USBRL_CHENAB",
    name: "USBRL & Chenab Rail Bridge (Katra–Srinagar–Baramulla)",
    stateId: "JK",
    state: "Jammu & Kashmir",
    region: "Northern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "USBRL",
    year: "2025",
    coords: [74.8805, 33.1511],
    fillColor: "#E11D48",
    routePaths: [
      {
        name: "USBRL Corridor (Katra–Chenab–Banihal–Srinagar–Baramulla)",
        color: "#E11D48",
        width: 2.6,
        coords: [
          [74.9319, 32.9916],
          [74.8380, 33.0760],
          [74.8805, 33.1511],
          [75.0480, 33.2490],
          [75.1970, 33.4370],
          [75.1610, 33.5880],
          [75.1460, 33.7310],
          [74.8640, 34.0410],
          [74.3480, 34.2090]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_USBRL_CHENAB.webp",
    fact: "272-km Udhampur–Srinagar–Baramulla Rail Link (36 tunnels, 943 bridges) completed & dedicated on 6 June 2025 with Vande Bharat service! Includes the Chenab Rail Bridge (Bakkal–Kauri, Reasi) — 359 m high (35 m taller than Eiffel Tower), 1,315 m long, 467 m arch span — world's highest railway arch bridge.",
    upscNote: "Also houses Tunnel T-50 (12.77 km, Khari–Sumber, Ramban, NATM) — India's longest operational rail/transport tunnel, surpassing Pir Panjal T-49 (11.2 km)! Executed under KRCL / Afcons for Northern Railway's new Jammu Division."
  },
  {
    id: "RL_ANJI_KHAD",
    name: "Anji Khad Cable-Stayed Rail Bridge",
    stateId: "JK",
    state: "Jammu & Kashmir",
    region: "Northern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "ANJI",
    year: "2025",
    coords: [74.9180, 33.0580],
    fillColor: "#DB2777",
    routePaths: [
      {
        name: "Katra–Anji Khad–Reasi Gorge Link",
        color: "#DB2777",
        width: 2.6,
        coords: [
          [74.9319, 32.9916],
          [74.9180, 33.0580],
          [74.8380, 33.0760]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_ANJI_KHAD.webp",
    fact: "India's FIRST cable-stayed railway bridge, inaugurated 6 June 2025 on the USBRL Katra–Reasi section over the Anji River (tributary of Chenab). Main cable-stayed span 473.25 m (total ~725.5 m), 331 m above riverbed, anchored by 96 cables to a single 193-m inverted-'Y' pylon.",
    upscNote: "UPSC comparison trap: Chenab Bridge = ARCH bridge (359 m, world's highest); Anji Khad Bridge = CABLE-STAYED bridge (331 m, India's 1st cable-stayed rail bridge, single inverted-Y pylon) — both lie in Reasi district, J&K!"
  },
  {
    id: "RL_NEW_PAMBAN",
    name: "New Pamban Vertical-Lift Sea Bridge",
    stateId: "TN",
    state: "Tamil Nadu",
    region: "Southern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "PMB",
    year: "2025",
    coords: [79.1880, 9.2820],
    fillColor: "#0284C7",
    routePaths: [
      {
        name: "Mandapam–Pamban–Rameswaram Sea Crossing",
        color: "#0284C7",
        width: 2.6,
        coords: [
          [79.1460, 9.2770],
          [79.1880, 9.2820],
          [79.2220, 9.2840],
          [79.3129, 9.2876]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_NEW_PAMBAN.webp",
    fact: "Inaugurated 6 April 2025 — India's FIRST vertical-lift railway sea bridge! Spans 2.08 km over the Palk Strait linking Mandapam (mainland) to Rameswaram (Pamban Island). A 72.5-m central movable span lifts vertically by 17 m to let ships pass.",
    upscNote: "Replaces the 110-year-old Scherzer rolling-lift cantilever bridge (1914). Deck sits 3 m higher with stainless-steel reinforcement & anti-corrosion coatings for 100+ year life; revives strategic Palk Strait connectivity."
  },
  {
    id: "RL_BAIRABI_SAIRANG",
    name: "Bairabi–Sairang Railway Line (Mizoram)",
    stateId: "MZ",
    state: "Mizoram",
    region: "North-Eastern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "BSRL",
    year: "2025",
    coords: [92.6520, 23.8060],
    fillColor: "#059669",
    routePaths: [
      {
        name: "Bairabi–Hortoki–Sairang (Aizawl) Broad-Gauge Line",
        color: "#059669",
        width: 2.6,
        coords: [
          [92.5360, 24.1830],
          [92.5850, 24.0600],
          [92.6320, 23.9600],
          [92.6550, 23.8900],
          [92.6520, 23.8060]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_BAIRABI_SAIRANG.webp",
    fact: "51.38-km broad-gauge NFR line inaugurated 13 September 2025 — puts Mizoram's capital Aizawl (via Sairang, ~20 km away) on India's railway map! Traverses Seismic Zone V with 45 tunnels, 142 bridges (55 major, 87 minor), and Sairang Bridge's towering 114-m pier (42 m taller than Qutub Minar).",
    upscNote: "4th NE state capital linked directly by Indian Railways (after Guwahati/Dispur, Agartala & Itanagar/Naharlagun)! Boosts Act East Policy & Kaladan multi-modal transit synergy."
  },
  {
    id: "RL_BOGIBEEL",
    name: "Bogibeel Rail-cum-Road Bridge",
    stateId: "AS",
    state: "Assam",
    region: "North-Eastern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "BGBL",
    year: "2018",
    coords: [94.7611, 27.4092],
    fillColor: "#D97706",
    routePaths: [
      {
        name: "Dhemaji–Brahmaputra–Dibrugarh Crossing",
        color: "#D97706",
        width: 2.6,
        coords: [
          [94.7250, 27.4850],
          [94.7611, 27.4092],
          [94.8250, 27.3650]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_BOGIBEEL.webp",
    fact: "4.94-km double-deck steel truss bridge across the Brahmaputra River linking Dibrugarh (south bank) with Dhemaji (north bank, Assam), inaugurated 25 December 2018. India's LONGEST rail-cum-road bridge (double broad-gauge track below, 3-lane road above).",
    upscNote: "Trap check: Longest ROAD bridge over river = Bhupen Hazarika / Dhola–Sadiya Setu (9.15 km); longest SEA bridge = Atal Setu / MTHL (21.8 km); longest RAIL-CUM-ROAD bridge = Bogibeel (4.94 km)! Reinforced to carry heavy military tanks toward Arunachal/LAC."
  },
  {
    id: "RL_MAHSR",
    name: "Mumbai–Ahmedabad High-Speed Rail (MAHSR / Bullet Train)",
    stateId: "GJ",
    state: "Gujarat / Maharashtra / DNH&DD",
    region: "Western",
    category: "Strategic Rail Link & Bridge",
    officialCode: "MAHSR",
    year: "2027*",
    coords: [72.8311, 21.1702],
    fillColor: "#7C3AED",
    routePaths: [
      {
        name: "MAHSR Shinkansen Corridor (Sabarmati–Surat–Thane Creek–BKC)",
        color: "#7C3AED",
        width: 2.6,
        coords: [
          [72.5880, 23.0760],
          [72.6000, 23.0250],
          [72.9280, 22.5580],
          [73.1812, 22.3072],
          [72.9959, 21.7051],
          [72.8311, 21.1702],
          [72.9670, 20.7680],
          [72.9106, 20.3718],
          [72.7560, 19.7980],
          [72.8110, 19.4560],
          [72.9781, 19.2183],
          [72.8679, 19.0664]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_MAHSR.webp",
    fact: "~508-km dedicated High-Speed Rail corridor (Sabarmati/Ahmedabad → Mumbai BKC, 12 stations) built by NHSRCL with Japanese Shinkansen E5/E10 tech & JICA funding. Features India's FIRST undersea rail tunnel (~7 km undersea section within BKC–Shilphata tunnel under Thane Creek). Dec 2026: 378 km viaducts launched; Surat–Bilimora trials targeted mid-2027.",
    upscNote: "Union Budget 2026–27 announced 7 NEW HSR corridors: Mumbai–Pune, Pune–Hyderabad, Hyderabad–Bengaluru, Hyderabad–Chennai, Chennai–Bengaluru, Delhi–Varanasi & Varanasi–Siliguri! Runs up to 320 km/h (design 350 km/h)."
  },
  {
    id: "RL_SEVOKE_RANGPO",
    name: "Sevoke–Rangpo Rail Link (Sikkim's First Railway)",
    stateId: "SK",
    state: "West Bengal / Sikkim",
    region: "North-Eastern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "SRRP",
    year: "2028*",
    coords: [88.5310, 27.1770],
    fillColor: "#0D9488",
    routePaths: [
      {
        name: "Sevoke–Teesta Bazar–Rangpo Broad-Gauge Link",
        color: "#0D9488",
        width: 2.6,
        coords: [
          [88.4720, 26.8850],
          [88.4420, 26.9700],
          [88.4270, 27.0580],
          [88.4580, 27.0900],
          [88.5310, 27.1770]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_SEVOKE_RANGPO.webp",
    fact: "44.96-km broad-gauge link (41.55 km in WB, 3.41 km in SK) executed by IRCON for NFR to end Sikkim's status as India's last rail-less state! ~86% runs inside 14 tunnels; includes Teesta Bazar (India's first underground mainline railway station). Breakthrough of longest tunnel T-10 (5.3 km) achieved late Nov 2026!",
    upscNote: "Line opening targeted 2027–28 (Phase 2 Rangpo–Gangtok surveyed; Phase 3 Gangtok–Nathu La survey began 2026). Passes near Mahananda Wildlife Sanctuary with elephant-corridor safeguards."
  },
  {
    id: "RL_KONKAN_ROUTE",
    name: "Konkan Railway Route (Roha–Thokur / Mangaluru)",
    stateId: "GA",
    state: "Maharashtra / Goa / Karnataka",
    region: "Western",
    category: "Strategic Rail Link & Bridge",
    officialCode: "KR",
    year: "1998",
    coords: [73.9630, 15.2740],
    fillColor: "#0891B2",
    routePaths: [
      {
        name: "Konkan Coastal Line (Roha–Ratnagiri–Madgaon–Karwar–Thokur)",
        color: "#0891B2",
        width: 2.6,
        coords: [
          [73.1180, 18.4380],
          [73.5160, 17.5330],
          [73.3290, 16.9900],
          [73.6880, 16.0130],
          [73.9630, 15.2740],
          [74.1240, 14.8140],
          [74.4360, 14.2700],
          [74.7420, 13.3410],
          [74.8280, 12.9520]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_KONKAN_ROUTE.webp",
    fact: "741-km scenic west-coast engineering marvel from Roha (MH) via Goa to Thokur/Mangaluru (KA), opened in January 1998 under E. Sreedharan. Cuts through the Sahyadris with 90+ tunnels & 2,000+ bridges; pioneered Roll-on/Roll-off (Ro-Ro) truck-on-train freight & Anti-Collision Device (ACD).",
    upscNote: "CLASSIC UPSC PYQ TRAP: Konkan Railway passes through ONLY 3 states — Maharashtra, Goa & Karnataka (NOT Kerala)! Kerala connects via Southern Railway south of Mangaluru."
  },
  {
    id: "RL_UNESCO_MOUNTAIN",
    name: "UNESCO Mountain Railways of India (3 Serial Sites)",
    stateId: "WB",
    state: "West Bengal / Tamil Nadu / Himachal Pradesh",
    region: "Eastern",
    category: "Strategic Rail Link & Bridge",
    officialCode: "MRI",
    year: "1999–2008",
    coords: [88.2663, 27.0410],
    fillColor: "#B45309",
    routePaths: [
      {
        name: "Darjeeling Himalayan Railway (WB, 1999)",
        color: "#B45309",
        width: 2.6,
        coords: [
          [88.4420, 26.6830],
          [88.3560, 26.7830],
          [88.2780, 26.8820],
          [88.2420, 27.0040],
          [88.2663, 27.0410]
        ]
      },
      {
        name: "Nilgiri Mountain Railway (TN, 2005 — Rack & Pinion)",
        color: "#D97706",
        width: 2.6,
        coords: [
          [76.9410, 11.2990],
          [76.7940, 11.3530],
          [76.7010, 11.4064]
        ]
      },
      {
        name: "Kalka–Shimla Railway (HR–HP, 2008)",
        color: "#92400E",
        width: 2.6,
        coords: [
          [76.9350, 30.8380],
          [77.0870, 30.8930],
          [77.1200, 30.9850],
          [77.1734, 31.1048]
        ]
      }
    ],
    localImg: "assets/images/railway_zones/RL_UNESCO_MOUNTAIN.webp",
    fact: "Serial UNESCO World Heritage Site (Site ID 944) comprising 3 historic hill railways: (1) Darjeeling Himalayan Railway (WB, inscribed 1999 — 2 ft narrow gauge, Ghum highest station), (2) Nilgiri Mountain Railway (TN, 2005 — India's ONLY rack-and-pinion line, Mettupalayam–Ooty), and (3) Kalka–Shimla Railway (HP, 2008 — 2 ft 6 in narrow gauge, 102 tunnels).",
    upscNote: "Frequent Prelims trap: Matheran Hill Railway (MH) & Kangra Valley Railway (HP) are on UNESCO's TENTATIVE list — NOT yet inscribed World Heritage Sites! (Chhatrapati Shivaji Maharaj Terminus is India's other UNESCO rail site.)"
  }
];

const RAILWAY_ZONES_PRELIMS_QS = [
  {
    id: "RZ_PQ_01",
    stateId: "AP",
    question: "With the South Coast Railway (SCoR) zone becoming operational on 1 June 2026 (final gazette dated 4 May 2026), which statement correctly explains the '18 vs 19 zones' count of Indian Railways?",
    options: [
      "18 statutory zones including Kolkata Metro & SCoR; 19 when counting Konkan Railway Corporation (KRCL)",
      "18 zones excluding Kolkata Metro; 19 when adding Mumbai Metro",
      "17 zones including SCoR; 19 when counting DFC East & West",
      "19 statutory zones created exclusively under the 2026 Gazette"
    ],
    answer: "18 statutory zones including Kolkata Metro & SCoR; 19 when counting Konkan Railway Corporation (KRCL)",
    explanation: "Before June 2026 there were 17 statutory zones (incl. Metro Railway Kolkata). SCoR (Visakhapatnam, effective 1 June 2026) made it 18 statutory zones, or 19 administrative zones when KRCL (PSU operating unit, Navi Mumbai) is included."
  },
  {
    id: "RZ_PQ_02",
    stateId: "OD",
    question: "Under the May 2026 railway restructuring (effective 1 June 2026), the erstwhile Waltair Division was bifurcated into which two divisions and zones?",
    options: [
      "Visakhapatnam Division (SCoR) and Rayagada Division (ECoR)",
      "Vijayawada Division (SCoR) and Sambalpur Division (ECoR)",
      "Visakhapatnam Division (SCR) and Khurda Road Division (SER)",
      "Guntur Division (SCoR) and Koraput Division (SECR)"
    ],
    answer: "Visakhapatnam Division (SCoR) and Rayagada Division (ECoR)",
    explanation: "Waltair Division split into Visakhapatnam Division (moved to the new South Coast Railway, SCoR) and the new Rayagada Division (~696 route km, retained in ECoR, including the mineral-rich Kottavalasa–Kirandul line)."
  },
  {
    id: "RZ_PQ_03",
    stateId: "TS",
    question: "After the operationalisation of South Coast Railway on 1 June 2026, which set of three divisions remains under South Central Railway (SCR, Secunderabad)?",
    options: [
      "Secunderabad, Hyderabad, and Nanded",
      "Secunderabad, Vijayawada, and Guntur",
      "Hyderabad, Guntakal, and Nanded",
      "Secunderabad, Visakhapatnam, and Hyderabad"
    ],
    answer: "Secunderabad, Hyderabad, and Nanded",
    explanation: "Effective 1 June 2026, Vijayawada, Guntur, and Guntakal divisions moved from SCR to SCoR, reducing SCR from 6 divisions to 3 (Secunderabad, Hyderabad, and Nanded)."
  },
  {
    id: "RZ_PQ_04",
    stateId: "WB",
    question: "Which Indian city uniquely houses the headquarters of THREE Indian Railways zones (including the only metro network designated as a full Railway Zone with zero divisions)?",
    options: ["Kolkata", "Mumbai", "New Delhi", "Chennai"],
    answer: "Kolkata",
    explanation: "Kolkata hosts Eastern Railway (Fairlie Place), South Eastern Railway (Garden Reach), and Metro Railway Kolkata (Park Street — India's only metro Railway Zone, notified 2010, with 0 divisions)."
  },
  {
    id: "RZ_PQ_05",
    stateId: "BR",
    question: "Which of the following pairs of (Railway Zone — Headquarters) is CORRECTLY matched for non-state-capital headquarters?",
    options: [
      "East Central — Hajipur; South East Central — Bilaspur; South Western — Hubballi",
      "East Central — Patna; South East Central — Raipur; South Western — Bengaluru",
      "North Eastern — Lucknow; West Central — Bhopal; North Central — Kanpur",
      "South Coast — Amaravati; Northeast Frontier — Dispur; East Coast — Cuttack"
    ],
    answer: "East Central — Hajipur; South East Central — Bilaspur; South Western — Hubballi",
    explanation: "Classic UPSC trap: ECR = Hajipur (not Patna), SECR = Bilaspur (not Raipur), SWR = Hubballi (not Bengaluru), WCR = Jabalpur (not Bhopal), NER = Gorakhpur (not Lucknow), NCR = Prayagraj, and SCoR = Visakhapatnam."
  },
  {
    id: "RZ_PQ_06",
    stateId: "JK",
    question: "Which new division became the 6th division of Northern Railway in 2025 (effective 1 June 2025), carved out of Firozpur Division to oversee the USBRL corridor?",
    options: ["Jammu Division", "Srinagar Division", "Udhampur Division", "Pathankot Division"],
    answer: "Jammu Division",
    explanation: "Inaugurated virtually on 6 Jan 2025 and notified effective 1 June 2025, Jammu Division (HQ Jammu Tawi) became Northern Railway's 6th division alongside Delhi, Ambala, Firozpur, Lucknow (NR), and Moradabad."
  },
  {
    id: "RZ_PQ_07",
    stateId: "GA",
    question: "The 741-km Konkan Railway route (Roha to Thokur/Mangaluru) traverses which group of states?",
    options: [
      "Maharashtra, Goa, and Karnataka",
      "Maharashtra, Goa, Karnataka, and Kerala",
      "Gujarat, Maharashtra, and Goa",
      "Maharashtra, Karnataka, and Tamil Nadu"
    ],
    answer: "Maharashtra, Goa, and Karnataka",
    explanation: "Konkan Railway runs through only 3 states — Maharashtra, Goa, and Karnataka (NOT Kerala). South of Mangaluru, trains continue on Southern Railway."
  },
  {
    id: "RZ_PQ_08",
    stateId: "JK",
    question: "Consider the Chenab Rail Bridge inaugurated on 6 June 2025: 1. It rises 359 m above the riverbed in Reasi district, J&K. 2. It is a steel arch bridge 1,315 m long with a 467-m main arch span. 3. It was built across a tributary of the Jhelum River. Which statements are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: "1 and 2 only",
    explanation: "Statement 3 is wrong: the world's highest railway arch bridge spans the Chenab River (an Indus tributary, NOT Jhelum) between Bakkal and Kauri in Reasi district, J&K."
  },
  {
    id: "RZ_PQ_09",
    stateId: "JK",
    question: "Which engineering distinction belongs specifically to the Anji Khad Bridge on the USBRL corridor (inaugurated June 2025)?",
    options: [
      "India's first cable-stayed railway bridge with a single 193-m inverted-'Y' pylon",
      "World's highest steel arch railway bridge at 359 m",
      "India's first vertical-lift railway sea bridge",
      "India's longest double-deck rail-cum-road truss bridge"
    ],
    answer: "India's first cable-stayed railway bridge with a single 193-m inverted-'Y' pylon",
    explanation: "Built over the Anji River (Chenab tributary) between Katra and Reasi, Anji Khad (473.25 m main span, 96 cables, 331 m high) is India's first cable-stayed railway bridge."
  },
  {
    id: "RZ_PQ_10",
    stateId: "JK",
    question: "Which tunnel on the USBRL project between Khari and Sumber (Ramban district, J&K) is India's longest operational rail/transportation tunnel (~12.77 km)?",
    options: ["Tunnel T-50", "Pir Panjal (Banihal–Qazigund, T-49)", "Atal Tunnel", "Zoji La Tunnel"],
    answer: "Tunnel T-50",
    explanation: "Tunnel T-50 (12.77 km, constructed via New Austrian Tunnelling Method) surpasses the earlier 11.2-km Pir Panjal rail tunnel (T-49) as India's longest operational rail/transport tunnel."
  },
  {
    id: "RZ_PQ_11",
    stateId: "TN",
    question: "Inaugurated on 6 April 2025, the 2.08-km New Pamban Bridge connecting Mandapam to Rameswaram across the Palk Strait is India's first:",
    options: [
      "Vertical-lift railway sea bridge (72.5-m movable span lifts 17 m)",
      "Cable-stayed railway sea bridge across Palk Bay",
      "Undersea rail tunnel linking Rameswaram Island",
      "Double-deck rail-cum-road sea bridge in Tamil Nadu"
    ],
    answer: "Vertical-lift railway sea bridge (72.5-m movable span lifts 17 m)",
    explanation: "Replacing the 1914 Scherzer rolling-lift cantilever bridge, the New Pamban Bridge uses an electro-mechanical vertical-lift span (72.5 m rising 17 m) to allow vessel passage."
  },
  {
    id: "RZ_PQ_12",
    stateId: "MZ",
    question: "The 51.38-km Bairabi–Sairang broad-gauge railway line, inaugurated on 13 September 2025, placed which North-Eastern state capital on India's railway map?",
    options: ["Aizawl (Mizoram)", "Imphal (Manipur)", "Kohima (Nagaland)", "Shillong (Meghalaya)"],
    answer: "Aizawl (Mizoram)",
    explanation: "Sairang lies ~20 km from Aizawl. With 45 tunnels, 142 bridges, and a 114-m bridge pier (42 m taller than Qutub Minar), Bairabi–Sairang made Mizoram the 4th NE state capital linked by rail."
  },
  {
    id: "RZ_PQ_13",
    stateId: "AS",
    question: "Which 4.94-km bridge across the Brahmaputra River connecting Dibrugarh and Dhemaji in Assam holds the record as India's longest rail-cum-road bridge?",
    options: ["Bogibeel Bridge", "Bhupen Hazarika (Dhola–Sadiya) Setu", "Saraighat Bridge", "Atal Setu (MTHL)"],
    answer: "Bogibeel Bridge",
    explanation: "Bogibeel (4.94 km, opened Dec 2018) is India's longest rail-cum-road bridge. Dhola–Sadiya (9.15 km) and Atal Setu (21.8 km) are road-only bridges."
  },
  {
    id: "RZ_PQ_14",
    stateId: "GJ",
    question: "Which feature is TRUE about the ~508-km Mumbai–Ahmedabad High-Speed Rail (MAHSR) corridor being executed by NHSRCL?",
    options: [
      "It includes India's first undersea rail tunnel beneath Thane Creek (BKC–Shilphata section)",
      "It connects Mumbai CSMT to Rajkot using French TGV technology",
      "It runs exclusively on Indian Railways' 1,676-mm broad gauge",
      "Union Budget 2026–27 cancelled all additional high-speed corridors"
    ],
    answer: "It includes India's first undersea rail tunnel beneath Thane Creek (BKC–Shilphata section)",
    explanation: "MAHSR links Sabarmati/Ahmedabad to Mumbai BKC on standard gauge using Japanese Shinkansen tech with India's first undersea tunnel beneath Thane Creek. Union Budget 2026–27 announced 7 NEW HSR corridors."
  },
  {
    id: "RZ_PQ_15",
    stateId: "SK",
    question: "The 44.96-km Sevoke–Rangpo rail link (longest tunnel T-10 breakthrough achieved November 2026) is strategically significant because it will:",
    options: [
      "Provide Sikkim with its first-ever direct broad-gauge railway connectivity",
      "Connect Arunachal Pradesh directly to the Chumbi Valley",
      "Serve as a rack-and-pinion extension of the Darjeeling Himalayan Railway",
      "Replace the Siliguri–Guwahati trunk line across Assam"
    ],
    answer: "Provide Sikkim with its first-ever direct broad-gauge railway connectivity",
    explanation: "Built by IRCON for NFR from Sevoke (WB) to Rangpo (Pakyong district, Sikkim) with 14 tunnels (~86% of route) including Teesta Bazar underground station, it will end Sikkim's status as India's last rail-less state."
  },
  {
    id: "RZ_PQ_16",
    stateId: "WB",
    question: "Which THREE mountain railways are inscribed collectively as the UNESCO World Heritage Site 'Mountain Railways of India'?",
    options: [
      "Darjeeling Himalayan (1999), Nilgiri Mountain (2005), and Kalka–Shimla (2008)",
      "Darjeeling Himalayan, Matheran Hill, and Kangra Valley",
      "Nilgiri Mountain, Kalka–Shimla, and Konkan Railway",
      "Darjeeling Himalayan, Bairabi–Sairang, and Kalka–Shimla"
    ],
    answer: "Darjeeling Himalayan (1999), Nilgiri Mountain (2005), and Kalka–Shimla (2008)",
    explanation: "Only DHR (WB), NMR (TN — India's only rack-and-pinion railway), and KSR (HP) are inscribed under UNESCO ID 944. Matheran Hill and Kangra Valley Railways remain on the Tentative List."
  }
];
