// =========================================================================
// INTER-STATE WATER DISPUTES & RIVER BASINS OF INDIA (18 ITEMS)
// 8 ISRWDA Tribunal Disputes • 5 Dam & Canal Frictions • 5 Transboundary Treaties
// Verified through November–December 2026:
//   • Cauvery: Nov 20, 2026 SC dismissed TN plea for ~11.72 TMC distress release
//   • Indus Waters Treaty: Held in abeyance by India since Apr 23, 2025 (post-Pahalgam);
//     Aug 31, 2026 Hague CoA ruling on 850 MW Ratle HEP rejected; abeyance held thru Nov 2026
//   • Ganga–Farakka Treaty (1996): 30-year term up for renewal/review in Dec 2026
//   • Constitutional Basis: Article 262 | Entry 56 (Union List) | Entry 17 (State List)
// =========================================================================

const WATER_DISPUTES_DATA = [
  // =========================================================================
  // 1. ISRWDA TRIBUNAL DISPUTES (ARTICLE 262 / ACT OF 1956) — 8 ITEMS
  // =========================================================================
  {
    id: "WD_CAUVERY",
    name: "Cauvery Water Dispute",
    officialCode: "WD-01",
    category: "ISRWDA Tribunal Dispute",
    river: "Cauvery (Kaveri)",
    statesInvolved: "Karnataka, Tamil Nadu, Kerala & Puducherry",
    stateId: "KA",
    state: "Karnataka / Tamil Nadu / Kerala / Puducherry",
    region: "Southern",
    tribunalOrTreaty: "CWDT (constituted 1990; Final Award 2007); SC Modified Judgment (Feb 2018); CWMA & CWRC",
    status2026: "Active CWMA regulation; on Nov 20, 2026, Supreme Court dismissed TN's plea for ~11.72 TMC pro-rata distress release from KA",
    coords: [77.72, 12.18],
    fillColor: "#0284C7",
    polyCoords: [[
      [75.52, 12.42], [75.85, 13.08], [76.48, 13.32], [77.22, 13.20], [77.65, 12.78],
      [78.08, 12.20], [78.42, 11.42], [79.82, 10.95], [79.82, 10.32],
      [78.88, 10.72], [77.72, 10.65], [76.72, 10.95], [76.12, 11.58], [75.52, 12.42]
    ]],
    localImg: "assets/images/water_disputes/WD_CAUVERY.webp",
    fact: "Monitored at Biligundlu (KA–TN interstate gauge). Out of 740 TMC assessed yield, SC (Feb 2018) modified CWDT 2007 shares to: Tamil Nadu 404.25 TMC (down 14.75 TMC), Karnataka 284.75 TMC (up 14.75 TMC for Bengaluru drinking water), Kerala 30 TMC & Puducherry 7 TMC (+10 TMC environmental + 4 TMC sea outflow). Annual scheduled release at Biligundlu was lowered from 192 to 177.25 TMC.",
    upscNote: "Nov 20, 2026 update: SC dismissed Tamil Nadu's plea seeking ~11.72 TMC pro-rata distress release from Karnataka, reinforcing CWMA/CWRC as the technical arbiter during deficit monsoons. Classic rainfall asymmetry: upper basin (KA/KL) gets SW monsoon (Jun–Sep), lower delta (TN) gets NE monsoon (Oct–Dec)."
  },
  {
    id: "WD_KRISHNA",
    name: "Krishna Water Dispute",
    officialCode: "WD-02",
    category: "ISRWDA Tribunal Dispute",
    river: "Krishna",
    statesInvolved: "Maharashtra, Karnataka, Telangana & Andhra Pradesh",
    stateId: "TS",
    state: "Maharashtra / Karnataka / Telangana / Andhra Pradesh",
    region: "Southern",
    tribunalOrTreaty: "KWDT-I (Bachawat, 1969; Award 1973/76) & KWDT-II (Brijesh Kumar, 2004; Award 2010/13)",
    status2026: "KWDT-II award still un-notified pending SC appeals; post-2014 AP/TS bifurcation Terms of Reference (Oct 2023) adjudication ongoing",
    coords: [75.89, 16.33],
    fillColor: "#0EA5E9",
    polyCoords: [[
      [73.68, 17.95], [74.38, 18.85], [75.65, 18.55], [78.42, 17.65],
      [79.75, 17.08], [80.95, 16.45], [81.12, 15.82], [80.12, 15.52], [78.88, 15.18],
      [77.52, 14.35], [76.12, 14.48], [75.05, 15.35], [74.12, 16.45], [73.68, 17.95]
    ]],
    localImg: "assets/images/water_disputes/WD_KRISHNA.webp",
    fact: "KWDT-I (Bachawat) allocated 2,060 TMC at 75% dependability (MH 560, KA 700, united AP 800 TMC). KWDT-II (Brijesh Kumar) re-assessed 2,578 TMC at 65% dependability (MH 666, KA 907, united AP 1,005 TMC) and allowed raising Almatti Dam height from 519.6 m to 524.256 m. After Telangana's 2014 creation, TS & AP operate under an interim 299:512 TMC split of the 811 TMC baseline.",
    upscNote: "Union Govt issued fresh Terms of Reference (Oct 2023) under Sec. 3 of ISRWDA 1956 asking KWDT-II to decide project-wise Krishna allocations between Telangana and Andhra Pradesh—without reopening MH/KA's settled shares. Key flashpoints: Almatti height, Srisailam/Nagarjuna Sagar power-vs-irrigation drawdown & Pothireddypadu head regulator."
  },
  {
    id: "WD_GODAVARI",
    name: "Godavari Water Dispute",
    officialCode: "WD-03",
    category: "ISRWDA Tribunal Dispute",
    river: "Godavari",
    statesInvolved: "Maharashtra, Telangana, Andhra Pradesh, Karnataka, Madhya Pradesh, Odisha & Chhattisgarh",
    stateId: "MH",
    state: "MH / TS / AP / KA / MP / OD / CG",
    region: "Central",
    tribunalOrTreaty: "Godavari Water Disputes Tribunal (GWDT, Bachawat, 1969; Final Award 1980)",
    status2026: "GWDT 1980 award remains operative; downstream friction persists around Kaleshwaram, Polavaram & Babli projects",
    coords: [79.89, 18.71],
    fillColor: "#2563EB",
    polyCoords: [[
      [73.55, 20.02], [75.12, 20.92], [77.15, 21.48], [79.05, 22.02], [80.75, 21.42],
      [81.95, 20.22], [82.65, 19.02], [82.22, 16.95], [81.08, 16.58], [79.65, 17.55],
      [77.82, 18.12], [76.22, 18.68], [74.65, 19.05], [73.55, 20.02]
    ]],
    localImg: "assets/images/water_disputes/WD_GODAVARI.webp",
    fact: "India's largest peninsular river basin ('Dakshin Ganga', ~3.13 lakh km²) spans 7 states (incl. a tiny Karnataka corner in Bidar). Unlike KWDT-I's rigid quantitative split, Justice Bachawat's GWDT (1980) endorsed bilateral/multilateral inter-state agreements (1975–79) specifying project-wise water use and dam reservoir levels (Jayakwadi, Sri Ram Sagar, Inchampalli, Polavaram).",
    upscNote: "Classic Prelims trap: Remember Godavari Tribunal was headed by Justice R.S. Bachawat simultaneously with Krishna (KWDT-I)! Note the 7 basin states: MH, TS, AP, CG, OD, MP & KA (many aspirants forget Karnataka!). Key tributaries: Pranahita, Indravati, Sabari, Manjira & Penganga."
  },
  {
    id: "WD_NARMADA",
    name: "Narmada Water Dispute",
    officialCode: "WD-04",
    category: "ISRWDA Tribunal Dispute",
    river: "Narmada",
    statesInvolved: "Madhya Pradesh, Gujarat, Maharashtra & Rajasthan",
    stateId: "GJ",
    state: "Madhya Pradesh / Gujarat / Maharashtra / Rajasthan",
    region: "Western",
    tribunalOrTreaty: "Narmada Water Disputes Tribunal (NWDT, 1969; Final Award 1979); Narmada Control Authority (NCA)",
    status2026: "Sardar Sarovar operating at full 138.68 m FRL (achieved 2017); periodic disputes over R&R parity, power-share dues & canal releases",
    coords: [73.75, 21.83],
    fillColor: "#0D9488",
    polyCoords: [[
      [72.65, 21.65], [73.68, 22.25], [74.98, 22.45], [76.45, 22.68], [78.18, 23.08],
      [79.95, 23.42], [81.75, 22.92], [81.32, 22.22], [79.62, 22.12], [77.88, 21.85],
      [76.12, 21.52], [74.45, 21.35], [72.92, 21.42], [72.65, 21.65]
    ]],
    localImg: "assets/images/water_disputes/WD_NARMADA.webp",
    fact: "West-flowing rift-valley river (Amarkantak to Gulf of Khambhat). NWDT assessed 28 MAF utilizable flow (75% dependability): MP 18.25 MAF, Gujarat 9.0 MAF, Rajasthan 0.5 MAF & Maharashtra 0.25 MAF. Sardar Sarovar Dam (Kevadia / Ekta Nagar) reached its full reservoir level of 138.68 m (455 ft) in 2017; Narmada Control Authority (NCA) enforces compliance and R&R.",
    upscNote: "All-time UPSC Prelims favourite: RAJASTHAN is a NON-RIPARIAN party and beneficiary (0.5 MAF via Narmada Main Canal into Jalore/Barmer) in the NWDT! Power-sharing from Sardar Sarovar's 1,450 MW complex is split: MP 57%, MH 27% & GJ 16% (GJ bears main irrigation cost)."
  },
  {
    id: "WD_MAHADAYI",
    name: "Mahadayi (Mandovi) Water Dispute",
    officialCode: "WD-05",
    category: "ISRWDA Tribunal Dispute",
    river: "Mahadayi (Mandovi)",
    statesInvolved: "Goa, Karnataka & Maharashtra",
    stateId: "GA",
    state: "Goa / Karnataka / Maharashtra",
    region: "Western",
    tribunalOrTreaty: "Mahadayi Water Disputes Tribunal (MWDT, 2010; Final Award Aug 2018, notified Feb 2020)",
    status2026: "Karnataka's revised Kalasa–Banduri DPR faces forest/wildlife clearance blocks & Goa's SC/NBWL opposition over Mhadei WLS",
    coords: [74.36, 15.63],
    fillColor: "#14B8A6",
    polyCoords: [[
      [73.78, 15.52], [74.02, 15.72], [74.32, 15.86], [74.66, 15.76], [74.74, 15.54],
      [74.54, 15.32], [74.16, 15.26], [73.84, 15.36], [73.78, 15.52]
    ]],
    localImg: "assets/images/water_disputes/WD_MAHADAYI.webp",
    fact: "West-flowing rain-fed river rising in Belagavi (Karnataka), clipping Maharashtra, and emptying into the Arabian Sea at Panaji (Goa) as Mandovi. MWDT 2018 award (notified 2020) allocated 13.42 TMC to Karnataka (5.5 TMC consumptive + 8.02 TMC power; incl. 3.9 TMC for Kalasa–Banduri drinking-water diversion to the Malaprabha/Krishna basin), 1.33 TMC to MH & 24 TMC in-basin to Goa.",
    upscNote: "Key Prelims pair: Kalasa–Banduri Nala Project = diverting Mahadayi tributaries eastward into the MALAPRABHA River (Krishna basin) to supply Hubballi–Dharwad! Environmental flashpoint: Mhadei Wildlife Sanctuary (Goa), Bhimgad WLS (KA) & Dudhsagar Falls."
  },
  {
    id: "WD_RAVI_BEAS",
    name: "Ravi & Beas Water Dispute (SYL Canal)",
    officialCode: "WD-06",
    category: "ISRWDA Tribunal Dispute",
    river: "Ravi & Beas (Eastern Indus Rivers)",
    statesInvolved: "Punjab, Haryana & Rajasthan",
    stateId: "PB",
    state: "Punjab / Haryana / Rajasthan",
    region: "Northern",
    tribunalOrTreaty: "1981 Tripartite Agreement & Eradi Tribunal (1986; Report 1987); 2016 SC Advisory Opinion (Art. 143)",
    status2026: "SYL Canal remains incomplete despite SC directives (2002, 2016, 2023–25 mediation); Eradi Tribunal final report still un-notified",
    coords: [76.59, 30.69],
    fillColor: "#1D4ED8",
    polyCoords: [[
      [74.45, 30.85], [75.38, 32.15], [76.22, 32.85], [77.38, 32.35], [77.42, 31.42],
      [76.82, 30.65], [76.35, 29.72], [74.92, 29.68], [73.65, 29.15], [73.32, 29.88],
      [74.45, 30.85]
    ]],
    localImg: "assets/images/water_disputes/WD_RAVI_BEAS.webp",
    fact: "Covers surplus waters of the Eastern Rivers (Ravi & Beas) allocated to India under IWT 1960. The 1981 agreement split 17.17 MAF (RJ 8.60, PB 4.22, HR 3.50, J&K 0.65, Delhi 0.20). Eradi Tribunal (1986/87) re-assessed surplus at 18.28 MAF (PB 5.0, HR 3.83, RJ 8.60). The 214-km Sutlej–Yamuna Link (SYL) Canal (122 km in PB, 92 km in HR) is meant to convey Haryana's share.",
    upscNote: "Constitutional landmark: Punjab Termination of Agreements Act, 2004 unilaterally scrapped past accords — struck down as unconstitutional by SC's 2016 Presidential Reference (Article 143)! Also note Rajasthan is the LARGEST beneficiary via the Indira Gandhi Canal (Harike Barrage)."
  },
  {
    id: "WD_VAMSADHARA",
    name: "Vamsadhara Water Dispute",
    officialCode: "WD-07",
    category: "ISRWDA Tribunal Dispute",
    river: "Vamsadhara",
    statesInvolved: "Andhra Pradesh & Odisha",
    stateId: "AP",
    state: "Andhra Pradesh / Odisha",
    region: "Eastern",
    tribunalOrTreaty: "Vamsadhara Water Disputes Tribunal (VWDT, 2010; Final Award Sept 2017; Supplementary Report 2021)",
    status2026: "Notification/execution delayed by Odisha's SC objections on Neradi Barrage land acquisition (~106 acres); AP–OD bilateral talks active",
    coords: [83.88, 18.78],
    fillColor: "#0369A1",
    polyCoords: [[
      [83.15, 19.65], [83.62, 19.95], [84.12, 19.65], [84.35, 18.88], [84.22, 18.32],
      [83.82, 18.26], [83.52, 18.68], [83.18, 19.12], [83.15, 19.65]
    ]],
    localImg: "assets/images/water_disputes/WD_VAMSADHARA.webp",
    fact: "Independent east-flowing river rising in the Eastern Ghats of Kalahandi/Rayagada (Odisha) and entering the Bay of Bengal at Kalingapatnam (Srikakulam, AP). VWDT upheld 50:50 sharing of ~115 TMC yield between Odisha and AP, clearing AP's proposed Neradi Barrage and the Katragada side weir (feeding Gotta Barrage) subject to ~106 acres in Odisha.",
    upscNote: "Easy Prelims location trap: Neradi Barrage & Katragada side weir belong to the VAMSADHARA River (AP–Odisha), NOT Nagavali or Godavari! Notice Odisha shares major river disputes with BOTH Chhattisgarh (Mahanadi) and Andhra Pradesh (Vamsadhara & Polavaram backwaters)."
  },
  {
    id: "WD_MAHANADI",
    name: "Mahanadi Water Dispute",
    officialCode: "WD-08",
    category: "ISRWDA Tribunal Dispute",
    river: "Mahanadi",
    statesInvolved: "Odisha & Chhattisgarh",
    stateId: "OD",
    state: "Odisha / Chhattisgarh",
    region: "Eastern",
    tribunalOrTreaty: "Mahanadi Water Disputes Tribunal (MWDT, constituted March 2018 under SC directive)",
    status2026: "Still adjudicating (tenure extended beyond 2025/2026); Odisha alleges CG's 6 upstream industrial barrages cut Hirakud dry-season inflows",
    coords: [83.87, 21.57],
    fillColor: "#0F766E",
    polyCoords: [[
      [80.65, 20.38], [80.85, 21.65], [81.95, 22.85], [83.42, 22.58], [84.72, 21.75],
      [86.42, 20.72], [86.82, 20.22], [85.38, 19.95], [83.78, 19.85], [82.12, 19.65],
      [80.88, 19.92], [80.65, 20.38]
    ]],
    localImg: "assets/images/water_disputes/WD_MAHANADI.webp",
    fact: "Third-largest peninsular river basin. Constituted in March 2018 after SC intervention, MWDT is adjudicating Odisha's complaint that Chhattisgarh constructed six large industrial barrages (Kalma, Saradih, Sheorinarayan, Samoda, Basantpur & Mirouni) across the upper basin, slashing non-monsoon inflows into Odisha's Hirakud Dam (Sambalpur, 1957).",
    upscNote: "Constituted under ISRWDA 1956 (which mandates 3+2 = 5 yr max time limit under 2002 Amendment, though extended in practice). Note Mahanadi rises near Sihawa (Dhamtari, CG), receives Seonath, Hasdeo, Mand, Ib, Ong & Tel, and builds a massive delta at Paradip / Bhitarkanika coast."
  },

  // =========================================================================
  // 2. INTER-STATE DAM & CANAL FRICTION — 5 ITEMS
  // =========================================================================
  {
    id: "WD_MULLAPERIYAR",
    name: "Mullaperiyar Dam Dispute",
    officialCode: "WD-09",
    category: "Inter-State Dam & Canal Friction",
    river: "Periyar (Mullayar–Periyar confluence)",
    statesInvolved: "Kerala & Tamil Nadu",
    stateId: "KL",
    state: "Kerala / Tamil Nadu",
    region: "Southern",
    tribunalOrTreaty: "1886 Periyar Lease Agreement (999-yr, Travancore–Madras); SC 2006 & May 2014 Constitution Bench Rulings",
    status2026: "Operated by TN inside KL at 142 ft FRL; Supervisory Committee monitors dam safety while Kerala presses for a new dam",
    coords: [77.14, 9.53],
    fillColor: "#D97706",
    polyCoords: [[
      [76.82, 9.48], [76.95, 9.72], [77.26, 9.88], [77.58, 9.82], [77.82, 9.65],
      [77.78, 9.35], [77.45, 9.25], [77.08, 9.28], [76.82, 9.48]
    ]],
    localImg: "assets/images/water_disputes/WD_MULLAPERIYAR.webp",
    fact: "Built 1887–1895 (lime-surkhi masonry gravity dam) by Col. John Pennycuick, Mullaperiyar sits physically inside Kerala's Idukki district (Periyar Tiger Reserve) but is operated and maintained by Tamil Nadu under a 999-year lease (1886, renewed 1970). Water is diverted eastward via tunnel into the rain-shadow Vaigai basin (5 southern TN districts).",
    upscNote: "Supreme Court May 2014 Constitution Bench struck down Kerala's 2006 Dam Safety Amendment Act (limiting water to 136 ft) as unconstitutional and restored permissible storage to 142 ft (eventual target 152 ft post-strengthening). Compare: Idukki Dam sits downstream on the same Periyar River."
  },
  {
    id: "WD_POLAVARAM",
    name: "Polavaram Project Dispute",
    officialCode: "WD-10",
    category: "Inter-State Dam & Canal Friction",
    river: "Godavari (Godavari–Krishna Link)",
    statesInvolved: "Andhra Pradesh vs Odisha, Chhattisgarh & Telangana",
    stateId: "AP",
    state: "Andhra Pradesh / Odisha / Chhattisgarh / Telangana",
    region: "Southern",
    tribunalOrTreaty: "GWDT (1980 clearances); National Project under AP Reorganisation Act, 2014 (Sec. 90); Polavaram Project Authority (PPA)",
    status2026: "Under active construction with revised Union funding; OD & CG contest backwater submergence levels & R&R in Malkangiri/Sukma",
    coords: [81.65, 17.27],
    fillColor: "#EA580C",
    polyCoords: [[
      [80.78, 17.32], [80.98, 17.92], [81.55, 18.25], [82.05, 18.08], [82.18, 17.52],
      [81.98, 16.92], [81.35, 16.65], [80.65, 16.58], [80.58, 17.02], [80.78, 17.32]
    ]],
    localImg: "assets/images/water_disputes/WD_POLAVARAM.webp",
    fact: "Indira Sagar Polavaram Project (Eluru district, AP) transfers ~80 TMC of surplus Godavari water to the Krishna basin (Prakasam Barrage, supplementing Pattiseema lift scheme) and generates ~960 MW power. Backwaters stretch up the Godavari, Sabari & Sileru channels into Telangana, Chhattisgarh (Sukma) and Odisha (Malkangiri), threatening tribal/PVTG habitations.",
    upscNote: "Declared a NATIONAL PROJECT under Section 90 of the Andhra Pradesh Reorganisation Act, 2014 (100% irrigation-component funding borne by Union Govt via PPA). Prelims trap: Polavaram submerges parts of Papikonda National Park & borders Koya/Kondareddi tribal belts."
  },
  {
    id: "WD_PAP",
    name: "Parambikulam–Aliyar Project (PAP)",
    officialCode: "WD-11",
    category: "Inter-State Dam & Canal Friction",
    river: "Bharathapuzha, Chalakudy & Periyar Basins",
    statesInvolved: "Tamil Nadu & Kerala",
    stateId: "TN",
    state: "Tamil Nadu / Kerala",
    region: "Southern",
    tribunalOrTreaty: "1970 Inter-State PAP Agreement (retrospective from Nov 1958; periodic 30-year review clause)",
    status2026: "Comprehensive 30-year review overdue since 2018; recurring monsoon friction over Sholayar/Chalakudy releases & Athirappilly inflows",
    coords: [76.78, 10.39],
    fillColor: "#F59E0B",
    polyCoords: [[
      [76.42, 10.35], [76.58, 10.72], [77.08, 10.82], [77.42, 10.58], [77.38, 10.22],
      [77.02, 10.08], [76.58, 10.12], [76.42, 10.35]
    ]],
    localImg: "assets/images/water_disputes/WD_PAP.webp",
    fact: "An ingenious 8-dam inter-basin diversion network across the Anaimalai Hills (Western Ghats): Nirar, Sholayar, Parambikulam, Thunakadavu, Peruvaripallam, Upper Aliyar, Aliyar & Tirumurthy. It diverts west-flowing rivers eastward into Coimbatore & Tiruppur rain-shadow plains (TN) while obligating statutory annual releases back to Kerala (Chitturpuzha & Chalakudy).",
    upscNote: "Key Prelims distinction: Both Mullaperiyar AND Parambikulam–Aliyar (PAP) involve east-ward diversion of west-flowing Kerala rivers into Tamil Nadu! Remember PAP affects the Chalakudy River ecosystem (home to the scenic Athirappilly waterfalls) & Parambikulam Tiger Reserve."
  },
  {
    id: "WD_BABLI",
    name: "Babli Barrage Dispute",
    officialCode: "WD-12",
    category: "Inter-State Dam & Canal Friction",
    river: "Godavari",
    statesInvolved: "Maharashtra vs Telangana (formerly united AP)",
    stateId: "MH",
    state: "Maharashtra / Telangana",
    region: "Western",
    tribunalOrTreaty: "1975 Pochampad (SRSP) Agreement; Supreme Court Judgment (Feb 2013)",
    status2026: "Managed by 3-member CWC-led Supervisory Committee; all 14 crest gates stay open July 1 – Oct 28 annually per SC order",
    coords: [77.82, 18.88],
    fillColor: "#B45309",
    polyCoords: [[
      [77.12, 19.05], [77.52, 19.32], [78.15, 19.22], [78.58, 18.92], [78.48, 18.58],
      [77.95, 18.48], [77.38, 18.62], [77.12, 19.05]
    ]],
    localImg: "assets/images/water_disputes/WD_BABLI.webp",
    fact: "Babli Barrage (Nanded district, Maharashtra) was built within the reservoir submergence area of Telangana's Sri Ram Sagar Project (SRSP / Pochampad). Downstream united AP challenged it alleging illegal diversion of Godavari water. In Feb 2013, the SC allowed MH to retain Babli for 2.74 TMC local/drinking use (max 0.6 TMC non-monsoon) under strict gate-operation rules.",
    upscNote: "Exact Prelims date trap: Under the SC 2013 Babli ruling, Maharashtra MUST lift ALL 14 crest gates open during the monsoon window — July 1 to October 28 — and close them on October 29 under a 3-member Supervisory Committee (CWC + MH + TS)."
  },
  {
    id: "WD_MEKEDATU",
    name: "Mekedatu Reservoir Proposal",
    officialCode: "WD-13",
    category: "Inter-State Dam & Canal Friction",
    river: "Cauvery (Arkavathi–Cauvery Confluence)",
    statesInvolved: "Karnataka vs Tamil Nadu",
    stateId: "KA",
    state: "Karnataka / Tamil Nadu",
    region: "Southern",
    tribunalOrTreaty: "CWMA / CWC Technical Scrutiny; Supreme Court Petitions (2021–2026)",
    status2026: "Stalled pending downstream TN consent, MoEFCC forest/wildlife clearances (Cauvery WLS) & CWMA/CWC DPR approval",
    coords: [77.45, 12.26],
    fillColor: "#CA8A04",
    polyCoords: [[
      [76.98, 12.35], [77.22, 12.68], [77.62, 12.68], [77.82, 12.38], [77.78, 12.02],
      [77.48, 11.92], [77.12, 12.02], [76.98, 12.35]
    ]],
    localImg: "assets/images/water_disputes/WD_MEKEDATU.webp",
    fact: "Proposed ~67.16 TMC balancing reservoir and 400 MW hydropower plant at Mekedatu ('Goat's Leap' deep gorge) near Kanakapura, downstream of the Arkavathi–Cauvery confluence and just upstream of Biligundlu (TN border). Karnataka proposes supplying ~4.75 TMC drinking water to Bengaluru; Tamil Nadu opposes citing violation of the 2007/2018 Cauvery award.",
    upscNote: "Ecological flashpoint: Reservoir submergence (~5,000+ ha) threatens core forest and elephant-migration corridors inside the Cauvery Wildlife Sanctuary (home to Mahseer fish & Grizzled Giant Squirrel). Note Mekedatu lies UPSTREAM of Mettur Dam (TN) but DOWNSTREAM of KRS & Kabini."
  },

  // =========================================================================
  // 3. TRANSBOUNDARY RIVER TREATIES (INDIA + NEIGHBOURS) — 5 ITEMS
  // =========================================================================
  {
    id: "WD_INDUS_TREATY",
    name: "Indus Waters Treaty (1960)",
    officialCode: "WD-14",
    category: "Transboundary River Treaty",
    river: "Indus System (Indus, Jhelum, Chenab | Ravi, Beas, Sutlej)",
    statesInvolved: "India (J&K, Ladakh, HP, PB, HR, RJ) & Pakistan",
    stateId: "JK",
    state: "J&K / Ladakh / HP / PB / HR / RJ — Pakistan",
    region: "Northern",
    tribunalOrTreaty: "Indus Waters Treaty (Sept 19, 1960; World Bank brokered); Permanent Indus Commission (PIC)",
    status2026: "ABEYANCE: Held in abeyance by India since Apr 23, 2025 (post-Pahalgam); Aug 31, 2026 Hague CoA ruling restricted 850 MW Ratle HEP — India rejects jurisdiction & maintains abeyance thru Nov 2026",
    coords: [75.81, 33.17],
    fillColor: "#7C3AED",
    polyCoords: [[
      [73.55, 32.05], [73.95, 33.65], [74.45, 34.85], [75.65, 35.15], [77.15, 34.95],
      [78.95, 34.15], [78.85, 32.45], [77.45, 31.18], [75.55, 30.85], [74.12, 31.02],
      [73.55, 32.05]
    ]],
    localImg: "assets/images/water_disputes/WD_INDUS_TREATY.webp",
    fact: "Brokered by the World Bank (Sept 1960), assigning 3 Eastern Rivers (Ravi, Beas, Sutlej — ~20% total flow) to India for unrestricted use and 3 Western Rivers (Indus, Jhelum, Chenab — ~80% flow) to Pakistan, with India permitted run-of-the-river HEP & limited storage (e.g., 330 MW Kishanganga on Jhelum/Neelum, 850 MW Ratle & Baglihar on Chenab, Sawalkot, Tulbul/Wular).",
    upscNote: "MAJOR 2025–2026 CURRENT AFFAIRS: (1) Apr 23, 2025: Post-Pahalgam attack, India placed IWT in ABEYANCE for the first time since 1960. (2) Aug 31, 2026: Hague Court of Arbitration ruled on pondage/freeboard limits for 850 MW Ratle HEP (Chenab, Kishtwar); India rejected its legality & maintained abeyance through Nov 2026. Memorise 3-tier dispute ladder: PIC → Neutral Expert → Court of Arbitration."
  },
  {
    id: "WD_FARAKKA_TREATY",
    name: "Ganga–Farakka Water Sharing Treaty (1996)",
    officialCode: "WD-15",
    category: "Transboundary River Treaty",
    river: "Ganga (Padma / Bhagirathi–Hooghly)",
    statesInvolved: "India (West Bengal, Bihar, UP) & Bangladesh",
    stateId: "WB",
    state: "West Bengal — Bangladesh",
    region: "Eastern",
    tribunalOrTreaty: "Ganga Waters Treaty (Dec 12, 1996; 30-year term); Joint Rivers Commission (JRC)",
    status2026: "DEC 2026 MILESTONE: 30-year treaty term expires / up for renewal in December 2026 amid active India–Bangladesh JRC review talks",
    coords: [87.93, 24.80],
    fillColor: "#9333EA",
    polyCoords: [[
      [85.85, 25.45], [87.12, 25.52], [88.08, 25.12], [88.45, 24.38], [88.88, 22.92],
      [88.65, 21.78], [87.85, 22.15], [87.58, 23.62], [86.85, 24.75], [85.85, 25.45]
    ]],
    localImg: "assets/images/water_disputes/WD_FARAKKA_TREATY.webp",
    fact: "Signed Dec 12, 1996 for a 30-year renewable term governing dry-season (Jan 1 – May 31) sharing at Farakka Barrage (Murshidabad, WB, built 1975 to divert water into the Bhagirathi–Hooghly to flush Kolkata Port). In 10-day cycles: flow ≥75,000 cusecs → India 40,000 cusecs; 70,000–75,000 → Bangladesh 35,000; ≤70,000 → 50:50 split (each gets 35,000 guaranteed in alternating 10-day slabs, Mar 11–May 10).",
    upscNote: "HIGH-YIELD 2026–27 PRELIMS TOPIC: The 1996 Treaty's 30-year term concludes in DECEMBER 2026! Unlike earlier 1977 short-term agreements, the 1996 treaty allows renewal by mutual consent (and review every 5 years). Bihar frequently opposes Farakka Barrage citing severe siltation and monsoon backwater floods."
  },
  {
    id: "WD_TEESTA",
    name: "Teesta River Water Dispute",
    officialCode: "WD-16",
    category: "Transboundary River Treaty",
    river: "Teesta (Brahmaputra / Jamuna tributary)",
    statesInvolved: "India (Sikkim, West Bengal) & Bangladesh",
    stateId: "SK",
    state: "Sikkim / West Bengal — Bangladesh",
    region: "North-Eastern",
    tribunalOrTreaty: "1983 Ad-hoc Accord; 2011 Stalled Interim Draft Treaty (India–Bangladesh)",
    status2026: "No permanent treaty signed due to WB federal objections; acute geopolitical concern over China's Teesta restoration project interest",
    coords: [88.58, 26.76],
    fillColor: "#A855F7",
    polyCoords: [[
      [88.08, 27.62], [88.48, 28.05], [88.95, 27.85], [89.08, 27.08], [89.18, 26.32],
      [88.62, 26.15], [88.18, 26.62], [88.02, 27.18], [88.08, 27.62]
    ]],
    localImg: "assets/images/water_disputes/WD_TEESTA.webp",
    fact: "Originates near Tso Lhamo / Pauhunri glacier in Sikkim, plunges through northern WB (Gajoldoba Teesta Barrage) and joins the Jamuna (Brahmaputra) in Bangladesh. The 1983 ad-hoc split gave India 39%, Bangladesh 36% (25% unallocated). The stalled 2011 interim draft proposed 42.5% (India) and 37.5% (Bangladesh) during the dry season (20% river reserve).",
    upscNote: "Polity & IR intersection: Under Article 253, Parliament has power to implement international treaties without state consent, yet India follows cooperative federalism (WB cites irrigation needs in North Bengal). Watch the strategic link: China pitched a ~$1B Teesta River Comprehensive Management & Restoration Project inside Bangladesh."
  },
  {
    id: "WD_MAHAKALI",
    name: "Mahakali (Sharda) Treaty (1996)",
    officialCode: "WD-17",
    category: "Transboundary River Treaty",
    river: "Mahakali (Sharda / Kali)",
    statesInvolved: "India (Uttarakhand, UP) & Nepal",
    stateId: "UK",
    state: "Uttarakhand / Uttar Pradesh — Nepal",
    region: "Northern",
    tribunalOrTreaty: "Mahakali Treaty (Feb 1996; 75-year validity); Pancheshwar Development Authority (PDA)",
    status2026: "Pancheshwar Multipurpose Project DPR stalled over water-benefit sharing & sovereignty disputes; linked to Kalapani boundary row",
    coords: [80.12, 29.07],
    fillColor: "#6D28D9",
    polyCoords: [[
      [79.72, 29.85], [80.22, 30.28], [80.92, 30.18], [80.65, 29.35], [80.32, 28.62],
      [79.92, 28.58], [79.68, 29.22], [79.72, 29.85]
    ]],
    localImg: "assets/images/water_disputes/WD_MAHAKALI.webp",
    fact: "Signed in Feb 1996 (75-year term), covering integrated development of the boundary river Mahakali (called Sharda in the plains) — encompassing the colonial Sarada Barrage (1920), Tanakpur Barrage (1992), and proposed Pancheshwar Multipurpose Project (~5,040–6,480 MW peak hydro + irrigation). Equal entitlement principle applies except for existing consumptive uses.",
    upscNote: "Cartographic overlap trap: The Mahakali Treaty treats the river as a border river, directly connecting to the Kalapani–Lipulekh–Limpiyadhura boundary dispute (Sugauli Treaty 1816). Nepal claims Limpiyadhura as Kali's origin stream, while India administers Kalapani (Pithoragarh, UK)."
  },
  {
    id: "WD_KOSI_GANDAK",
    name: "Kosi & Gandak River Treaties",
    officialCode: "WD-18",
    category: "Transboundary River Treaty",
    river: "Kosi & Gandak (Left-bank Himalayan Ganga tributaries)",
    statesInvolved: "India (Bihar, UP) & Nepal",
    stateId: "BR",
    state: "Bihar / Uttar Pradesh — Nepal",
    region: "Eastern",
    tribunalOrTreaty: "Kosi Agreement (1954, rev. 1966) & Gandak Agreement (1959, rev. 1964); JCIFM",
    status2026: "Annual Bihar flood-management friction over barrage releases; proposed Sapta Kosi High Dam DPR remains stalled in Nepal",
    coords: [86.93, 26.52],
    fillColor: "#4F46E5",
    polyCoords: [[
      [83.78, 27.32], [84.95, 27.18], [86.18, 26.75], [87.48, 26.45], [87.58, 25.42],
      [86.42, 25.32], [85.05, 25.62], [83.85, 26.45], [83.78, 27.32]
    ]],
    localImg: "assets/images/water_disputes/WD_KOSI_GANDAK.webp",
    fact: "Bilateral flood-control & irrigation treaties on two massive silt-laden Himalayan rivers flowing from Nepal into North Bihar. Kosi ('Sorrow of Bihar', famous for 120 km westward channel shift) is regulated at Birpur/Bhimnagar Barrage inside Nepal near Supaul; Gandak (Narayani) is regulated at Valmikinagar (Bhainsalotan) Barrage serving Bihar, UP & Nepal.",
    upscNote: "Memorise exact barrages & dates: Kosi Agreement = 1954 (rev. 1966), Birpur/Bhimnagar Barrage | Gandak Agreement = 1959 (rev. 1964), Valmikinagar Barrage. Proposed Sapta Kosi High Dam (in Nepal) faces resistance over large displacement and perceived asymmetric treaty terms (recall 2008 Kosi breach at Kusaha!)."
  }
];

const WATER_DISPUTES_PRELIMS_QS = [
  {
    id: "WDQ_1",
    stateId: "KA",
    question: "Under Article 262 of the Indian Constitution, Parliament may by law provide for the adjudication of any dispute with respect to inter-State rivers. Which specific authority does Article 262(2) empower Parliament to exercise?",
    options: [
      "Direct the President to appoint a permanent Chief Justice of Water Disputes",
      "Exclude the jurisdiction of the Supreme Court and all other courts in such disputes",
      "Transfer 'Water' from the State List (Entry 17) to the Concurrent List",
      "Empower the Inter-State Council to issue binding decrees equal to High Court writs"
    ],
    answer: "Exclude the jurisdiction of the Supreme Court and all other courts in such disputes",
    explanation: "Article 262(2) uniquely enables Parliament to bar the jurisdiction of the Supreme Court and other courts over inter-State river water disputes (bypassing Article 131 original jurisdiction). However, tribunals' awards can still face SC Special Leave Petitions under Article 136."
  },
  {
    id: "WDQ_2",
    stateId: "DL",
    question: "With reference to the Inter-State River Water Disputes Act (ISRWDA), 1956 and the River Boards Act, 1956, consider the following statements:\n1. Both Acts were enacted by Parliament under Entry 56 of the Union List / Article 262.\n2. Multiple advisory River Boards have been constituted across peninsular basins under the River Boards Act, 1956.\nWhich of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: "1 only",
    explanation: "Statement 1 is correct (ISRWDA 1956 uses Art. 262; River Boards Act 1956 uses Entry 56 of Union List). Statement 2 is a classic trap: NOT A SINGLE River Board has ever been established under the River Boards Act, 1956 — all existing boards (like CWMA, BBMB, Betwa) were set up under separate Acts or awards!"
  },
  {
    id: "WDQ_3",
    stateId: "KA",
    question: "In the Cauvery Water Dispute, which significant judicial development occurred on November 20, 2026?",
    options: [
      "The Supreme Court raised Karnataka's annual share from 284.75 TMC to 300 TMC",
      "The Supreme Court dissolved the Cauvery Water Management Authority (CWMA)",
      "The Supreme Court dismissed Tamil Nadu's plea seeking ~11.72 TMC pro-rata distress release from Karnataka",
      "The Supreme Court granted final environmental clearance for the Mekedatu dam project"
    ],
    answer: "The Supreme Court dismissed Tamil Nadu's plea seeking ~11.72 TMC pro-rata distress release from Karnataka",
    explanation: "On Nov 20, 2026, the Supreme Court dismissed Tamil Nadu's plea for ~11.72 TMC pro-rata distress-period water release from Karnataka, leaving deficit-monsoon determination to the CWMA and CWRC under the modified 2018 allocation (TN 404.25, KA 284.75, KL 30, PY 7 TMC)."
  },
  {
    id: "WDQ_4",
    stateId: "TS",
    question: "Why did the Union Government issue fresh Terms of Reference (ToR) to the Krishna Water Disputes Tribunal-II (Brijesh Kumar Tribunal) in October 2023?",
    options: [
      "To re-allocate Maharashtra's settled KWDT-I share in favour of Goa",
      "To decide project-wise Krishna water allocations between Telangana and Andhra Pradesh post-2014 bifurcation",
      "To permanently cap Almatti Dam height at 505 metres",
      "To integrate the Cauvery and Krishna river-linking quotas under one award"
    ],
    answer: "To decide project-wise Krishna water allocations between Telangana and Andhra Pradesh post-2014 bifurcation",
    explanation: "Following Telangana's creation (2014), the 2023 ToR under Sec. 3 of ISRWDA tasked KWDT-II with adjudicating equitable project-wise allocations between TS and AP out of united AP's share (without disturbing Maharashtra and Karnataka's settled allocations)."
  },
  {
    id: "WDQ_5",
    stateId: "GJ",
    question: "Which NON-RIPARIAN State is an official party and beneficiary under the Narmada Water Disputes Tribunal (NWDT, 1979) Award?",
    options: ["Uttar Pradesh", "Rajasthan", "Chhattisgarh", "Karnataka"],
    answer: "Rajasthan",
    explanation: "Although the Narmada does NOT flow through Rajasthan, NWDT (1979) awarded Rajasthan 0.5 MAF (out of 28 MAF utilizable flow) via the Narmada Main Canal to irrigate arid Jalore and Barmer districts. Shares: MP 18.25, GJ 9.0, RJ 0.5, MH 0.25 MAF."
  },
  {
    id: "WDQ_6",
    stateId: "GA",
    question: "The Kalasa–Banduri Nala project, central to the Mahadayi (Mandovi) Water Dispute between Goa and Karnataka, proposes to divert tributary waters into which river basin?",
    options: ["Cauvery basin via Kabini", "Krishna basin via Malaprabha", "Tungabhadra basin via Bhadra", "Sharavati basin via Linganamakki"],
    answer: "Krishna basin via Malaprabha",
    explanation: "Kalasa–Banduri seeks to divert ~3.9 TMC (per MWDT 2018 award) from west-flowing Mahadayi tributaries eastward into the Malaprabha River (a tributary of the Krishna) to meet drinking-water needs of Hubballi–Dharwad. Goa opposes citing Mhadei Wildlife Sanctuary impacts."
  },
  {
    id: "WDQ_7",
    stateId: "PB",
    question: "Which constitutional mechanism did the Supreme Court invoke in 2016 to hold the Punjab Termination of Agreements Act, 2004 (affecting the SYL Canal) unconstitutional?",
    options: [
      "Original Jurisdiction under Article 131",
      "Advisory Jurisdiction / Presidential Reference under Article 143",
      "Special Leave Petition under Article 136",
      "Writ of Mandamus under Article 32"
    ],
    answer: "Advisory Jurisdiction / Presidential Reference under Article 143",
    explanation: "In 2004, the President referred Punjab's Termination of Agreements Act to the SC under Article 143. In November 2016, a 5-judge Constitution Bench ruled unanimously that a State cannot unilaterally abrogate an inter-State water agreement validated by Parliament/courts."
  },
  {
    id: "WDQ_8",
    stateId: "OD",
    question: "Match the river-dispute flashpoint / tribunal with its correct pair of contesting States: 1. Neradi Barrage — AP & Odisha; 2. Hirakud Dry-Season Barrages — Odisha & Chhattisgarh; 3. Mekedatu Reservoir — Karnataka & Kerala. How many pairs are correctly matched?",
    options: ["Only one pair", "Only two pairs", "All three pairs", "None"],
    answer: "Only two pairs",
    explanation: "Pairs 1 (Neradi Barrage on Vamsadhara: AP vs OD) and 2 (Mahanadi Tribunal 2018 over CG barrages upstream of Hirakud: OD vs CG) are CORRECT. Pair 3 is incorrect: Mekedatu is a dispute between Karnataka and TAMIL NADU (not Kerala)."
  },
  {
    id: "WDQ_9",
    stateId: "KL",
    question: "With reference to the Mullaperiyar Dam, which of the following statements is CORRECT?",
    options: [
      "It is physically located in Tamil Nadu and operated by Kerala under a 99-year lease",
      "It lies inside Kerala's Periyar Tiger Reserve, is operated by Tamil Nadu under an 1886 (999-year) lease, and diverts water to the Vaigai basin",
      "The Supreme Court (2014) capped its permanent storage level at 136 feet",
      "It was built solely to generate hydropower for Kochi port"
    ],
    answer: "It lies inside Kerala's Periyar Tiger Reserve, is operated by Tamil Nadu under an 1886 (999-year) lease, and diverts water to the Vaigai basin",
    explanation: "Mullaperiyar (Idukki district, inside Periyar Tiger Reserve, Kerala) is operated by Tamil Nadu under the 1886 999-year lease (renewed 1970) to divert water eastward into the Vaigai basin. In May 2014, SC invalidated Kerala's 136-ft cap and allowed storage up to 142 ft."
  },
  {
    id: "WDQ_10",
    stateId: "AP",
    question: "Which inter-State river project was granted 'National Project' status under Section 90 of the Andhra Pradesh Reorganisation Act, 2014, linking Godavari water to the Krishna basin?",
    options: ["Kaleshwaram Lift Irrigation Project", "Almatti Upper Krishna Project", "Indira Sagar Polavaram Project", "Inchampalli Multipurpose Project"],
    answer: "Indira Sagar Polavaram Project",
    explanation: "Polavaram Project (Eluru, AP) is designated a National Project under Sec. 90 of the AP Reorganisation Act, 2014, executed with Polavaram Project Authority (PPA) oversight. Odisha & Chhattisgarh contest its backwater submergence inside Malkangiri and Sukma."
  },
  {
    id: "WDQ_11",
    stateId: "MH",
    question: "As mandated by the Supreme Court's 2013 judgment on the Babli Barrage (Godavari River), Maharashtra must keep all 14 crest gates open during which annual period to protect Telangana's Sri Ram Sagar Project inflows?",
    options: ["January 1 to May 31", "July 1 to October 28", "November 1 to February 28", "Only when reservoir crosses 95% capacity"],
    answer: "July 1 to October 28",
    explanation: "The SC (Feb 2013) allowed Maharashtra to retain Babli Barrage (Nanded) for limited local drinking needs, provided all 14 crest gates remain OPEN from July 1 to October 28 (monsoon) and close on Oct 29 under a 3-member CWC Supervisory Committee."
  },
  {
    id: "WDQ_12",
    stateId: "TN",
    question: "The Parambikulam–Aliyar Project (PAP), governed by a 1970 inter-State agreement between Tamil Nadu and Kerala, is best described as:",
    options: [
      "A single gravity dam built on the lower Cauvery delta",
      "An 8-dam inter-basin diversion scheme shifting west-flowing rivers across the Anaimalai Hills eastward into Coimbatore/Tiruppur",
      "A navigation lock canal linking Kochi and Chennai via Palakkad Gap",
      "A tidal barrier preventing seawater intrusion into Vembanad Lake"
    ],
    answer: "An 8-dam inter-basin diversion scheme shifting west-flowing rivers across the Anaimalai Hills eastward into Coimbatore/Tiruppur",
    explanation: "PAP integrates 8 dams (incl. Sholayar, Parambikulam, Thunakadavu, Peruvaripallam, Aliyar, Tirumurthy, Nirar & Upper Aliyar) harnessing west-flowing Bharathapuzha/Chalakudy/Periyar tributaries, with statutory water obligations back to Kerala."
  },
  {
    id: "WDQ_13",
    stateId: "JK",
    question: "Under the Indus Waters Treaty (1960) brokered by the World Bank, which three rivers are designated as the 'Western Rivers' allocated primarily to Pakistan?",
    options: [
      "Ravi, Beas and Sutlej",
      "Indus, Jhelum and Chenab",
      "Indus, Ravi and Sutlej",
      "Jhelum, Chenab and Beas"
    ],
    answer: "Indus, Jhelum and Chenab",
    explanation: "IWT 1960 gave Pakistan primary rights over the 3 Western Rivers (Indus, Jhelum, Chenab — ~80% volume), while India received unrestricted use of the 3 Eastern Rivers (Ravi, Beas, Sutlej — ~20% volume). India may still build run-of-the-river HEPs on Western Rivers."
  },
  {
    id: "WDQ_14",
    stateId: "JK",
    question: "Regarding the 2025–2026 status of the Indus Waters Treaty, consider the following statements:\n1. India placed the treaty in abeyance on April 23, 2025 following the Pahalgam terror attack.\n2. On August 31, 2026, a Hague Court of Arbitration issued a ruling involving restrictions on the 850 MW Ratle Hydroelectric Project (Chenab), whose jurisdiction India rejected.\nWhich of the statements given above is/are correct?",
    options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
    answer: "Both 1 and 2",
    explanation: "Both statements are correct! After putting the IWT in abeyance on April 23, 2025 (its first suspension since 1960), India rejected the Hague Court of Arbitration's Aug 31, 2026 ruling restricting Ratle HEP (850 MW, Kishtwar, Chenab) design parameters and maintained abeyance through November 2026."
  },
  {
    id: "WDQ_15",
    stateId: "WB",
    question: "The 1996 Ganga–Farakka Water Sharing Treaty between India and Bangladesh — whose 30-year duration comes up for renewal/review in December 2026 — regulates river flows primarily during which period of the year?",
    options: [
      "Peak southwest monsoon (July 1 – September 30)",
      "Dry-season lean months (January 1 – May 31) in 10-day cycles",
      "Post-monsoon cyclone window (October 1 – December 31)",
      "Round-the-year daily fixed equal quota"
    ],
    answer: "Dry-season lean months (January 1 – May 31) in 10-day cycles",
    explanation: "Signed Dec 12, 1996 for 30 years (expiring/renewable Dec 2026), the treaty governs lean dry-season flows (Jan 1 – May 31) in 10-day schedules at Farakka Barrage, guaranteeing 35,000 cusecs to Bangladesh/India in alternating critical slabs (Mar 11–May 10) if flow drops below 70,000 cusecs."
  },
  {
    id: "WDQ_16",
    stateId: "UK",
    question: "Which of the following India–neighbour transboundary river pairing(s) is/are CORRECTLY matched?\n1. Mahakali Treaty (1996) — Pancheshwar Multipurpose Project (India–Nepal)\n2. Teesta Dispute — Gajoldoba Barrage & 2011 stalled draft (India–Bangladesh)\n3. Gandak Agreement (1959) — Valmikinagar Barrage (India–Bhutan)\nSelect the correct answer using the code below:",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: "1 and 2 only",
    explanation: "Pairs 1 (Mahakali 1996 / Pancheshwar / Tanakpur–Sarada with Nepal) and 2 (Teesta / Gajoldoba with Bangladesh; 1983 ad-hoc vs stalled 2011 draft) are CORRECT. Pair 3 is incorrect: the Gandak Agreement (1959, Valmikinagar Barrage) is between India and NEPAL, not Bhutan!"
  }
];
