// =========================================================================
// MAJOR CITIES OF INDIA — 54 VERIFIED CITIES + 108 LOCAL PHOTOS + 16 MCQs
// Updated with Swachh Survekshan 2025-26 (10th ed., Nov 2026), 9 UNESCO
// Creative Cities (incl. Lucknow Oct 2025), Sarnath 45th WHS (Jul 2026),
// Smart Cities Mission (Mar 2026), 12 NICDC Nodes & Budget 2026-27 Durgapur.
// =========================================================================

const CITIES_DATA = [
  {
    "id": "CITY_DELHI",
    "name": "New Delhi (NCT Delhi)",
    "stateId": "DL",
    "state": "Delhi (NCT)",
    "region": "Northern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Capital of India • Heart of NCR",
    "river": "Yamuna River",
    "metroPop": "33M+ NCR (2025 est.)",
    "swachhTag": "SS 25-26 #2 (NDMC, 50K-3L)",
    "unescoTag": "3 WHS (Qutb, Humayun's Tomb, Red Fort)",
    "corridorTag": "DMIC & AKIC Hub • Central Vista",
    "fact": "India's national capital spanning New Delhi (Lutyens' plan) and historic Shahjahanabad along the western bank of the Yamuna. Houses three UNESCO World Heritage monuments — Qutb Minar, Humayun's Tomb, and the Red Fort Complex — plus the new Parliament House and Kartavya Path.",
    "upscNote": "Constitutional Special Status: Article 239AA (69th Amendment, 1991) created the NCT of Delhi with an elected assembly excluding Police, Public Order, and Land. NDMC placed 2nd in the 50,000–3L category in Swachh Survekshan 2025–26.",
    "coords": [
      77.209,
      28.614
    ],
    "localImg": "assets/images/cities/CITY_DELHI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_DELHI_1.webp",
        "caption": "India Gate, Kartavya Path"
      },
      {
        "img": "assets/images/cities/CITY_DELHI_2.webp",
        "caption": "Qutb Minar (UNESCO)"
      }
    ]
  },
  {
    "id": "CITY_MUMBAI",
    "name": "Mumbai",
    "stateId": "MH",
    "state": "Maharashtra",
    "region": "Western",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Financial Capital • City of Seven Islands",
    "river": "Arabian Sea (Mithi / Ulhas estuary)",
    "metroPop": "21M+ MMR",
    "unescoTag": "Creative City: Film (2019) + 3 WHS",
    "corridorTag": "DMIC Western Terminus • JNPT / Vadhavan",
    "fact": "Built across seven reclaimed islands on Salsette Island along the Konkan coast, Mumbai hosts the RBI, SEBI, BSE, NSE, and Bollywood. Features three UNESCO World Heritage Sites: Elephanta Caves, Chhatrapati Shivaji Maharaj Terminus, and the Victorian Gothic & Art Deco Ensembles.",
    "upscNote": "Designated a UNESCO Creative City of Film (2019). Connected to Navi Mumbai via the 21.8 km Atal Setu (MTHL), India's longest sea bridge; nearby Vadhavan deep-draft port is being built as India's largest container port.",
    "coords": [
      72.877,
      19.076
    ],
    "localImg": "assets/images/cities/CITY_MUMBAI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_MUMBAI_1.webp",
        "caption": "Gateway of India, Apollo Bunder"
      },
      {
        "img": "assets/images/cities/CITY_MUMBAI_2.webp",
        "caption": "Chhatrapati Shivaji Terminus (UNESCO)"
      }
    ]
  },
  {
    "id": "CITY_NAVI_MUMBAI",
    "name": "Navi Mumbai",
    "stateId": "MH",
    "state": "Maharashtra",
    "region": "Western",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#059669",
    "nickname": "Planned Twin City • Cleanest City 2025-26",
    "river": "Thane Creek / Arabian Sea",
    "metroPop": "1.6M+",
    "swachhTag": "SS 25-26 #1 Cleanest City",
    "corridorTag": "NMIA International Airport & JNPT",
    "fact": "Master-planned satellite metropolis developed by CIDCO across Thane and Raigad districts to decongest Mumbai. Combines planned nodal townships (Vashi, Belapur, Kharghar, Panvel), mangroves, and direct connectivity via Atal Setu and the Navi Mumbai International Airport.",
    "upscNote": "MAJOR 2026 UPDATE: Navi Mumbai emerged as #1 India's Cleanest City in the 10th edition of Swachh Survekshan 2025–26 (conferred Nov 11, 2026), ahead of Surat (#2) and Vijayawada (#3), after entering the Super Swachh League in 2024–25.",
    "coords": [
      73.0297,
      19.033
    ],
    "localImg": "assets/images/cities/CITY_NAVI_MUMBAI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_NAVI_MUMBAI_1.webp",
        "caption": "Atal Setu (MTHL) Sea Link"
      },
      {
        "img": "assets/images/cities/CITY_NAVI_MUMBAI_2.webp",
        "caption": "NMMC Headquarters, Belapur"
      }
    ]
  },
  {
    "id": "CITY_BENGALURU",
    "name": "Bengaluru",
    "stateId": "KA",
    "state": "Karnataka",
    "region": "Southern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Silicon Valley of India • Garden City",
    "river": "Vrishabhavathi / Arkavathi basin",
    "metroPop": "14M+ Metro",
    "corridorTag": "CBIC & BMEC Hub • Aerospace/ISRO HQ",
    "fact": "Elevated at ~920 m on the Mysore (Karnataka) Plateau, Bengaluru is India's premier IT, startup, deep-tech, and aerospace capital. Home to ISRO HQ, IISc, HAL, BEL, DRDO labs, and historic Kempegowda tank networks.",
    "upscNote": "India's highest-altitude major metropolis (~920 m) — gives it a moderate climate year-round despite its 13°N latitude. Forms the southern anchor of the Chennai–Bengaluru Industrial Corridor (CBIC).",
    "coords": [
      77.592,
      12.979
    ],
    "localImg": "assets/images/cities/CITY_BENGALURU_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_BENGALURU_1.webp",
        "caption": "Vidhana Soudha, Bengaluru"
      },
      {
        "img": "assets/images/cities/CITY_BENGALURU_2.webp",
        "caption": "Bangalore Palace"
      }
    ]
  },
  {
    "id": "CITY_HYDERABAD",
    "name": "Hyderabad",
    "stateId": "TS",
    "state": "Telangana",
    "region": "Southern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "City of Pearls • HITEC & Genome Valley",
    "river": "Musi River (Krishna tributary)",
    "metroPop": "11M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (TS)",
    "unescoTag": "Creative City: Gastronomy (2019)",
    "corridorTag": "HBIC & HNRC Hub • Pharma Capital",
    "fact": "Founded by Muhammad Quli Qutb Shah in 1591 along the Musi River on the Deccan Plateau, Hyderabad blends Qutb Shahi heritage (Charminar, Golconda Fort) with HITEC City, Genome Valley (global vaccine hub), and aerospace manufacturing.",
    "upscNote": "UNESCO Creative City of Gastronomy (2019) — and won Telangana's State First Swachh City award in Swachh Survekshan 2025–26. Zaheerabad (nearby) is one of the 12 new NICDC industrial smart cities approved in Aug 2024.",
    "coords": [
      78.475,
      17.362
    ],
    "localImg": "assets/images/cities/CITY_HYDERABAD_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_HYDERABAD_1.webp",
        "caption": "Charminar, Old City"
      },
      {
        "img": "assets/images/cities/CITY_HYDERABAD_2.webp",
        "caption": "Golconda Fort"
      }
    ]
  },
  {
    "id": "CITY_CHENNAI",
    "name": "Chennai",
    "stateId": "TN",
    "state": "Tamil Nadu",
    "region": "Southern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Detroit of India • Gateway to South India",
    "river": "Coromandel Coast (Cooum & Adyar)",
    "metroPop": "12M+ Metro",
    "unescoTag": "Creative City: Music (2017)",
    "corridorTag": "CBIC & VCIC Anchor • Auto & SaaS Hub",
    "fact": "Coromandel Coast metropolis anchored by India's largest automobile and EV manufacturing cluster, major port infrastructure (Chennai, Kamarajar/Ennore, Kattupalli), and a flourishing SaaS/electronics sector including Sriperumbudur.",
    "upscNote": "UNESCO Creative City of Music (2017) for its Carnatic music heritage (Margazhi festival). Receives maximum rainfall during the retreating NE Monsoon (Oct–Dec) — a classic UPSC climatology question!",
    "coords": [
      80.275,
      13.082
    ],
    "localImg": "assets/images/cities/CITY_CHENNAI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_CHENNAI_1.webp",
        "caption": "Kapaleeshwarar Temple, Mylapore"
      },
      {
        "img": "assets/images/cities/CITY_CHENNAI_2.webp",
        "caption": "Marina Beach Coastline"
      }
    ]
  },
  {
    "id": "CITY_KOLKATA",
    "name": "Kolkata",
    "stateId": "WB",
    "state": "West Bengal",
    "region": "Eastern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "City of Joy • Cultural Capital of India",
    "river": "Hooghly River (Ganga distributary)",
    "metroPop": "15M+ Metro",
    "corridorTag": "AKIC Eastern Terminus • Inland Riverine Port",
    "fact": "Located along the eastern bank of the tidal Hooghly distributary, Kolkata was British India's capital until 1911 and hosts Syama Prasad Mookerjee Port (India's only major riverine port), Kolkata Metro (India's first metro, 1984), and India's first underwater metro tunnel beneath the Hooghly (2024).",
    "upscNote": "Riverine port siltation is managed by water diverted via the Farakka Barrage from the Ganga into the Bhagirathi–Hooghly channel. Anchors the eastern end of the Amritsar–Kolkata Industrial Corridor (AKIC).",
    "coords": [
      88.37,
      22.567
    ],
    "localImg": "assets/images/cities/CITY_KOLKATA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_KOLKATA_1.webp",
        "caption": "Victoria Memorial, Maidan"
      },
      {
        "img": "assets/images/cities/CITY_KOLKATA_2.webp",
        "caption": "Howrah Bridge on Hooghly"
      }
    ]
  },
  {
    "id": "CITY_PUNE",
    "name": "Pune",
    "stateId": "MH",
    "state": "Maharashtra",
    "region": "Western",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Oxford of the East • Deccan Queen",
    "river": "Mula–Mutha confluence (Bhima basin)",
    "metroPop": "7.5M+ Metro",
    "corridorTag": "BMEC & Golden Quadrilateral Node",
    "fact": "Situated on the leeward Deccan Plateau east of the Sahyadris (~560 m elevation), Pune is a powerhouse of IT (Hinjewadi), automotive engineering (Chakan–Pimpri-Chinchwad), higher education, and defence institutes (NDA Khadakwasla, Southern Command).",
    "upscNote": "Classic rain-shadow contrast in UPSC Physical Geography: while Mahabaleshwar/Konkan west of the Sahyadris receives >250–600 cm rainfall, Pune (just across Bhor Ghat) receives only ~70 cm!",
    "coords": [
      73.855,
      18.521
    ],
    "localImg": "assets/images/cities/CITY_PUNE_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_PUNE_1.webp",
        "caption": "Shaniwar Wada Citadel"
      },
      {
        "img": "assets/images/cities/CITY_PUNE_2.webp",
        "caption": "Aga Khan Palace, Pune"
      }
    ]
  },
  {
    "id": "CITY_AHMEDABAD",
    "name": "Ahmedabad",
    "stateId": "GJ",
    "state": "Gujarat",
    "region": "Western",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#7C3AED",
    "nickname": "Manchester of India • First WHC City",
    "river": "Sabarmati River",
    "metroPop": "8.8M+ Metro",
    "swachhTag": "SS 25-26 #1 Swachh Shehar Jodi",
    "unescoTag": "UNESCO World Heritage City (2017)",
    "corridorTag": "DMIC & Dholera Corridor Hub",
    "fact": "Founded in 1411 by Sultan Ahmad Shah on the Sabarmati banks, Ahmedabad became India's first UNESCO World Heritage City (2017) for its walled city 'pols' (timber-framed community clusters) and Indo-Islamic architecture. Historic base of Mahatma Gandhi's Sabarmati Ashram.",
    "upscNote": "MAJOR 2026 UPDATE: Won Swachh Survekshan 2024–25 overall AND topped the newly introduced Swachh Shehar Jodi (mentor–mentee) category in SS 2025–26 paired with Sanand! Site of India's first Bullet Train terminus (Mumbai–Ahmedabad HSR).",
    "coords": [
      72.571,
      23.023
    ],
    "localImg": "assets/images/cities/CITY_AHMEDABAD_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_AHMEDABAD_1.webp",
        "caption": "Sabarmati Ashram"
      },
      {
        "img": "assets/images/cities/CITY_AHMEDABAD_2.webp",
        "caption": "Sidi Saiyyed Mosque (Walled City)"
      }
    ]
  },
  {
    "id": "CITY_GURUGRAM",
    "name": "Gurugram",
    "stateId": "HR",
    "state": "Haryana",
    "region": "Northern",
    "category": "Tier-1 Metros & NCR",
    "fillColor": "#4F46E5",
    "nickname": "Millennium City • NCR Cyber Hub",
    "river": "Aravalli Foothills (Sahibi basin)",
    "metroPop": "2.5M+ Metro",
    "corridorTag": "DMIC Node • ISA Headquarters",
    "fact": "Rapidly grown corporate, fintech, and automobile hub (Maruti Suzuki) southwest of New Delhi in Haryana. Houses the global headquarters of the International Solar Alliance (ISA) at the National Institute of Solar Energy (NISE) and Sultanpur National Park (Ramsar site).",
    "upscNote": "International Solar Alliance (ISA) — co-launched by India & France at COP21 (2015) — is the first treaty-based international intergovernmental organization headquartered in India (Gurugram).",
    "coords": [
      77.029,
      28.456
    ],
    "localImg": "assets/images/cities/CITY_GURUGRAM_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_GURUGRAM_1.webp",
        "caption": "DLF Cyber City, Gurugram"
      },
      {
        "img": "assets/images/cities/CITY_GURUGRAM_2.webp",
        "caption": "Sultanpur Wetland & Bird Sanctuary"
      }
    ]
  },
  {
    "id": "CITY_INDORE",
    "name": "Indore",
    "stateId": "MP",
    "state": "Madhya Pradesh",
    "region": "Central",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#059669",
    "nickname": "Cleanest City Legend • Mini Mumbai",
    "river": "Kanh & Saraswati (Shipra basin)",
    "metroPop": "3.5M+ Metro",
    "swachhTag": "Super Swachh League • SS Jodi #2",
    "corridorTag": "DMIC Node (Pithampur SEZ)",
    "fact": "Commercial capital of Madhya Pradesh on the Malwa Plateau, globally cited for its 6-bin source segregation, legacy dumpsite bioremediation, and Asia's largest municipal Bio-CNG plant (Gobar-Dhan). Historic Holkar capital anchored by Rajwada and Lal Bagh Palace.",
    "upscNote": "Topped Swachh Survekshan 7 consecutive times (2017–2023), entered the premier Super Swachh League in 2024–25, and finished #2 in the new Swachh Shehar Jodi mentor–mentee category (with Depalpur) in SS 2025–26!",
    "coords": [
      75.855,
      22.719
    ],
    "localImg": "assets/images/cities/CITY_INDORE_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_INDORE_1.webp",
        "caption": "Rajwada Palace, Holkar Era"
      },
      {
        "img": "assets/images/cities/CITY_INDORE_2.webp",
        "caption": "Lal Bagh Palace, Indore"
      }
    ]
  },
  {
    "id": "CITY_SURAT",
    "name": "Surat",
    "stateId": "GJ",
    "state": "Gujarat",
    "region": "Western",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#059669",
    "nickname": "Diamond & Silk City of India",
    "river": "Tapi (Tapti) Estuary",
    "metroPop": "7.8M+ Metro",
    "swachhTag": "SS 25-26 #2 Cleanest City",
    "corridorTag": "DMIC & WDFC Hub • Diamond Bourse",
    "fact": "Coastal-estuarine powerhouse near the mouth of the Tapi River cutting and polishing ~90% of the world's rough diamonds and driving India's synthetic textile trade. Houses the Surat Diamond Bourse (world's largest single office complex) and Hazira industrial port.",
    "upscNote": "Ranked #2 India's Cleanest City in Swachh Survekshan 2025–26 (behind Navi Mumbai, ahead of Vijayawada) after sharing the #1 spot with Indore in 2023. Key historic British East India Company factory site (1613) and site of the 1907 INC Split.",
    "coords": [
      72.84,
      21.205
    ],
    "localImg": "assets/images/cities/CITY_SURAT_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_SURAT_1.webp",
        "caption": "Surat Diamond Bourse"
      },
      {
        "img": "assets/images/cities/CITY_SURAT_2.webp",
        "caption": "Surat Castle on Tapi Bank"
      }
    ]
  },
  {
    "id": "CITY_BHOPAL",
    "name": "Bhopal",
    "stateId": "MP",
    "state": "Madhya Pradesh",
    "region": "Central",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#059669",
    "nickname": "City of Lakes • Bhojtal Ramsar",
    "river": "Betwa–Halali basin (Bhojtal)",
    "metroPop": "2.6M+ Metro",
    "swachhTag": "Super Swachh League",
    "corridorTag": "Smart City Round 1 Leader",
    "fact": "Green capital of Madhya Pradesh nestled around the historic Upper Lake (Bhojtal, built by Raja Bhoj in the 11th century — a designated Ramsar Wetland) and Lower Lake. Sits just south of the Tropic of Cancer and close to UNESCO sites Sanchi & Bhimbetka.",
    "upscNote": "Bhojtal is a flagship urban Ramsar site (2002). Bhopal is also home to the Indira Gandhi Rashtriya Manav Sangrahalaya (Museum of Humankind) and IISER Bhopal.",
    "coords": [
      77.412,
      23.259
    ],
    "localImg": "assets/images/cities/CITY_BHOPAL_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_BHOPAL_1.webp",
        "caption": "Upper Lake (Bhojtal, Ramsar)"
      },
      {
        "img": "assets/images/cities/CITY_BHOPAL_2.webp",
        "caption": "Taj-ul-Masajid, Bhopal"
      }
    ]
  },
  {
    "id": "CITY_VISAKHAPATNAM",
    "name": "Visakhapatnam",
    "stateId": "AP",
    "state": "Andhra Pradesh",
    "region": "Southern",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "City of Destiny • Jewel of East Coast",
    "river": "Bay of Bengal (Dolphin's Nose harbor)",
    "metroPop": "2.3M+ Metro",
    "swachhTag": "SS 25-26 #1 Million-Plus (>10L)",
    "corridorTag": "VCIC Northern Node • ENC HQ",
    "fact": "Natural landlocked deep-water harbor shielded by Dolphin's Nose hill on the Bay of Bengal. Hosts the Indian Navy's Eastern Naval Command (ENC) HQ, Hindustan Shipyard, Visakhapatnam Steel Plant (RINL), and the INS Kursura Submarine Museum on RK Beach.",
    "upscNote": "MAJOR 2026 UPDATE: Greater Visakhapatnam topped the Million-Plus (>10 lakh) Clean City category in Swachh Survekshan 2025–26 (ahead of Jabalpur and Lucknow)! Anchors the Vizag–Chennai Industrial Corridor (VCIC).",
    "coords": [
      83.292,
      17.694
    ],
    "localImg": "assets/images/cities/CITY_VISAKHAPATNAM_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_VISAKHAPATNAM_1.webp",
        "caption": "Kailasagiri & Coastal Bay View"
      },
      {
        "img": "assets/images/cities/CITY_VISAKHAPATNAM_2.webp",
        "caption": "INS Kursura Submarine Museum"
      }
    ]
  },
  {
    "id": "CITY_VIJAYAWADA",
    "name": "Vijayawada",
    "stateId": "AP",
    "state": "Andhra Pradesh",
    "region": "Southern",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#059669",
    "nickname": "Business Capital of Andhra Pradesh",
    "river": "Krishna River (Prakasam Barrage)",
    "metroPop": "1.9M+ Metro",
    "swachhTag": "SS 25-26 #3 Cleanest City",
    "corridorTag": "VCIC & Golden Quadrilateral Node",
    "fact": "Bustling rail-highway crossroads on the northern bank of the Krishna River framed by the Indrakeeladri Hills (Kanaka Durga Temple) and the iconic Prakasam Barrage connecting to Amaravati across the river. Nearby lie the rock-cut Undavalli Caves.",
    "upscNote": "Ranked #3 India's Cleanest City overall in Swachh Survekshan 2025–26 (behind Navi Mumbai and Surat)! Forms the vibrant urban twin region with Amaravati and Guntur (APCRDA).",
    "coords": [
      80.619,
      16.514
    ],
    "localImg": "assets/images/cities/CITY_VIJAYAWADA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_VIJAYAWADA_1.webp",
        "caption": "Prakasam Barrage on Krishna"
      },
      {
        "img": "assets/images/cities/CITY_VIJAYAWADA_2.webp",
        "caption": "Kanaka Durga Temple, Indrakeeladri"
      }
    ]
  },
  {
    "id": "CITY_AMARAVATI",
    "name": "Amaravati",
    "stateId": "AP",
    "state": "Andhra Pradesh",
    "region": "Southern",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "Planned Greenfield Capital of AP",
    "river": "Krishna River (southern bank)",
    "metroPop": "Greenfield Capital Region",
    "corridorTag": "APCRDA Smart Greenfield Capital",
    "fact": "Sole capital city of Andhra Pradesh planned along the southern bank of the Krishna River near the ancient Satavahana capital of Dharanikota and the Great Amaravati Buddhist Mahachaitya (2nd century BCE).",
    "upscNote": "Verified 2026 baseline: Amaravati is the sole capital of Andhra Pradesh. Historic Amaravati School of Art pioneered white marble Buddhist narrative sculpture under the Satavahanas.",
    "coords": [
      80.515,
      16.5131
    ],
    "localImg": "assets/images/cities/CITY_AMARAVATI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_AMARAVATI_1.webp",
        "caption": "Great Amaravati Mahachaitya"
      },
      {
        "img": "assets/images/cities/CITY_AMARAVATI_2.webp",
        "caption": "Dhyana Buddha on Krishna Bank"
      }
    ]
  },
  {
    "id": "CITY_GIFT_CITY",
    "name": "Gandhinagar & GIFT City",
    "stateId": "GJ",
    "state": "Gujarat",
    "region": "Western",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "India's First Operational IFSC",
    "river": "Sabarmati River",
    "metroPop": "300K+ (Capital Hub)",
    "corridorTag": "IFSC / IFSCA • DMIC Financial Core",
    "fact": "Gujarat's planned green capital Gandhinagar sits along the Sabarmati and incorporates GIFT City (Gujarat International Finance Tec-City) — India's first operational International Financial Services Centre (IFSC) regulated by the unified IFSCA.",
    "upscNote": "GIFT City IFSC hosts offshore banking, aircraft/ship leasing, green bonds, bullion exchange (IIBX), and foreign university campuses (e.g., Deakin, Wollongong) — very high-yield Economy current affairs.",
    "coords": [
      72.6849,
      23.1604
    ],
    "localImg": "assets/images/cities/CITY_GIFT_CITY_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_GIFT_CITY_1.webp",
        "caption": "GIFT City IFSC Skyline"
      },
      {
        "img": "assets/images/cities/CITY_GIFT_CITY_2.webp",
        "caption": "Akshardham, Gandhinagar"
      }
    ]
  },
  {
    "id": "CITY_CHANDIGARH",
    "name": "Chandigarh",
    "stateId": "CH",
    "state": "Chandigarh (UT)",
    "region": "Northern",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#059669",
    "nickname": "The City Beautiful • Le Corbusier Plan",
    "river": "Shivalik Foothills (Sukhna Wetland)",
    "metroPop": "1.2M+ UT",
    "swachhTag": "SS 25-26 #2 (3-10 Lakh)",
    "unescoTag": "Capitol Complex WHS (2016)",
    "corridorTag": "Dual Capital (Punjab & Haryana)",
    "fact": "Independent India's first planned city designed by Swiss-French architect Le Corbusier in grid sectors at the foot of the Shivalik Hills. Shared capital of Punjab and Haryana; its Capitol Complex is a UNESCO World Heritage Site.",
    "upscNote": "MAJOR 2026 UPDATE: Sukhna Wetland (bordering Sukhna Lake) joined India's Ramsar list in Oct 2026 (taking India to 103 Ramsar sites!). Chandigarh placed #2 in the 3–10 lakh category in SS 2025–26 (behind Ujjain).",
    "coords": [
      76.78,
      30.733
    ],
    "localImg": "assets/images/cities/CITY_CHANDIGARH_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_CHANDIGARH_1.webp",
        "caption": "Capitol Complex Assembly (UNESCO)"
      },
      {
        "img": "assets/images/cities/CITY_CHANDIGARH_2.webp",
        "caption": "Sukhna Lake & Wetland"
      }
    ]
  },
  {
    "id": "CITY_NOIDA",
    "name": "Noida & Greater Noida",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "Electronics & Expressway Hub (NCR)",
    "river": "Yamuna–Hindon Doab",
    "metroPop": "1.5M+ Twin Region",
    "corridorTag": "DMIC Dadri Node • Noida Intl Airport (Jewar)",
    "fact": "Planned industrial and IT satellite city across the Yamuna from Delhi, forming India's largest mobile-phone and electronics manufacturing cluster. Adjacent Greater Noida and Jewar host the greenfield Noida International Airport and the DMIC Dadri multi-modal hub.",
    "upscNote": "Integrated Manufacturing Cluster / MMLH at Dadri sits near the junction of the Eastern and Western Dedicated Freight Corridors (EDFC & WDFC) — strategic UPSC logistics geography!",
    "coords": [
      77.32,
      28.57
    ],
    "localImg": "assets/images/cities/CITY_NOIDA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_NOIDA_1.webp",
        "caption": "Noida Urban Park & Skyline"
      },
      {
        "img": "assets/images/cities/CITY_NOIDA_2.webp",
        "caption": "Okhla Bird Sanctuary, Yamuna"
      }
    ]
  },
  {
    "id": "CITY_NAGPUR",
    "name": "Nagpur",
    "stateId": "MH",
    "state": "Maharashtra",
    "region": "Central",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "Orange City • Zero Mile of India",
    "river": "Nag River (Wainganga basin)",
    "metroPop": "3.1M+ Metro",
    "corridorTag": "MIHAN Cargo Hub • Samruddhi Expressway",
    "fact": "Geographic center of India marked by the British-era Zero Mile Stone and second (winter) capital of Maharashtra. Hosts Deekshabhoomi (historic Buddhist monument), NEERI (CSIR lab), and the MIHAN multi-modal international cargo & SEZ hub.",
    "upscNote": "Connected directly to Mumbai via the 701 km Samruddhi Mahamarg expressway. Also the gateway to central India's tiger landscape (Pench, Tadoba-Andhari, Melghat, Bor, Navegaon-Nagzira).",
    "coords": [
      79.088,
      21.146
    ],
    "localImg": "assets/images/cities/CITY_NAGPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_NAGPUR_1.webp",
        "caption": "Deekshabhoomi Stupa"
      },
      {
        "img": "assets/images/cities/CITY_NAGPUR_2.webp",
        "caption": "Zero Mile Stone, Nagpur"
      }
    ]
  },
  {
    "id": "CITY_VADODARA",
    "name": "Vadodara",
    "stateId": "GJ",
    "state": "Gujarat",
    "region": "Western",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "Sanskari Nagari • Cultural Capital of GJ",
    "river": "Vishwamitri River",
    "metroPop": "2.3M+ Metro",
    "corridorTag": "DMIC & Airbus C-295 Final Assembly",
    "fact": "Historic Gaekwad capital famed for Laxmi Vilas Palace, Maharaja Sayajirao University, and urban mugger crocodile habitat along the Vishwamitri River. Houses India's first private-sector military aircraft final assembly line (Tata–Airbus C-295).",
    "upscNote": "Located near Kevadia / Ekta Nagar (Statue of Unity, 182 m — world's tallest statue, honoring Sardar Vallabhbhai Patel on Sadhu Bet island in the Narmada).",
    "coords": [
      73.2,
      22.3
    ],
    "localImg": "assets/images/cities/CITY_VADODARA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_VADODARA_1.webp",
        "caption": "Laxmi Vilas Palace, Baroda"
      },
      {
        "img": "assets/images/cities/CITY_VADODARA_2.webp",
        "caption": "Statue of Unity (Vadodara Region)"
      }
    ]
  },
  {
    "id": "CITY_DHOLERA",
    "name": "Dholera SIR",
    "stateId": "GJ",
    "state": "Gujarat",
    "region": "Western",
    "category": "Smart, Clean & Corridor Hubs",
    "fillColor": "#0284C7",
    "nickname": "India's First Greenfield Smart City",
    "river": "Gulf of Khambhat (near Lothal)",
    "metroPop": "Greenfield (920 km² SIR)",
    "corridorTag": "DMIC Flagship • Semiconductor Fab City",
    "fact": "India's largest planned greenfield industrial smart city (~920 km²) under the Delhi–Mumbai Industrial Corridor (DMIC) near the Gulf of Khambhat. Selected for India's first commercial semiconductor fabrication plant (Tata Electronics–PSMC).",
    "upscNote": "Lies just ~25 km from Lothal (Harappan dockyard site & upcoming National Maritime Heritage Complex). Classic exam question linking Semiconductor Mission + DMIC + ancient maritime heritage.",
    "coords": [
      72.1945,
      22.2484
    ],
    "localImg": "assets/images/cities/CITY_DHOLERA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_DHOLERA_1.webp",
        "caption": "Dholera SIR Industrial Hub"
      },
      {
        "img": "assets/images/cities/CITY_DHOLERA_2.webp",
        "caption": "Lothal Harappan Dockyard (Nearby)"
      }
    ]
  },
  {
    "id": "CITY_JAIPUR",
    "name": "Jaipur",
    "stateId": "RJ",
    "state": "Rajasthan",
    "region": "Western",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "Pink City • UNESCO Heritage City",
    "river": "Aravalli Foothills (semi-arid)",
    "metroPop": "4.3M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (RJ)",
    "unescoTag": "WHS City (2019) + Creative Crafts (2015)",
    "corridorTag": "Golden Triangle • DMIC Hub",
    "fact": "Founded in 1727 by Sawai Jai Singh II using Vastu-inspired grid streets, Jaipur became India's second UNESCO World Heritage City (2019). Houses two more UNESCO monuments — Jantar Mantar observatory and Amber Fort (Hill Forts of Rajasthan).",
    "upscNote": "Holds DOUBLE UNESCO urban honors: World Heritage City (2019) AND Creative City of Crafts & Folk Art (2015). Won Rajasthan's State First Swachh City award in SS 2025–26!",
    "coords": [
      75.82,
      26.915
    ],
    "localImg": "assets/images/cities/CITY_JAIPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_JAIPUR_1.webp",
        "caption": "Hawa Mahal (UNESCO Walled City)"
      },
      {
        "img": "assets/images/cities/CITY_JAIPUR_2.webp",
        "caption": "Amber (Amer) Fort, Aravallis"
      }
    ]
  },
  {
    "id": "CITY_LUCKNOW",
    "name": "Lucknow",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of Nawabs • Tehzeeb & Chikankari",
    "river": "Gomti River",
    "metroPop": "4.0M+ Metro",
    "swachhTag": "SS 25-26 #3 Million-Plus (>10L)",
    "unescoTag": "Creative City: Gastronomy (Oct 2025)",
    "corridorTag": "UP Defence Corridor • BrahMos Node",
    "fact": "Capital of Uttar Pradesh along the Gomti River, celebrated for Awadhi architecture (Bara Imambara, Rumi Darwaza), GI-tagged Chikankari embroidery, Kathak, and Awadhi cuisine. Also hosts a major node of the UP Defence Industrial Corridor (BrahMos manufacturing).",
    "upscNote": "HIGH-YIELD 2025-26 UPDATE: Lucknow became India's 9th UNESCO Creative City on Oct 31, 2025 (Gastronomy) — joining Hyderabad! Ranked #3 among Million-Plus cities in Swachh Survekshan 2025–26.",
    "coords": [
      80.95,
      26.85
    ],
    "localImg": "assets/images/cities/CITY_LUCKNOW_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_LUCKNOW_1.webp",
        "caption": "Bara Imambara & Asfi Mosque"
      },
      {
        "img": "assets/images/cities/CITY_LUCKNOW_2.webp",
        "caption": "Rumi Darwaza, Lucknow"
      }
    ]
  },
  {
    "id": "CITY_VARANASI",
    "name": "Varanasi & Sarnath",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "Kashi • Spiritual Capital of India",
    "river": "Ganga River (crescent bank)",
    "metroPop": "1.8M+ Metro",
    "swachhTag": "SS 25-26 #3 River Front Town",
    "unescoTag": "Creative Music (2015) + Sarnath 45th WHS (2026)",
    "corridorTag": "NW-1 Multimodal Terminal",
    "fact": "One of the world's oldest continuously inhabited cities, curving along the western bank of the Ganga between the Varuna and Assi streams. Neighboring Sarnath is where Gautama Buddha delivered his first sermon (Dhammacakkappavattana Sutta).",
    "upscNote": "MAJOR JULY 2026 UPDATE: The Ancient Buddhist Site of Sarnath became India's 45th UNESCO World Heritage Site on 25 July 2026! Varanasi is also a UNESCO Creative City of Music (2015) and #3 Swachh River Front Town (SS 2025–26).",
    "coords": [
      83.013,
      25.319
    ],
    "localImg": "assets/images/cities/CITY_VARANASI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_VARANASI_1.webp",
        "caption": "Dashashwamedh Ghat on Ganga"
      },
      {
        "img": "assets/images/cities/CITY_VARANASI_2.webp",
        "caption": "Dhamek Stupa, Sarnath (45th WHS)"
      }
    ]
  },
  {
    "id": "CITY_AGRA",
    "name": "Agra",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of the Taj • Mughal Heritage Hub",
    "river": "Yamuna River",
    "metroPop": "2.3M+ Metro",
    "unescoTag": "3 WHS (Taj Mahal, Agra Fort, Fatehpur Sikri)",
    "corridorTag": "NICDC 12-Node IMC Hub (Aug 2024)",
    "fact": "Historic Mughal imperial seat along the right bank of the Yamuna, uniquely holding three UNESCO World Heritage Sites: Taj Mahal, Agra Fort, and Fatehpur Sikri. Protected by the Supreme Court-mandated Taj Trapezium Zone (TTZ, 10,400 km²) to limit acid-rain yellowing.",
    "upscNote": "Selected as one of the 12 new NICDC greenfield industrial smart cities approved in August 2024 (IMC Agra, 1,058 acres along the Amritsar–Kolkata Industrial Corridor).",
    "coords": [
      78.02,
      27.18
    ],
    "localImg": "assets/images/cities/CITY_AGRA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_AGRA_1.webp",
        "caption": "Taj Mahal (UNESCO)"
      },
      {
        "img": "assets/images/cities/CITY_AGRA_2.webp",
        "caption": "Agra Fort on Yamuna"
      }
    ]
  },
  {
    "id": "CITY_GWALIOR",
    "name": "Gwalior",
    "stateId": "MP",
    "state": "Madhya Pradesh",
    "region": "Central",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of Music • Gibraltar of India",
    "river": "Chambal–Sindh basin (Central Highlands)",
    "metroPop": "1.5M+ Metro",
    "unescoTag": "Creative City: Music (2023)",
    "corridorTag": "MP Heritage & Defence Hub",
    "fact": "Crowned by the massive sandstone Gwalior Fort atop a flat-topped Vindhyan hill, cradle of the Gwalior Gharana of Hindustani classical music and birthplace of Mian Tansen. Notable for early epigraphic evidence of zero ('0') at Chaturbhuj Temple.",
    "upscNote": "Designated a UNESCO Creative City of Music (2023) — alongside Varanasi (2015) and Chennai (2017). The Chaturbhuj Temple inscription (876 CE) inside Gwalior Fort holds one of the world's oldest carved symbols for zero.",
    "coords": [
      78.177,
      26.212
    ],
    "localImg": "assets/images/cities/CITY_GWALIOR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_GWALIOR_1.webp",
        "caption": "Gwalior Fort (Man Mandir)"
      },
      {
        "img": "assets/images/cities/CITY_GWALIOR_2.webp",
        "caption": "Jai Vilas Palace, Gwalior"
      }
    ]
  },
  {
    "id": "CITY_KOZHIKODE",
    "name": "Kozhikode",
    "stateId": "KL",
    "state": "Kerala",
    "region": "Southern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of Literature • Malabar Spice Port",
    "river": "Malabar Coast (Arabian Sea)",
    "metroPop": "2.4M+ Metro",
    "unescoTag": "Creative City: Literature (2023 — India's 1st)",
    "corridorTag": "Malabar Coastal Port & Trade Hub",
    "fact": "Historic Malabar spice-trade seat of the Zamorins where Vasco da Gama landed at nearby Kappad in 1498. Vibrant literary ecosystem with 500+ libraries, celebrated publishers, and the annual Kerala Literature Festival.",
    "upscNote": "HIGH-YIELD UNESCO FACT: Became India's FIRST UNESCO Creative City of Literature in October 2023 (alongside Gwalior for Music). Historic center of Calico cotton textiles and Arab–Indian maritime trade.",
    "coords": [
      75.784,
      11.249
    ],
    "localImg": "assets/images/cities/CITY_KOZHIKODE_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_KOZHIKODE_1.webp",
        "caption": "Kozhikode Malabar Coast"
      },
      {
        "img": "assets/images/cities/CITY_KOZHIKODE_2.webp",
        "caption": "Tali Temple, Zamorin Era"
      }
    ]
  },
  {
    "id": "CITY_SRINAGAR",
    "name": "Srinagar",
    "stateId": "JK",
    "state": "Jammu & Kashmir",
    "region": "Northern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of Lakes • Crafts & Folk Art Capital",
    "river": "Jhelum River & Dal / Nigeen Lakes",
    "metroPop": "1.7M+ Metro",
    "unescoTag": "Creative City: Crafts & Folk Art (2021)",
    "corridorTag": "Summer Capital • Udhampur–Srinagar Rail Link",
    "fact": "Summer capital of Jammu & Kashmir in the Kashmir Valley along the meandering Jhelum River and Dal Lake. World-famous for Pashmina, Kani shawls, Papier-mâché, walnut wood carving, and Mughal terraced gardens (Shalimar Bagh, Nishat Bagh).",
    "upscNote": "Designated a UNESCO Creative City of Crafts & Folk Art (2021). Linked via the transformative USBRL railway featuring the Chenab Bridge (world's highest railway arch bridge) and Anji Khad Bridge.",
    "coords": [
      74.79,
      34.09
    ],
    "localImg": "assets/images/cities/CITY_SRINAGAR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_SRINAGAR_1.webp",
        "caption": "Dal Lake & Houseboats"
      },
      {
        "img": "assets/images/cities/CITY_SRINAGAR_2.webp",
        "caption": "Shalimar Bagh Mughal Garden"
      }
    ]
  },
  {
    "id": "CITY_MYSURU",
    "name": "Mysuru",
    "stateId": "KA",
    "state": "Karnataka",
    "region": "Southern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "Cultural Capital of Karnataka • Heritage City",
    "river": "Kaveri–Kabini interfluve",
    "metroPop": "1.3M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (KA)",
    "corridorTag": "Mysuru Silk & Sandalwood GI Hub",
    "fact": "Former Wodeyar royal capital famed for Indo-Saracenic Amba Vilas (Mysore) Palace, grand Dasara festivities, Chamundi Hills, and GI-tagged Mysore Silk, Mysore Pak, and sandalwood soap. Earlier India's first #1 cleanest city in Swachh Survekshan 2015–16.",
    "upscNote": "Won Karnataka's State First Swachh City award in SS 2025–26. Adjacent Srirangapatna Island was Tipu Sultan's historic capital; nearby KRS Dam feeds the Brindavan Gardens on the Kaveri.",
    "coords": [
      76.653,
      12.309
    ],
    "localImg": "assets/images/cities/CITY_MYSURU_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_MYSURU_1.webp",
        "caption": "Amba Vilas (Mysore) Palace"
      },
      {
        "img": "assets/images/cities/CITY_MYSURU_2.webp",
        "caption": "Chamundi Hills, Mysuru"
      }
    ]
  },
  {
    "id": "CITY_UDAIPUR",
    "name": "Udaipur",
    "stateId": "RJ",
    "state": "Rajasthan",
    "region": "Western",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "City of Lakes • Venice of the East",
    "river": "Aravalli basin (Lakes Pichola & Fateh Sagar)",
    "metroPop": "700K+ Metro",
    "corridorTag": "Zawar Zinc-Lead Belt • Wetland City Accredited",
    "fact": "Founded in 1559 by Maharana Udai Singh II amid the southern Aravalli hills around interconnected artificial lakes (Pichola, Fateh Sagar, Udai Sagar). Renowned globally for Lake Palace, City Palace, and Mewar miniature painting.",
    "upscNote": "2025 RAMSAR UPDATE: Udaipur (alongside Indore!) became one of India's first cities accredited as a Ramsar Wetland City (Jan 2025)! Nearby Zawar mines hold the world's oldest known zinc smelting sites.",
    "coords": [
      73.68,
      24.58
    ],
    "localImg": "assets/images/cities/CITY_UDAIPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_UDAIPUR_1.webp",
        "caption": "City Palace & Lake Pichola"
      },
      {
        "img": "assets/images/cities/CITY_UDAIPUR_2.webp",
        "caption": "Jag Niwas (Lake Palace)"
      }
    ]
  },
  {
    "id": "CITY_PRAYAGRAJ",
    "name": "Prayagraj",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "Sangam City • Maha Kumbh 2025",
    "river": "Ganga–Yamuna (& mythical Saraswati) Sangam",
    "metroPop": "1.6M+ Metro",
    "corridorTag": "NICDC 12-Node IMC Hub • NW-1 Terminus",
    "fact": "Sacred confluence city hosting the Allahabad High Court, historic University of Allahabad, and the world's largest human gathering — Maha Kumbh 2025 (Purna Kumbh after 144-year astronomical cycle alignment). Anchors the western terminus of National Waterway-1 (Haldia–Prayagraj).",
    "upscNote": "Includes IMC Prayagraj (352 acres), one of the 12 new NICDC industrial smart cities approved in Aug 2024. The Allahabad Pillar carries inscriptions of Ashoka, Samudragupta (Prayag Prashasti by Harishena), and Jahangir.",
    "coords": [
      81.846,
      25.436
    ],
    "localImg": "assets/images/cities/CITY_PRAYAGRAJ_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_PRAYAGRAJ_1.webp",
        "caption": "Triveni Sangam Confluence"
      },
      {
        "img": "assets/images/cities/CITY_PRAYAGRAJ_2.webp",
        "caption": "Allahabad (Prayagraj) Fort"
      }
    ]
  },
  {
    "id": "CITY_UJJAIN",
    "name": "Ujjain",
    "stateId": "MP",
    "state": "Madhya Pradesh",
    "region": "Central",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#059669",
    "nickname": "Ancient Avantika • Zero Meridian Site",
    "river": "Shipra (Kshipra) River",
    "metroPop": "750K+ Metro",
    "swachhTag": "SS 25-26 #1 (3-10 Lakh)",
    "corridorTag": "Simhastha Hub • Mahakal Lok Corridor",
    "fact": "Ancient Malwa capital of Avanti (one of the 16 Mahajanapadas) along the Shipra River, famous for the Mahakaleshwar Jyotirlinga, Mahakal Lok Corridor, and Sawai Jai Singh II's Vedh Shala observatory built where the Tropic of Cancer intersects India's traditional prime meridian.",
    "upscNote": "MAJOR 2026 UPDATE: Ujjain topped the 3–10 lakh Clean City category in Swachh Survekshan 2025–26 (ahead of Chandigarh and Guntur)! Historically celebrated as India's astronomical zero-meridian (Surya Siddhanta).",
    "coords": [
      75.79,
      23.17
    ],
    "localImg": "assets/images/cities/CITY_UJJAIN_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_UJJAIN_1.webp",
        "caption": "Mahakaleshwar Temple, Ujjain"
      },
      {
        "img": "assets/images/cities/CITY_UJJAIN_2.webp",
        "caption": "Vedh Shala Observatory (Tropic)"
      }
    ]
  },
  {
    "id": "CITY_MADURAI",
    "name": "Madurai",
    "stateId": "TN",
    "state": "Tamil Nadu",
    "region": "Southern",
    "category": "Heritage, Culture & UNESCO Cities",
    "fillColor": "#7C3AED",
    "nickname": "Athens of the East • Temple City",
    "river": "Vaigai River",
    "metroPop": "1.8M+ Metro",
    "corridorTag": "Sangam Heritage • AIIMS Madurai",
    "fact": "Ancient Pandya capital centered on the lotus-shaped Meenakshi Amman Temple with soaring Dravidian gopurams on the Vaigai River. Seat of the three classical Tamil Sangams and close to the Keezhadi archaeological excavations.",
    "upscNote": "Nearby Keezhadi (Sivaganga district, Vaigai valley) excavations pushed back urban literacy and Sangam-era chronology in Tamil Nadu to the 6th century BCE — frequent Art & Culture / History Prelims hotspot.",
    "coords": [
      78.12,
      9.925
    ],
    "localImg": "assets/images/cities/CITY_MADURAI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_MADURAI_1.webp",
        "caption": "Meenakshi Amman Temple"
      },
      {
        "img": "assets/images/cities/CITY_MADURAI_2.webp",
        "caption": "Thirumalai Nayakkar Palace"
      }
    ]
  },
  {
    "id": "CITY_KOCHI",
    "name": "Kochi",
    "stateId": "KL",
    "state": "Kerala",
    "region": "Southern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Queen of the Arabian Sea",
    "river": "Vembanad Lagoon / Arabian Sea",
    "metroPop": "2.4M+ Metro",
    "corridorTag": "Vallarpadam ICTT • Water Metro • CSL",
    "fact": "Premier Malabar port and naval hub built around Vembanad Lagoon. Hosts the Southern Naval Command, Cochin Shipyard (builder of indigenous aircraft carrier INS Vikrant), Vallarpadam International Container Transshipment Terminal, and India's first solar-powered Water Metro.",
    "upscNote": "Cochin International Airport (CIAL) is the world's first airport fully powered by solar energy! Kochi also anchors the Kochi–Bengaluru Industrial Corridor (with Palakkad as one of the 12 new NICDC nodes).",
    "coords": [
      76.267,
      9.931
    ],
    "localImg": "assets/images/cities/CITY_KOCHI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_KOCHI_1.webp",
        "caption": "Fort Kochi Fishing Nets"
      },
      {
        "img": "assets/images/cities/CITY_KOCHI_2.webp",
        "caption": "Mattancherry Palace (Dutch Palace)"
      }
    ]
  },
  {
    "id": "CITY_COIMBATORE",
    "name": "Coimbatore",
    "stateId": "TN",
    "state": "Tamil Nadu",
    "region": "Southern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Manchester of South India",
    "river": "Noyyal River (Palghat Gap East)",
    "metroPop": "3.0M+ Metro",
    "corridorTag": "TN Defence Corridor Node • Pumps & Textiles",
    "fact": "Positioned just east of the Palghat Gap beneath the Nilgiri and Anaimalai hills, Coimbatore dominates cotton textiles, wet grinders, precision engineering, and ~40% of India's water-pump manufacturing.",
    "upscNote": "Key node of the Tamil Nadu Defence Industrial Corridor (alongside Chennai, Hosur, Salem, Tiruchirappalli). Palghat Gap funnels SW monsoon winds eastward into interior Tamil Nadu.",
    "coords": [
      76.963,
      11.001
    ],
    "localImg": "assets/images/cities/CITY_COIMBATORE_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_COIMBATORE_1.webp",
        "caption": "Adiyogi, Velliangiri Foothills"
      },
      {
        "img": "assets/images/cities/CITY_COIMBATORE_2.webp",
        "caption": "Marudamalai Hill Temple"
      }
    ]
  },
  {
    "id": "CITY_JAMSHEDPUR",
    "name": "Jamshedpur",
    "stateId": "JH",
    "state": "Jharkhand",
    "region": "Eastern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Steel City • Tatanagar",
    "river": "Subarnarekha & Kharkai Confluence",
    "metroPop": "1.6M+ Metro",
    "corridorTag": "Chota Nagpur Heavy Mineral Belt",
    "fact": "India's first planned industrial city, founded by Jamsetji Tata in 1907 (TISCO, now Tata Steel) at the confluence of the Subarnarekha and Kharkai rivers — positioned equidistant from Noamundi/Mayurbhanj iron ore, Jharia/Bokaro coking coal, and Kolkata port.",
    "upscNote": "Classic Alfred Weber Industrial Location theory example in UPSC Mains GS-1 & Prelims: minimal transport-cost triangle linking iron ore (Odisha/Jharkhand), coal (Damodar valley), and water (Subarnarekha).",
    "coords": [
      86.184,
      22.793
    ],
    "localImg": "assets/images/cities/CITY_JAMSHEDPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_JAMSHEDPUR_1.webp",
        "caption": "Jubilee Park, Jamshedpur"
      },
      {
        "img": "assets/images/cities/CITY_JAMSHEDPUR_2.webp",
        "caption": "Dimna Lake, Dalma Foothills"
      }
    ]
  },
  {
    "id": "CITY_KANPUR",
    "name": "Kanpur",
    "stateId": "UP",
    "state": "Uttar Pradesh",
    "region": "Northern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Manchester of North India • Leather Hub",
    "river": "Ganga River",
    "metroPop": "3.4M+ Metro",
    "corridorTag": "UP Defence Corridor • IIT Kanpur",
    "fact": "Major industrial city on the southern bank of the Ganga, historically famous for textiles, leather tanneries, and ordnance factories. Hosts IIT Kanpur, National Sugar Institute, and a major node of the UP Defence Industrial Corridor.",
    "upscNote": "Ganga tannery effluent control (CETPs at Jajmau) is a flagship component of the Namami Gange mission — frequently cited in Environment & Water Governance answers.",
    "coords": [
      80.332,
      26.45
    ],
    "localImg": "assets/images/cities/CITY_KANPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_KANPUR_1.webp",
        "caption": "JK Temple, Kanpur"
      },
      {
        "img": "assets/images/cities/CITY_KANPUR_2.webp",
        "caption": "Bithoor Ghat on Ganga"
      }
    ]
  },
  {
    "id": "CITY_LUDHIANA",
    "name": "Ludhiana",
    "stateId": "PB",
    "state": "Punjab",
    "region": "Northern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Hosiery & Bicycle Capital of India",
    "river": "Sutlej River (south bank)",
    "metroPop": "2.0M+ Metro",
    "corridorTag": "EDFC Western Terminus • PAU Hub",
    "fact": "Largest industrial city of Punjab along the southern bank of the Sutlej, accounting for the lion's share of India's woollen hosiery, knitwear, sewing machines, and bicycles. Houses Punjab Agricultural University (PAU), cradle of India's Green Revolution.",
    "upscNote": "Nearby Sahnewal/Ludhiana marks the western terminus of the Eastern Dedicated Freight Corridor (EDFC — connecting Punjab to Dankuni, West Bengal). Rajpura–Patiala is Punjab's new Aug 2024 NICDC industrial node.",
    "coords": [
      75.852,
      30.909
    ],
    "localImg": "assets/images/cities/CITY_LUDHIANA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_LUDHIANA_1.webp",
        "caption": "Phillaur Fort near Sutlej"
      },
      {
        "img": "assets/images/cities/CITY_LUDHIANA_2.webp",
        "caption": "Punjab Agricultural University"
      }
    ]
  },
  {
    "id": "CITY_JODHPUR",
    "name": "Jodhpur",
    "stateId": "RJ",
    "state": "Rajasthan",
    "region": "Western",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Blue City • Sun City (Marwar)",
    "river": "Thar Margin (Luni basin)",
    "metroPop": "1.6M+ Metro",
    "corridorTag": "NICDC Jodhpur–Pali–Marwar IMC Hub",
    "fact": "Gateway to the Thar Desert founded by Rao Jodha in 1459 beneath the cliff-top Mehrangarh Fort. Houses the Rajasthan High Court (principal seat), IIT Jodhpur, AIIMS Jodhpur, and the Central Arid Zone Research Institute (CAZRI).",
    "upscNote": "Jodhpur–Pali–Marwar Industrial Area (1,578 acres) is one of the 12 new NICDC greenfield industrial smart cities approved in August 2024 along the DMIC corridor.",
    "coords": [
      73.02,
      26.28
    ],
    "localImg": "assets/images/cities/CITY_JODHPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_JODHPUR_1.webp",
        "caption": "Mehrangarh Fort & Blue City"
      },
      {
        "img": "assets/images/cities/CITY_JODHPUR_2.webp",
        "caption": "Umaid Bhawan Palace"
      }
    ]
  },
  {
    "id": "CITY_JABALPUR",
    "name": "Jabalpur",
    "stateId": "MP",
    "state": "Madhya Pradesh",
    "region": "Central",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#059669",
    "nickname": "Marble City • Sanskardhani of MP",
    "river": "Narmada River (Bhedaghat Gorge)",
    "metroPop": "1.6M+ Metro",
    "swachhTag": "SS 25-26 #2 Million-Plus (>10L)",
    "corridorTag": "Ordnance & MP High Court HQ",
    "fact": "Positioned on the Narmada rift valley near the dramatic white marble cliffs of Bhedaghat and Dhuandhar Falls. Hosts the Principal Seat of the Madhya Pradesh High Court, Gun Carriage Factory, Vehicle Factory, and West Central Railway HQ.",
    "upscNote": "MAJOR 2026 UPDATE: Jabalpur jumped to #2 in the Million-Plus (>10 lakh) Clean City category in Swachh Survekshan 2025–26 (behind Greater Visakhapatnam, ahead of Lucknow)! Lamheta Ghat near Jabalpur is India's first planned Geo-Park site.",
    "coords": [
      79.933,
      23.167
    ],
    "localImg": "assets/images/cities/CITY_JABALPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_JABALPUR_1.webp",
        "caption": "Bhedaghat Marble Rocks (Narmada)"
      },
      {
        "img": "assets/images/cities/CITY_JABALPUR_2.webp",
        "caption": "Dhuandhar Waterfalls"
      }
    ]
  },
  {
    "id": "CITY_PATNA",
    "name": "Patna",
    "stateId": "BR",
    "state": "Bihar",
    "region": "Eastern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Ancient Pataliputra • Magadha Capital",
    "river": "Ganga River (near Son confluence)",
    "metroPop": "2.6M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (BR)",
    "corridorTag": "AKIC Node • Takht Sri Patna Sahib",
    "fact": "Over 2,500-year-old capital of Bihar along the southern bank of the Ganga near the Son and Gandak confluences. Ancient Pataliputra served as imperial seat of the Mauryas and Guptas; home to Takht Sri Patna Sahib (birthplace of Guru Gobind Singh).",
    "upscNote": "Won Bihar's State First Swachh City award in Swachh Survekshan 2025–26! Site of the Third Buddhist Council (under Ashoka). Gaya (south Bihar) was approved as a new NICDC industrial node in Aug 2024.",
    "coords": [
      85.138,
      25.594
    ],
    "localImg": "assets/images/cities/CITY_PATNA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_PATNA_1.webp",
        "caption": "Golghar Granary, Patna"
      },
      {
        "img": "assets/images/cities/CITY_PATNA_2.webp",
        "caption": "Takht Sri Patna Sahib"
      }
    ]
  },
  {
    "id": "CITY_RANCHI",
    "name": "Ranchi",
    "stateId": "JH",
    "state": "Jharkhand",
    "region": "Eastern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "City of Waterfalls • Plateau Capital",
    "river": "Subarnarekha Plateau (Hundru Falls)",
    "metroPop": "1.6M+ Metro",
    "corridorTag": "HEC Heavy Engineering • Tropic Capital",
    "fact": "Situated ~650 m high on the Chota Nagpur Plateau, encircled by scenic waterfalls (Hundru, Dassam, Jonha). Houses Heavy Engineering Corporation (HEC), MECON, Central Institute of Psychiatry, and modern stadiums.",
    "upscNote": "UPSC Map Favourite: Ranchi is the closest major state capital to the Tropic of Cancer (23°30'N), which literally passes right through its northern outskirts (Ormanjhi–Kanke)!",
    "coords": [
      85.33,
      23.36
    ],
    "localImg": "assets/images/cities/CITY_RANCHI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_RANCHI_1.webp",
        "caption": "Hundru Falls (Subarnarekha)"
      },
      {
        "img": "assets/images/cities/CITY_RANCHI_2.webp",
        "caption": "Jagannath Temple, Ranchi"
      }
    ]
  },
  {
    "id": "CITY_BHUBANESWAR",
    "name": "Bhubaneswar",
    "stateId": "OD",
    "state": "Odisha",
    "region": "Eastern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Temple City of India • Kalinga Core",
    "river": "Mahanadi Delta edge (Daya/Kuakhai)",
    "metroPop": "1.3M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (OD)",
    "corridorTag": "Smart City Round 1 #1 Rank • Hockey Hub",
    "fact": "Designed post-independence by German architect Otto Königsberger around ancient Kalinga temples (Lingaraja, Mukteshwar, Rajarani) and rock-cut Jain caves of Udayagiri–Khandagiri. Topped Round 1 of India's Smart Cities Mission (2016).",
    "upscNote": "Won Odisha's State First Swachh City award in SS 2025–26. Forms Odisha's 'Golden Triangle' with Puri (cleanest coastal town 2025–26!) and Konark Sun Temple (UNESCO). Dhauli marks Ashoka's Kalinga War site.",
    "coords": [
      85.84,
      20.27
    ],
    "localImg": "assets/images/cities/CITY_BHUBANESWAR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_BHUBANESWAR_1.webp",
        "caption": "Lingaraja Temple (Kalinga)"
      },
      {
        "img": "assets/images/cities/CITY_BHUBANESWAR_2.webp",
        "caption": "Udayagiri & Khandagiri Caves"
      }
    ]
  },
  {
    "id": "CITY_RAIPUR",
    "name": "Raipur & Nava Raipur",
    "stateId": "CG",
    "state": "Chhattisgarh",
    "region": "Central",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Rice Bowl Capital • Planned Nava Raipur",
    "river": "Mahanadi Plains (Kharun River)",
    "metroPop": "1.8M+ Twin Hub",
    "corridorTag": "Greenfield Nava Raipur Atal Nagar",
    "fact": "Fast-growing commercial and steel/power hub in the fertile Mahanadi Plains ('Rice Bowl of India'). Paired with Nava Raipur Atal Nagar — a greenfield smart capital planned with wide green belts, smart utilities, and IIM/AIIMS campuses.",
    "upscNote": "One of India's three 21st-century greenfield capital projects (alongside Amaravati and Nava Raipur). Bilaspur (north in CG) ranked #2 Swachh River Front Town in SS 2025–26!",
    "coords": [
      81.631,
      21.244
    ],
    "localImg": "assets/images/cities/CITY_RAIPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_RAIPUR_1.webp",
        "caption": "Nava Raipur Cultural Grounds"
      },
      {
        "img": "assets/images/cities/CITY_RAIPUR_2.webp",
        "caption": "Vivekananda Sarovar, Raipur"
      }
    ]
  },
  {
    "id": "CITY_DURGAPUR",
    "name": "Durgapur",
    "stateId": "WB",
    "state": "West Bengal",
    "region": "Eastern",
    "category": "Industrial, Port & Economic Centers",
    "fillColor": "#0F766E",
    "nickname": "Ruhr of India • Steel & Corridor Hub",
    "river": "Damodar River (DVC Barrage)",
    "metroPop": "700K+ Metro",
    "corridorTag": "Budget 2026-27 East Coast Node • DVC",
    "fact": "Planned industrial metropolis in West Bengal's Paschim Bardhaman district built around the Damodar Valley Corporation (DVC) Durgapur Barrage, Durgapur Steel Plant (SAIL, UK collaboration, 2nd Five-Year Plan), and CSIR-CMERI.",
    "upscNote": "MAJOR 2026-27 BUDGET UPDATE: Union Budget 2026–27 announced a new East Coast Industrial Corridor with a flagship node at Durgapur — linking eastern mineral/steel belts toward eastern ports!",
    "coords": [
      87.317,
      23.55
    ],
    "localImg": "assets/images/cities/CITY_DURGAPUR_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_DURGAPUR_1.webp",
        "caption": "Durgapur Barrage on Damodar"
      },
      {
        "img": "assets/images/cities/CITY_DURGAPUR_2.webp",
        "caption": "Durgapur Steel Plant"
      }
    ]
  },
  {
    "id": "CITY_GUWAHATI",
    "name": "Guwahati",
    "stateId": "AS",
    "state": "Assam",
    "region": "North-East",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Gateway to North-East India",
    "river": "Brahmaputra River",
    "metroPop": "1.3M+ Metro",
    "swachhTag": "SS 25-26 State First Swachh (AS)",
    "corridorTag": "Act East Hub • AIIMS / IIT Guwahati",
    "fact": "Largest city in North-East India stretching along the Brahmaputra Valley between Nilachal Hill (Kamakhya Shakti Peeth) and Umananda Island (smallest inhabited river island). Vital road, rail, and air nexus serving all Seven Sisters.",
    "upscNote": "Won Assam's State First Swachh City award in Swachh Survekshan 2025–26! Saraighat Bridge honors Ahom general Lachit Borphukan's 1671 naval victory over the Mughals. Note: Dispur (inside Guwahati) is Assam's capital.",
    "coords": [
      91.746,
      26.172
    ],
    "localImg": "assets/images/cities/CITY_GUWAHATI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_GUWAHATI_1.webp",
        "caption": "Kamakhya Temple, Nilachal Hill"
      },
      {
        "img": "assets/images/cities/CITY_GUWAHATI_2.webp",
        "caption": "Saraighat Bridge, Brahmaputra"
      }
    ]
  },
  {
    "id": "CITY_SHILLONG",
    "name": "Shillong",
    "stateId": "ML",
    "state": "Meghalaya",
    "region": "North-East",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Scotland of the East • Rock Capital",
    "river": "Khasi Hills (Umiam / Barapani)",
    "metroPop": "400K+ Metro",
    "corridorTag": "Smart City Round 100 • NE Council HQ",
    "fact": "Elevated hill capital (~1,525 m) perched on the Shillong (Meghalaya) Plateau — an ancient detached Precambrian outlier of the Peninsular Block. Hosts the North Eastern Council (NEC) HQ and lies just north of Cherrapunji and Mawsynram (wettest places on Earth).",
    "upscNote": "Shillong was the 100th city inducted into India's Smart Cities Mission (2018). The Garo–Khasi–Jaintia funnel captures Bay of Bengal monsoon winds creating extreme orographic rainfall south of Shillong.",
    "coords": [
      91.894,
      25.582
    ],
    "localImg": "assets/images/cities/CITY_SHILLONG_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_SHILLONG_1.webp",
        "caption": "Umiam Lake (Barapani)"
      },
      {
        "img": "assets/images/cities/CITY_SHILLONG_2.webp",
        "caption": "Elephant Falls, Shillong"
      }
    ]
  },
  {
    "id": "CITY_GANGTOK",
    "name": "Gangtok",
    "stateId": "SK",
    "state": "Sikkim",
    "region": "North-East",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Organic Capital • Eastern Himalaya",
    "river": "Teesta Basin (Eastern Himalaya)",
    "metroPop": "120K+ Capital",
    "corridorTag": "Nathu La Trade Gateway • Pakyong",
    "fact": "Perched on a steep ridge in the Eastern Himalayas at ~1,650 m overlooking Kangchenjunga (8,586 m), India's highest undisputed peak in a state. Gateway to Tsomgo Lake, Rumtek Monastery, and the historic Nathu La trade pass with Tibet.",
    "upscNote": "Sikkim became India's first 100% Organic State (2016) and houses India's only Mixed UNESCO World Heritage Site — Khangchendzonga National Park (also a Biosphere Reserve).",
    "coords": [
      88.62,
      27.33
    ],
    "localImg": "assets/images/cities/CITY_GANGTOK_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_GANGTOK_1.webp",
        "caption": "Rumtek Monastery, Gangtok"
      },
      {
        "img": "assets/images/cities/CITY_GANGTOK_2.webp",
        "caption": "Tsomgo (Changu) Glacial Lake"
      }
    ]
  },
  {
    "id": "CITY_SHIMLA",
    "name": "Shimla",
    "stateId": "HP",
    "state": "Himachal Pradesh",
    "region": "Northern",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Queen of Hills • Former Summer Capital",
    "river": "Sutlej–Yamuna Water Divide",
    "metroPop": "220K+ Metro",
    "unescoTag": "Kalka–Shimla Mountain Railway WHS",
    "corridorTag": "Indian Institute of Advanced Study",
    "fact": "Built along seven forested Himalayan spurs at ~2,200 m elevation, Shimla served as British India's summer capital from 1864 to 1947. Houses the iconic Viceregal Lodge (now Indian Institute of Advanced Study) and the historic Kalka–Shimla narrow-gauge railway.",
    "upscNote": "The Kalka–Shimla Railway (96 km, 102+ tunnels) is part of the UNESCO 'Mountain Railways of India' World Heritage Site (inscribed 2008). Shimla lies near the drainage divide between the Indus (Sutlej) and Ganga (Yamuna) basins.",
    "coords": [
      77.172,
      31.103
    ],
    "localImg": "assets/images/cities/CITY_SHIMLA_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_SHIMLA_1.webp",
        "caption": "The Ridge & Christ Church"
      },
      {
        "img": "assets/images/cities/CITY_SHIMLA_2.webp",
        "caption": "Viceregal Lodge (IIAS Shimla)"
      }
    ]
  },
  {
    "id": "CITY_DEHRADUN",
    "name": "Dehradun",
    "stateId": "UK",
    "state": "Uttarakhand",
    "region": "Northern",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Doon Valley • School & Research Capital",
    "river": "Song & Asan (Ganga–Yamuna Doon)",
    "metroPop": "1.0M+ Metro",
    "corridorTag": "FRI, IMA, WII, IIRS & ONGC HQ",
    "fact": "Longitudinal structural valley ('dun') nestled between the Lesser Himalaya (Mussoorie) and the Shivalik Range. Hosts premier national institutions: Forest Research Institute (FRI), Wildlife Institute of India (WII), Indian Military Academy (IMA), ONGC HQ, and Survey of India HQ.",
    "upscNote": "Survey of India (headquartered in Dehradun, founded 1767) is India's oldest scientific department! Dehradun exemplifies a classic 'Dun' valley formed by tectonic folding of the Shivaliks.",
    "coords": [
      78.029,
      30.345
    ],
    "localImg": "assets/images/cities/CITY_DEHRADUN_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_DEHRADUN_1.webp",
        "caption": "Forest Research Institute (FRI)"
      },
      {
        "img": "assets/images/cities/CITY_DEHRADUN_2.webp",
        "caption": "Guchhupani, Doon Valley"
      }
    ]
  },
  {
    "id": "CITY_LEH",
    "name": "Leh",
    "stateId": "LA",
    "state": "Ladakh",
    "region": "Northern",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Trans-Himalayan Capital • Little Tibet",
    "river": "Indus River (right bank, ~3,500 m)",
    "metroPop": "40K+ Strategic Capital",
    "corridorTag": "Zoji La / Atal Tunnel • Carbon-Neutral Goal",
    "fact": "High-altitude cold-desert capital of the UT of Ladakh perched above the Indus Valley at ~3,500 m, receiving <10 cm annual rainfall in the rain shadow of the Great Himalaya. Connected to the plains via Khardung La, Chang La, and the all-weather Atal Tunnel (Rohtang).",
    "upscNote": "Ladakh (Leh & Kargil) hosts India's first Dark Sky Reserve (Hanle, ~4,500 m), Puga geothermal energy project, and high-altitude solar ambitions toward India's first carbon-neutral region.",
    "coords": [
      77.577,
      34.153
    ],
    "localImg": "assets/images/cities/CITY_LEH_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_LEH_1.webp",
        "caption": "Leh Palace, Ladakh"
      },
      {
        "img": "assets/images/cities/CITY_LEH_2.webp",
        "caption": "Shanti Stupa overlooking Indus"
      }
    ]
  },
  {
    "id": "CITY_SRI_VIJAYA_PURAM",
    "name": "Sri Vijaya Puram",
    "stateId": "AN",
    "state": "Andaman & Nicobar Islands",
    "region": "Islands",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#0E7490",
    "nickname": "Renamed Port Blair (Sep 2024)",
    "river": "Andaman Sea (South Andaman Island)",
    "metroPop": "140K+ UT Capital",
    "corridorTag": "Tri-Service ANC HQ • Cellular Jail",
    "fact": "Capital of the Andaman & Nicobar Islands located on South Andaman Island, officially renamed from Port Blair to Sri Vijaya Puram in September 2024. Houses the Cellular Jail National Memorial ('Kala Pani') and India's only operational Tri-Service Theatre Command (Andaman & Nicobar Command).",
    "upscNote": "VERIFIED 2026 BASELINE: Officially renamed Sri Vijaya Puram (after the Chola maritime campaign against the Srivijaya empire). Strategically monitors the Six Degree & Ten Degree Channels and the Malacca Strait approach.",
    "coords": [
      92.7265,
      11.6234
    ],
    "localImg": "assets/images/cities/CITY_SRI_VIJAYA_PURAM_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_SRI_VIJAYA_PURAM_1.webp",
        "caption": "Cellular Jail (National Memorial)"
      },
      {
        "img": "assets/images/cities/CITY_SRI_VIJAYA_PURAM_2.webp",
        "caption": "Netaji Subhas Chandra Bose Island"
      }
    ]
  },
  {
    "id": "CITY_PANAJI",
    "name": "Panaji",
    "stateId": "GA",
    "state": "Goa",
    "region": "Western",
    "category": "Himalayan, North-East & Island Gateways",
    "fillColor": "#059669",
    "nickname": "Mandovi Capital • Fontainhas Heritage",
    "river": "Mandovi River Estuary (Arabian Sea)",
    "metroPop": "120K+ Capital",
    "swachhTag": "SS 25-26 #3 (20K-50K)",
    "unescoTag": "Churches of Old Goa WHS (Nearby)",
    "corridorTag": "Smart City • Tourism & Marine Hub",
    "fact": "Compact coastal capital of Goa along the southern bank of the Mandovi River featuring colorful Latin Quarter lanes (Fontainhas) and close proximity to the UNESCO-listed Churches & Convents of Old Goa (Basilica of Bom Jesus) and NIO (CSIR oceanography lab).",
    "upscNote": "Placed #3 nationally in the 20,000–50,000 population category in Swachh Survekshan 2025–26 (behind Vita and Aska)! The Mandovi–Zuari twin estuaries anchor Goa's ecological and port lifeline (Mormugao).",
    "coords": [
      73.828,
      15.499
    ],
    "localImg": "assets/images/cities/CITY_PANAJI_1.webp",
    "gallery": [
      {
        "img": "assets/images/cities/CITY_PANAJI_1.webp",
        "caption": "Immaculate Conception Church"
      },
      {
        "img": "assets/images/cities/CITY_PANAJI_2.webp",
        "caption": "Basilica of Bom Jesus (UNESCO)"
      }
    ]
  }
];

const CITIES_PRELIMS_QS = [
  {
    "id": "CITY_Q1",
    "stateId": "MH",
    "question": "Which city emerged as India's #1 Cleanest City in the National Clean City category at the 10th edition of Swachh Survekshan Awards (2025–26, presented Nov 2026)?",
    "options": [
      "Navi Mumbai",
      "Indore",
      "Ahmedabad",
      "Mysuru"
    ],
    "answer": "Navi Mumbai",
    "explanation": "Navi Mumbai topped the National Clean City category in Swachh Survekshan 2025–26, followed by Surat (#2) and Vijayawada (#3). Indore moved to the Super Swachh League (2024–25) and finished #2 in Swachh Shehar Jodi."
  },
  {
    "id": "CITY_Q2",
    "stateId": "UP",
    "question": "Which Indian city was newly inducted into the UNESCO Creative Cities Network (UCCN) as a 'City of Gastronomy' in October 2025, taking India's tally to 9?",
    "options": [
      "Jaipur",
      "Lucknow",
      "Indore",
      "Kolkata"
    ],
    "answer": "Lucknow",
    "explanation": "Lucknow was designated a UNESCO Creative City of Gastronomy on 31 October 2025 — joining Hyderabad (Gastronomy, 2019) and becoming India's 9th UCCN city."
  },
  {
    "id": "CITY_Q3",
    "stateId": "GJ",
    "question": "Which pair of Indian cities holds the status of 'UNESCO World Heritage City' (inscribed as historic urban ensembles)?",
    "options": [
      "Varanasi & Madurai",
      "Ahmedabad & Jaipur",
      "Mysuru & Udaipur",
      "Agra & Gwalior"
    ],
    "answer": "Ahmedabad & Jaipur",
    "explanation": "Only two Indian cities are inscribed as UNESCO World Heritage Cities: Historic City of Ahmadabad (2017) and Jaipur City, Rajasthan (2019)."
  },
  {
    "id": "CITY_Q4",
    "stateId": "UP",
    "question": "Which archaeological site located on the outskirts of Varanasi became India's 45th UNESCO World Heritage Site on 25 July 2026?",
    "options": [
      "Kushinagar Mahaparinirvana Stupa",
      "Ancient Buddhist Site of Sarnath",
      "Vaishali Relic Stupa",
      "Lothal Dockyard"
    ],
    "answer": "Ancient Buddhist Site of Sarnath",
    "explanation": "The Ancient Buddhist Site of Sarnath (where Buddha gave his first sermon) was inscribed as India's 45th UNESCO World Heritage Site on 25 July 2026."
  },
  {
    "id": "CITY_Q5",
    "stateId": "AP",
    "question": "Which city topped the Million-Plus (>10 lakh) Clean City category in Swachh Survekshan 2025–26?",
    "options": [
      "Jabalpur",
      "Lucknow",
      "Greater Visakhapatnam",
      "Pune"
    ],
    "answer": "Greater Visakhapatnam",
    "explanation": "Greater Visakhapatnam Municipal Corporation ranked #1 among cities with over 1 million residents in Swachh Survekshan 2025–26, followed by Jabalpur (#2) and Lucknow (#3)."
  },
  {
    "id": "CITY_Q6",
    "stateId": "KL",
    "question": "Which city became India's FIRST UNESCO Creative City of Literature (in 2023)?",
    "options": [
      "Kolkata",
      "Kozhikode",
      "Pune",
      "Thiruvananthapuram"
    ],
    "answer": "Kozhikode",
    "explanation": "Kozhikode (Kerala) was designated India's first UNESCO Creative City of Literature in October 2023, alongside Gwalior (Music)."
  },
  {
    "id": "CITY_Q7",
    "stateId": "WB",
    "question": "Which of the following cities is NOT among the 12 new greenfield industrial smart cities approved under NICDP in August 2024?",
    "options": [
      "Dighi Port (Maharashtra)",
      "Zaheerabad (Telangana)",
      "Orvakal (Andhra Pradesh)",
      "Durgapur (West Bengal)"
    ],
    "answer": "Durgapur (West Bengal)",
    "explanation": "Durgapur was announced in Union Budget 2026–27 as a node of a new East Coast Industrial Corridor. The 12 Aug 2024 NICDP approvals were Khurpia, Rajpura–Patiala, Dighi Port, Palakkad, Jodhpur–Pali–Marwar, Hisar, Agra, Prayagraj, Gaya, Orvakal, Kopparthy, and Zaheerabad."
  },
  {
    "id": "CITY_Q8",
    "stateId": "GJ",
    "question": "Which pair won #1 in the newly introduced 'Swachh Shehar Jodi' (mentor–mentee city) award in Swachh Survekshan 2025–26?",
    "options": [
      "Indore & Depalpur",
      "Ahmedabad & Sanand",
      "Tirupati & Kuppam",
      "Surat & Navsari"
    ],
    "answer": "Ahmedabad & Sanand",
    "explanation": "Ahmedabad paired with Sanand topped the inaugural Swachh Shehar Jodi category in SS 2025–26, ahead of Indore–Depalpur (#2) and Tirupati–Kuppam (#3)."
  },
  {
    "id": "CITY_Q9",
    "stateId": "AN",
    "question": "Port Blair, capital of the Andaman & Nicobar Islands, was officially renamed in September 2024 as:",
    "options": [
      "Swaraj Dweep",
      "Shaheed Nagar",
      "Sri Vijaya Puram",
      "Kalinga Puram"
    ],
    "answer": "Sri Vijaya Puram",
    "explanation": "Port Blair was officially renamed Sri Vijaya Puram in September 2024, evoking the maritime heritage of the Chola Empire's naval expedition to Srivijaya."
  },
  {
    "id": "CITY_Q10",
    "stateId": "UP",
    "question": "Consider the following city–river pairs:\n1. Lucknow — Gomti\n2. Hyderabad — Musi\n3. Surat — Sabarmati\n4. Ujjain — Shipra\nWhich of the pairs above are correctly matched?",
    "options": [
      "1, 2 and 4 only",
      "1 and 3 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4"
    ],
    "answer": "1, 2 and 4 only",
    "explanation": "Surat sits on the Tapi (Tapti) estuary — NOT the Sabarmati (which flows through Ahmedabad and Gandhinagar). Lucknow (Gomti), Hyderabad (Musi), and Ujjain (Shipra) are correct."
  },
  {
    "id": "CITY_Q11",
    "stateId": "MP",
    "question": "Which pair of Indian cities became the first in India to earn international Ramsar 'Wetland City Accreditation' in January 2025?",
    "options": [
      "Bhopal & Kolkata",
      "Indore & Udaipur",
      "Srinagar & Kochi",
      "Chandigarh & Guwahati"
    ],
    "answer": "Indore & Udaipur",
    "explanation": "Indore (Madhya Pradesh) and Udaipur (Rajasthan) became India's first two Ramsar-accredited Wetland Cities in January 2025."
  },
  {
    "id": "CITY_Q12",
    "stateId": "UP",
    "question": "Arrange the following major cities strictly from NORTH to SOUTH:",
    "options": [
      "Lucknow — Bhopal — Hyderabad — Madurai",
      "Bhopal — Lucknow — Hyderabad — Madurai",
      "Lucknow — Hyderabad — Bhopal — Madurai",
      "Lucknow — Bhopal — Madurai — Hyderabad"
    ],
    "answer": "Lucknow — Bhopal — Hyderabad — Madurai",
    "explanation": "Approximate latitudes: Lucknow (26.8°N) ➔ Bhopal (23.3°N) ➔ Hyderabad (17.4°N) ➔ Madurai (9.9°N)."
  },
  {
    "id": "CITY_Q13",
    "stateId": "HR",
    "question": "Which city hosts the global headquarters of the International Solar Alliance (ISA)?",
    "options": [
      "New Delhi",
      "Gandhinagar",
      "Gurugram",
      "Bengaluru"
    ],
    "answer": "Gurugram",
    "explanation": "The International Solar Alliance (ISA), co-launched by India and France at COP21 (2015), is headquartered at NISE in Gurugram, Haryana."
  },
  {
    "id": "CITY_Q14",
    "stateId": "JH",
    "question": "Which city lies closest to the Tropic of Cancer (23°30'N)?",
    "options": [
      "Ranchi",
      "Jaipur",
      "Hyderabad",
      "Lucknow"
    ],
    "answer": "Ranchi",
    "explanation": "Ranchi (23.34°N, Jharkhand) lies virtually on the Tropic of Cancer (just south of Ormanjhi/Kanke). Bhopal (23.26°N) and Gandhinagar (23.22°N) are also close, while Jaipur, Lucknow, and Hyderabad are far from it."
  },
  {
    "id": "CITY_Q15",
    "stateId": "TN",
    "question": "Which city is located on the eastern side of the Palghat Gap and is known as the 'Manchester of South India'?",
    "options": [
      "Madurai",
      "Coimbatore",
      "Tiruchirappalli",
      "Salem"
    ],
    "answer": "Coimbatore",
    "explanation": "Coimbatore lies east of the Palghat Gap between the Nilgiri and Anaimalai hills, renowned for cotton textiles, precision engineering, and pumps."
  },
  {
    "id": "CITY_Q16",
    "stateId": "MH",
    "question": "Why does Pune receive drastically less annual rainfall (~70 cm) than Mumbai (~240 cm) despite being only ~150 km inland?",
    "options": [
      "Pune lies outside the Tropic of Cancer",
      "Pune lies in the leeward rain-shadow of the Western Ghats",
      "Pune is shielded by the Aravalli Range",
      "Cold ocean currents cool Pune's air"
    ],
    "answer": "Pune lies in the leeward rain-shadow of the Western Ghats",
    "explanation": "SW monsoon winds rise and shed intense orographic rain along the windward Konkan/Mumbai side of the Sahyadris, descending dry and warm onto Pune on the leeward Deccan Plateau."
  }
];
