// Comprehensive Agronomic & Demo Datasets for AgriTech AI

export const initialCrops = [
  {
    id: 'crop-1',
    name: 'Paddy (Basmati / MTU 1010)',
    telugu: 'వరి (స్వర్ణ / MTU 1010)',
    category: 'Cereal',
    area: '2.5 Acres',
    field: 'North Field - Plot A',
    sownDate: '2026-08-15',
    harvestDate: '2026-12-20',
    stage: 'Flowering & Grain Filling',
    stageProgress: 75,
    healthStatus: 'Optimal',
    waterRequirement: 'High (5cm standing water)',
    expectedYield: '28-30 Quintals/Acre',
    soilMoisture: 78,
    nitrogenRequirement: 'Medium',
    icon: '🌾',
    color: '#16a34a',
    notes: 'Panicle emergence observed. Monitored for stem borer. Next irrigation scheduled tomorrow.'
  },
  {
    id: 'crop-2',
    name: 'Maize (Hybrid Pioneer)',
    telugu: 'హైబ్రిడ్ మొక్కజొన్న',
    category: 'Grain',
    area: '1.5 Acres',
    field: 'South Field - Plot B',
    sownDate: '2026-09-05',
    harvestDate: '2027-01-10',
    stage: 'Tasseling / Vegetative',
    stageProgress: 52,
    healthStatus: 'Attention Needed',
    waterRequirement: 'Moderate',
    expectedYield: '24 Quintals/Acre',
    soilMoisture: 48,
    nitrogenRequirement: 'High',
    icon: '🌽',
    color: '#eab308',
    notes: 'Slight fall armyworm traces detected on lower leaves. Neem oil bio-spray applied.'
  },
  {
    id: 'crop-3',
    name: 'Tomato (Arka Rakshak)',
    telugu: 'టమాటా (అర్క రక్షక్)',
    category: 'Vegetable',
    area: '1.0 Acre',
    field: 'Greenhouse & Drip Plot C',
    sownDate: '2026-09-20',
    harvestDate: '2026-12-15',
    stage: 'Fruiting & Ripening',
    stageProgress: 85,
    healthStatus: 'Optimal',
    waterRequirement: 'Drip Micro-Irrigation (2.5 hrs/day)',
    expectedYield: '18 Tonnes/Acre',
    soilMoisture: 65,
    nitrogenRequirement: 'Balanced NPK',
    icon: '🍅',
    color: '#ef4444',
    notes: 'First harvest scheduled in 10 days. Excellent fruit set with uniform red coloring.'
  },
  {
    id: 'crop-4',
    name: 'Cotton (Bt Cotton RCH)',
    telugu: 'పత్తి (బీటీ కాటన్)',
    category: 'Cash Crop',
    area: '1.5 Acres',
    field: 'East Field - Plot D',
    sownDate: '2026-07-28',
    harvestDate: '2027-01-25',
    stage: 'Boll Development',
    stageProgress: 68,
    healthStatus: 'Optimal',
    waterRequirement: 'Moderate',
    expectedYield: '12 Quintals/Acre',
    soilMoisture: 58,
    nitrogenRequirement: 'Medium',
    icon: '☁️',
    color: '#06b6d4',
    notes: 'Square formation healthy. No pink bollworm infestation reported in pheromone traps.'
  }
];

export const soilMetrics = {
  overallScore: 84, // 0 - 100
  status: 'Good Health',
  phLevel: 6.8,
  phStatus: 'Slightly Acidic (Ideal)',
  ecValue: '0.42 dS/m (Normal salinity)',
  organicCarbon: '0.78% (Moderate to High)',
  temperature: 24.2, // Celsius
  depthProbes: [
    { depth: '10 cm (Topsoil)', moisture: 64, status: 'Optimal' },
    { depth: '30 cm (Root Zone)', moisture: 72, status: 'Ideal Hydration' },
    { depth: '60 cm (Subsoil)', moisture: 79, status: 'Water Reservoir Good' },
  ],
  nutrients: [
    { name: 'Nitrogen (N)', current: 285, target: 320, unit: 'kg/ha', status: 'Moderate', percentage: 70, color: '#3b82f6' },
    { name: 'Phosphorus (P)', current: 52, target: 45, unit: 'kg/ha', status: 'Optimal', percentage: 92, color: '#10b981' },
    { name: 'Potassium (K)', current: 310, target: 280, unit: 'kg/ha', status: 'High', percentage: 95, color: '#8b5cf6' },
    { name: 'Sulfur (S)', current: 18, target: 20, unit: 'ppm', status: 'Optimal', percentage: 88, color: '#f59e0b' },
    { name: 'Zinc (Zn)', current: 0.95, target: 1.2, unit: 'ppm', status: 'Low / Deficient', percentage: 55, color: '#ef4444' },
    { name: 'Iron (Fe)', current: 6.8, target: 5.5, unit: 'ppm', status: 'Sufficient', percentage: 89, color: '#06b6d4' }
  ],
  recommendation: 'Soil nitrogen is slightly below peak vegetative requirement for plot B. Apply 15kg/acre Urea or fermented Jeevamrutha prior to upcoming irrigation. Zinc sulfate micro-dosing recommended for optimal tomato foliage health.'
};

export const weatherForecastData = {
  current: {
    temp: 29,
    feelsLike: 31,
    condition: 'Partly Cloudy',
    teluguCondition: 'పాక్షికంగా మేఘావృతం',
    humidity: 68,
    windSpeed: 14,
    windDirection: 'ESE',
    rainProbability: 25,
    uvIndex: 6,
    uvStatus: 'Moderate',
    pressure: 1012,
    dewPoint: 21,
    cloudCover: '40%',
    sunrise: '06:12 AM',
    sunset: '05:48 PM',
    spraySuitability: 'Safe Window (9:00 AM - 1:00 PM)',
  },
  hourly: [
    { time: '06:00', temp: 22, rain: 5, icon: 'Sunrise' },
    { time: '09:00', temp: 26, rain: 10, icon: 'Sun' },
    { time: '12:00', temp: 30, rain: 15, icon: 'Sun' },
    { time: '15:00', temp: 29, rain: 30, icon: 'CloudSun' },
    { time: '18:00', temp: 26, rain: 20, icon: 'Cloud' },
    { time: '21:00', temp: 24, rain: 10, icon: 'Moon' },
  ],
  daily: [
    { day: 'Today', date: '28 Nov', maxTemp: 30, minTemp: 21, rain: 20, icon: 'CloudSun', condition: 'Partly Cloudy' },
    { day: 'Fri', date: '29 Nov', maxTemp: 27, minTemp: 20, rain: 65, icon: 'CloudRain', condition: 'Moderate Showers' },
    { day: 'Sat', date: '30 Nov', maxTemp: 28, minTemp: 19, rain: 35, icon: 'Cloud', condition: 'Overcast & Breezy' },
    { day: 'Sun', date: '01 Dec', maxTemp: 29, minTemp: 20, rain: 10, icon: 'Sun', condition: 'Clear Skies' },
    { day: 'Mon', date: '02 Dec', maxTemp: 31, minTemp: 22, rain: 5, icon: 'Sun', condition: 'Sunny & Dry' },
    { day: 'Tue', date: '03 Dec', maxTemp: 30, minTemp: 21, rain: 15, icon: 'CloudSun', condition: 'Scattered Clouds' },
    { day: 'Wed', date: '04 Dec', maxTemp: 28, minTemp: 19, rain: 40, icon: 'CloudRain', condition: 'Light Drizzle' }
  ],
  advisories: [
    {
      type: 'warning',
      title: 'Rain Expected Friday (65% Probability)',
      teluguTitle: 'శుక్రవారం వర్షం పడే అవకాశం (65%)',
      message: 'Postpone fertilizer application and pesticide foliar spray until Saturday morning to prevent wash-off.',
      action: 'Delay Spraying'
    },
    {
      type: 'tip',
      title: 'Favorable Morning Spray Window Today',
      teluguTitle: 'ఈరోజు ఉదయం స్ప్రే చేయడానికి అనుకూల సమయం',
      message: 'Wind speed is below 15 km/h until 1:00 PM. Ideal for micro-nutrient application.',
      action: 'View Crop Guide'
    }
  ]
};

export const marketCommodities = [
  {
    id: 'mkt-1',
    crop: 'Paddy (Common / Dhan)',
    telugu: 'వరి (సాధారణ రకం)',
    mandi: 'Warangal APMC',
    state: 'Telangana',
    modalPrice: 2360,
    minPrice: 2280,
    maxPrice: 2420,
    unit: '₹ / Quintal',
    trend: 'up',
    changePercent: '+3.2%',
    arrivals: '1,450 Qtl',
    history: [
      { date: 'Nov 22', price: 2260 },
      { date: 'Nov 23', price: 2280 },
      { date: 'Nov 24', price: 2300 },
      { date: 'Nov 25', price: 2320 },
      { date: 'Nov 26', price: 2340 },
      { date: 'Nov 27', price: 2350 },
      { date: 'Nov 28', price: 2360 },
    ]
  },
  {
    id: 'mkt-2',
    crop: 'Maize (Yellow Corn)',
    telugu: 'పసుపు మొక్కజొన్న',
    mandi: 'Nizamabad Mandi',
    state: 'Telangana',
    modalPrice: 2180,
    minPrice: 2050,
    maxPrice: 2240,
    unit: '₹ / Quintal',
    trend: 'up',
    changePercent: '+1.8%',
    arrivals: '820 Qtl',
    history: [
      { date: 'Nov 22', price: 2110 },
      { date: 'Nov 23', price: 2130 },
      { date: 'Nov 24', price: 2125 },
      { date: 'Nov 25', price: 2150 },
      { date: 'Nov 26', price: 2160 },
      { date: 'Nov 27', price: 2170 },
      { date: 'Nov 28', price: 2180 },
    ]
  },
  {
    id: 'mkt-3',
    crop: 'Tomato (Hybrid)',
    telugu: 'హైబ్రిడ్ టమాటా',
    mandi: 'Madanapalle Mandi',
    state: 'Andhra Pradesh',
    modalPrice: 1950,
    minPrice: 1700,
    maxPrice: 2100,
    unit: '₹ / Quintal (₹19.5/kg)',
    trend: 'down',
    changePercent: '-4.5%',
    arrivals: '3,200 Boxes',
    history: [
      { date: 'Nov 22', price: 2150 },
      { date: 'Nov 23', price: 2100 },
      { date: 'Nov 24', price: 2040 },
      { date: 'Nov 25', price: 2010 },
      { date: 'Nov 26', price: 1980 },
      { date: 'Nov 27', price: 1970 },
      { date: 'Nov 28', price: 1950 },
    ]
  },
  {
    id: 'mkt-4',
    crop: 'Cotton (Medium Staple)',
    telugu: 'మధ్యస్థ పత్తి',
    mandi: 'Khammam APMC',
    state: 'Telangana',
    modalPrice: 7420,
    minPrice: 7100,
    maxPrice: 7650,
    unit: '₹ / Quintal',
    trend: 'up',
    changePercent: '+2.1%',
    arrivals: '640 Qtl',
    history: [
      { date: 'Nov 22', price: 7200 },
      { date: 'Nov 23', price: 7240 },
      { date: 'Nov 24', price: 7300 },
      { date: 'Nov 25', price: 7350 },
      { date: 'Nov 26', price: 7380 },
      { date: 'Nov 27', price: 7400 },
      { date: 'Nov 28', price: 7420 },
    ]
  },
  {
    id: 'mkt-5',
    crop: 'Chilli (Teja Red Hot)',
    telugu: 'తేజ ఎండు మిరప',
    mandi: 'Guntur APMC Yard',
    state: 'Andhra Pradesh',
    modalPrice: 19800,
    minPrice: 18500,
    maxPrice: 21200,
    unit: '₹ / Quintal',
    trend: 'up',
    changePercent: '+5.4%',
    arrivals: '4,500 Bags',
    history: [
      { date: 'Nov 22', price: 18400 },
      { date: 'Nov 23', price: 18600 },
      { date: 'Nov 24', price: 19000 },
      { date: 'Nov 25', price: 19250 },
      { date: 'Nov 26', price: 19500 },
      { date: 'Nov 27', price: 19650 },
      { date: 'Nov 28', price: 19800 },
    ]
  },
  {
    id: 'mkt-6',
    crop: 'Soybean (Yellow)',
    telugu: 'సోయాబీన్',
    mandi: 'Indore Mandi',
    state: 'Madhya Pradesh',
    modalPrice: 4620,
    minPrice: 4400,
    maxPrice: 4780,
    unit: '₹ / Quintal',
    trend: 'down',
    changePercent: '-1.2%',
    arrivals: '1,800 Qtl',
    history: [
      { date: 'Nov 22', price: 4710 },
      { date: 'Nov 23', price: 4690 },
      { date: 'Nov 24', price: 4670 },
      { date: 'Nov 25', price: 4650 },
      { date: 'Nov 26', price: 4640 },
      { date: 'Nov 27', price: 4630 },
      { date: 'Nov 28', price: 4620 },
    ]
  }
];

export const diseaseCatalog = [
  {
    id: 'dis-1',
    type: 'disease',
    name: 'Rice Blast (Magnaporthe oryzae)',
    telugu: 'వరి అగ్గితెగులు (బ్లాస్ట్)',
    crop: 'Paddy / Rice',
    sampleImage: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80',
    severity: 'High Risk (Immediate action needed)',
    healthScore: 54,
    confidence: '96.8%',
    symptoms: 'Spindle-shaped lesions with grayish centers and brown borders on leaves and collar nodes.',
    causes: 'Caused by the fungus Magnaporthe oryzae. Triggered by high relative humidity (>85%), night dew, cloudy weather, and excessive nitrogen fertilizer.',
    organicTreatment: 'Spray 5% Neem seed kernel extract (NSKE) or Pseudomonas fluorescens @ 10g/Litre water at 7-day intervals.',
    chemicalTreatment: 'Tricyclazole 75% WP @ 0.6g/Litre or Isoprothiolane 40% EC @ 1.5ml/Litre water. Avoid excess nitrogenous fertilizers.',
    prevention: 'Maintain balanced N-P-K ratio; avoid stagnant water with high humidity. Use certified blast-resistant seeds.'
  },
  {
    id: 'dis-2',
    type: 'disease',
    name: 'Tomato Early Blight (Alternaria solani)',
    telugu: 'టమాటా ముందస్తు ఆకుమచ్చ తెగులు',
    crop: 'Tomato',
    sampleImage: 'https://images.unsplash.com/photo-1592417817098-8f3d6910a455?auto=format&fit=crop&w=600&q=80',
    severity: 'Moderate Risk',
    healthScore: 68,
    confidence: '94.2%',
    symptoms: 'Dark concentric brown rings ("target spots") on older lower leaves, causing premature yellowing and leaf drop.',
    causes: 'Fungal infection by Alternaria solani. Spreads rapidly via rain splash, warm temperatures (24–29°C), and overhead irrigation.',
    organicTreatment: 'Copper oxychloride 50% WP @ 2.5g/Litre or fermented sour buttermilk spray (50ml/Litre).',
    chemicalTreatment: 'Mancozeb 75% WP @ 2.5g/Litre or Azoxystrobin 23% SC @ 1ml/Litre water.',
    prevention: 'Drip irrigate at base rather than overhead sprinkler. Prune lower diseased foliage and destroy fallen debris.'
  },
  {
    id: 'pest-1',
    type: 'pest',
    name: 'Maize Fall Armyworm (Spodoptera frugiperda)',
    telugu: 'మొక్కజొన్న కత్తెర పురుగు',
    crop: 'Maize',
    sampleImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    severity: 'Severe Pest Infestation',
    healthScore: 48,
    confidence: '98.1%',
    symptoms: 'Pinholes and window-pane feeding marks on leaf whorl accompanied by abundant sawdust-like frass.',
    causes: 'Larval feeding by Spodoptera frugiperda moths. Warm dry spells followed by light showers favor rapid egg hatching in whorls.',
    organicTreatment: 'Release egg parasitoid Trichogramma pretiosum @ 50,000/acre or spray Bacillus thuringiensis (Bt) @ 2g/Litre.',
    chemicalTreatment: 'Emamectin benzoate 5% SG @ 0.4g/Litre or Chlorantraniliprole 18.5% SC @ 0.4ml/Litre directed inside whorls.',
    prevention: 'Install pheromone traps @ 5/acre for early monitoring. Intercrop with cowpea or pulses.'
  },
  {
    id: 'pest-2',
    type: 'pest',
    name: 'Paddy Yellow Stem Borer (Scirpophaga incertulas)',
    telugu: 'వరి కాండం తొలుచు పురుగు',
    crop: 'Paddy / Rice',
    sampleImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    severity: 'Moderate Pest Risk',
    healthScore: 64,
    confidence: '93.5%',
    symptoms: 'Drying of central shoot ("Deadheart") in vegetative stage and empty whitish panicles ("White-ear") at flowering.',
    causes: 'Larvae bore into rice stems and cut off nutrient flow. High nitrogen and continuous standing water increase moth oviposition.',
    organicTreatment: 'Apply Neem cake @ 100 kg/acre in soil or spray Azadirachtin 1500 ppm @ 3ml/Litre water.',
    chemicalTreatment: 'Cartap Hydrochloride 4% G @ 8 kg/acre or Chlorantraniliprole 0.4% GR @ 4 kg/acre in standing water.',
    prevention: 'Clip leaf tips before transplanting, install pheromone traps @ 4/acre, and drain excess water periodically.'
  },
  {
    id: 'dis-4',
    type: 'healthy',
    name: 'Healthy Crop Foliage (No Disease or Pest)',
    telugu: 'ఆరోగ్యకరమైన ఆకు (ఎటువంటి తెగులు లేదు)',
    crop: 'All Crops',
    sampleImage: 'https://images.unsplash.com/photo-1598512752271-33f913a5af13?auto=format&fit=crop&w=600&q=80',
    severity: 'Safe / Healthy',
    healthScore: 95,
    confidence: '99.2%',
    symptoms: 'Vibrant green chlorophyll distribution, firm turgor pressure, clean venation with no fungal spores or chewing injury.',
    causes: 'Optimal soil nutrient balance (N-P-K), proper drip irrigation schedule, and effective preventive bio-protection.',
    organicTreatment: 'Maintain regular Jeevamrutha or seaweed extract application @ 2ml/Litre to boost natural plant immunity.',
    chemicalTreatment: 'No chemical intervention needed. Avoid unnecessary prophylactic fungicide applications.',
    prevention: 'Maintain current irrigation and balanced fertility program.'
  }
];

export const governmentSchemes = [
  {
    id: 'sch-1',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    teluguName: 'పీఎం-కిసాన్ సమ్మాన్ నిధి',
    category: 'Direct Income Support',
    benefit: '₹6,000 / Year (3 installments of ₹2,000)',
    beneficiary: 'All landholding farmer families across India',
    deadline: 'Ongoing enrollment through PM-KISAN portal',
    officialUrl: 'https://pmkisan.gov.in/',
    documents: ['Aadhaar Card', 'Land ownership documents (Pattadar Passbook / RoR)', 'Active Bank Account linked with Aadhaar'],
    description: 'Provides annual financial support directly into the Aadhaar-seeded bank accounts of farming families to meet agricultural input needs.'
  },
  {
    id: 'sch-2',
    name: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    teluguName: 'ప్రధాన మంత్రి ఫసల్ బీమా యోజన',
    category: 'Crop Insurance',
    benefit: 'Comprehensive risk insurance from pre-sowing to post-harvest',
    beneficiary: 'Farmers growing notified crops in notified areas',
    deadline: 'Kharif: July 31 | Rabi: December 31',
    officialUrl: 'https://pmfby.gov.in/',
    documents: ['Land Records', 'Sowing Certificate from Village Revenue Officer', 'Bank Passbook copy', 'Aadhaar Card'],
    description: 'Low-cost premium scheme (2% for Kharif, 1.5% for Rabi, 5% for horticultural crops) safeguarding farmers from drought, floods, and unseasonal storms.'
  },
  {
    id: 'sch-3',
    name: 'Soil Health Card Scheme',
    teluguName: 'సాయిల్ హెల్త్ కార్డ్ పథకం',
    category: 'Soil Testing & Advisory',
    benefit: 'Free GPS-tagged soil laboratory analysis every 2 years',
    beneficiary: 'All farmers owning or leasing agricultural land',
    deadline: 'Available year-round at Mandal Agri Offices',
    officialUrl: 'https://soilhealth.dac.gov.in/',
    documents: ['Land survey number', 'Farmer Aadhaar details'],
    description: 'Assesses 12 parameters (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) and provides customized fertilizer dosages to reduce input costs.'
  },
  {
    id: 'sch-4',
    name: 'PMKSY - Per Drop More Crop (Micro Irrigation)',
    teluguName: 'ప్రధాన మంత్రి కృషి సించాయి యోజన - బిందు సేద్యం',
    category: 'Irrigation Subsidy',
    benefit: 'Up to 70% - 90% subsidy on Drip & Sprinkler equipment',
    beneficiary: 'Small and marginal farmers with verified water source',
    deadline: 'State specific allocation rounds',
    officialUrl: 'https://pmksy.gov.in/',
    documents: ['Borewell/Well water availability certificate', 'Land document', 'Soil and water test report'],
    description: 'Encourages micro-irrigation to maximize water use efficiency, reduce weed pressure, and boost crop productivity by 30-50%.'
  },
  {
    id: 'sch-5',
    name: 'Agriculture Infrastructure Fund (AIF)',
    teluguName: 'వ్యవసాయ మౌలిక సదుపాయాల నిధి',
    category: 'Infrastructure & Credit',
    benefit: 'Interest subvention of 3% per annum up to ₹2 Crores loan',
    beneficiary: 'Primary Agri Credit Societies, FPOs, Agri-entrepreneurs',
    deadline: 'Active until FY 2032',
    officialUrl: 'https://agriinfra.dac.gov.in/',
    documents: ['Detailed Project Report (DPR)', 'FPO / Society registration', 'Bank sanction letter'],
    description: 'Finances medium-to-long term debt for post-harvest management infrastructure such as cold stores, ripening chambers, and grading units.'
  }
];

export const irrigationScheduleData = [
  {
    id: 'irri-1',
    zone: 'Zone A - Paddy Field (2.5 Ac)',
    status: 'Automated On',
    method: 'Canal Lift / Submersible Pump 7.5 HP',
    currentMoisture: 78,
    targetMoisture: 80,
    nextRun: 'Tomorrow, 06:00 AM',
    durationMinutes: 45,
    autoTrigger: true,
    weeklyUsageLiters: 18500
  },
  {
    id: 'irri-2',
    zone: 'Zone B - Maize Field (1.5 Ac)',
    status: 'Standby',
    method: 'Furrow Irrigation',
    currentMoisture: 48,
    targetMoisture: 65,
    nextRun: 'Today, 05:30 PM',
    durationMinutes: 30,
    autoTrigger: true,
    weeklyUsageLiters: 9200
  },
  {
    id: 'irri-3',
    zone: 'Zone C - Tomato Drip (1.0 Ac)',
    status: 'Active Drip Running',
    method: 'Automated Micro-Drip with Venturi Fertigation',
    currentMoisture: 65,
    targetMoisture: 70,
    nextRun: 'In Progress (18 min remaining)',
    durationMinutes: 25,
    autoTrigger: true,
    weeklyUsageLiters: 4800
  }
];

export const satelliteNdviData = {
  fieldId: 'FIELD-AP-8492',
  captureDate: '2026-11-26 (Sentinel-2 L2A Multispectral)',
  cloudCoverage: '2.1%',
  resolution: '10m / Pixel',
  averageNdvi: 0.74, // 0 to 1
  healthBreakdown: {
    vigorous: '68% (Healthy canopy & biomass)',
    moderate: '24% (Normal development)',
    stressed: '8% (Low vigor / slight moisture stress on edge)'
  },
  zones: [
    { name: 'Plot A (Paddy)', ndvi: 0.82, status: 'Vigorous Vegetative', color: '#15803d' },
    { name: 'Plot B (Maize)', ndvi: 0.65, status: 'Moderate Growth', color: '#84cc16' },
    { name: 'Plot C (Tomato)', ndvi: 0.78, status: 'Dense Canopy', color: '#16a34a' },
    { name: 'Plot D (Cotton)', ndvi: 0.71, status: 'Uniform Bloom', color: '#22c55e' },
  ]
};

export const defaultFarmerProfile = {
  name: 'YTC Pedabayalu',
  teluguName: 'YTC పెదబయలు',
  kisanId: 'KISAN-TS-2024-88392',
  phone: '+91 98480 22334',
  village: 'Paderu Mandal',
  district: 'Alluri Sitharama Raju',
  state: 'Andhra Pradesh',
  pincode: '531024',
  totalLand: 6.5, // Acres
  ownedLand: 5.0,
  leasedLand: 1.5,
  soilType: 'Red Sandy Loam & Clay Loam',
  waterSources: ['Deep Borewell (180 ft)', 'Seasonal Irrigation Canal', 'Farm Pond'],
  electricityConnection: 'Agricultural Free Power 3-Phase (9 hrs/day)',
  fpoMember: 'Visakha Organic Farmers Producer Co.'
};

export const indianStatesCrops = [
  { no: 1, state: 'Andhra Pradesh', crops: ['Rice', 'Maize', 'Cotton', 'Chilli', 'Groundnut', 'Sugarcane', 'Tobacco'], mandi: 'Guntur / Madanapalle APMC' },
  { no: 2, state: 'Arunachal Pradesh', crops: ['Rice', 'Maize', 'Millets', 'Ginger', 'Orange'], mandi: 'Itanagar APMC' },
  { no: 3, state: 'Assam', crops: ['Rice', 'Tea', 'Jute', 'Mustard', 'Sugarcane'], mandi: 'Guwahati Pamohi Mandi' },
  { no: 4, state: 'Bihar', crops: ['Rice', 'Wheat', 'Maize', 'Sugarcane', 'Pulses'], mandi: 'Patna / Gulabbagh Mandi' },
  { no: 5, state: 'Chhattisgarh', crops: ['Rice', 'Maize', 'Pulses', 'Oilseeds'], mandi: 'Raipur Krishi Upaj Mandi' },
  { no: 6, state: 'Goa', crops: ['Rice', 'Coconut', 'Cashew', 'Arecanut'], mandi: 'Mapusa / Ponda Yard' },
  { no: 7, state: 'Gujarat', crops: ['Cotton', 'Groundnut', 'Wheat', 'Pearl Millet', 'Castor'], mandi: 'Rajkot / Unjha APMC' },
  { no: 8, state: 'Haryana', crops: ['Wheat', 'Rice', 'Mustard', 'Cotton', 'Sugarcane'], mandi: 'Karnal Grain Market' },
  { no: 9, state: 'Himachal Pradesh', crops: ['Apple', 'Maize', 'Wheat', 'Barley', 'Potato'], mandi: 'Shimla Dhalli Mandi' },
  { no: 10, state: 'Jharkhand', crops: ['Rice', 'Maize', 'Pulses', 'Oilseeds'], mandi: 'Ranchi Pandara Mandi' },
  { no: 11, state: 'Karnataka', crops: ['Finger Millet', 'Sorghum', 'Rice', 'Coffee', 'Sugarcane', 'Cotton'], mandi: 'Bengaluru / Davangere APMC' },
  { no: 12, state: 'Kerala', crops: ['Coconut', 'Rubber', 'Black Pepper', 'Cardamom', 'Rice'], mandi: 'Kochi / Kozhikode Market' },
  { no: 13, state: 'Madhya Pradesh', crops: ['Wheat', 'Soybean', 'Gram', 'Rice', 'Cotton'], mandi: 'Indore Krishi Mandi' },
  { no: 14, state: 'Maharashtra', crops: ['Cotton', 'Sugarcane', 'Soybean', 'Sorghum', 'Onion', 'Grapes'], mandi: 'Lasalgaon / Pune APMC' },
  { no: 15, state: 'Manipur', crops: ['Rice', 'Maize', 'Pulses', 'Ginger'], mandi: 'Imphal Khwairamband Market' },
  { no: 16, state: 'Meghalaya', crops: ['Rice', 'Maize', 'Turmeric', 'Ginger', 'Orange'], mandi: 'Shillong / Mawiong Market' },
  { no: 17, state: 'Mizoram', crops: ['Rice', 'Maize', 'Ginger', 'Chilli', 'Orange'], mandi: 'Aizawl Bara Bazar' },
  { no: 18, state: 'Nagaland', crops: ['Rice', 'Maize', 'Millets', 'Pulses'], mandi: 'Dimapur Super Market' },
  { no: 19, state: 'Odisha', crops: ['Rice', 'Pulses', 'Groundnut', 'Cotton', 'Sugarcane'], mandi: 'Cuttack / Sambalpur Mandi' },
  { no: 20, state: 'Punjab', crops: ['Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane'], mandi: 'Khanna / Ludhiana Mandi' },
  { no: 21, state: 'Rajasthan', crops: ['Pearl Millet', 'Wheat', 'Mustard', 'Cumin', 'Gram'], mandi: 'Kota / Jodhpur Mandi' },
  { no: 22, state: 'Sikkim', crops: ['Maize', 'Rice', 'Large Cardamom', 'Ginger', 'Vegetables'], mandi: 'Gangtok Lal Bazaar' },
  { no: 23, state: 'Tamil Nadu', crops: ['Rice', 'Sugarcane', 'Cotton', 'Coconut', 'Banana', 'Groundnut'], mandi: 'Coimbatore / Erode Mandi' },
  { no: 24, state: 'Telangana', crops: ['Rice', 'Cotton', 'Maize', 'Red Gram', 'Chilli', 'Soybean'], mandi: 'Warangal / Nizamabad APMC' },
  { no: 25, state: 'Tripura', crops: ['Rice', 'Rubber', 'Tea', 'Jute', 'Pineapple'], mandi: 'Agartala Battala Market' },
  { no: 26, state: 'Uttar Pradesh', crops: ['Wheat', 'Rice', 'Sugarcane', 'Potato', 'Mustard'], mandi: 'Lucknow / Agra Mandi' },
  { no: 27, state: 'Uttarakhand', crops: ['Rice', 'Wheat', 'Maize', 'Millets', 'Apple'], mandi: 'Dehradun Niranjanpur Mandi' },
  { no: 28, state: 'West Bengal', crops: ['Rice', 'Jute', 'Tea', 'Potato', 'Mustard'], mandi: 'Kolkata / Burdwan Mandi' }
];
