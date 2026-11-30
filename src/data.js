export const initialCrops = [
  { id: 1, name: 'Paddy', telugu: 'వరి', variety: 'MTU  rice', area: '2.0 acres', stage: 'Vegetative', progress: 58, status: 'Healthy', icon: '🌾' },
  { id: 2, name: 'Maize', telugu: 'మొక్కజొన్న', variety: 'Hybrid', area: '1.5 acres', stage: 'Flowering', progress: 76, status: 'Monitor', icon: '🌽' },
  { id: 3, name: 'Turmeric', telugu: 'పసుపు', variety: 'Local variety', area: '1.0 acre', stage: 'Growth', progress: 42, status: 'Healthy', icon: '🌱' },
]

export const marketPrices = [
  { crop: 'Paddy', telugu: 'వరి', price: '₹2,300', unit: 'quintal', change: '+1.8%', trend: 'up' },
  { crop: 'Maize', telugu: 'మొక్కజొన్న', price: '₹2,150', unit: 'quintal', change: '+0.6%', trend: 'up' },
  { crop: 'Turmeric', telugu: 'పసుపు', price: '₹12,400', unit: 'quintal', change: '-0.9%', trend: 'down' },
  { crop: 'Groundnut', telugu: 'వేరుశనగ', price: '₹6,100', unit: 'quintal', change: '+2.1%', trend: 'up' },
]

export const weeklyRain = [
  { day: 'Mon', rain: 10 }, { day: 'Tue', rain: 4 }, { day: 'Wed', rain: 22 },
  { day: 'Thu', rain: 8 }, { day: 'Fri', rain: 35 }, { day: 'Sat', rain: 18 }, { day: 'Sun', rain: 6 },
]

export const salesData = [
  { month: 'Jan', value: 18 }, { month: 'Feb', value: 24 }, { month: 'Mar', value: 20 },
  { month: 'Apr', value: 31 }, { month: 'May', value: 27 }, { month: 'Jun', value: 38 },
]
