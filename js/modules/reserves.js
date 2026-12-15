const RESERVES_DATA = [
  { id: "T_DACHIGAM", name: "Dachigam National Park", species: "Hangul (Kashmir Stag)", state: "Jammu and Kashmir", coords: [[75.03, 34.14]], fact: "Last viable habitat of the critically endangered Kashmir Stag (Hangul)." },
  { id: "T_HEMIS", name: "Hemis National Park", species: "Snow Leopard", state: "Ladakh", coords: [[77.45, 33.90]], fact: "India's largest national park by area and globally renowned for snow leopard density." },
  { id: "T_CORBETT", name: "Jim Corbett Tiger Reserve", species: "Bengal Tiger", state: "Uttarakhand", coords: [[78.77, 29.53]], fact: "India's oldest national park (established 1936) and birthplace of Project Tiger (1973)." },
  { id: "T_DUDHWA", name: "Dudhwa Tiger Reserve", species: "Barasingha & Tiger", state: "Uttar Pradesh", coords: [[80.68, 28.50]], fact: "Terai grassland ecosystem along the Indo-Nepal border." },
  { id: "T_RANTHAMBORE", name: "Ranthambore Tiger Reserve", species: "Bengal Tiger", state: "Rajasthan", coords: [[76.50, 26.01]], fact: "Located at the junction of the Aravalli and Vindhya hill ranges around a historic fort." },
  { id: "T_GIR", name: "Gir Forest National Park", species: "Asiatic Lion", state: "Gujarat", coords: [[70.79, 21.13]], fact: "The sole natural wild habitat of the Asiatic Lion in the world." },
  { id: "T_KANHA", name: "Kanha Tiger Reserve", species: "Hard-ground Barasingha", state: "Madhya Pradesh", coords: [[80.61, 22.33]], fact: "Largest national park in Madhya Pradesh; inspired Rudyard Kipling's The Jungle Book." },
  { id: "T_BANDHAVGARH", name: "Bandhavgarh Tiger Reserve", species: "Bengal Tiger", state: "Madhya Pradesh", coords: [[81.02, 23.72]], fact: "Renowned for one of the highest densities of Royal Bengal Tigers in India." },
  { id: "T_PENCH", name: "Pench Tiger Reserve", species: "Bengal Tiger & Leopard", state: "MP / Maharashtra", coords: [[79.29, 21.77]], fact: "Straddles the southern slopes of the Satpura hills across Madhya Pradesh and Maharashtra." },
  { id: "T_TADOBA", name: "Tadoba-Andhari Reserve", species: "Bengal Tiger", state: "Maharashtra", coords: [[79.35, 20.23]], fact: "Maharashtra's oldest and largest national park in Chandrapur district." },
  { id: "T_SUNDARBANS", name: "Sundarbans Tiger Reserve", species: "Swimming Bengal Tiger", state: "West Bengal", coords: [[88.85, 21.94]], fact: "World's largest mangrove forest and UNESCO World Heritage Site." },
  { id: "T_KAZIRANGA", name: "Kaziranga National Park", species: "Greater One-Horned Rhino", state: "Assam", coords: [[93.36, 26.58]], fact: "Hosts two-thirds of the world's Great One-Horned Rhinoceroses." },
  { id: "T_MANAS", name: "Manas Tiger Reserve", species: "Pygmy Hog & Golden Langur", state: "Assam", coords: [[91.00, 26.72]], fact: "UNESCO World Heritage Site and Biosphere Reserve in the Himalayan foothills." },
  { id: "T_SIMLIPAL", name: "Simlipal Tiger Reserve", species: "Melanistic Black Tiger", state: "Odisha", coords: [[86.35, 21.75]], fact: "Famous for rare pseudo-melanistic tigers and Barehipani waterfalls." },
  { id: "T_NAGARJUNASAGAR", name: "Nagarjunasagar-Srisailam", species: "Bengal Tiger", state: "Andhra Pradesh / Telangana", coords: [[78.88, 16.08]], fact: "India's largest tiger reserve by area across the Nallamala Hills." },
  { id: "T_BANDIPUR", name: "Bandipur Tiger Reserve", species: "Tiger & Asian Elephant", state: "Karnataka", coords: [[76.62, 11.66]], fact: "Core part of the Nilgiri Biosphere Reserve alongside Nagarhole and Mudumalai." },
  { id: "T_PERIYAR", name: "Periyar Tiger Reserve", species: "Asian Elephant & Tiger", state: "Kerala", coords: [[77.18, 9.46]], fact: "Scenic elephant and tiger sanctuary around the Periyar reservoir in the Cardamom Hills." }
];
