export const crops = [
  { id: 1, name: 'Paddy / వరి', area: '2.0 acres', stage: 'Flowering', planted: '2026-09-18', harvest: '2027-01-12', progress: 68, color: '#2f9b68' },
  { id: 2, name: 'Maize / మొక్కజొన్న', area: '1.5 acres', stage: 'Vegetative', planted: '2026-10-02', harvest: '2027-02-05', progress: 42, color: '#d6a33d' },
  { id: 3, name: 'Tomato / టమాటా', area: '1.0 acre', stage: 'Fruit development', planted: '2026-09-25', harvest: '2026-12-20', progress: 82, color: '#dc795c' },
]
export const weeklyData = [
  { day: 'Mon', moisture: 62, activity: 30 }, { day: 'Tue', moisture: 66, activity: 45 },
  { day: 'Wed', moisture: 61, activity: 38 }, { day: 'Thu', moisture: 70, activity: 55 },
  { day: 'Fri', moisture: 68, activity: 42 }, { day: 'Sat', moisture: 72, activity: 65 },
  { day: 'Sun', moisture: 68, activity: 48 },
]
export const forecast = [
  { day: 'Today', icon: 'Sun', temp: '28° / 21°', rain: '10%' },
  { day: 'Thu', icon: 'CloudSun', temp: '29° / 22°', rain: '20%' },
  { day: 'Fri', icon: 'CloudRain', temp: '26° / 20°', rain: '65%' },
  { day: 'Sat', icon: 'Cloud', temp: '27° / 20°', rain: '30%' },
  { day: 'Sun', icon: 'Sun', temp: '30° / 21°', rain: '5%' },
  { day: 'Mon', icon: 'CloudSun', temp: '29° / 22°', rain: '15%' },
  { day: 'Tue', icon: 'Sun', temp: '31° / 22°', rain: '0%' },
]
export const marketPrices = [
  { crop: 'Paddy', telugu: 'వరి', market: 'Paderu', price: 2380, change: '+2.1%' },
  { crop: 'Maize', telugu: 'మొక్కజొన్న', market: 'Chintapalli', price: 2140, change: '+1.4%' },
  { crop: 'Tomato', telugu: 'టమాటా', market: 'Anakapalli', price: 1850, change: '-3.2%' },
  { crop: 'Turmeric', telugu: 'పసుపు', market: 'Visakhapatnam', price: 12600, change: '+0.8%' },
]
export const notifications = [
  { id: 1, type: 'weather', title: 'Rain forecast', detail: 'Light to moderate rain may occur on Friday. Check drainage in low-lying fields.', time: 'Today · 8:30 AM' },
  { id: 2, type: 'crop', title: 'Crop reminder', detail: 'Your paddy crop is in the flowering stage. Monitor water level regularly.', time: 'Yesterday · 6:00 PM' },
  { id: 3, type: 'soil', title: 'Soil check reminder', detail: 'Consider checking soil moisture before the next irrigation cycle.', time: 'Yesterday · 7:15 AM' },
]
export const schemes = [
  { name: 'PM-KISAN', description: 'Income support scheme for eligible farmer families. Check current eligibility and application status on the official portal.', link: 'https://pmkisan.gov.in/', tag: 'Central scheme' },
  { name: 'PM Fasal Bima Yojana', description: 'Crop insurance support against specified crop risks. Confirm notified crops, deadlines and local availability.', link: 'https://pmfby.gov.in/', tag: 'Crop insurance' },
  { name: 'Soil Health Card', description: 'Soil testing and nutrient recommendations through the Soil Health Card programme.', link: 'https://soilhealth.dac.gov.in/', tag: 'Soil support' },
]