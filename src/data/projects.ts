export interface ProjectData {
  id: number;
  category: string;
  title: string;
  location: string;
  description?: string;
  image?: string;
  area?: string;
}

export const projectCategories = [
  { id: "hospitals", label: "Hospitals" },
  { id: "hotels", label: "Hotels" },
  { id: "housing", label: "Group Housing" },
  { id: "farm-houses", label: "Farm Houses" },
  { id: "universities", label: "Universities" },
  { id: "retail-infra", label: "Infra / Retail" },
];

export const projects: ProjectData[] = [
  // Hospitals
  { id: 1, category: "hospitals", title: "FORTIS HOSPITAL, SHALIMAR BAGH, NEW DELHI", location: "NEW DELHI", image: "/projects/FORTIS HOSPITAL, SHALIMAR BAGH, NEW DELHI.png" },
  { id: 2, category: "hospitals", title: "FORTIS NURSES SCHOOL", location: "MOHALI", image: "/projects/FORTIS NURSES SCHOOL AT MOHALI.png" },
  { id: 3, category: "hospitals", title: "GNRC INSTITUTE OF MEDICAL SCIENCES", location: "GUWAHATI", image: "/projects/GNRC INSTITUTE OF MEDICAL SCIENCES, GUWAHATI.png" },
  { id: 4, category: "hospitals", title: "HCG PRIVAT HOSPITAL", location: "GURUGRAM", image: "/projects/HCG PRIVAT HOSPITAL, GURUGRAM.png" },
  { id: 5, category: "hospitals", title: "ILBS (INSTITUTE OF LIVER & BILIARY SCIENCE) HOSPITAL", location: "NEW DELHI", image: "/projects/ILBS (INSTITUTE OF LIVER & BILIARY SCIENCE) HOSPITAL PHASE-.png" },
  { id: 6, category: "hospitals", title: "KING SAUD UNIVERSITY ENDOWMENT HOSPITAL", location: "RIYADH, KSA", image: "/projects/KING SAUD UNIVERSITY ENDOWMENT HOSPITAL, RIYADH, KSA.png" },
  { id: 7, category: "hospitals", title: "LALJI, SUPER SPECIALITY HOSPITAL", location: "GORAKHPUR, U. P.", image: "/projects/LALJI, SUPER SPECIALITY HOSPITAL, GORAKHPUR, U. P..png" },
  { id: 8, category: "hospitals", title: "MALVI HOSPITAL", location: "HOSHANGABAD", image: "/projects/MALVI HOSPITAL AT HOSHANGABAD.png" },
  { id: 9, category: "hospitals", title: "MEDICA HOSPITAL", location: "KOLKATA", image: "/projects/MEDICA HOSPITAL AT KOLKATA.png" },
  { id: 10, category: "hospitals", title: "MEDICS INTERNATIONAL HOSPITAL", location: "LUCKHNOW", image: "/projects/MEDICS INTERNATIONAL HOSPITAL, LUCKHNOW..png" },
  { id: 11, category: "hospitals", title: "MEDILIFECARE MULTISPECIALTY HOSPITAL", location: "PATNA", image: "/projects/MEDILIFECARE MULTISPECIALTY HOSPITAL, PATNA.png" },
  { id: 12, category: "hospitals", title: "NAYATI MEDICITY", location: "GURUGRAM", image: "/projects/NAYATI MEDICITY, GURUGRAM.png" },
  { id: 13, category: "hospitals", title: "PARAS HMRI MULTI SPECIALITY HOSPITAL", location: "PATNA", image: "/projects/PARAS HMRI MULTI SPECIALITY HOSPITAL PATNA.png" },
  { id: 14, category: "hospitals", title: "RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE", location: "NEW DELHI", image: "/projects/RAJIV GANDHI CANCER INSTITUTE AND RESEARCH CENTRE, NEW DELHI.png" },
  { id: 15, category: "hospitals", title: "REGENCY HOSPITAL", location: "GORAKHPUR", image: "/projects/REGENCY HOSPITAL, GORAKHPUR.png" },
  { id: 16, category: "hospitals", title: "REGENCY HOSPITAL", location: "KANPUR", image: "/projects/REGENCY HOSPITAL, KANPUR.png" },
  { id: 17, category: "hospitals", title: "REGENCY HOSPITAL", location: "VARANASI", image: "/projects/REGENCY HOSPITAL, VARANASI.png" },
  { id: 18, category: "hospitals", title: "STERLING HOSPITAL", location: "BHAVNAGAR, GUJRAT", image: "/projects/STERLING HOSPITAL AT BHAVNAGAR, GUJRAT.png" },
  { id: 19, category: "hospitals", title: "STERLING HOSPITAL", location: "GANDHIDAM, GUJRAT", image: "/projects/STERLING HOSPITAL AT GANDHIDAM, GUJRAT.png" },
  { id: 20, category: "hospitals", title: "STERLING HOSPITAL; ONCOLOGY CENTRE", location: "AHMADABAD", image: "/projects/STERLING HOSPITAL; ONCOLOGY CENTRE AT AHMADABAD.png" },
  { id: 21, category: "hospitals", title: "SYNERGY (SOBHAGYA) HOSPITAL", location: "INDORE", image: "/projects/SYNERGY (SOBHAGYA) HOSPITAL AT INDORE.png" },
  { id: 22, category: "hospitals", title: "TAMBRAM HOSPITAL", location: "CHENNAI", image: "/projects/TAMBRAM HOSPITAL AT CHENNAI.png" },

  // Hotels
  { id: 23, category: "hotels", title: "5 STAR RESORT", location: "KASAULI, HIMACHAL PRADESH", image: "/projects/5 STAR RESORT AT KASAULI, HIMACHAL PRADESH.png" },
  { id: 24, category: "hotels", title: "ALOFT AIRPORT HOTEL", location: "NEW DELHI", image: "/projects/ALOFT AIRPORT HOTEL.png" },
  { id: 25, category: "hotels", title: "CCRS AT CHANAKYAPURI", location: "NEW DELHI", image: "/projects/CCRS AT CHANAKYAPURI.png" },
  { id: 26, category: "hotels", title: "GOLDEN TULIP HOTEL", location: "6, STATION ROAD , LUCKNOW", image: "/projects/GOLDEN TULIP HOTEL AT 6, STATION ROAD , LUCKNOW.png" },
  { id: 27, category: "hotels", title: "HILTON GARDEN INN HOTEL AND OFFICE COMPLEX", location: "LUCKNOW", image: "/projects/HILTON GARDEN INN HOTEL AND OFFICE COMPLEX AT VIBHUTI KHAND , LUCKNOW.png" },
  { id: 28, category: "hotels", title: "HOLIDAY INN HOTEL, NH-8", location: "GURUGRAM, HARYANA", image: "/projects/HOLIDAY INN HOTEL,NH-8, GURUGRAM, HARYANA.png" },
  { id: 29, category: "hotels", title: "HOTEL HYATT", location: "AHEMADABAD", image: "/projects/HOTEL HYATT AHEMADABAD.png" },
  { id: 30, category: "hotels", title: "HOTEL HYATT", location: "AMRITSAR", image: "/projects/HOTEL HYATT AMRITSAR.png" },
  { id: 31, category: "hotels", title: "NIDRA HOTEL", location: "NAINITAL", image: "/projects/NIDRA HOTEL NAINITAL.png" },
  { id: 32, category: "hotels", title: "NIDRA HOTEL", location: "ALLAHABAD", image: "/projects/NIDRA HOTEL, ALLAHABAD.png" },
  { id: 33, category: "hotels", title: "RADISSON BHUBNESHWAR AIRPORT", location: "BHUBNESHWAR", image: "/projects/RADISSON BHUBNESHWAR AIRPORT.png" },
  { id: 34, category: "hotels", title: "RADISSON HOTEL", location: "RUDRAPUR", image: "/projects/RADISSON HOTEL RUDRAPUR.png" },
  { id: 35, category: "hotels", title: "RESORT FOR IRA RETREAT PVT. LTD.", location: "UDAIPUR RAJASTHAN", image: "/projects/RESORT FOR IRA RETREAT PVT. LTD.AT UDAIPUR RAJASTHAN.png" },
  { id: 36, category: "hotels", title: "TREE OF LIFE RESORT", location: "JAIPUR", image: "/projects/TREE OF LIFE RESORT JAIPUR.png" },
  { id: 37, category: "hotels", title: "TREE OF LIFE", location: "VARANASI", image: "/projects/TREE OF LIFE, VARANASI.png" },
  { id: 38, category: "hotels", title: "WESTIN KOLKATTA AND SHRISTI SERVICED APARTMENTS", location: "KOLKATTA", image: "/projects/WESTIN KOLKATTA AND SHRISTI SERVICED APARTMENTS KOLKATTA.png" },

  // Housing
  { id: 39, category: "housing", title: "ADANI AFFORDABLE GROUP HOUSING", location: "GURGAON", image: "/projects/ADANI AFFORDABLE GROUP HOUSING AT GURGAON.png" },
  { id: 40, category: "housing", title: "ADANI AFFORDABLE HOUSING", location: "GURGAON, HARYANA", image: "/projects/ADANI AFFORDABLE HOUSING AT GURGAON, HARYANA.png" },
  { id: 41, category: "housing", title: "ASHIANA TOWN", location: "BHIWADI", image: "/projects/ASHIANA TOWN IN BHIWADI.png" },
  { id: 42, category: "housing", title: "CELESTE TOWER", location: "NOIDA", image: "/projects/CELESTE TOWER AT NOIDA.png" },
  { id: 43, category: "housing", title: "CITYSCAPE TOWERS VILLAS", location: "KATHMANDU, NEPAL", image: "/projects/CITYSCAPE TOWERS VILLAS AT KATHMANDU, NEPAL.png" },
  { id: 44, category: "housing", title: "CRESCENT COURT JP GREEN", location: "GREATER NOIDA", image: "/projects/CRESCENT COURT JP GREEN GREATER NOIDA.png" },
  { id: 45, category: "housing", title: "D.N. KINGSLAND, SAHEED NAGAR", location: "BHUBANESWAR", image: "/projects/D.N. KINGSLAND, SAHEED NAGAR, BHUBANESWAR.png" },
  { id: 46, category: "housing", title: "D.N. PALLACIYA, SUNDARPUR", location: "BHUBNESHWAR", image: "/projects/D.N. PALLACIYA, SUNDARPUR, BHUBNESHWAR.png" },
  { id: 47, category: "housing", title: "DMRC HOUSING", location: "NSIC OKHLA", image: "/projects/DMRC HOUSING, NSIC OKHLA.png" },
  { id: 48, category: "housing", title: "DN FAIRYTALE EXTENSION MADANPUR", location: "BHUBANESWAR", image: "/projects/DN FAIRYTALE EXTENSION MADANPUR, BHUBANESWAR.png" },
  { id: 49, category: "housing", title: "DN FAIRYTALE", location: "BHUBNESHWAR", image: "/projects/DN FAIRYTALE, BHUBNESHWAR.png" },
  { id: 50, category: "housing", title: "DN YOO, HOUSING AT GADAKANA", location: "BHUBANESWAR", image: "/projects/DN YOO, HOUSING AT GADAKANA, BHUBANESWAR.png" },
  { id: 51, category: "housing", title: "EXPAT HOUSING FOR JINDAL", location: "ANGUL, ODISHA", image: "/projects/EXPAT HOUSING FOR JINDAL, ANGUL, ODISHA.png" },
  { id: 52, category: "housing", title: "FALCON CREST, SHAMPUR", location: "BHUBNESHWAR", image: "/projects/FALCON CREST, SHAMPUR, BHUBNESHWAR.png" },
  { id: 53, category: "housing", title: "GROUP HOUSING AT CENTRAL PARK", location: "KATHMNADU, NEPAL", image: "/projects/GROUP HOUSING AT CENTRAL PARK, KATHMNADU, NEPAL.png" },
  { id: 54, category: "housing", title: "HAMPTON HOMES", location: "LUDHIANA", image: "/projects/HAMPTON HOMES AT LUDHIANA.png" },
  { id: 55, category: "housing", title: "IAS-PCS OFFICERS SOCIETY", location: "MULLANPUR, PUNJAB", image: "/projects/IAS-PCS OFFICERS SOCIETY AT MULLANPUR, PUNJAB.png" },
  { id: 56, category: "housing", title: "LUDHIANA HEIGHTS (NEVADA HOUSING)", location: "LUDHIANA", image: "/projects/LUDHIANA HEIGHTS (NEVADA HOUSING) AT LUDHIANA.png" },
  { id: 57, category: "housing", title: "NHPC HOUSING", location: "FARIDABAD", image: "/projects/NHPC HOUSING AT FARIDABAD.png" },
  { id: 58, category: "housing", title: "RAMSONS AFFORDABLE HOUSING", location: "GURGAON, HARYANA", image: "/projects/RAMSONS AFFORDABLE HOUSING AT GURGAON, HARYANA.png" },
  { id: 59, category: "housing", title: "REDWOOD RESIDENCY", location: "FARIDABAD", image: "/projects/REDWOOD RESIDENCY AT FARIDABAD.png" },
  { id: 60, category: "housing", title: "WINDSOR COURT HOUSING, SECTOR – 78", location: "NOIDA", image: "/projects/WINDSOR COURT HOUSING, SECTOR – 78, NOIDA.png" },

  // Universities
  { id: 61, category: "universities", title: "ASHOKA UNIVERSITY", location: "SONIPAT, HARYANA", image: "/projects/ASHOKA UNIVERSITY.png" },
  { id: 62, category: "universities", title: "AYURVEDIC COLLEGE", location: "SADULPUR, RAJASTHAN", image: "/projects/AYURVEDIC COLLEGE, SADULPUR, RAJASTHAN.png" },

  // Infra / Retail
  { id: 63, category: "retail-infra", title: "ASHIMA MALL", location: "BHOPAL", image: "/projects/ASHIMA MALL, BHOPAL.png" },
  { id: 64, category: "retail-infra", title: "ASSOTECH BUSINESS CRESTARIA PHASE -2", location: "NOIDA", image: "/projects/ASSOTECH BUSINESS CRESTARIA PHASE -2 , NOIDA.png" },
  { id: 65, category: "retail-infra", title: "BLACK LOTUS, PICASSO CENTER", location: "GURGAON", image: "/projects/BLACK LOTUS, PICASSO CENTER, GURGAON.png" },
  { id: 66, category: "retail-infra", title: "COSY BOX, ONE HORIZON CENTER", location: "GURGAON", image: "/projects/COSY BOX, ONE HORIZON CENTER.png" },
  { id: 67, category: "retail-infra", title: "ERA CORPORATE OFFICE", location: "SECTOR-8 NOIDA-UP", image: "/projects/ERA CORPORATE OFFICE AT SECTOR-8 NOIDA-UP.png" },
  { id: 68, category: "retail-infra", title: "GBP CENTRUM 2 CINEMA CUM COMMERCIAL COMPLEX", location: "ZIRAKPUR, PUNJAB", image: "/projects/GBP CENTRUM 2 CINEMA CUM COMMERCIAL COMPLEX , ZIRAKPUR, PUNJAB.png" },
  { id: 69, category: "retail-infra", title: "GOLD SOUK GRANDE", location: "CHENNAI", image: "/projects/GOLD SOUK GRANDE, CHENNAI.png" },
  { id: 70, category: "retail-infra", title: "I.T. PARK JEWEL", location: "KATHMANDU, NEPAL", image: "/projects/I.T. PARK JEWEL OF KATHMANDU NEPAL.png" },
  { id: 71, category: "retail-infra", title: "JAGANNATH BALLAV PILGRIM CENTER", location: "PURI", image: "/projects/JAGANNATH BALLAV PILGRIM CENTER, PURI.png" },
  { id: 72, category: "retail-infra", title: "JAMIE OLIVER KITCHEN", location: "AHEMDABAD", image: "/projects/JAMIE OLIVER KITCHEN , AHEMDABAD.png" },
  { id: 73, category: "retail-infra", title: "JAMIE OLIVER KITCHEN, AMBIENCE MALL", location: "GURGAON", image: "/projects/JAMIE OLIVER KITCHEN, AMBIENCE MALL, GURGAON.png" },
  { id: 74, category: "retail-infra", title: "KOKKAM", location: "LUCKNOW", image: "/projects/KOKKAM, LUCKNOW.png" },
  { id: 75, category: "retail-infra", title: "MAHODADHI MARKET BUILDING, SAHI", location: "PURI", image: "/projects/MAHODADHI MARKET BUILDING, SAHI, PURI.png" },
  { id: 76, category: "retail-infra", title: "MARIETA, ONE HORIZON CENTER", location: "GURGAON", image: "/projects/MARIETA, ONE HORIZON CENTER.png" },
  { id: 77, category: "retail-infra", title: "MULTI LEVEL CAR PARKING AT IGI AIRPORT", location: "NEW DELHI", image: "/projects/MULTI LEVEL CAR PARKING AT IGI AIRPORT NEW DELHI.png" },
  { id: 78, category: "retail-infra", title: "RAVINDRA MUSIUM", location: "KOLKATA", image: "/projects/RAVINDRA MUSIUM OF KOLKATA.png" },
  { id: 79, category: "retail-infra", title: "SANGAM (MINI CINEMA CUM COMMERCIAL COMPLEX)", location: "R.K. PURAM", image: "/projects/SANGAM (MINI CINEMA CUM COMMERCIAL COMPLE), R.K. PURAM.png" },
  { id: 80, category: "retail-infra", title: "SPICE PVR", location: "NOIDA", image: "/projects/SPICE PVR AT NOIDA.png" },
  { id: 81, category: "retail-infra", title: "SRS MALL", location: "FARIDABAD", image: "/projects/SRS MALL AT FARIDABAD.png" },
  { id: 82, category: "retail-infra", title: "TRINTON MALL", location: "JAIPUR, RAJASTHAN", image: "/projects/TRINTON MALL, JAIPUR, RAJASTHAN.png" },
];
