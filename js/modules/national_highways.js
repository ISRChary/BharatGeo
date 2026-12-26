// =========================================================================
// NATIONAL HIGHWAYS & EXPRESSWAYS OF INDIA (30 OFFICIAL ENTRIES — 2026)
// 5 Core Trunk (GQ/NS-EW) • 12 Inter-State • 9 Strategic/NE/Island • 4 Expressways
// Line Grammar: BOLD SOLID = Core Trunk | SOLID = Arterial | DASH-DOT = Strategic | LONG-DASH = Expressway
// Total India NH Network: ~1,46,195–1,46,560 km (599 NHs, ~2% roads, ~40% traffic)
// Sources: MoRTH Annual Report 2024–25, NHAI, PIB PRID=2209837/2272639 & Gazette 2010
// =========================================================================

const NATIONAL_HIGHWAYS_DATA = [
  {
    "id": "NH_44",
    "code": "NH-44",
    "name": "NH-44 (Srinagar–Kanyakumari • North–South Spine)",
    "stateId": "JK",
    "state": "11 States & 2 UTs (JK, HP, PB, HR, DL, UP, RJ, MP, MH, TS, AP, KA, TN)",
    "region": "Pan-India",
    "category": "Core Trunk / GQ & NS-EW",
    "oldNumber": "Old NH-1A, 1, 2, 3, 75, 26 & 7",
    "lengthKm": 4112,
    "status": "Operational (Longest NH in India)",
    "year": "2010",
    "coords": [
      79.09,
      21.15
    ],
    "fillColor": "#DC2626",
    "routePaths": [
      {
        "name": "NH-44 (Srinagar → Kanniyakumari)",
        "color": "#DC2626",
        "width": 3.2,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            74.797,
            34.084
          ],
          [
            74.925,
            33.871
          ],
          [
            75.154,
            33.731
          ],
          [
            75.195,
            33.322
          ],
          [
            75.136,
            32.927
          ],
          [
            74.857,
            32.727
          ],
          [
            75.115,
            32.553
          ],
          [
            75.518,
            32.387
          ],
          [
            75.651,
            32.273
          ],
          [
            75.694,
            32.165
          ],
          [
            75.62,
            31.95
          ],
          [
            75.576,
            31.326
          ],
          [
            75.857,
            30.901
          ],
          [
            76.389,
            30.643
          ],
          [
            76.597,
            30.483
          ],
          [
            76.777,
            30.378
          ],
          [
            76.878,
            29.969
          ],
          [
            76.99,
            29.686
          ],
          [
            76.963,
            29.391
          ],
          [
            77.015,
            28.993
          ],
          [
            77.209,
            28.614
          ],
          [
            77.318,
            28.409
          ],
          [
            77.326,
            28.145
          ],
          [
            77.674,
            27.492
          ],
          [
            78.008,
            27.177
          ],
          [
            77.893,
            26.703
          ],
          [
            77.997,
            26.494
          ],
          [
            78.183,
            26.218
          ],
          [
            78.461,
            25.67
          ],
          [
            78.568,
            25.448
          ],
          [
            78.414,
            24.691
          ],
          [
            78.738,
            23.839
          ],
          [
            79.193,
            22.948
          ],
          [
            79.61,
            22.596
          ],
          [
            79.538,
            22.087
          ],
          [
            79.088,
            21.146
          ],
          [
            78.842,
            20.556
          ],
          [
            78.569,
            20.025
          ],
          [
            78.532,
            19.664
          ],
          [
            78.344,
            19.097
          ],
          [
            78.094,
            18.672
          ],
          [
            78.342,
            18.316
          ],
          [
            78.465,
            17.625
          ],
          [
            78.487,
            17.385
          ],
          [
            78.202,
            17.072
          ],
          [
            78.144,
            16.774
          ],
          [
            78.062,
            16.36
          ],
          [
            77.893,
            15.963
          ],
          [
            78.037,
            15.828
          ],
          [
            77.638,
            15.109
          ],
          [
            77.601,
            14.682
          ],
          [
            77.596,
            13.835
          ],
          [
            77.728,
            13.435
          ],
          [
            77.71,
            13.249
          ],
          [
            77.595,
            12.972
          ],
          [
            77.825,
            12.741
          ],
          [
            78.214,
            12.519
          ],
          [
            78.158,
            12.121
          ],
          [
            78.146,
            11.664
          ],
          [
            78.167,
            11.219
          ],
          [
            78.077,
            10.96
          ],
          [
            77.98,
            10.367
          ],
          [
            78.12,
            9.925
          ],
          [
            77.958,
            9.587
          ],
          [
            77.87,
            9.17
          ],
          [
            77.757,
            8.714
          ],
          [
            77.538,
            8.088
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.797,
        34.084,
        "Srinagar (J&K)"
      ],
      [
        74.925,
        33.871,
        "Pulwama"
      ],
      [
        75.154,
        33.731,
        "Anantnag"
      ],
      [
        75.195,
        33.322,
        "Ramban (Banihal/Qazigund)"
      ],
      [
        75.136,
        32.927,
        "Udhampur (Chenani-Nashri)"
      ],
      [
        74.857,
        32.727,
        "Jammu"
      ],
      [
        75.115,
        32.553,
        "Samba"
      ],
      [
        75.518,
        32.387,
        "Kathua"
      ],
      [
        75.651,
        32.273,
        "Pathankot (PB)"
      ],
      [
        75.694,
        32.165,
        "Indora Edge (HP, 11 km)"
      ],
      [
        75.62,
        31.95,
        "Mukerian–Hoshiarpur (PB)"
      ],
      [
        75.576,
        31.326,
        "Jalandhar (PB)"
      ],
      [
        75.857,
        30.901,
        "Ludhiana (PB)"
      ],
      [
        76.389,
        30.643,
        "Fatehgarh Sahib (PB)"
      ],
      [
        76.597,
        30.483,
        "Rajpura–Patiala (PB)"
      ],
      [
        76.777,
        30.378,
        "Ambala (HR)"
      ],
      [
        76.878,
        29.969,
        "Kurukshetra (HR)"
      ],
      [
        76.99,
        29.686,
        "Karnal (HR)"
      ],
      [
        76.963,
        29.391,
        "Panipat (HR)"
      ],
      [
        77.015,
        28.993,
        "Sonipat (HR)"
      ],
      [
        77.209,
        28.614,
        "Delhi"
      ],
      [
        77.318,
        28.409,
        "Faridabad (HR)"
      ],
      [
        77.326,
        28.145,
        "Palwal (HR)"
      ],
      [
        77.674,
        27.492,
        "Mathura (UP)"
      ],
      [
        78.008,
        27.177,
        "Agra (UP)"
      ],
      [
        77.893,
        26.703,
        "Dholpur (RJ, 28 km)"
      ],
      [
        77.997,
        26.494,
        "Morena (MP)"
      ],
      [
        78.183,
        26.218,
        "Gwalior (MP)"
      ],
      [
        78.461,
        25.67,
        "Datia (MP)"
      ],
      [
        78.568,
        25.448,
        "Jhansi (UP)"
      ],
      [
        78.414,
        24.691,
        "Lalitpur (UP)"
      ],
      [
        78.738,
        23.839,
        "Sagar (MP)"
      ],
      [
        79.193,
        22.948,
        "Narsinghpur (MP)"
      ],
      [
        79.61,
        22.596,
        "Lakhnadon–Seoni (MP)"
      ],
      [
        79.538,
        22.087,
        "Seoni (MP)"
      ],
      [
        79.088,
        21.146,
        "Nagpur (MH)"
      ],
      [
        78.842,
        20.556,
        "Hinganghat–Wardha (MH)"
      ],
      [
        78.569,
        20.025,
        "Pandharkawada–Yavatmal (MH)"
      ],
      [
        78.532,
        19.664,
        "Adilabad (TS)"
      ],
      [
        78.344,
        19.097,
        "Nirmal (TS)"
      ],
      [
        78.094,
        18.672,
        "Nizamabad (TS)"
      ],
      [
        78.342,
        18.316,
        "Kamareddy (TS)"
      ],
      [
        78.465,
        17.625,
        "Medchal–Malkajgiri (TS)"
      ],
      [
        78.487,
        17.385,
        "Hyderabad (TS)"
      ],
      [
        78.202,
        17.072,
        "Shadnagar–Rangareddy (TS)"
      ],
      [
        78.144,
        16.774,
        "Jadcherla–Mahabubnagar (TS)"
      ],
      [
        78.062,
        16.36,
        "Wanaparthy (TS)"
      ],
      [
        77.893,
        15.963,
        "Alampur–Jogulamba Gadwal (TS)"
      ],
      [
        78.037,
        15.828,
        "Kurnool (AP)"
      ],
      [
        77.638,
        15.109,
        "Gooty–Anantapur (AP)"
      ],
      [
        77.601,
        14.682,
        "Anantapur (AP)"
      ],
      [
        77.596,
        13.835,
        "Penukonda–Sri Sathya Sai (AP)"
      ],
      [
        77.728,
        13.435,
        "Chikkaballapur (KA)"
      ],
      [
        77.71,
        13.249,
        "Devanahalli–Bengaluru Rural (KA)"
      ],
      [
        77.595,
        12.972,
        "Bengaluru Urban (KA)"
      ],
      [
        77.825,
        12.741,
        "Hosur–Krishnagiri (TN)"
      ],
      [
        78.214,
        12.519,
        "Krishnagiri (TN)"
      ],
      [
        78.158,
        12.121,
        "Dharmapuri (TN)"
      ],
      [
        78.146,
        11.664,
        "Salem (TN)"
      ],
      [
        78.167,
        11.219,
        "Namakkal (TN)"
      ],
      [
        78.077,
        10.96,
        "Karur (TN)"
      ],
      [
        77.98,
        10.367,
        "Dindigul (TN)"
      ],
      [
        78.12,
        9.925,
        "Madurai (TN)"
      ],
      [
        77.958,
        9.587,
        "Virudhunagar (TN)"
      ],
      [
        77.87,
        9.17,
        "Kovilpatti–Thoothukudi (TN)"
      ],
      [
        77.757,
        8.714,
        "Tirunelveli (TN)"
      ],
      [
        77.538,
        8.088,
        "Kanniyakumari (TN)"
      ]
    ],
    "districts": [
      "Srinagar",
      "Pulwama",
      "Anantnag",
      "Ramban",
      "Udhampur",
      "Jammu",
      "Samba",
      "Kathua",
      "Pathankot",
      "Kangra (Indora edge, HP)",
      "Hoshiarpur",
      "Jalandhar",
      "Ludhiana",
      "Fatehgarh Sahib",
      "Patiala",
      "Ambala",
      "Kurukshetra",
      "Karnal",
      "Panipat",
      "Sonipat",
      "Delhi",
      "Faridabad",
      "Palwal",
      "Mathura",
      "Agra",
      "Dholpur (RJ)",
      "Morena",
      "Gwalior",
      "Datia",
      "Jhansi",
      "Lalitpur",
      "Sagar",
      "Narsinghpur",
      "Seoni",
      "Nagpur",
      "Wardha",
      "Yavatmal",
      "Adilabad",
      "Nirmal",
      "Nizamabad",
      "Kamareddy",
      "Medchal–Malkajgiri",
      "Hyderabad",
      "Rangareddy",
      "Mahabubnagar",
      "Wanaparthy",
      "Jogulamba Gadwal",
      "Kurnool",
      "Anantapur",
      "Sri Sathya Sai",
      "Chikkaballapur",
      "Bengaluru Rural",
      "Bengaluru Urban",
      "Krishnagiri",
      "Dharmapuri",
      "Salem",
      "Namakkal",
      "Karur",
      "Dindigul",
      "Madurai",
      "Virudhunagar",
      "Thoothukudi",
      "Tirunelveli",
      "Kanniyakumari"
    ],
    "localImg": "assets/images/national_highways/NH_44.webp",
    "fact": "India's longest National Highway forming the North–South Corridor (NHDP) across 11 States & 2 UTs, created in 2010 by merging 7 old highways (NH-1A, 1, 2, 3, 75, 26 & 7). Traverses Dr. Syama Prasad Mookerjee (Chenani–Nashri) & Qazigund–Banihal tunnels in J&K and crosses the Tungabhadra, Krishna, Godavari & Penganga rivers.",
    "upscNote": "Length nuance: 3,745 km in older NHDP NS–EW tables; ~4,112–4,113 km on MoRTH's full renumbered NH-44 alignment. Also crosses brief stretches of HP (~11 km) & RJ (~28 km, Dholpur)!"
  },
  {
    "id": "NH_27",
    "code": "NH-27",
    "name": "NH-27 (Porbandar–Silchar • East–West Spine)",
    "stateId": "GJ",
    "state": "7 States (GJ, RJ, MP, UP, BR, WB, AS)",
    "region": "Pan-India",
    "category": "Core Trunk / GQ & NS-EW",
    "oldNumber": "Old NH-8B, 14, 76, 25, 28, 57, 31C, 31, 36 & 54",
    "lengthKm": 3507,
    "status": "Operational (2nd Longest NH)",
    "year": "2010",
    "coords": [
      80.95,
      26.85
    ],
    "fillColor": "#EA580C",
    "routePaths": [
      {
        "name": "NH-27 (Porbandar → Silchar–Cachar)",
        "color": "#EA580C",
        "width": 3.2,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            69.629,
            21.642
          ],
          [
            70.797,
            22.304
          ],
          [
            70.837,
            22.817
          ],
          [
            70.351,
            23.307
          ],
          [
            71.609,
            23.835
          ],
          [
            72.438,
            24.172
          ],
          [
            72.785,
            24.477
          ],
          [
            73.713,
            24.585
          ],
          [
            74.63,
            24.889
          ],
          [
            75.865,
            25.214
          ],
          [
            76.513,
            25.101
          ],
          [
            77.661,
            25.432
          ],
          [
            78.568,
            25.448
          ],
          [
            79.453,
            25.991
          ],
          [
            80.332,
            26.45
          ],
          [
            80.488,
            26.539
          ],
          [
            80.946,
            26.847
          ],
          [
            81.196,
            26.927
          ],
          [
            82.199,
            26.792
          ],
          [
            82.761,
            26.814
          ],
          [
            83.069,
            26.774
          ],
          [
            83.373,
            26.761
          ],
          [
            83.914,
            26.74
          ],
          [
            84.442,
            26.469
          ],
          [
            84.916,
            26.649
          ],
          [
            85.391,
            26.121
          ],
          [
            85.892,
            26.154
          ],
          [
            86.605,
            26.123
          ],
          [
            87.46,
            26.129
          ],
          [
            87.475,
            25.777
          ],
          [
            87.848,
            25.869
          ],
          [
            87.943,
            26.098
          ],
          [
            88.192,
            26.265
          ],
          [
            88.395,
            26.727
          ],
          [
            88.72,
            26.543
          ],
          [
            89.527,
            26.489
          ],
          [
            90.558,
            26.476
          ],
          [
            91.441,
            26.446
          ],
          [
            91.736,
            26.145
          ],
          [
            92.684,
            26.348
          ],
          [
            92.849,
            26.004
          ],
          [
            93.021,
            25.166
          ],
          [
            92.779,
            24.833
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        69.629,
        21.642,
        "Porbandar (GJ)"
      ],
      [
        70.797,
        22.304,
        "Rajkot (GJ)"
      ],
      [
        70.837,
        22.817,
        "Morbi (GJ)"
      ],
      [
        70.351,
        23.307,
        "Samakhiali–Kachchh (GJ)"
      ],
      [
        71.609,
        23.835,
        "Radhanpur–Patan (GJ)"
      ],
      [
        72.438,
        24.172,
        "Palanpur–Banaskantha (GJ)"
      ],
      [
        72.785,
        24.477,
        "Abu Road–Sirohi (RJ)"
      ],
      [
        73.713,
        24.585,
        "Udaipur (RJ)"
      ],
      [
        74.63,
        24.889,
        "Chittorgarh (RJ)"
      ],
      [
        75.865,
        25.214,
        "Kota (RJ)"
      ],
      [
        76.513,
        25.101,
        "Baran (RJ)"
      ],
      [
        77.661,
        25.432,
        "Shivpuri (MP)"
      ],
      [
        78.568,
        25.448,
        "Jhansi (UP)"
      ],
      [
        79.453,
        25.991,
        "Orai–Jalaun (UP)"
      ],
      [
        80.332,
        26.45,
        "Kanpur (UP)"
      ],
      [
        80.488,
        26.539,
        "Unnao (UP)"
      ],
      [
        80.946,
        26.847,
        "Lucknow (UP)"
      ],
      [
        81.196,
        26.927,
        "Barabanki (UP)"
      ],
      [
        82.199,
        26.792,
        "Ayodhya (UP)"
      ],
      [
        82.761,
        26.814,
        "Basti (UP)"
      ],
      [
        83.069,
        26.774,
        "Khalilabad–Sant Kabir Nagar (UP)"
      ],
      [
        83.373,
        26.761,
        "Gorakhpur (UP)"
      ],
      [
        83.914,
        26.74,
        "Kushinagar (UP)"
      ],
      [
        84.442,
        26.469,
        "Gopalganj (BR)"
      ],
      [
        84.916,
        26.649,
        "Motihari–East Champaran (BR)"
      ],
      [
        85.391,
        26.121,
        "Muzaffarpur (BR)"
      ],
      [
        85.892,
        26.154,
        "Darbhanga (BR)"
      ],
      [
        86.605,
        26.123,
        "Supaul (BR)"
      ],
      [
        87.46,
        26.129,
        "Araria (BR)"
      ],
      [
        87.475,
        25.777,
        "Purnia (BR)"
      ],
      [
        87.848,
        25.869,
        "Dalkhola–Uttar Dinajpur (WB)"
      ],
      [
        87.943,
        26.098,
        "Kishanganj (BR)"
      ],
      [
        88.192,
        26.265,
        "Islampur–Uttar Dinajpur (WB)"
      ],
      [
        88.395,
        26.727,
        "Siliguri–Darjeeling (WB)"
      ],
      [
        88.72,
        26.543,
        "Jalpaiguri (WB)"
      ],
      [
        89.527,
        26.489,
        "Alipurduar (WB)"
      ],
      [
        90.558,
        26.476,
        "Bongaigaon (AS)"
      ],
      [
        91.441,
        26.446,
        "Nalbari (AS)"
      ],
      [
        91.736,
        26.145,
        "Guwahati–Kamrup Metro (AS)"
      ],
      [
        92.684,
        26.348,
        "Nagaon (AS)"
      ],
      [
        92.849,
        26.004,
        "Hojai (AS)"
      ],
      [
        93.021,
        25.166,
        "Haflong–Dima Hasao (AS)"
      ],
      [
        92.779,
        24.833,
        "Silchar–Cachar (AS)"
      ]
    ],
    "districts": [
      "Porbandar",
      "Rajkot",
      "Morbi",
      "Kachchh",
      "Patan",
      "Banaskantha",
      "Sirohi",
      "Udaipur",
      "Chittorgarh",
      "Kota",
      "Baran",
      "Shivpuri",
      "Jhansi",
      "Jalaun",
      "Kanpur Nagar",
      "Unnao",
      "Lucknow",
      "Barabanki",
      "Ayodhya",
      "Basti",
      "Sant Kabir Nagar",
      "Gorakhpur",
      "Kushinagar",
      "Gopalganj",
      "East Champaran",
      "Muzaffarpur",
      "Darbhanga",
      "Supaul",
      "Araria",
      "Purnia",
      "Kishanganj",
      "Uttar Dinajpur",
      "Darjeeling (Siliguri)",
      "Jalpaiguri",
      "Cooch Behar",
      "Alipurduar",
      "Bongaigaon",
      "Barpeta",
      "Nalbari",
      "Kamrup Metro (Guwahati)",
      "Nagaon",
      "Hojai",
      "Dima Hasao (Haflong)",
      "Cachar (Silchar)"
    ],
    "localImg": "assets/images/national_highways/NH_27.webp",
    "fact": "India's second-longest National Highway forming the East–West Corridor (NHDP) across 7 states from Porbandar (Arabian Sea) through the Siliguri 'Chicken's Neck' to Silchar (Barak Valley, Assam). Intersects NH-44 at Jhansi (UP)!",
    "upscNote": "Prelims favourite: NH-44 (N–S) and NH-27 (E–W) intersect at **Jhansi** (UP). East–West Mahasadak plan extends connectivity into NE states."
  },
  {
    "id": "NH_48",
    "code": "NH-48",
    "name": "NH-48 (Delhi–Mumbai–Chennai • GQ West/South)",
    "stateId": "MH",
    "state": "6 States & 1 UT (DL, HR, RJ, GJ, MH, KA, TN)",
    "region": "Pan-India",
    "category": "Core Trunk / GQ & NS-EW",
    "oldNumber": "Old NH-8 (Delhi–Mumbai) & NH-4 (Mumbai–Chennai)",
    "lengthKm": 2807,
    "status": "Operational (3rd Longest NH)",
    "year": "2010",
    "coords": [
      73.86,
      18.52
    ],
    "fillColor": "#2563EB",
    "routePaths": [
      {
        "name": "NH-48 (Delhi → Chennai)",
        "color": "#2563EB",
        "width": 3.2,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            77.209,
            28.614
          ],
          [
            77.027,
            28.459
          ],
          [
            76.62,
            28.192
          ],
          [
            76.278,
            27.878
          ],
          [
            75.787,
            26.912
          ],
          [
            74.64,
            26.45
          ],
          [
            74.631,
            25.341
          ],
          [
            73.713,
            24.585
          ],
          [
            72.966,
            23.597
          ],
          [
            72.637,
            23.216
          ],
          [
            72.571,
            23.023
          ],
          [
            72.863,
            22.691
          ],
          [
            72.929,
            22.565
          ],
          [
            73.181,
            22.307
          ],
          [
            72.996,
            21.705
          ],
          [
            72.831,
            21.17
          ],
          [
            72.928,
            20.947
          ],
          [
            72.934,
            20.599
          ],
          [
            72.765,
            19.697
          ],
          [
            72.978,
            19.218
          ],
          [
            72.878,
            19.076
          ],
          [
            73.118,
            18.989
          ],
          [
            73.857,
            18.52
          ],
          [
            74.018,
            17.68
          ],
          [
            74.243,
            17.05
          ],
          [
            74.243,
            16.705
          ],
          [
            74.498,
            15.85
          ],
          [
            75.124,
            15.365
          ],
          [
            75.4,
            14.795
          ],
          [
            75.922,
            14.464
          ],
          [
            76.398,
            14.225
          ],
          [
            77.114,
            13.339
          ],
          [
            77.595,
            12.972
          ],
          [
            78.214,
            12.519
          ],
          [
            78.716,
            12.682
          ],
          [
            79.133,
            12.917
          ],
          [
            79.333,
            12.927
          ],
          [
            79.703,
            12.834
          ],
          [
            80.271,
            13.083
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        77.209,
        28.614,
        "Delhi"
      ],
      [
        77.027,
        28.459,
        "Gurugram (HR)"
      ],
      [
        76.62,
        28.192,
        "Rewari (HR)"
      ],
      [
        76.278,
        27.878,
        "Behror–Alwar (RJ)"
      ],
      [
        75.787,
        26.912,
        "Jaipur (RJ)"
      ],
      [
        74.64,
        26.45,
        "Ajmer (RJ)"
      ],
      [
        74.631,
        25.341,
        "Bhilwara (RJ)"
      ],
      [
        73.713,
        24.585,
        "Udaipur (RJ)"
      ],
      [
        72.966,
        23.597,
        "Himatnagar–Sabarkantha (GJ)"
      ],
      [
        72.637,
        23.216,
        "Gandhinagar (GJ)"
      ],
      [
        72.571,
        23.023,
        "Ahmedabad (GJ)"
      ],
      [
        72.863,
        22.691,
        "Nadiad–Kheda (GJ)"
      ],
      [
        72.929,
        22.565,
        "Anand (GJ)"
      ],
      [
        73.181,
        22.307,
        "Vadodara (GJ)"
      ],
      [
        72.996,
        21.705,
        "Bharuch (GJ)"
      ],
      [
        72.831,
        21.17,
        "Surat (GJ)"
      ],
      [
        72.928,
        20.947,
        "Navsari (GJ)"
      ],
      [
        72.934,
        20.599,
        "Valsad–Vapi (GJ)"
      ],
      [
        72.765,
        19.697,
        "Palghar (MH)"
      ],
      [
        72.978,
        19.218,
        "Thane (MH)"
      ],
      [
        72.878,
        19.076,
        "Mumbai Suburban (MH)"
      ],
      [
        73.118,
        18.989,
        "Panvel–Raigad (MH)"
      ],
      [
        73.857,
        18.52,
        "Pune (MH)"
      ],
      [
        74.018,
        17.68,
        "Satara (MH)"
      ],
      [
        74.243,
        17.05,
        "Islampur–Sangli (MH)"
      ],
      [
        74.243,
        16.705,
        "Kolhapur (MH)"
      ],
      [
        74.498,
        15.85,
        "Belagavi (KA)"
      ],
      [
        75.124,
        15.365,
        "Hubballi–Dharwad (KA)"
      ],
      [
        75.4,
        14.795,
        "Haveri (KA)"
      ],
      [
        75.922,
        14.464,
        "Davanagere (KA)"
      ],
      [
        76.398,
        14.225,
        "Chitradurga (KA)"
      ],
      [
        77.114,
        13.339,
        "Tumakuru (KA)"
      ],
      [
        77.595,
        12.972,
        "Bengaluru Urban (KA)"
      ],
      [
        78.214,
        12.519,
        "Krishnagiri (TN)"
      ],
      [
        78.716,
        12.682,
        "Tirupathur–Vaniyambadi (TN)"
      ],
      [
        79.133,
        12.917,
        "Vellore (TN)"
      ],
      [
        79.333,
        12.927,
        "Ranipet (TN)"
      ],
      [
        79.703,
        12.834,
        "Kanchipuram (TN)"
      ],
      [
        80.271,
        13.083,
        "Chennai (TN)"
      ]
    ],
    "districts": [
      "Delhi",
      "Gurugram",
      "Rewari",
      "Alwar",
      "Jaipur",
      "Ajmer",
      "Bhilwara",
      "Udaipur",
      "Dungarpur",
      "Sabarkantha",
      "Gandhinagar",
      "Ahmedabad",
      "Kheda",
      "Anand",
      "Vadodara",
      "Bharuch",
      "Surat",
      "Navsari",
      "Valsad",
      "Palghar",
      "Thane",
      "Mumbai Suburban",
      "Raigad",
      "Pune",
      "Satara",
      "Sangli",
      "Kolhapur",
      "Belagavi",
      "Dharwad",
      "Haveri",
      "Davanagere",
      "Chitradurga",
      "Tumakuru",
      "Bengaluru Rural",
      "Bengaluru Urban",
      "Krishnagiri",
      "Tirupathur",
      "Vellore",
      "Ranipet",
      "Kanchipuram",
      "Chennai"
    ],
    "localImg": "assets/images/national_highways/NH_48.webp",
    "fact": "India's 3rd-longest National Highway forming the entire Western & Southern legs of the Golden Quadrilateral (GQ), linking Delhi → Jaipur → Ahmedabad → Mumbai → Pune → Bengaluru → Chennai. Merges old NH-8 and old NH-4.",
    "upscNote": "Renumbering alert: Old NH-4 (Mumbai–Chennai) is NOW **NH-48**; the new **NH-4** is in the Andaman Islands!"
  },
  {
    "id": "NH_19",
    "code": "NH-19",
    "name": "NH-19 (Agra–Kolkata • GQ East / GT Road)",
    "stateId": "UP",
    "state": "4 States (UP, BR, JH, WB)",
    "region": "Pan-India",
    "category": "Core Trunk / GQ & NS-EW",
    "oldNumber": "Old NH-2 (Grand Trunk Road / Sher Shah Suri Marg)",
    "lengthKm": 1323,
    "status": "Operational (6-lane GQ & AH-1)",
    "year": "2010",
    "coords": [
      83.0,
      25.32
    ],
    "fillColor": "#D97706",
    "routePaths": [
      {
        "name": "NH-19 (Agra → Dankuni–Hooghly / Kolkata)",
        "color": "#D97706",
        "width": 3.2,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            78.008,
            27.177
          ],
          [
            78.395,
            27.159
          ],
          [
            79.015,
            26.786
          ],
          [
            79.512,
            26.462
          ],
          [
            80.025,
            26.404
          ],
          [
            80.332,
            26.45
          ],
          [
            80.813,
            25.925
          ],
          [
            81.394,
            25.541
          ],
          [
            81.846,
            25.436
          ],
          [
            82.467,
            25.276
          ],
          [
            82.974,
            25.318
          ],
          [
            83.12,
            25.28
          ],
          [
            83.621,
            25.174
          ],
          [
            84.016,
            24.95
          ],
          [
            84.374,
            24.753
          ],
          [
            84.916,
            24.533
          ],
          [
            85.419,
            24.316
          ],
          [
            85.858,
            24.084
          ],
          [
            86.43,
            23.796
          ],
          [
            86.966,
            23.674
          ],
          [
            87.312,
            23.52
          ],
          [
            87.861,
            23.232
          ],
          [
            88.299,
            22.648
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        78.008,
        27.177,
        "Agra (UP)"
      ],
      [
        78.395,
        27.159,
        "Firozabad (UP)"
      ],
      [
        79.015,
        26.786,
        "Etawah (UP)"
      ],
      [
        79.512,
        26.462,
        "Auraiya (UP)"
      ],
      [
        80.025,
        26.404,
        "Kanpur Dehat (UP)"
      ],
      [
        80.332,
        26.45,
        "Kanpur Nagar (UP)"
      ],
      [
        80.813,
        25.925,
        "Fatehpur (UP)"
      ],
      [
        81.394,
        25.541,
        "Kaushambi (UP)"
      ],
      [
        81.846,
        25.436,
        "Prayagraj (UP)"
      ],
      [
        82.467,
        25.276,
        "Bhadohi (UP)"
      ],
      [
        82.974,
        25.318,
        "Varanasi (UP)"
      ],
      [
        83.12,
        25.28,
        "Chandauli / Pt. DDU Jn (UP)"
      ],
      [
        83.621,
        25.174,
        "Kaimur / Mohania (BR)"
      ],
      [
        84.016,
        24.95,
        "Rohtas / Sasaram (BR)"
      ],
      [
        84.374,
        24.753,
        "Aurangabad (BR)"
      ],
      [
        84.916,
        24.533,
        "Dobhi–Gaya (BR)"
      ],
      [
        85.419,
        24.316,
        "Barhi–Hazaribagh (JH)"
      ],
      [
        85.858,
        24.084,
        "Bagodar–Giridih (JH)"
      ],
      [
        86.43,
        23.796,
        "Dhanbad (JH)"
      ],
      [
        86.966,
        23.674,
        "Asansol–Paschim Bardhaman (WB)"
      ],
      [
        87.312,
        23.52,
        "Durgapur (WB)"
      ],
      [
        87.861,
        23.232,
        "Purba Bardhaman (WB)"
      ],
      [
        88.299,
        22.648,
        "Dankuni–Hooghly / Kolkata (WB)"
      ]
    ],
    "districts": [
      "Agra",
      "Firozabad",
      "Etawah",
      "Auraiya",
      "Kanpur Dehat",
      "Kanpur Nagar",
      "Fatehpur",
      "Kaushambi",
      "Prayagraj",
      "Bhadohi",
      "Varanasi",
      "Chandauli",
      "Kaimur",
      "Rohtas",
      "Aurangabad",
      "Gaya",
      "Hazaribagh",
      "Giridih",
      "Dhanbad",
      "Paschim Bardhaman",
      "Purba Bardhaman",
      "Hooghly"
    ],
    "localImg": "assets/images/national_highways/NH_19.webp",
    "fact": "Eastern arm of the Golden Quadrilateral (GQ) and core of India's historic Grand Trunk Road (Sher Shah Suri Marg) & Asian Highway 1 (AH-1). Connects Agra (NH-44) through Kanpur, Prayagraj, Varanasi, Sasaram & Dhanbad to Dankuni (Hooghly/Kolkata, meeting NH-16).",
    "upscNote": "Post-2010 split: Delhi–Agra of old NH-2 became **NH-44**; Agra–Dankuni (Kolkata) became **NH-19**!"
  },
  {
    "id": "NH_16",
    "code": "NH-16",
    "name": "NH-16 (Kolkata–Chennai • GQ East Coast)",
    "stateId": "AP",
    "state": "4 States (WB, OD, AP, TN)",
    "region": "Pan-India",
    "category": "Core Trunk / GQ & NS-EW",
    "oldNumber": "Old NH-5 & NH-60 (East Coast GQ Arm)",
    "lengthKm": 1711,
    "status": "Operational (East Coast GQ Spine)",
    "year": "2010",
    "coords": [
      83.3,
      17.69
    ],
    "fillColor": "#0891B2",
    "routePaths": [
      {
        "name": "NH-16 (Dankuni–Hooghly → Chennai)",
        "color": "#0891B2",
        "width": 3.2,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            88.299,
            22.648
          ],
          [
            88.263,
            22.596
          ],
          [
            87.871,
            22.435
          ],
          [
            87.32,
            22.346
          ],
          [
            86.933,
            21.494
          ],
          [
            86.5,
            21.055
          ],
          [
            86.115,
            20.84
          ],
          [
            85.883,
            20.463
          ],
          [
            85.825,
            20.296
          ],
          [
            85.209,
            19.744
          ],
          [
            84.794,
            19.315
          ],
          [
            83.897,
            18.295
          ],
          [
            83.405,
            18.107
          ],
          [
            83.218,
            17.687
          ],
          [
            83.009,
            17.687
          ],
          [
            82.548,
            17.358
          ],
          [
            81.804,
            17.001
          ],
          [
            81.095,
            16.711
          ],
          [
            80.648,
            16.506
          ],
          [
            80.437,
            16.307
          ],
          [
            80.049,
            15.506
          ],
          [
            79.986,
            14.443
          ],
          [
            80.043,
            13.702
          ],
          [
            80.123,
            13.408
          ],
          [
            80.271,
            13.083
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        88.299,
        22.648,
        "Dankuni–Hooghly (WB)"
      ],
      [
        88.263,
        22.596,
        "Howrah (WB)"
      ],
      [
        87.871,
        22.435,
        "Kolaghat–Purba Medinipur (WB)"
      ],
      [
        87.32,
        22.346,
        "Kharagpur–Paschim Medinipur (WB)"
      ],
      [
        86.933,
        21.494,
        "Balasore (OD)"
      ],
      [
        86.5,
        21.055,
        "Bhadrak (OD)"
      ],
      [
        86.115,
        20.84,
        "Chandikhole–Jajpur (OD)"
      ],
      [
        85.883,
        20.463,
        "Cuttack (OD)"
      ],
      [
        85.825,
        20.296,
        "Bhubaneswar–Khordha (OD)"
      ],
      [
        85.209,
        19.744,
        "Balugaon–Chilika (OD)"
      ],
      [
        84.794,
        19.315,
        "Brahmapur–Ganjam (OD)"
      ],
      [
        83.897,
        18.295,
        "Srikakulam (AP)"
      ],
      [
        83.405,
        18.107,
        "Vizianagaram (AP)"
      ],
      [
        83.218,
        17.687,
        "Visakhapatnam (AP)"
      ],
      [
        83.009,
        17.687,
        "Anakapalli (AP)"
      ],
      [
        82.548,
        17.358,
        "Tuni–Kakinada (AP)"
      ],
      [
        81.804,
        17.001,
        "Rajamahendravaram–East Godavari (AP)"
      ],
      [
        81.095,
        16.711,
        "Eluru (AP)"
      ],
      [
        80.648,
        16.506,
        "Vijayawada–NTR (AP)"
      ],
      [
        80.437,
        16.307,
        "Guntur (AP)"
      ],
      [
        80.049,
        15.506,
        "Ongole–Prakasam (AP)"
      ],
      [
        79.986,
        14.443,
        "Nellore (AP)"
      ],
      [
        80.043,
        13.702,
        "Sullurupeta–Tirupati (AP)"
      ],
      [
        80.123,
        13.408,
        "Gummidipoondi–Tiruvallur (TN)"
      ],
      [
        80.271,
        13.083,
        "Chennai (TN)"
      ]
    ],
    "districts": [
      "Hooghly",
      "Howrah",
      "Purba Medinipur",
      "Paschim Medinipur",
      "Balasore",
      "Bhadrak",
      "Jajpur",
      "Cuttack",
      "Khordha",
      "Nayagarh (border)",
      "Ganjam",
      "Srikakulam",
      "Vizianagaram",
      "Visakhapatnam",
      "Anakapalli",
      "Kakinada",
      "East Godavari",
      "West Godavari",
      "Eluru",
      "NTR (Vijayawada)",
      "Guntur",
      "Bapatla / Palnadu",
      "Prakasam",
      "SPSR Nellore",
      "Tirupati",
      "Tiruvallur",
      "Chennai"
    ],
    "localImg": "assets/images/national_highways/NH_16.webp",
    "fact": "Longest single Golden Quadrilateral leg (~1,711 km; old NH-5) running parallel to the Bay of Bengal coast from Dankuni (Kolkata) through Bhubaneswar, Visakhapatnam & Vijayawada to Chennai. Links Major Ports of Kolkata/Haldia, Paradip (via NH-53), Visakhapatnam, Ennore & Chennai.",
    "upscNote": "Andhra Pradesh holds the LONGEST share of NH-16 (~992–1,024 km), making it the lifeline of the Vizag–Chennai Industrial Corridor (VCIC)!"
  },
  {
    "id": "NH_52",
    "code": "NH-52",
    "name": "NH-52 (Sangrur–Ankola • 4th Longest NH)",
    "stateId": "MH",
    "state": "6 States (PB, HR, RJ, MP, MH, KA)",
    "region": "Western",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-65, 11, 12, 3, 211, 13 & 63",
    "lengthKm": 2317,
    "status": "Operational (4th Longest NH)",
    "year": "2010",
    "coords": [
      75.86,
      22.72
    ],
    "fillColor": "#7C3AED",
    "routePaths": [
      {
        "name": "NH-52 (Sangrur → Ankola–Uttara Kannada)",
        "color": "#7C3AED",
        "width": 2.5,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            75.842,
            30.246
          ],
          [
            75.722,
            29.149
          ],
          [
            74.96,
            28.301
          ],
          [
            74.956,
            27.991
          ],
          [
            75.787,
            26.912
          ],
          [
            75.789,
            26.166
          ],
          [
            75.641,
            25.436
          ],
          [
            75.865,
            25.214
          ],
          [
            76.161,
            24.597
          ],
          [
            76.906,
            23.913
          ],
          [
            76.271,
            23.428
          ],
          [
            76.053,
            22.968
          ],
          [
            75.858,
            22.72
          ],
          [
            75.616,
            22.022
          ],
          [
            74.775,
            20.904
          ],
          [
            75.343,
            19.876
          ],
          [
            75.753,
            18.99
          ],
          [
            76.042,
            18.185
          ],
          [
            75.906,
            17.659
          ],
          [
            75.71,
            16.83
          ],
          [
            75.71,
            16.169
          ],
          [
            75.124,
            15.365
          ],
          [
            74.305,
            14.664
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        75.842,
        30.246,
        "Sangrur (PB)"
      ],
      [
        75.722,
        29.149,
        "Hisar (HR)"
      ],
      [
        74.96,
        28.301,
        "Churu (RJ)"
      ],
      [
        74.956,
        27.991,
        "Fatehpur–Sikar (RJ)"
      ],
      [
        75.787,
        26.912,
        "Jaipur (RJ)"
      ],
      [
        75.789,
        26.166,
        "Tonk (RJ)"
      ],
      [
        75.641,
        25.436,
        "Bundi (RJ)"
      ],
      [
        75.865,
        25.214,
        "Kota (RJ)"
      ],
      [
        76.161,
        24.597,
        "Jhalawar (RJ)"
      ],
      [
        76.906,
        23.913,
        "Biaora–Rajgarh (MP)"
      ],
      [
        76.271,
        23.428,
        "Shajapur (MP)"
      ],
      [
        76.053,
        22.968,
        "Dewas (MP)"
      ],
      [
        75.858,
        22.72,
        "Indore (MP)"
      ],
      [
        75.616,
        22.022,
        "Khargone / Barwani (MP)"
      ],
      [
        74.775,
        20.904,
        "Dhule (MH)"
      ],
      [
        75.343,
        19.876,
        "Chh. Sambhajinagar (MH)"
      ],
      [
        75.753,
        18.99,
        "Beed (MH)"
      ],
      [
        76.042,
        18.185,
        "Dharashiv / Osmanabad (MH)"
      ],
      [
        75.906,
        17.659,
        "Solapur (MH)"
      ],
      [
        75.71,
        16.83,
        "Vijayapura (KA)"
      ],
      [
        75.71,
        16.169,
        "Bagalkote (KA)"
      ],
      [
        75.124,
        15.365,
        "Hubballi–Dharwad (KA)"
      ],
      [
        74.305,
        14.664,
        "Ankola–Uttara Kannada (KA)"
      ]
    ],
    "districts": [
      "Sangrur",
      "Hisar",
      "Bhiwani",
      "Churu",
      "Sikar",
      "Jaipur",
      "Tonk",
      "Bundi",
      "Kota",
      "Jhalawar",
      "Rajgarh",
      "Shajapur",
      "Dewas",
      "Indore",
      "Dhar",
      "Khargone",
      "Barwani",
      "Dhule",
      "Jalgaon",
      "Chhatrapati Sambhajinagar",
      "Beed",
      "Dharashiv",
      "Solapur",
      "Vijayapura",
      "Bagalkote",
      "Dharwad",
      "Uttara Kannada (Ankola)"
    ],
    "localImg": "assets/images/national_highways/NH_52.webp",
    "fact": "India's 4th-longest National Highway linking Punjab's plains through Thar-fringe Rajasthan, Malwa (Indore), Marathwada (Solapur) and the Western Ghats' Arebail Ghat forests directly down to Ankola on Karnataka's Karavali coast.",
    "upscNote": "Biaora–Dhule section forms part of the historic Agra–Bombay (AB) Road; ends at NH-66 near Karwar Port!"
  },
  {
    "id": "NH_30",
    "code": "NH-30",
    "name": "NH-30 (Sitarganj–Vijayawada • 5th Longest NH)",
    "stateId": "CG",
    "state": "6 States (UK, UP, MP, CG, TS, AP)",
    "region": "Central",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-74, 24, 24B, 27, 7, 12A, 43 & 221",
    "lengthKm": 1984,
    "status": "Operational (Bastar–Bhadrachalam Bridge 2024)",
    "year": "2010",
    "coords": [
      81.63,
      21.25
    ],
    "fillColor": "#0F766E",
    "routePaths": [
      {
        "name": "NH-30 (Sitarganj–Udham Singh Nagar → Ibrahimpatnam–NTR / Vijayawada)",
        "color": "#0F766E",
        "width": 2.5,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            79.701,
            28.928
          ],
          [
            79.804,
            28.628
          ],
          [
            79.43,
            28.367
          ],
          [
            79.909,
            27.882
          ],
          [
            80.662,
            27.571
          ],
          [
            80.946,
            26.847
          ],
          [
            81.241,
            26.231
          ],
          [
            81.846,
            25.436
          ],
          [
            81.302,
            24.536
          ],
          [
            80.832,
            24.259
          ],
          [
            80.391,
            23.833
          ],
          [
            79.934,
            23.169
          ],
          [
            80.371,
            22.598
          ],
          [
            81.229,
            22.012
          ],
          [
            81.63,
            21.251
          ],
          [
            81.549,
            20.707
          ],
          [
            81.491,
            20.272
          ],
          [
            81.662,
            19.602
          ],
          [
            82.022,
            19.086
          ],
          [
            81.656,
            18.395
          ],
          [
            80.893,
            17.669
          ],
          [
            80.506,
            16.647
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        79.701,
        28.928,
        "Sitarganj–Udham Singh Nagar (UK)"
      ],
      [
        79.804,
        28.628,
        "Pilibhit (UP)"
      ],
      [
        79.43,
        28.367,
        "Bareilly (UP)"
      ],
      [
        79.909,
        27.882,
        "Shahjahanpur (UP)"
      ],
      [
        80.662,
        27.571,
        "Sitapur (UP)"
      ],
      [
        80.946,
        26.847,
        "Lucknow (UP)"
      ],
      [
        81.241,
        26.231,
        "Raebareli (UP)"
      ],
      [
        81.846,
        25.436,
        "Prayagraj (UP)"
      ],
      [
        81.302,
        24.536,
        "Rewa (MP)"
      ],
      [
        80.832,
        24.259,
        "Satna / Maihar (MP)"
      ],
      [
        80.391,
        23.833,
        "Katni (MP)"
      ],
      [
        79.934,
        23.169,
        "Jabalpur (MP)"
      ],
      [
        80.371,
        22.598,
        "Mandla (MP)"
      ],
      [
        81.229,
        22.012,
        "Kawardha–Kabirdham (CG)"
      ],
      [
        81.63,
        21.251,
        "Raipur (CG)"
      ],
      [
        81.549,
        20.707,
        "Dhamtari (CG)"
      ],
      [
        81.491,
        20.272,
        "Kanker (CG)"
      ],
      [
        81.662,
        19.602,
        "Kondagaon (CG)"
      ],
      [
        82.022,
        19.086,
        "Jagdalpur–Bastar (CG)"
      ],
      [
        81.656,
        18.395,
        "Sukma–Konta (CG)"
      ],
      [
        80.893,
        17.669,
        "Bhadrachalam–Bhadradri Kothagudem (TS)"
      ],
      [
        80.506,
        16.647,
        "Ibrahimpatnam–NTR / Vijayawada (AP)"
      ]
    ],
    "districts": [
      "Udham Singh Nagar",
      "Pilibhit",
      "Bareilly",
      "Shahjahanpur",
      "Sitapur",
      "Lucknow",
      "Raebareli",
      "Pratapgarh",
      "Prayagraj",
      "Rewa",
      "Maihar",
      "Katni",
      "Jabalpur",
      "Mandla",
      "Kabirdham",
      "Bemetara",
      "Raipur",
      "Dhamtari",
      "Kanker",
      "Kondagaon",
      "Bastar (Jagdalpur)",
      "Sukma",
      "Bhadradri Kothagudem",
      "NTR (Vijayawada)"
    ],
    "localImg": "assets/images/national_highways/NH_30.webp",
    "fact": "India's 5th-longest National Highway linking the Terai foothills (Sitarganj, UK) through Lucknow, Prayagraj, Jabalpur, Raipur & Bastar's red-corridor belt down to Ibrahimpatnam (Vijayawada, AP).",
    "upscNote": "New 2nd Godavari bridge at pilgrimage town **Bhadrachalam** (Telangana) opened in April 2024 on the NH-30 alignment!"
  },
  {
    "id": "NH_53",
    "code": "NH-53",
    "name": "NH-53 (Hazira–Paradip • Old NH-6 / AH-46)",
    "stateId": "OD",
    "state": "4 States (GJ, MH, CG, OD)",
    "region": "Central",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-6, NH-200 & NH-5A",
    "lengthKm": 1781,
    "status": "Operational (Guinness Record 75 km in 105 hrs)",
    "year": "2010",
    "coords": [
      79.09,
      21.15
    ],
    "fillColor": "#9333EA",
    "routePaths": [
      {
        "name": "NH-53 (Hazira–Surat → Paradip Port–Jagatsinghpur)",
        "color": "#9333EA",
        "width": 2.4,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            72.648,
            21.104
          ],
          [
            72.831,
            21.17
          ],
          [
            73.394,
            21.111
          ],
          [
            74.242,
            21.375
          ],
          [
            74.775,
            20.904
          ],
          [
            75.563,
            21.007
          ],
          [
            76.197,
            20.892
          ],
          [
            77.008,
            20.7
          ],
          [
            77.78,
            20.932
          ],
          [
            78.602,
            20.745
          ],
          [
            79.088,
            21.146
          ],
          [
            79.655,
            21.17
          ],
          [
            80.194,
            21.462
          ],
          [
            81.031,
            21.097
          ],
          [
            81.285,
            21.19
          ],
          [
            81.63,
            21.251
          ],
          [
            82.094,
            21.109
          ],
          [
            83.621,
            21.337
          ],
          [
            83.981,
            21.467
          ],
          [
            84.734,
            21.534
          ],
          [
            85.234,
            20.95
          ],
          [
            85.596,
            20.663
          ],
          [
            86.115,
            20.84
          ],
          [
            86.422,
            20.502
          ],
          [
            86.611,
            20.316
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        72.648,
        21.104,
        "Hazira–Surat (GJ)"
      ],
      [
        72.831,
        21.17,
        "Surat (GJ)"
      ],
      [
        73.394,
        21.111,
        "Vyara–Tapi (GJ)"
      ],
      [
        74.242,
        21.375,
        "Nandurbar (MH)"
      ],
      [
        74.775,
        20.904,
        "Dhule (MH)"
      ],
      [
        75.563,
        21.007,
        "Jalgaon (MH)"
      ],
      [
        76.197,
        20.892,
        "Buldhana / Malkapur (MH)"
      ],
      [
        77.008,
        20.7,
        "Akola (MH)"
      ],
      [
        77.78,
        20.932,
        "Amravati (MH)"
      ],
      [
        78.602,
        20.745,
        "Wardha / Karanja (MH)"
      ],
      [
        79.088,
        21.146,
        "Nagpur (MH)"
      ],
      [
        79.655,
        21.17,
        "Bhandara (MH)"
      ],
      [
        80.194,
        21.462,
        "Gondia / Deori (MH)"
      ],
      [
        81.031,
        21.097,
        "Rajnandgaon (CG)"
      ],
      [
        81.285,
        21.19,
        "Durg–Bhilai (CG)"
      ],
      [
        81.63,
        21.251,
        "Raipur (CG)"
      ],
      [
        82.094,
        21.109,
        "Mahasamund (CG)"
      ],
      [
        83.621,
        21.337,
        "Bargarh (OD)"
      ],
      [
        83.981,
        21.467,
        "Sambalpur (OD)"
      ],
      [
        84.734,
        21.534,
        "Deogarh (OD)"
      ],
      [
        85.234,
        20.95,
        "Talcher–Angul (OD)"
      ],
      [
        85.596,
        20.663,
        "Dhenkanal / Kamakhyanagar (OD)"
      ],
      [
        86.115,
        20.84,
        "Chandikhole–Jajpur (OD)"
      ],
      [
        86.422,
        20.502,
        "Kendrapara (OD)"
      ],
      [
        86.611,
        20.316,
        "Paradip Port–Jagatsinghpur (OD)"
      ]
    ],
    "districts": [
      "Surat",
      "Tapi",
      "Nandurbar",
      "Dhule",
      "Jalgaon",
      "Buldhana",
      "Akola",
      "Amravati",
      "Wardha",
      "Nagpur",
      "Bhandara",
      "Gondia",
      "Rajnandgaon",
      "Durg",
      "Raipur",
      "Mahasamund",
      "Bargarh",
      "Sambalpur",
      "Deogarh",
      "Angul",
      "Dhenkanal",
      "Jajpur",
      "Kendrapara",
      "Jagatsinghpur (Paradip)"
    ],
    "localImg": "assets/images/national_highways/NH_53.webp",
    "fact": "Trans-peninsular West–East freight artery linking Hazira Port (Arabian Sea, Gujarat) to Paradip Port (Bay of Bengal, Odisha) via Nagpur & Raipur. Forms part of Asian Highway 46 (AH-46).",
    "upscNote": "NHAI set a **Guinness World Record** on NH-53 between Amravati and Akola (Maharashtra) laying 75 km of bituminous lane in 105 hrs 33 min!"
  },
  {
    "id": "NH_66",
    "code": "NH-66",
    "name": "NH-66 (Panvel–Kanyakumari • West Coast)",
    "stateId": "KL",
    "state": "5 States (MH, GA, KA, KL, TN)",
    "region": "Southern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-17 & NH-47 (West Coast Konkan–Malabar)",
    "lengthKm": 1640,
    "status": "Upgrading to 4/6-Lane (2026 Kerala push)",
    "year": "2010",
    "coords": [
      74.86,
      12.91
    ],
    "fillColor": "#059669",
    "routePaths": [
      {
        "name": "NH-66 (Panvel–Raigad → Kanniyakumari)",
        "color": "#059669",
        "width": 2.5,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            73.118,
            18.989
          ],
          [
            73.307,
            17.532
          ],
          [
            73.3,
            16.994
          ],
          [
            73.688,
            16.265
          ],
          [
            73.828,
            15.499
          ],
          [
            73.958,
            15.274
          ],
          [
            74.124,
            14.813
          ],
          [
            74.448,
            14.277
          ],
          [
            74.742,
            13.341
          ],
          [
            74.856,
            12.914
          ],
          [
            74.987,
            12.499
          ],
          [
            75.37,
            11.875
          ],
          [
            75.78,
            11.259
          ],
          [
            75.946,
            10.785
          ],
          [
            76.214,
            10.528
          ],
          [
            76.267,
            9.931
          ],
          [
            76.339,
            9.498
          ],
          [
            76.614,
            8.893
          ],
          [
            76.937,
            8.524
          ],
          [
            77.538,
            8.088
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        73.118,
        18.989,
        "Panvel–Raigad (MH)"
      ],
      [
        73.307,
        17.532,
        "Chiplun–Ratnagiri (MH)"
      ],
      [
        73.3,
        16.994,
        "Ratnagiri (MH)"
      ],
      [
        73.688,
        16.265,
        "Kankavli–Sindhudurg (MH)"
      ],
      [
        73.828,
        15.499,
        "Panaji–North Goa (GA)"
      ],
      [
        73.958,
        15.274,
        "Margao–South Goa (GA)"
      ],
      [
        74.124,
        14.813,
        "Karwar–Uttara Kannada (KA)"
      ],
      [
        74.448,
        14.277,
        "Honnavar–Uttara Kannada (KA)"
      ],
      [
        74.742,
        13.341,
        "Udupi (KA)"
      ],
      [
        74.856,
        12.914,
        "Mangaluru–Dakshina Kannada (KA)"
      ],
      [
        74.987,
        12.499,
        "Kasaragod (KL)"
      ],
      [
        75.37,
        11.875,
        "Kannur (KL)"
      ],
      [
        75.78,
        11.259,
        "Kozhikode (KL)"
      ],
      [
        75.946,
        10.785,
        "Ponnani–Malappuram (KL)"
      ],
      [
        76.214,
        10.528,
        "Thrissur (KL)"
      ],
      [
        76.267,
        9.931,
        "Kochi–Ernakulam (KL)"
      ],
      [
        76.339,
        9.498,
        "Alappuzha (KL)"
      ],
      [
        76.614,
        8.893,
        "Kollam (KL)"
      ],
      [
        76.937,
        8.524,
        "Thiruvananthapuram (KL)"
      ],
      [
        77.538,
        8.088,
        "Kanniyakumari (TN)"
      ]
    ],
    "districts": [
      "Raigad",
      "Ratnagiri",
      "Sindhudurg",
      "North Goa",
      "South Goa",
      "Uttara Kannada",
      "Udupi",
      "Dakshina Kannada",
      "Kasaragod",
      "Kannur",
      "Mahe (PY enclave)",
      "Kozhikode",
      "Malappuram",
      "Thrissur",
      "Ernakulam",
      "Alappuzha",
      "Kollam",
      "Thiruvananthapuram",
      "Kanniyakumari"
    ],
    "localImg": "assets/images/national_highways/NH_66.webp",
    "fact": "India's iconic Arabian Sea coastal highway (formerly NH-17) running parallel to the Konkan Railway & Western Ghats. Links 8 ports including JNPA, Mormugao, New Mangalore, Kochi ICTT, Kollam & Vizhinjam International Seaport!",
    "upscNote": "6-laning across Kerala (645 km) uses a reduced 45 m Right-of-Way (vs 60 m national standard) with Kerala bearing 25% of land cost."
  },
  {
    "id": "NH_34",
    "code": "NH-34",
    "name": "NH-34 (Gangotri Dham–Lakhnadon • Uttarakhand Spine)",
    "stateId": "UK",
    "state": "3 States (UK, UP, MP)",
    "region": "Northern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-108, 58, 119, 91, 86 & 12A",
    "lengthKm": 1426,
    "status": "Operational (Char Dham Link)",
    "year": "2010",
    "coords": [
      78.44,
      28.4
    ],
    "fillColor": "#0284C7",
    "routePaths": [
      {
        "name": "NH-34 (Gangotri Dham–Uttarkashi → Lakhnadon–Seoni)",
        "color": "#0284C7",
        "width": 2.4,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            78.94,
            30.995
          ],
          [
            78.435,
            30.727
          ],
          [
            78.434,
            30.38
          ],
          [
            78.268,
            30.087
          ],
          [
            78.164,
            29.946
          ],
          [
            78.136,
            29.373
          ],
          [
            77.706,
            28.985
          ],
          [
            77.454,
            28.669
          ],
          [
            77.85,
            28.407
          ],
          [
            78.088,
            27.897
          ],
          [
            78.382,
            27.686
          ],
          [
            78.663,
            27.559
          ],
          [
            79.918,
            27.055
          ],
          [
            80.332,
            26.45
          ],
          [
            80.148,
            25.955
          ],
          [
            79.873,
            25.291
          ],
          [
            79.591,
            24.918
          ],
          [
            79.442,
            23.839
          ],
          [
            79.934,
            23.169
          ],
          [
            79.61,
            22.596
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        78.94,
        30.995,
        "Gangotri Dham–Uttarkashi (UK)"
      ],
      [
        78.435,
        30.727,
        "Uttarkashi (UK)"
      ],
      [
        78.434,
        30.38,
        "Tehri Garhwal (UK)"
      ],
      [
        78.268,
        30.087,
        "Rishikesh–Dehradun (UK)"
      ],
      [
        78.164,
        29.946,
        "Haridwar (UK)"
      ],
      [
        78.136,
        29.373,
        "Bijnor (UP)"
      ],
      [
        77.706,
        28.985,
        "Meerut (UP)"
      ],
      [
        77.454,
        28.669,
        "Ghaziabad (UP)"
      ],
      [
        77.85,
        28.407,
        "Bulandshahr (UP)"
      ],
      [
        78.088,
        27.897,
        "Aligarh (UP)"
      ],
      [
        78.382,
        27.686,
        "Sikandra Rao–Hathras (UP)"
      ],
      [
        78.663,
        27.559,
        "Etah (UP)"
      ],
      [
        79.918,
        27.055,
        "Kannauj (UP)"
      ],
      [
        80.332,
        26.45,
        "Kanpur Nagar (UP)"
      ],
      [
        80.148,
        25.955,
        "Hamirpur (UP)"
      ],
      [
        79.873,
        25.291,
        "Mahoba (UP)"
      ],
      [
        79.591,
        24.918,
        "Chhatarpur (MP)"
      ],
      [
        79.442,
        23.839,
        "Damoh (MP)"
      ],
      [
        79.934,
        23.169,
        "Jabalpur (MP)"
      ],
      [
        79.61,
        22.596,
        "Lakhnadon–Seoni (MP)"
      ]
    ],
    "districts": [
      "Uttarkashi",
      "Tehri Garhwal",
      "Dehradun",
      "Haridwar",
      "Bijnor",
      "Meerut",
      "Ghaziabad",
      "Bulandshahr",
      "Aligarh",
      "Hathras",
      "Etah",
      "Farrukhabad",
      "Kannauj",
      "Kanpur Nagar",
      "Kanpur Dehat",
      "Hamirpur",
      "Mahoba",
      "Chhatarpur",
      "Damoh",
      "Jabalpur",
      "Seoni"
    ],
    "localImg": "assets/images/national_highways/NH_34.webp",
    "fact": "North–South highway linking the sacred source of the Bhagirathi (Gangotri Dham, 3,100 m) down through Rishikesh, Haridwar, Doab UP & Bundelkhand (Mahoba/Chhatarpur) to NH-44 at Lakhnadon (MP).",
    "upscNote": "Char Dham highway alert: **NH-34** serves Gangotri Dham; **NH-7** serves Badrinath Dham; **NH-107** serves Kedarnath corridor!"
  },
  {
    "id": "NH_47",
    "code": "NH-47",
    "name": "NH-47 (Bamanbore–Nagpur • Malwa–Satpura Axis)",
    "stateId": "MP",
    "state": "3 States (GJ, MP, MH)",
    "region": "Central",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-8A, 59, 59A & 69",
    "lengthKm": 1006,
    "status": "Operational",
    "year": "2010",
    "coords": [
      75.86,
      22.72
    ],
    "fillColor": "#B45309",
    "routePaths": [
      {
        "name": "NH-47 (Bamanbore–Surendranagar → Nagpur)",
        "color": "#B45309",
        "width": 2.3,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            71.031,
            22.411
          ],
          [
            72.571,
            23.023
          ],
          [
            72.863,
            22.691
          ],
          [
            73.614,
            22.779
          ],
          [
            74.26,
            22.838
          ],
          [
            74.591,
            22.768
          ],
          [
            75.302,
            22.601
          ],
          [
            75.858,
            22.72
          ],
          [
            77.095,
            22.34
          ],
          [
            77.901,
            21.901
          ],
          [
            78.257,
            21.773
          ],
          [
            79.088,
            21.146
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        71.031,
        22.411,
        "Bamanbore–Surendranagar (GJ)"
      ],
      [
        72.571,
        23.023,
        "Ahmedabad (GJ)"
      ],
      [
        72.863,
        22.691,
        "Kheda (GJ)"
      ],
      [
        73.614,
        22.779,
        "Godhra–Panchmahal (GJ)"
      ],
      [
        74.26,
        22.838,
        "Dahod (GJ)"
      ],
      [
        74.591,
        22.768,
        "Jhabua (MP)"
      ],
      [
        75.302,
        22.601,
        "Dhar (MP)"
      ],
      [
        75.858,
        22.72,
        "Indore (MP)"
      ],
      [
        77.095,
        22.34,
        "Harda (MP)"
      ],
      [
        77.901,
        21.901,
        "Betul (MP)"
      ],
      [
        78.257,
        21.773,
        "Multai–Betul (MP)"
      ],
      [
        79.088,
        21.146,
        "Nagpur (MH)"
      ]
    ],
    "districts": [
      "Surendranagar",
      "Ahmedabad",
      "Kheda",
      "Panchmahal",
      "Dahod",
      "Jhabua",
      "Dhar",
      "Indore",
      "Dewas",
      "Harda",
      "Betul",
      "Nagpur"
    ],
    "localImg": "assets/images/national_highways/NH_47.webp",
    "fact": "Crucial central east–west connector from Saurashtra (Bamanbore, junction with NH-27) through Ahmedabad, Godhra, Dahod, Indore & Betul (Satpura) to India's Zero Mile hub at Nagpur (NH-44/NH-53).",
    "upscNote": "Do NOT confuse with old NH-47 (Salem–Kochi), which is now **NH-544**!"
  },
  {
    "id": "NH_65",
    "code": "NH-65",
    "name": "NH-65 (Pune–Machilipatnam • Old NH-9)",
    "stateId": "TS",
    "state": "4 States (MH, KA, TS, AP)",
    "region": "Southern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-9 (Deccan Cross-Peninsular Spine)",
    "lengthKm": 926,
    "status": "Operational (6-lane expansion Hyd–Vja)",
    "year": "2010",
    "coords": [
      78.49,
      17.39
    ],
    "fillColor": "#65A30D",
    "routePaths": [
      {
        "name": "NH-65 (Pune → Machilipatnam–Krishna)",
        "color": "#65A30D",
        "width": 2.4,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            73.857,
            18.52
          ],
          [
            75.906,
            17.659
          ],
          [
            76.62,
            17.838
          ],
          [
            77.145,
            17.772
          ],
          [
            77.61,
            17.681
          ],
          [
            78.487,
            17.385
          ],
          [
            79.266,
            17.055
          ],
          [
            79.633,
            17.136
          ],
          [
            80.289,
            16.774
          ],
          [
            80.648,
            16.506
          ],
          [
            81.138,
            16.187
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        73.857,
        18.52,
        "Pune (MH)"
      ],
      [
        75.906,
        17.659,
        "Solapur (MH)"
      ],
      [
        76.62,
        17.838,
        "Umarga–Dharashiv (MH)"
      ],
      [
        77.145,
        17.772,
        "Humnabad–Bidar (KA)"
      ],
      [
        77.61,
        17.681,
        "Zaheerabad–Sangareddy (TS)"
      ],
      [
        78.487,
        17.385,
        "Hyderabad (TS)"
      ],
      [
        79.266,
        17.055,
        "Nalgonda / Narketpally (TS)"
      ],
      [
        79.633,
        17.136,
        "Suryapet (TS)"
      ],
      [
        80.289,
        16.774,
        "Nandigama–NTR (AP)"
      ],
      [
        80.648,
        16.506,
        "Vijayawada–NTR (AP)"
      ],
      [
        81.138,
        16.187,
        "Machilipatnam–Krishna (AP)"
      ]
    ],
    "districts": [
      "Pune",
      "Solapur",
      "Dharashiv",
      "Bidar",
      "Sangareddy",
      "Hyderabad",
      "Yadadri Bhuvanagiri",
      "Nalgonda",
      "Suryapet",
      "NTR (Vijayawada)",
      "Krishna (Machilipatnam)"
    ],
    "localImg": "assets/images/national_highways/NH_65.webp",
    "fact": "Historic Deccan east–west artery (old NH-9) linking Pune & Solapur across Bidar (Karnataka) through Hyderabad, Suryapet & Vijayawada down to the Bay of Bengal port of Machilipatnam (Krishna delta).",
    "upscNote": "The Hyderabad–Vijayawada stretch is one of Telangana–AP's busiest economic corridors, directly joining NH-44 & NH-16!"
  },
  {
    "id": "NH_9",
    "code": "NH-9",
    "name": "NH-9 (Fazilka/Malout–Askot • Kailash Mansarovar Axis)",
    "stateId": "UK",
    "state": "4 States & 1 UT (PB, HR, DL, UP, UK)",
    "region": "Northern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-10, 24, 87, 74 & 125",
    "lengthKm": 811,
    "status": "Operational (All-Weather Tanakpur–Pithoragarh)",
    "year": "2010",
    "coords": [
      78.77,
      28.84
    ],
    "fillColor": "#0D9488",
    "routePaths": [
      {
        "name": "NH-9 (Fazilka → Askot–Pithoragarh)",
        "color": "#0D9488",
        "width": 2.3,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            74.028,
            30.402
          ],
          [
            74.496,
            30.207
          ],
          [
            75.026,
            29.534
          ],
          [
            75.456,
            29.515
          ],
          [
            75.722,
            29.149
          ],
          [
            76.607,
            28.896
          ],
          [
            77.209,
            28.614
          ],
          [
            77.454,
            28.669
          ],
          [
            77.776,
            28.731
          ],
          [
            78.773,
            28.839
          ],
          [
            79.022,
            28.802
          ],
          [
            79.403,
            28.984
          ],
          [
            80.111,
            29.072
          ],
          [
            80.218,
            29.583
          ],
          [
            80.328,
            29.766
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.028,
        30.402,
        "Fazilka (PB)"
      ],
      [
        74.496,
        30.207,
        "Malout–Sri Muktsar Sahib (PB)"
      ],
      [
        75.026,
        29.534,
        "Sirsa (HR)"
      ],
      [
        75.456,
        29.515,
        "Fatehabad (HR)"
      ],
      [
        75.722,
        29.149,
        "Hisar (HR)"
      ],
      [
        76.607,
        28.896,
        "Rohtak (HR)"
      ],
      [
        77.209,
        28.614,
        "Delhi"
      ],
      [
        77.454,
        28.669,
        "Ghaziabad (UP)"
      ],
      [
        77.776,
        28.731,
        "Hapur (UP)"
      ],
      [
        78.773,
        28.839,
        "Moradabad (UP)"
      ],
      [
        79.022,
        28.802,
        "Rampur (UP)"
      ],
      [
        79.403,
        28.984,
        "Rudrapur–US Nagar (UK)"
      ],
      [
        80.111,
        29.072,
        "Tanakpur–Champawat (UK)"
      ],
      [
        80.218,
        29.583,
        "Pithoragarh (UK)"
      ],
      [
        80.328,
        29.766,
        "Askot–Pithoragarh (UK)"
      ]
    ],
    "districts": [
      "Fazilka",
      "Sri Muktsar Sahib",
      "Sirsa",
      "Fatehabad",
      "Hisar",
      "Rohtak",
      "Jhajjar",
      "Delhi",
      "Ghaziabad",
      "Hapur",
      "Amroha",
      "Moradabad",
      "Rampur",
      "Udham Singh Nagar",
      "Champawat",
      "Pithoragarh"
    ],
    "localImg": "assets/images/national_highways/NH_9.webp",
    "fact": "West–East northern plains highway running from the Pakistan border (Fazilka, Punjab) through Delhi & Rohilkhand up into Kumaon (Champawat & Pithoragarh) to Askot on the Gori Ganga — gateway to the Kailash Mansarovar–Lipulekh route!",
    "upscNote": "New **NH-9** runs through **North India (PB–UK)**; old NH-9 (Pune–Machilipatnam) is now **NH-65**!"
  },
  {
    "id": "NH_62",
    "code": "NH-62",
    "name": "NH-62 (Abohar–Pindwara • Thar Desert Spine)",
    "stateId": "RJ",
    "state": "2 States (PB, RJ)",
    "region": "Western",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-15, 65 & 14",
    "lengthKm": 748,
    "status": "Operational",
    "year": "2010",
    "coords": [
      73.02,
      26.24
    ],
    "fillColor": "#CA8A04",
    "routePaths": [
      {
        "name": "NH-62 (Abohar–Fazilka → Pindwara–Sirohi)",
        "color": "#CA8A04",
        "width": 2.3,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            74.199,
            30.145
          ],
          [
            73.877,
            29.909
          ],
          [
            73.312,
            28.023
          ],
          [
            73.743,
            27.202
          ],
          [
            73.024,
            26.239
          ],
          [
            73.323,
            25.771
          ],
          [
            72.863,
            24.883
          ],
          [
            73.055,
            24.794
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.199,
        30.145,
        "Abohar–Fazilka (PB)"
      ],
      [
        73.877,
        29.909,
        "Sri Ganganagar (RJ)"
      ],
      [
        73.312,
        28.023,
        "Bikaner (RJ)"
      ],
      [
        73.743,
        27.202,
        "Nagaur (RJ)"
      ],
      [
        73.024,
        26.239,
        "Jodhpur (RJ)"
      ],
      [
        73.323,
        25.771,
        "Pali (RJ)"
      ],
      [
        72.863,
        24.883,
        "Sirohi (RJ)"
      ],
      [
        73.055,
        24.794,
        "Pindwara–Sirohi (RJ)"
      ]
    ],
    "districts": [
      "Fazilka (Abohar)",
      "Sri Ganganagar",
      "Bikaner",
      "Nagaur",
      "Jodhpur",
      "Pali",
      "Sirohi"
    ],
    "localImg": "assets/images/national_highways/NH_62.webp",
    "fact": "Primary north–south arterial across western Rajasthan's Thar margin linking Punjab's cotton belt (Abohar) through canal-irrigated Sri Ganganagar, Bikaner, Nagaur, Jodhpur & Pali to NH-27 near Mount Abu (Pindwara).",
    "upscNote": "Meets **NH-754K (Amritsar–Jamnagar Expressway)** near Deshnoke/Bikaner in western Rajasthan!"
  },
  {
    "id": "NH_75",
    "code": "NH-75",
    "name": "NH-75 (Bantwal/Mangaluru–Vellore • Shiradi Ghat)",
    "stateId": "KA",
    "state": "3 States (KA, AP, TN)",
    "region": "Southern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-48 (KA) & NH-4 / 234",
    "lengthKm": 567,
    "status": "Operational (Shiradi Ghat Link)",
    "year": "2010",
    "coords": [
      76.8,
      12.97
    ],
    "fillColor": "#4F46E5",
    "routePaths": [
      {
        "name": "NH-75 (Bantwal–Dakshina Kannada → Vellore)",
        "color": "#4F46E5",
        "width": 2.3,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            75.036,
            12.891
          ],
          [
            76.103,
            13.003
          ],
          [
            77.026,
            13.025
          ],
          [
            77.595,
            12.972
          ],
          [
            78.129,
            13.136
          ],
          [
            79.1,
            13.217
          ],
          [
            79.133,
            12.917
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        75.036,
        12.891,
        "Bantwal–Dakshina Kannada (KA)"
      ],
      [
        76.103,
        13.003,
        "Hassan (KA)"
      ],
      [
        77.026,
        13.025,
        "Kunigal–Tumakuru (KA)"
      ],
      [
        77.595,
        12.972,
        "Bengaluru Urban (KA)"
      ],
      [
        78.129,
        13.136,
        "Kolar (KA)"
      ],
      [
        79.1,
        13.217,
        "Chittoor (AP)"
      ],
      [
        79.133,
        12.917,
        "Vellore (TN)"
      ]
    ],
    "districts": [
      "Dakshina Kannada",
      "Hassan",
      "Tumakuru",
      "Bengaluru Rural",
      "Bengaluru Urban",
      "Kolar",
      "Chittoor",
      "Vellore"
    ],
    "localImg": "assets/images/national_highways/NH_75.webp",
    "fact": "Traverses all three physiographic zones of Karnataka — Karavali (coast), Malenadu (Western Ghats via **Shiradi Ghat**), and Bayaluseeme (Maiden/Plateau) — linking New Mangalore hinterland via Bengaluru & Kolar to Vellore.",
    "upscNote": "Old NH-48 (Mangaluru–Bengaluru) became **NH-75**; the new **NH-48** is Delhi–Mumbai–Chennai!"
  },
  {
    "id": "NH_21",
    "code": "NH-21",
    "name": "NH-21 (Jaipur–Agra–Bareilly • Golden Triangle)",
    "stateId": "RJ",
    "state": "2 States (RJ, UP)",
    "region": "Northern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-11 (Jaipur–Agra)",
    "lengthKm": 502,
    "status": "Operational",
    "year": "2010",
    "coords": [
      77.49,
      27.22
    ],
    "fillColor": "#DB2777",
    "routePaths": [
      {
        "name": "NH-21 (Jaipur → Bareilly)",
        "color": "#DB2777",
        "width": 2.3,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            75.787,
            26.912
          ],
          [
            76.337,
            26.893
          ],
          [
            77.49,
            27.217
          ],
          [
            78.008,
            27.177
          ],
          [
            78.382,
            27.686
          ],
          [
            78.645,
            27.801
          ],
          [
            79.126,
            28.037
          ],
          [
            79.43,
            28.367
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        75.787,
        26.912,
        "Jaipur (RJ)"
      ],
      [
        76.337,
        26.893,
        "Dausa (RJ)"
      ],
      [
        77.49,
        27.217,
        "Bharatpur (RJ)"
      ],
      [
        78.008,
        27.177,
        "Agra (UP)"
      ],
      [
        78.382,
        27.686,
        "Sikandra Rao–Hathras (UP)"
      ],
      [
        78.645,
        27.801,
        "Kasganj (UP)"
      ],
      [
        79.126,
        28.037,
        "Budaun (UP)"
      ],
      [
        79.43,
        28.367,
        "Bareilly (UP)"
      ]
    ],
    "districts": [
      "Jaipur",
      "Dausa",
      "Bharatpur",
      "Agra",
      "Hathras",
      "Kasganj",
      "Budaun",
      "Bareilly"
    ],
    "localImg": "assets/images/national_highways/NH_21.webp",
    "fact": "Tourism & trade highway connecting Jaipur (Pink City), Keoladeo NP (Bharatpur), Fatehpur Sikri & Taj Mahal (Agra) northeast to Bareilly (Rohilkhand). Passes through Ghat ki Guni Tunnel in Jaipur.",
    "upscNote": "Links **NH-48** (Jaipur), **NE-4** (Dausa), **NH-44/NH-19** (Agra) and **NH-30** (Bareilly)!"
  },
  {
    "id": "NH_544",
    "code": "NH-544",
    "name": "NH-544 (Salem–Kochi • Palakkad Gap Highway)",
    "stateId": "KL",
    "state": "2 States (TN, KL)",
    "region": "Southern",
    "category": "Major Inter-State Arterial",
    "oldNumber": "Old NH-47 (NS-EW Spur)",
    "lengthKm": 340,
    "status": "Operational (6-lane upgrades)",
    "year": "2010",
    "coords": [
      76.65,
      10.79
    ],
    "fillColor": "#E11D48",
    "routePaths": [
      {
        "name": "NH-544 (Salem → Kochi / Edappally)",
        "color": "#E11D48",
        "width": 2.4,
        "smooth": false,
        "dash": "none",
        "opacity": 0.9,
        "coords": [
          [
            78.146,
            11.664
          ],
          [
            77.717,
            11.341
          ],
          [
            77.341,
            11.109
          ],
          [
            76.956,
            11.017
          ],
          [
            76.655,
            10.787
          ],
          [
            76.214,
            10.528
          ],
          [
            76.267,
            9.931
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        78.146,
        11.664,
        "Salem (TN)"
      ],
      [
        77.717,
        11.341,
        "Erode (TN)"
      ],
      [
        77.341,
        11.109,
        "Tiruppur (TN)"
      ],
      [
        76.956,
        11.017,
        "Coimbatore (TN)"
      ],
      [
        76.655,
        10.787,
        "Palakkad (KL)"
      ],
      [
        76.214,
        10.528,
        "Thrissur (KL)"
      ],
      [
        76.267,
        9.931,
        "Kochi / Edappally (KL)"
      ]
    ],
    "districts": [
      "Salem",
      "Erode",
      "Tiruppur",
      "Coimbatore",
      "Palakkad",
      "Thrissur",
      "Ernakulam"
    ],
    "localImg": "assets/images/national_highways/NH_544.webp",
    "fact": "Strategic spur of NH-44 cutting straight across the **Palakkad Gap** (Western Ghats) to connect Tamil Nadu's textile/engineering belt (Salem–Erode–Tiruppur–Coimbatore) with Kerala's port hub Kochi (NH-66).",
    "upscNote": "Example of MoRTH's 3-digit numbering: **544** is a spur/branch of parent even highway **NH-44**!"
  },
  {
    "id": "NH_1",
    "code": "NH-1",
    "name": "NH-1 (Uri–Srinagar–Kargil–Leh • Zoji La Lifeline)",
    "stateId": "LA",
    "state": "2 UTs (Jammu & Kashmir, Ladakh)",
    "region": "Northern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-1A & NH-1D (Srinagar–Leh)",
    "lengthKm": 534,
    "status": "Operational (Zoji La Tunnel Under Construction)",
    "year": "2010",
    "coords": [
      76.13,
      34.55
    ],
    "fillColor": "#1E3A8A",
    "routePaths": [
      {
        "name": "NH-1 (Uri–Baramulla → Leh)",
        "color": "#1E3A8A",
        "width": 2.7,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            74.038,
            34.082
          ],
          [
            74.348,
            34.209
          ],
          [
            74.797,
            34.084
          ],
          [
            75.291,
            34.303
          ],
          [
            75.473,
            34.281
          ],
          [
            75.764,
            34.432
          ],
          [
            76.135,
            34.554
          ],
          [
            76.779,
            34.291
          ],
          [
            77.577,
            34.153
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.038,
        34.082,
        "Uri–Baramulla (J&K)"
      ],
      [
        74.348,
        34.209,
        "Baramulla (J&K)"
      ],
      [
        74.797,
        34.084,
        "Srinagar (J&K)"
      ],
      [
        75.291,
        34.303,
        "Sonamarg–Ganderbal (J&K)"
      ],
      [
        75.473,
        34.281,
        "Zoji La Pass (3,528 m)"
      ],
      [
        75.764,
        34.432,
        "Dras–Kargil (LA)"
      ],
      [
        76.135,
        34.554,
        "Kargil (LA)"
      ],
      [
        76.779,
        34.291,
        "Fotu La Pass (4,108 m)"
      ],
      [
        77.577,
        34.153,
        "Leh (LA)"
      ]
    ],
    "districts": [
      "Baramulla",
      "Srinagar",
      "Ganderbal",
      "Kargil",
      "Leh"
    ],
    "localImg": "assets/images/national_highways/NH_1.webp",
    "fact": "India's northernmost East–West highway (hence numbered **1** under 2010 odd-number rationalisation!). Built & maintained by BRO (Project Beacon & Vijayak), linking the Kashmir Valley to Ladakh across **Zoji La** & **Fotu La**.",
    "upscNote": "All-weather **Zoji La Tunnel (~14.15 km, Asia's longest bi-directional tunnel)** aims to keep Srinagar–Leh open year-round!"
  },
  {
    "id": "NH_3",
    "code": "NH-3",
    "name": "NH-3 (Attari–Manali–Leh • Atal Tunnel)",
    "stateId": "HP",
    "state": "2 States & 1 UT (PB, HP, LA)",
    "region": "Northern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-1, NH-70 & NH-21",
    "lengthKm": 990,
    "status": "Operational (All-Weather Atal Tunnel 2020)",
    "year": "2010",
    "coords": [
      77.19,
      32.24
    ],
    "fillColor": "#0369A1",
    "routePaths": [
      {
        "name": "NH-3 (Attari Border–Amritsar → Leh)",
        "color": "#0369A1",
        "width": 2.7,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            74.602,
            31.605
          ],
          [
            74.872,
            31.634
          ],
          [
            75.576,
            31.326
          ],
          [
            75.912,
            31.514
          ],
          [
            76.191,
            31.668
          ],
          [
            76.521,
            31.686
          ],
          [
            76.932,
            31.709
          ],
          [
            77.109,
            31.958
          ],
          [
            77.189,
            32.243
          ],
          [
            77.032,
            32.572
          ],
          [
            77.419,
            32.761
          ],
          [
            77.772,
            33.508
          ],
          [
            77.577,
            34.153
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.602,
        31.605,
        "Attari Border–Amritsar (PB)"
      ],
      [
        74.872,
        31.634,
        "Amritsar (PB)"
      ],
      [
        75.576,
        31.326,
        "Jalandhar (PB)"
      ],
      [
        75.912,
        31.514,
        "Hoshiarpur (PB)"
      ],
      [
        76.191,
        31.668,
        "Gagret–Una (HP)"
      ],
      [
        76.521,
        31.686,
        "Hamirpur (HP)"
      ],
      [
        76.932,
        31.709,
        "Mandi (HP)"
      ],
      [
        77.109,
        31.958,
        "Kullu (HP)"
      ],
      [
        77.189,
        32.243,
        "Manali / Atal Tunnel (HP)"
      ],
      [
        77.032,
        32.572,
        "Keylong–Lahaul & Spiti (HP)"
      ],
      [
        77.419,
        32.761,
        "Baralacha La (4,890 m)"
      ],
      [
        77.772,
        33.508,
        "Taglang La (5,328 m)"
      ],
      [
        77.577,
        34.153,
        "Leh (LA)"
      ]
    ],
    "districts": [
      "Amritsar",
      "Jalandhar",
      "Hoshiarpur",
      "Una",
      "Hamirpur",
      "Mandi",
      "Kullu",
      "Lahaul and Spiti",
      "Leh"
    ],
    "localImg": "assets/images/national_highways/NH_3.webp",
    "fact": "Strategic second corridor to Ladakh starting at Attari (Indo–Pak border) and climbing across **Atal Tunnel (9.02 km, Rohtang)**, **Baralacha La**, **Nakee La**, **Lachulung La** & **Taglang La** (5,328 m) into Leh!",
    "upscNote": "Old NH-3 (Agra–Mumbai) was renumbered into NH-44/52/60; NEW **NH-3** is strictly Attari–Manali–Leh!"
  },
  {
    "id": "NH_5",
    "code": "NH-5",
    "name": "NH-5 (Firozpur–Chandigarh–Shimla–Shipki La)",
    "stateId": "HP",
    "state": "3 States & 1 UT (PB, CH, HR, HP)",
    "region": "Northern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-95, NH-21 & NH-22 (Hindustan–Tibet Rd)",
    "lengthKm": 660,
    "status": "Operational (Indo–Tibet Border)",
    "year": "2010",
    "coords": [
      77.17,
      31.1
    ],
    "fillColor": "#475569",
    "routePaths": [
      {
        "name": "NH-5 (Firozpur → Shipki La Border)",
        "color": "#475569",
        "width": 2.5,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            74.613,
            30.925
          ],
          [
            75.174,
            30.816
          ],
          [
            75.857,
            30.901
          ],
          [
            76.718,
            30.705
          ],
          [
            76.779,
            30.733
          ],
          [
            76.861,
            30.694
          ],
          [
            77.097,
            30.904
          ],
          [
            77.173,
            31.105
          ],
          [
            77.631,
            31.394
          ],
          [
            78.275,
            31.539
          ],
          [
            78.736,
            31.809
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.613,
        30.925,
        "Firozpur (PB)"
      ],
      [
        75.174,
        30.816,
        "Moga (PB)"
      ],
      [
        75.857,
        30.901,
        "Ludhiana (PB)"
      ],
      [
        76.718,
        30.705,
        "Mohali (PB)"
      ],
      [
        76.779,
        30.733,
        "Chandigarh"
      ],
      [
        76.861,
        30.694,
        "Panchkula–Kalka (HR)"
      ],
      [
        77.097,
        30.904,
        "Solan (HP)"
      ],
      [
        77.173,
        31.105,
        "Shimla (HP)"
      ],
      [
        77.631,
        31.394,
        "Rampur Bushahr–Shimla (HP)"
      ],
      [
        78.275,
        31.539,
        "Reckong Peo–Kinnaur (HP)"
      ],
      [
        78.736,
        31.809,
        "Shipki La Border (Kinnaur, HP)"
      ]
    ],
    "districts": [
      "Firozpur",
      "Moga",
      "Ludhiana",
      "Rupnagar",
      "SAS Nagar (Mohali)",
      "Chandigarh",
      "Panchkula",
      "Solan",
      "Shimla",
      "Kinnaur"
    ],
    "localImg": "assets/images/national_highways/NH_5.webp",
    "fact": "Historic **Hindustan–Tibet Road** running east along the Sutlej gorge from Firozpur (Punjab) through Chandigarh & Shimla right up to **Shipki La** (Indo–Tibet border pass through which the **Sutlej** enters India!).",
    "upscNote": "New **NH-5** = Firozpur–Shipki La; old NH-5 (East Coast Kolkata–Chennai) is now **NH-16**!"
  },
  {
    "id": "NH_7",
    "code": "NH-7",
    "name": "NH-7 (Fazilka–Rishikesh–Badrinath–Mana Pass)",
    "stateId": "UK",
    "state": "4 States (PB, HR, HP, UK)",
    "region": "Northern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-10, 64, 73, 72 & 58",
    "lengthKm": 845,
    "status": "Operational (Panch Prayag & Badrinath Route)",
    "year": "2010",
    "coords": [
      79.0,
      30.28
    ],
    "fillColor": "#7E22CE",
    "routePaths": [
      {
        "name": "NH-7 (Fazilka → Mana Village / Pass)",
        "color": "#7E22CE",
        "width": 2.6,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            74.028,
            30.402
          ],
          [
            74.945,
            30.211
          ],
          [
            75.549,
            30.378
          ],
          [
            75.842,
            30.246
          ],
          [
            76.386,
            30.34
          ],
          [
            76.861,
            30.694
          ],
          [
            77.129,
            30.525
          ],
          [
            77.602,
            30.439
          ],
          [
            78.032,
            30.317
          ],
          [
            78.268,
            30.087
          ],
          [
            78.599,
            30.146
          ],
          [
            78.981,
            30.285
          ],
          [
            79.218,
            30.258
          ],
          [
            79.495,
            30.731
          ],
          [
            79.495,
            30.771
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        74.028,
        30.402,
        "Fazilka (PB)"
      ],
      [
        74.945,
        30.211,
        "Bathinda (PB)"
      ],
      [
        75.549,
        30.378,
        "Barnala (PB)"
      ],
      [
        75.842,
        30.246,
        "Sangrur (PB)"
      ],
      [
        76.386,
        30.34,
        "Patiala (PB)"
      ],
      [
        76.861,
        30.694,
        "Panchkula (HR)"
      ],
      [
        77.129,
        30.525,
        "Naraingarh–Ambala (HR)"
      ],
      [
        77.602,
        30.439,
        "Paonta Sahib–Sirmaur (HP)"
      ],
      [
        78.032,
        30.317,
        "Dehradun (UK)"
      ],
      [
        78.268,
        30.087,
        "Rishikesh (UK)"
      ],
      [
        78.599,
        30.146,
        "Devprayag–Tehri (UK)"
      ],
      [
        78.981,
        30.285,
        "Rudraprayag (UK)"
      ],
      [
        79.218,
        30.258,
        "Karnaprayag–Chamoli (UK)"
      ],
      [
        79.495,
        30.731,
        "Badrinath–Chamoli (UK)"
      ],
      [
        79.495,
        30.771,
        "Mana Village / Pass (UK)"
      ]
    ],
    "districts": [
      "Fazilka",
      "Sri Muktsar Sahib",
      "Bathinda",
      "Barnala",
      "Sangrur",
      "Patiala",
      "SAS Nagar",
      "Panchkula",
      "Ambala",
      "Yamunanagar (edge)",
      "Sirmaur (Paonta Sahib)",
      "Dehradun",
      "Tehri Garhwal",
      "Pauri Garhwal",
      "Rudraprayag",
      "Chamoli"
    ],
    "localImg": "assets/images/national_highways/NH_7.webp",
    "fact": "West–East Himalayan pilgrimage highway threading through **Devprayag, Rudraprayag, Karnaprayag, Nandaprayag & Joshimath** up to **Badrinath** & **Mana** (First Indian Village near Indo–Tibet border).",
    "upscNote": "Renumbering classic trap: Old **NH-7** (Varanasi–Kanyakumari) is now **NH-44**; NEW **NH-7** is Fazilka–Mana Pass!"
  },
  {
    "id": "NH_10",
    "code": "NH-10",
    "name": "NH-10 (Siliguri–Kalimpong–Gangtok • Sikkim Lifeline)",
    "stateId": "SK",
    "state": "2 States (WB, SK)",
    "region": "North-Eastern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-31C & NH-31A",
    "lengthKm": 174,
    "status": "Operational (Teesta Valley / NHIDCL)",
    "year": "2010",
    "coords": [
      88.5,
      27.08
    ],
    "fillColor": "#EA580C",
    "routePaths": [
      {
        "name": "NH-10 (Siliguri–Darjeeling → Gangtok)",
        "color": "#EA580C",
        "width": 2.6,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            88.395,
            26.727
          ],
          [
            88.472,
            26.885
          ],
          [
            88.472,
            27.059
          ],
          [
            88.532,
            27.177
          ],
          [
            88.613,
            27.339
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        88.395,
        26.727,
        "Siliguri–Darjeeling (WB)"
      ],
      [
        88.472,
        26.885,
        "Sevoke–Darjeeling (WB)"
      ],
      [
        88.472,
        27.059,
        "Kalimpong / Teesta Bazar (WB)"
      ],
      [
        88.532,
        27.177,
        "Rangpo–Pakyong (SK)"
      ],
      [
        88.613,
        27.339,
        "Gangtok (SK)"
      ]
    ],
    "districts": [
      "Darjeeling",
      "Kalimpong",
      "Pakyong",
      "Gangtok"
    ],
    "localImg": "assets/images/national_highways/NH_10.webp",
    "fact": "Sole all-weather lifeline connecting landlocked Sikkim (Gangtok) to the rest of India along the turbulent Teesta River gorge, featuring the **Atal Setu Bridge** at Rangpo (Sikkim's longest road bridge).",
    "upscNote": "Repeatedly disrupted during the Oct 2023 South Lhonak GLOF & monsoon landslides — highlighting fragile Eastern Himalayan road resilience!"
  },
  {
    "id": "NH_13",
    "code": "NH-13",
    "name": "NH-13 (Tawang–Pasighat–Wakro • Trans-Arunachal)",
    "stateId": "AR",
    "state": "Arunachal Pradesh (11+ Districts)",
    "region": "North-Eastern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-229 & NH-52 (Trans-Arunachal Highway)",
    "lengthKm": 1559,
    "status": "Operational (Sela Tunnel Mar 2024)",
    "year": "2010",
    "coords": [
      94.22,
      27.98
    ],
    "fillColor": "#BE123C",
    "routePaths": [
      {
        "name": "NH-13 (Tawang → Wakro–Lohit)",
        "color": "#BE123C",
        "width": 2.7,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            91.868,
            27.586
          ],
          [
            92.104,
            27.503
          ],
          [
            92.419,
            27.265
          ],
          [
            93.04,
            27.303
          ],
          [
            93.605,
            27.102
          ],
          [
            93.835,
            27.545
          ],
          [
            94.219,
            27.988
          ],
          [
            94.803,
            28.174
          ],
          [
            95.327,
            28.067
          ],
          [
            95.836,
            28.129
          ],
          [
            96.167,
            27.913
          ],
          [
            96.36,
            27.779
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        91.868,
        27.586,
        "Tawang (AR)"
      ],
      [
        92.104,
        27.503,
        "Sela Tunnel (4,170 m)"
      ],
      [
        92.419,
        27.265,
        "Bomdila–West Kameng (AR)"
      ],
      [
        93.04,
        27.303,
        "Seppa–East Kameng (AR)"
      ],
      [
        93.605,
        27.102,
        "Itanagar / Sagalee–Papum Pare (AR)"
      ],
      [
        93.835,
        27.545,
        "Ziro–Lower Subansiri (AR)"
      ],
      [
        94.219,
        27.988,
        "Daporijo–Upper Subansiri (AR)"
      ],
      [
        94.803,
        28.174,
        "Aalo–West Siang (AR)"
      ],
      [
        95.327,
        28.067,
        "Pasighat–East Siang (AR)"
      ],
      [
        95.836,
        28.129,
        "Roing–Lower Dibang Valley (AR)"
      ],
      [
        96.167,
        27.913,
        "Tezu–Lohit (AR)"
      ],
      [
        96.36,
        27.779,
        "Wakro–Lohit (AR)"
      ]
    ],
    "districts": [
      "Tawang",
      "West Kameng",
      "East Kameng",
      "Papum Pare",
      "Lower Subansiri",
      "Upper Subansiri",
      "West Siang",
      "Siang",
      "East Siang",
      "Lower Dibang Valley",
      "Lohit"
    ],
    "localImg": "assets/images/national_highways/NH_13.webp",
    "fact": "Flagship spine of the **Trans-Arunachal Highway** curving 1,559 km across Arunachal Pradesh opposite the eastern LAC — completed with the 6.2 km **Dibang River Bridge** (2018) and the all-weather **Sela Tunnel** (2024, world's longest bi-lane tunnel >13,000 ft).",
    "upscNote": "Pairs strategically with the upcoming **Arunachal Frontier Highway (NH-913)** running closer to the McMahon Line!"
  },
  {
    "id": "NH_2",
    "code": "NH-2",
    "name": "NH-2 (Dibrugarh–Kohima–Imphal–Tuipang • NE Spine)",
    "stateId": "NL",
    "state": "4 States (AS, NL, MN, MZ)",
    "region": "North-Eastern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-37, 61, 39, 150 & 54",
    "lengthKm": 1326,
    "status": "Operational (NE North–South Spine)",
    "year": "2010",
    "coords": [
      94.11,
      25.67
    ],
    "fillColor": "#15803D",
    "routePaths": [
      {
        "name": "NH-2 (Dibrugarh → Tuipang–Saiha)",
        "color": "#15803D",
        "width": 2.6,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            94.912,
            27.473
          ],
          [
            94.643,
            26.983
          ],
          [
            94.524,
            26.322
          ],
          [
            94.259,
            26.098
          ],
          [
            94.109,
            25.675
          ],
          [
            93.968,
            25.149
          ],
          [
            93.937,
            24.817
          ],
          [
            93.679,
            24.334
          ],
          [
            92.893,
            23.731
          ],
          [
            92.856,
            23.311
          ],
          [
            92.894,
            22.529
          ],
          [
            93.025,
            22.313
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        94.912,
        27.473,
        "Dibrugarh (AS)"
      ],
      [
        94.643,
        26.983,
        "Sivasagar (AS)"
      ],
      [
        94.524,
        26.322,
        "Mokokchung (NL)"
      ],
      [
        94.259,
        26.098,
        "Wokha (NL)"
      ],
      [
        94.109,
        25.675,
        "Kohima (NL)"
      ],
      [
        93.968,
        25.149,
        "Kangpokpi / Senapati (MN)"
      ],
      [
        93.937,
        24.817,
        "Imphal (MN)"
      ],
      [
        93.679,
        24.334,
        "Churachandpur (MN)"
      ],
      [
        92.893,
        23.731,
        "Seling–Aizawl (MZ)"
      ],
      [
        92.856,
        23.311,
        "Serchhip (MZ)"
      ],
      [
        92.894,
        22.529,
        "Lawngtlai (MZ)"
      ],
      [
        93.025,
        22.313,
        "Tuipang–Saiha (MZ)"
      ]
    ],
    "districts": [
      "Dibrugarh",
      "Sivasagar",
      "Jorhat (edge)",
      "Mokokchung",
      "Wokha",
      "Kohima",
      "Senapati",
      "Kangpokpi",
      "Imphal West",
      "Imphal East",
      "Bishnupur",
      "Churachandpur",
      "Pherzawl",
      "Aizawl",
      "Serchhip",
      "Lunglei / Hnahthial",
      "Lawngtlai",
      "Saiha (Siaha)"
    ],
    "localImg": "assets/images/national_highways/NH_2.webp",
    "fact": "Primary North–South backbone of easternmost India linking Upper Assam (Dibrugarh) down through Nagaland, Manipur & Mizoram to **Tuipang** near the Myanmar border. Incorporates historic WWII **Tedim Road** (Imphal–Churachandpur) & **Tipaimukh Road**.",
    "upscNote": "New **NH-2** is in the **North-East** (Dibrugarh–Tuipang); old NH-2 (Delhi–Kolkata GT Road) is now **NH-44 + NH-19**!"
  },
  {
    "id": "NH_6",
    "code": "NH-6",
    "name": "NH-6 (Jorabat–Shillong–Aizawl–Zokhawthar)",
    "stateId": "ML",
    "state": "3 States (ML, AS, MZ)",
    "region": "North-Eastern",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-40, 44, 154 & 54",
    "lengthKm": 667,
    "status": "Operational (India–Myanmar Border)",
    "year": "2010",
    "coords": [
      92.2,
      25.44
    ],
    "fillColor": "#B91C1C",
    "routePaths": [
      {
        "name": "NH-6 (Jorabat–Kamrup Metro → Zokhawthar Border)",
        "color": "#B91C1C",
        "width": 2.6,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            91.872,
            26.103
          ],
          [
            91.893,
            25.579
          ],
          [
            92.209,
            25.446
          ],
          [
            92.469,
            25.182
          ],
          [
            92.596,
            24.864
          ],
          [
            92.681,
            24.228
          ],
          [
            92.718,
            23.727
          ],
          [
            93.326,
            23.457
          ],
          [
            93.385,
            23.368
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        91.872,
        26.103,
        "Jorabat–Kamrup Metro (AS)"
      ],
      [
        91.893,
        25.579,
        "Shillong–East Khasi Hills (ML)"
      ],
      [
        92.209,
        25.446,
        "Jowai–West Jaintia Hills (ML)"
      ],
      [
        92.469,
        25.182,
        "Sonapur Tunnel–East Jaintia (ML)"
      ],
      [
        92.596,
        24.864,
        "Badarpur–Karimganj (AS)"
      ],
      [
        92.681,
        24.228,
        "Kolasib (MZ)"
      ],
      [
        92.718,
        23.727,
        "Aizawl (MZ)"
      ],
      [
        93.326,
        23.457,
        "Champhai (MZ)"
      ],
      [
        93.385,
        23.368,
        "Zokhawthar Border (MZ)"
      ]
    ],
    "districts": [
      "Kamrup Metro (Jorabat)",
      "Ri-Bhoi",
      "East Khasi Hills",
      "West Jaintia Hills",
      "East Jaintia Hills",
      "Karimganj (Sribhumi)",
      "Hailakandi / Cachar",
      "Kolasib",
      "Aizawl",
      "Khawzawl",
      "Champhai"
    ],
    "localImg": "assets/images/national_highways/NH_6.webp",
    "fact": "Strategic Barak Valley–Mizoram gateway connecting Guwahati/Jorabat via Shillong & Jowai through the **Sonapur Tunnel** (Meghalaya) to **Zokhawthar** Land Customs Station on the India–Myanmar border (Asian Highway 1 & 2 corridor!).",
    "upscNote": "Common exam trap: Old **NH-6** (Surat–Kolkata) is now **NH-53**; NEW **NH-6** lies wholly in Meghalaya, Assam & Mizoram!"
  },
  {
    "id": "NH_4",
    "code": "NH-4",
    "name": "NH-4 (Andaman Trunk Road • Diglipur–Chidiyatapu)",
    "stateId": "AN",
    "state": "Andaman & Nicobar Islands (UT)",
    "region": "Islands",
    "category": "Strategic Border & Himalayan",
    "oldNumber": "Old NH-223 (Great Andaman Trunk Road)",
    "lengthKm": 333,
    "status": "Upgrading (Humphrey Strait Bridge)",
    "year": "2010",
    "coords": [
      92.85,
      12.6
    ],
    "fillColor": "#0E7490",
    "routePaths": [
      {
        "name": "NH-4 (Lamiya Bay / Diglipur → Chidiyatapu)",
        "color": "#0E7490",
        "width": 2.6,
        "smooth": false,
        "dash": "7 3 2 3",
        "opacity": 0.9,
        "coords": [
          [
            93.03,
            13.195
          ],
          [
            92.893,
            12.923
          ],
          [
            92.922,
            12.502
          ],
          [
            92.753,
            12.167
          ],
          [
            92.727,
            11.623
          ],
          [
            92.707,
            11.491
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        93.03,
        13.195,
        "Lamiya Bay / Diglipur (N&M Andaman)"
      ],
      [
        92.893,
        12.923,
        "Mayabunder (N&M Andaman)"
      ],
      [
        92.922,
        12.502,
        "Rangat (N&M Andaman)"
      ],
      [
        92.753,
        12.167,
        "Baratang (N&M Andaman)"
      ],
      [
        92.727,
        11.623,
        "Sri Vijaya Puram (Port Blair)"
      ],
      [
        92.707,
        11.491,
        "Chidiyatapu (South Andaman)"
      ]
    ],
    "districts": [
      "North and Middle Andaman",
      "South Andaman"
    ],
    "localImg": "assets/images/national_highways/NH_4.webp",
    "fact": "Sole national highway running the entire length of North, Middle & South Andaman Islands (~231 km core ATR / ~333 km Lamiya Bay to Chidiyatapu), passing **Sri Vijaya Puram** (renamed 2024) and the protected **Jarawa Tribal Reserve** (escorted convoys only!).",
    "upscNote": "New **NH-4** is in **Andaman & Nicobar** (NOT Mumbai–Chennai, which is now **NH-48**)! Also note **Sri Vijaya Puram**."
  },
  {
    "id": "NE_1",
    "code": "NE-1",
    "name": "NE-1 (Ahmedabad–Vadodara • Mahatma Gandhi Expwy)",
    "stateId": "GJ",
    "state": "Gujarat (3 Districts)",
    "region": "Western",
    "category": "Flagship National Expressway",
    "oldNumber": "India's 1st National Expressway (2004)",
    "lengthKm": 93,
    "status": "Fully Operational (100%)",
    "year": "2004",
    "coords": [
      72.93,
      22.56
    ],
    "fillColor": "#F59E0B",
    "routePaths": [
      {
        "name": "NE-1 (Ahmedabad → Vadodara)",
        "color": "#F59E0B",
        "width": 3.0,
        "smooth": false,
        "dash": "10 5",
        "opacity": 0.9,
        "coords": [
          [
            72.63,
            22.978
          ],
          [
            72.863,
            22.691
          ],
          [
            72.929,
            22.565
          ],
          [
            73.181,
            22.307
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        72.63,
        22.978,
        "Ahmedabad (GJ)"
      ],
      [
        72.863,
        22.691,
        "Nadiad–Kheda (GJ)"
      ],
      [
        72.929,
        22.565,
        "Anand (GJ)"
      ],
      [
        73.181,
        22.307,
        "Vadodara (GJ)"
      ]
    ],
    "districts": [
      "Ahmedabad",
      "Kheda",
      "Anand",
      "Vadodara"
    ],
    "localImg": "assets/images/national_highways/NE_1.webp",
    "fact": "India's FIRST National Expressway (**NE-1**, opened 2004, 93.1 km), slashing Ahmedabad–Vadodara travel time to under 1 hour parallel to NH-48 (now interchanging seamlessly with NE-4 Delhi–Mumbai Expressway at Dodka, Vadodara!).",
    "upscNote": "Distinguish: **Mumbai–Pune Expressway** (2002) is India's 1st **6-lane concrete expressway** (State/MSRDC); **NE-1** (2004) is India's 1st **National Expressway (NHAI)**!"
  },
  {
    "id": "NE_4",
    "code": "NE-4",
    "name": "NE-4 (Delhi–Mumbai Expressway • Longest Expwy)",
    "stateId": "RJ",
    "state": "6 States/UT (DL, HR, RJ, MP, GJ, MH)",
    "region": "Western",
    "category": "Flagship National Expressway",
    "oldNumber": "Greenfield Access-Controlled (Bharatmala)",
    "lengthKm": 1350,
    "status": "Partially Operational (~929 km open 2026)",
    "year": "2023",
    "coords": [
      75.86,
      25.21
    ],
    "fillColor": "#10B981",
    "routePaths": [
      {
        "name": "NE-4 (DND–Faridabad → JNPA / Navi Mumbai)",
        "color": "#10B981",
        "width": 3.0,
        "smooth": false,
        "dash": "10 5",
        "opacity": 0.9,
        "coords": [
          [
            77.26,
            28.51
          ],
          [
            77.071,
            28.248
          ],
          [
            77.001,
            28.105
          ],
          [
            76.635,
            27.553
          ],
          [
            76.337,
            26.893
          ],
          [
            76.344,
            26.017
          ],
          [
            75.865,
            25.214
          ],
          [
            75.647,
            24.331
          ],
          [
            75.04,
            23.332
          ],
          [
            74.591,
            23.005
          ],
          [
            74.26,
            22.838
          ],
          [
            73.614,
            22.779
          ],
          [
            73.181,
            22.307
          ],
          [
            72.996,
            21.705
          ],
          [
            72.831,
            21.17
          ],
          [
            72.928,
            20.947
          ],
          [
            72.934,
            20.599
          ],
          [
            72.765,
            19.697
          ],
          [
            72.95,
            18.95
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        77.26,
        28.51,
        "DND–Faridabad (DL)"
      ],
      [
        77.071,
        28.248,
        "Sohna–Gurugram (HR)"
      ],
      [
        77.001,
        28.105,
        "Nuh / Mewat (HR)"
      ],
      [
        76.635,
        27.553,
        "Alwar (RJ)"
      ],
      [
        76.337,
        26.893,
        "Dausa–Bandikui (RJ)"
      ],
      [
        76.344,
        26.017,
        "Sawai Madhopur (RJ)"
      ],
      [
        75.865,
        25.214,
        "Kota (RJ)"
      ],
      [
        75.647,
        24.331,
        "Garoth–Mandsaur (MP)"
      ],
      [
        75.04,
        23.332,
        "Ratlam (MP)"
      ],
      [
        74.591,
        23.005,
        "Thandla–Jhabua (MP)"
      ],
      [
        74.26,
        22.838,
        "Dahod (GJ)"
      ],
      [
        73.614,
        22.779,
        "Godhra–Panchmahal (GJ)"
      ],
      [
        73.181,
        22.307,
        "Vadodara (GJ)"
      ],
      [
        72.996,
        21.705,
        "Bharuch (GJ)"
      ],
      [
        72.831,
        21.17,
        "Surat (GJ)"
      ],
      [
        72.928,
        20.947,
        "Navsari (GJ)"
      ],
      [
        72.934,
        20.599,
        "Valsad (GJ)"
      ],
      [
        72.765,
        19.697,
        "Palghar (MH)"
      ],
      [
        72.95,
        18.95,
        "JNPA / Navi Mumbai (MH)"
      ]
    ],
    "districts": [
      "South East Delhi",
      "Faridabad",
      "Gurugram",
      "Palwal",
      "Nuh",
      "Alwar",
      "Dausa",
      "Sawai Madhopur",
      "Bundi",
      "Kota",
      "Jhalawar",
      "Mandsaur",
      "Ratlam",
      "Jhabua",
      "Dahod",
      "Panchmahal",
      "Vadodara",
      "Bharuch",
      "Surat",
      "Navsari",
      "Valsad",
      "Palghar",
      "Thane",
      "Raigad (JNPA)"
    ],
    "localImg": "assets/images/national_highways/NE_4.webp",
    "fact": "India's longest greenfield 8-lane access-controlled expressway (expandable to 12 lanes; 1,350–1,386 km) with Asia's FIRST wildlife overpasses/underpasses at **Mukundra Hills Tiger Reserve** & **Ranthambore** corridor, plus a spur to Jewar Airport (DXN)!",
    "upscNote": "Environment Prelims highlight: NE-4 pioneered **5 animal overpasses** (first in India) modeled after Banff/Netherlands eco-bridges!"
  },
  {
    "id": "NE_7",
    "code": "NE-7",
    "name": "NE-7 (Bengaluru–Chennai Expressway • CBIC Spine)",
    "stateId": "KA",
    "state": "3 States (KA, AP, TN)",
    "region": "Southern",
    "category": "Flagship National Expressway",
    "oldNumber": "Greenfield Access-Controlled (Bharatmala)",
    "lengthKm": 262,
    "status": "Opening Phases (2025–2027)",
    "year": "2025",
    "coords": [
      79.1,
      13.15
    ],
    "fillColor": "#6366F1",
    "routePaths": [
      {
        "name": "NE-7 (Hoskote–Bengaluru Rural → Sriperumbudur–Kanchipuram)",
        "color": "#6366F1",
        "width": 3.0,
        "smooth": false,
        "dash": "10 5",
        "opacity": 0.9,
        "coords": [
          [
            77.798,
            13.071
          ],
          [
            78.129,
            13.136
          ],
          [
            78.587,
            13.199
          ],
          [
            79.1,
            13.217
          ],
          [
            79.333,
            12.927
          ],
          [
            79.941,
            12.968
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        77.798,
        13.071,
        "Hoskote–Bengaluru Rural (KA)"
      ],
      [
        78.129,
        13.136,
        "Kolar (KA)"
      ],
      [
        78.587,
        13.199,
        "Palamaner–Chittoor (AP)"
      ],
      [
        79.1,
        13.217,
        "Chittoor (AP)"
      ],
      [
        79.333,
        12.927,
        "Ranipet (TN)"
      ],
      [
        79.941,
        12.968,
        "Sriperumbudur–Kanchipuram (TN)"
      ]
    ],
    "districts": [
      "Bengaluru Rural",
      "Kolar",
      "Chittoor",
      "Ranipet",
      "Kanchipuram"
    ],
    "localImg": "assets/images/national_highways/NE_7.webp",
    "fact": "262-km greenfield 4-lane (expandable to 8-lane) access-controlled expressway anchoring the **Chennai–Bengaluru Industrial Corridor (CBIC)**. Cuts Bengaluru–Chennai travel time from ~6 hours to ~3 hours.",
    "upscNote": "Unlike NH-48 (which dips south via Hosur–Krishnagiri–Vellore), **NE-7** cuts directly north of Vellore through **Kolar & Chittoor**!"
  },
  {
    "id": "NH_754K",
    "code": "NH-754K",
    "name": "Amritsar–Jamnagar Expressway (NH-754K • Energy Corridor)",
    "stateId": "RJ",
    "state": "4 States (PB, HR, RJ, GJ)",
    "region": "Western",
    "category": "Flagship National Expressway",
    "oldNumber": "EC-3 Bharatmala Greenfield Corridor",
    "lengthKm": 1257,
    "status": "Largely Operational (2025–2026)",
    "year": "2023",
    "coords": [
      73.31,
      28.02
    ],
    "fillColor": "#EC4899",
    "routePaths": [
      {
        "name": "NH-754K (Tibba–Kapurthala / Amritsar → Jamnagar)",
        "color": "#EC4899",
        "width": 3.0,
        "smooth": false,
        "dash": "10 5",
        "opacity": 0.9,
        "coords": [
          [
            75.158,
            31.345
          ],
          [
            74.945,
            30.211
          ],
          [
            74.696,
            29.936
          ],
          [
            74.458,
            29.794
          ],
          [
            73.312,
            28.023
          ],
          [
            72.927,
            26.912
          ],
          [
            72.241,
            25.925
          ],
          [
            71.771,
            24.756
          ],
          [
            71.164,
            23.749
          ],
          [
            70.351,
            23.307
          ],
          [
            70.837,
            22.817
          ],
          [
            70.058,
            22.471
          ]
        ]
      }
    ],
    "nodeCoords": [
      [
        75.158,
        31.345,
        "Tibba–Kapurthala / Amritsar (PB)"
      ],
      [
        74.945,
        30.211,
        "Bathinda (PB)"
      ],
      [
        74.696,
        29.936,
        "Chautala–Sirsa (HR)"
      ],
      [
        74.458,
        29.794,
        "Sangaria–Hanumangarh (RJ)"
      ],
      [
        73.312,
        28.023,
        "Bikaner (RJ)"
      ],
      [
        72.927,
        26.912,
        "Phalodi / Jodhpur (RJ)"
      ],
      [
        72.241,
        25.925,
        "Balotra–Pachpadra (RJ)"
      ],
      [
        71.771,
        24.756,
        "Sanchore–Jalore (RJ)"
      ],
      [
        71.164,
        23.749,
        "Santalpur–Patan (GJ)"
      ],
      [
        70.351,
        23.307,
        "Samakhiali–Kachchh (GJ)"
      ],
      [
        70.837,
        22.817,
        "Maliya–Morbi (GJ)"
      ],
      [
        70.058,
        22.471,
        "Jamnagar (GJ)"
      ]
    ],
    "districts": [
      "Amritsar",
      "Tarn Taran",
      "Kapurthala",
      "Moga",
      "Bathinda",
      "Sirsa",
      "Hanumangarh",
      "Bikaner",
      "Jodhpur",
      "Barmer / Balotra",
      "Jalore",
      "Banaskantha",
      "Patan",
      "Kachchh",
      "Morbi",
      "Jamnagar"
    ],
    "localImg": "assets/images/national_highways/NH_754K.webp",
    "fact": "1,257-km 6-lane Bharatmala economic corridor linking **3 major refineries** — **Bathinda** (HMEL, PB), **Pachpadra/Barmer** (HRRL, RJ, operational 2026) & **Jamnagar** (Reliance, GJ, world's largest) — across Punjab, Haryana, Rajasthan & Gujarat!",
    "upscNote": "India's **Energy Corridor** expressway connecting northern India to **Kandla/Deendayal** & **Mundra** ports in Gujarat!"
  }
];

const NATIONAL_HIGHWAYS_PRELIMS_QS = [
  {
    "id": "NHQ_1",
    "stateId": "JK",
    "question": "Which National Highway is India's longest and forms the North–South Corridor from Srinagar to Kanyakumari?",
    "options": [
      "NH-27",
      "NH-44",
      "NH-48",
      "NH-52"
    ],
    "answer": "NH-44",
    "explanation": "NH-44 merges 7 old highways (NH-1A, 1, 2, 3, 75, 26 & 7) across 11 States + 2 UTs (~3,745 km NHDP / ~4,112 km full alignment)."
  },
  {
    "id": "NHQ_2",
    "stateId": "UP",
    "question": "At which city do India's two longest National Highways — NH-44 (North–South) and NH-27 (East–West) — intersect?",
    "options": [
      "Nagpur",
      "Kanpur",
      "Jhansi",
      "Jaipur"
    ],
    "answer": "Jhansi",
    "explanation": "Jhansi (Uttar Pradesh) is the iconic junction of the N–S Corridor (NH-44) and E–W Corridor (NH-27)."
  },
  {
    "id": "NHQ_3",
    "stateId": "MH",
    "question": "Under MoRTH's 2010 rationalised numbering system, which rule applies to principal National Highways?",
    "options": [
      "Even = N–S (increasing E→W); Odd = E–W (increasing N→S)",
      "Odd = N–S; Even = E–W",
      "All highways numbered from west to east only",
      "3-digit numbers denote expressways"
    ],
    "answer": "Even = N–S (increasing E→W); Odd = E–W (increasing N→S)",
    "explanation": "Principal N–S highways carry even numbers increasing east-to-west; E–W highways carry odd numbers increasing north-to-south (e.g., NH-1 in Ladakh/J&K)."
  },
  {
    "id": "NHQ_4",
    "stateId": "AN",
    "question": "Where does the renumbered National Highway 4 (NH-4) currently lie?",
    "options": [
      "Mumbai to Chennai",
      "Andaman & Nicobar Islands",
      "Delhi to Kolkata",
      "Jorabat to Zokhawthar"
    ],
    "answer": "Andaman & Nicobar Islands",
    "explanation": "Old NH-4 (Mumbai–Chennai) is now NH-48; NEW NH-4 is the Great Andaman Trunk Road connecting Diglipur, Mayabunder & Sri Vijaya Puram."
  },
  {
    "id": "NHQ_5",
    "stateId": "ML",
    "question": "Which states are traversed by the renumbered National Highway 6 (NH-6)?",
    "options": [
      "Gujarat, Maharashtra, Chhattisgarh, Odisha",
      "Meghalaya, Assam, Mizoram",
      "Punjab, Haryana, Rajasthan",
      "Karnataka, Kerala, Tamil Nadu"
    ],
    "answer": "Meghalaya, Assam, Mizoram",
    "explanation": "Old NH-6 (Hazira–Kolkata) became NH-53; NEW NH-6 runs Jorabat–Shillong–Jowai–Badarpur–Aizawl–Zokhawthar (Indo–Myanmar border)."
  },
  {
    "id": "NHQ_6",
    "stateId": "LA",
    "question": "Which two high mountain passes lie directly along NH-1 between Srinagar and Leh?",
    "options": [
      "Rohtang & Baralacha La",
      "Zoji La & Fotu La",
      "Shipki La & Mana Pass",
      "Sela & Bomdila"
    ],
    "answer": "Zoji La & Fotu La",
    "explanation": "NH-1 climbs Zoji La (3,528 m, Great Himalaya) and Fotu La (4,108 m, Ladakh Range); Atal Tunnel/Baralacha La are on NH-3."
  },
  {
    "id": "NHQ_7",
    "stateId": "HP",
    "question": "Which National Highway follows the Sutlej gorge past Shimla to the Indo–Tibet border at Shipki La?",
    "options": [
      "NH-1",
      "NH-3",
      "NH-5",
      "NH-7"
    ],
    "answer": "NH-5",
    "explanation": "NH-5 (Firozpur–Chandigarh–Shimla–Shipki La) follows the historic Hindustan–Tibet Road along the Sutlej River."
  },
  {
    "id": "NHQ_8",
    "stateId": "UK",
    "question": "Which National Highway connects Rishikesh through Devprayag, Rudraprayag & Karnaprayag to Badrinath and Mana Pass?",
    "options": [
      "NH-7",
      "NH-9",
      "NH-34",
      "NH-30"
    ],
    "answer": "NH-7",
    "explanation": "Renumbered NH-7 runs from Fazilka (Punjab) through Panchkula & Dehradun to Badrinath & Mana (Uttarakhand); NH-34 goes to Gangotri Dham."
  },
  {
    "id": "NHQ_9",
    "stateId": "AR",
    "question": "The Sela Tunnel and Dibang River Bridge are landmark engineering feats on which strategic highway?",
    "options": [
      "NH-10 (Sikkim)",
      "NH-13 (Trans-Arunachal)",
      "NH-2 (NE Spine)",
      "NH-6 (Barak–Mizoram)"
    ],
    "answer": "NH-13 (Trans-Arunachal)",
    "explanation": "NH-13 links Tawang (via Sela Tunnel) across 11+ Arunachal districts to Wakro (Lohit), opposite the eastern LAC."
  },
  {
    "id": "NHQ_10",
    "stateId": "AP",
    "question": "Which Golden Quadrilateral leg runs along India's east coast from Kolkata (Dankuni) to Chennai?",
    "options": [
      "NH-16",
      "NH-19",
      "NH-48",
      "NH-66"
    ],
    "answer": "NH-16",
    "explanation": "NH-16 (old NH-5, 1,711 km) is the East Coast arm of the GQ; Andhra Pradesh holds the longest share (~992–1,024 km)."
  },
  {
    "id": "NHQ_11",
    "stateId": "GJ",
    "question": "India's FIRST notified National Expressway (NE-1, 2004) connects which two cities?",
    "options": [
      "Mumbai and Pune",
      "Ahmedabad and Vadodara",
      "Delhi and Meerut",
      "Bengaluru and Chennai"
    ],
    "answer": "Ahmedabad and Vadodara",
    "explanation": "NE-1 (Mahatma Gandhi Expressway, 93 km) was India's first National Expressway under NHAI; Mumbai–Pune is a State expressway (MSRDC)."
  },
  {
    "id": "NHQ_12",
    "stateId": "RJ",
    "question": "Which Bharatmala expressway is nicknamed India's 'Energy Corridor' for linking Bathinda, Pachpadra & Jamnagar refineries?",
    "options": [
      "NE-4 (Delhi–Mumbai)",
      "NH-754K (Amritsar–Jamnagar)",
      "NE-7 (Bengaluru–Chennai)",
      "NH-52 (Sangrur–Ankola)"
    ],
    "answer": "NH-754K (Amritsar–Jamnagar)",
    "explanation": "NH-754K (1,257 km) links Bathinda (HMEL), Pachpadra (HRRL) & Jamnagar (Reliance) refineries plus Kandla/Mundra ports."
  },
  {
    "id": "NHQ_13",
    "stateId": "KL",
    "question": "Which highway crosses the Palakkad Gap in the Western Ghats linking Salem (TN) to Kochi (KL)?",
    "options": [
      "NH-66",
      "NH-75",
      "NH-544",
      "NH-48"
    ],
    "answer": "NH-544",
    "explanation": "NH-544 (old NH-47, 340 km) is a spur of NH-44 cutting across the Palakkad Gap via Coimbatore, Palakkad & Thrissur."
  },
  {
    "id": "NHQ_14",
    "stateId": "RJ",
    "question": "Which expressway pioneered India's first wildlife overpasses near Mukundra Hills & Ranthambore?",
    "options": [
      "NE-4 (Delhi–Mumbai Expressway)",
      "NE-1 (Ahmedabad–Vadodara)",
      "NH-19 (Agra–Kolkata)",
      "NH-53 (Hazira–Paradip)"
    ],
    "answer": "NE-4 (Delhi–Mumbai Expressway)",
    "explanation": "NE-4 incorporates India's first dedicated greenfield animal overpasses/underpasses to protect tiger & wildlife movement corridors."
  },
  {
    "id": "NHQ_15",
    "stateId": "MH",
    "question": "Which Indian state has the longest total National Highway network length (MoRTH 2024–26)?",
    "options": [
      "Uttar Pradesh",
      "Rajasthan",
      "Maharashtra",
      "Madhya Pradesh"
    ],
    "answer": "Maharashtra",
    "explanation": "Maharashtra leads India with ~18,459+ km of National Highways, followed by Uttar Pradesh and Rajasthan."
  },
  {
    "id": "NHQ_16",
    "stateId": "CG",
    "question": "Arrange the following major National Highways in DECREASING order of official length: 1. NH-44, 2. NH-27, 3. NH-48, 4. NH-52",
    "options": [
      "1 – 2 – 3 – 4",
      "2 – 1 – 3 – 4",
      "1 – 3 – 2 – 4",
      "1 – 2 – 4 – 3"
    ],
    "answer": "1 – 2 – 3 – 4",
    "explanation": "Top 4 longest: NH-44 (~4,112 km) > NH-27 (3,507 km) > NH-48 (2,807 km) > NH-52 (2,317 km) > NH-30 (1,984 km)."
  }
];
