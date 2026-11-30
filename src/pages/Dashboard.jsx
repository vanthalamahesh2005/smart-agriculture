import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import {
  MapPin, Sprout, LandPlot, ShieldCheck, CloudSun, Droplets,
  Wind, CloudRain, Sun, Cloud, Calendar, ChevronDown, ChevronRight,
  ArrowUpRight, Sparkles, CheckCircle2, Bug, Layers, Radio, Tractor, Wifi, Navigation
} from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { weatherForecastData } from '../data/mockData';

export default function Dashboard() {
  const { language, user, crops, irrigation, togglePump, showToast } = useApp();
  const navigate = useNavigate();

  const [dateRange, setDateRange] = useState('Nov 22 – Nov 28, 2026');
  const [selectedFieldId, setSelectedFieldId] = useState(0);
  const [droneActive, setDroneActive] = useState(true);
  const [tractorActive, setTractorActive] = useState(false);

  const droneAnalyticsData = [
    { plot: 'Plot A', coverage: 94 },
    { plot: 'Plot B', coverage: 82 },
    { plot: 'Plot C', coverage: 91 },
    { plot: 'Plot D', coverage: 76 },
  ];

  // Interactive Aerial Map Fields
  const mapFields = [
    {
      id: 0,
      name: language === 'te' ? 'ప్లాట్ A - వరి పొలం' : 'Plot A · Paddy Field',
      crop: 'Paddy (MTU 1010)',
      health: 92,
      moisture: '78%',
      area: '2.5 ac',
      pinPos: { top: '42%', left: '52%' }
    },
    {
      id: 1,
      name: language === 'te' ? 'ప్లాట్ B - మొక్కజొన్న' : 'Plot B · Maize Field',
      crop: 'Hybrid Maize',
      health: 81,
      moisture: '48%',
      area: '1.5 ac',
      pinPos: { top: '34%', left: '26%' }
    },
    {
      id: 2,
      name: language === 'te' ? 'ప్లాట్ C - టమాటా డ్రిప్' : 'Plot C · Tomato Drip',
      crop: 'Arka Rakshak',
      health: 89,
      moisture: '65%',
      area: '1.0 ac',
      pinPos: { top: '26%', left: '68%' }
    },
    {
      id: 3,
      name: language === 'te' ? 'ప్లాట్ D - పత్తి పొలం' : 'Plot D · Cotton Field',
      crop: 'Bt Cotton RCH',
      health: 85,
      moisture: '58%',
      area: '1.5 ac',
      pinPos: { top: '62%', left: '72%' }
    }
  ];

  const activeField = mapFields[selectedFieldId] || mapFields[0];

  // Soil Moisture Trend (Actual vs Forecast)
  const moistureTrendData = [
    { day: 'Nov 22', actual: 72, forecast: null },
    { day: 'Nov 23', actual: 64, forecast: null },
    { day: 'Nov 24', actual: 58, forecast: null },
    { day: 'Nov 25', actual: 52, forecast: 52 },
    { day: 'Nov 26', actual: null, forecast: 60 },
    { day: 'Nov 27', actual: null, forecast: 68 },
    { day: 'Nov 28', actual: null, forecast: 65 },
  ];

  // Crop Distribution Donut Data
  const totalAcres = crops.reduce((acc, c) => acc + (parseFloat(c.area) || 1.5), 0);
  const distributionColors = ['#eab308', '#4ade80', '#2dd4bf', '#38bdf8', '#94a3b8'];
  const cropDistData = crops.slice(0, 4).map((c, idx) => {
    const val = parseFloat(c.area) || 1.5;
    return {
      name: language === 'te' && c.telugu ? c.telugu.split('(')[0] : c.name.split('(')[0].trim(),
      value: val,
      pct: Math.round((val / (totalAcres || 1)) * 100),
      color: distributionColors[idx % distributionColors.length]
    };
  });

  // Field Health Donut Data
  const healthOverviewData = [
    { name: 'Excellent', value: 35, color: '#22c55e' },
    { name: 'Good', value: 40, color: '#4ade80' },
    { name: 'Average', value: 15, color: '#eab308' },
    { name: 'Poor', value: 10, color: '#ef4444' },
  ];

  const upcomingTasks = [
    {
      title: language === 'te' ? 'నీటిపారుదల షెడ్యూల్' : 'Irrigation Scheduled',
      sub: 'Plot A · Paddy',
      time: 'Nov 29, 06:00 AM',
      icon: Droplets,
      path: '/irrigation'
    },
    {
      title: language === 'te' ? 'ఎరువుల వినియోగం' : 'Fertilizer Application',
      sub: 'Plot B · Maize',
      time: 'Nov 30, 09:30 AM',
      icon: Layers,
      path: '/recommendations'
    },
    {
      title: language === 'te' ? 'పురుగుల పర్యవేక్షణ' : 'Pest Monitoring',
      sub: 'Plot C · Tomato',
      time: 'Dec 01, 10:00 AM',
      icon: Bug,
      path: '/disease'
    }
  ];

  const { current, daily } = weatherForecastData;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Welcome & Date Range Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <span>
              {language === 'te' ? 'తిరిగి స్వాగతం' : 'Welcome back'},{' '}
              {language === 'te' && user.teluguName ? user.teluguName.split(' ')[0] : user.name.split(' ')[0]} 👋
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300/75 mt-0.5">
            {language === 'te'
              ? 'ఈరోజు మీ పొలంలో జరుగుతున్న పూర్తి వివరాలు ఇవి.'
              : "Here's what's happening on your farm today."}
          </p>
        </div>

        {/* Date Range Selector Pill */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Calendar className="w-3.5 h-3.5 text-emerald-500" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer pr-1"
            >
              <option className="bg-white dark:bg-slate-900">Nov 22 – Nov 28, 2026</option>
              <option className="bg-white dark:bg-slate-900">Last 30 Days</option>
              <option className="bg-white dark:bg-slate-900">Kharif Season 2026</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main 3-Column Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left & Center Area (8 cols): 4 KPI Cards + Aerial Map & Field Health */}
        <div className="xl:col-span-8 space-y-5 flex flex-col">
          {/* 4 KPI Glass Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {/* KPI 1: Total Fields */}
            <div
              onClick={() => navigate('/crops')}
              className="p-4 rounded-2xl glass-card glow-card cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {language === 'te' ? 'మొత్తం ప్లాట్లు' : 'Total Fields'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {crops.length + 2}
              </div>
              <div className="flex items-center gap-2 text-[10px] mt-2 text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <i className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> {crops.length} Active
                </span>
                <span className="flex items-center gap-1">
                  <i className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" /> 2 Fallow
                </span>
              </div>
            </div>

            {/* KPI 2: Total Area */}
            <div
              onClick={() => navigate('/profile')}
              className="p-4 rounded-2xl glass-card glow-card cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <LandPlot className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {language === 'te' ? 'మొత్తం విస్తీర్ణం' : 'Total Area'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {user.totalLand || 6.5} <span className="text-sm font-bold text-slate-400">ac</span>
              </div>
              <div className="text-[10px] mt-2 text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +0.5 ac this month
              </div>
            </div>

            {/* KPI 3: Crops Growing */}
            <div
              onClick={() => navigate('/crops')}
              className="p-4 rounded-2xl glass-card glow-card cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <Sprout className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {language === 'te' ? 'సాగులో పంటలు' : 'Crops Growing'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {crops.length}
              </div>
              <div className="text-[10px] mt-2 text-slate-500 dark:text-slate-400 truncate">
                Paddy, Maize, Tomato...
              </div>
            </div>

            {/* KPI 4: AI Health Score */}
            <div
              onClick={() => navigate('/satellite')}
              className="p-4 rounded-2xl glass-card glow-card cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {language === 'te' ? 'AI ఆరోగ్య స్కోరు' : 'AI Health Score'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                86 <span className="text-xs font-semibold text-slate-400">/100</span>
              </div>
              <div className="text-[10px] mt-2 text-emerald-600 dark:text-emerald-400 font-bold">
                Good
              </div>
            </div>
          </div>

          {/* Center Showcase: Aerial Field Map + Floating Field Health Overview Card */}
          <div className="relative flex-1 min-h-[310px] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-emerald-500/20 shadow-xl group">
            {/* Aerial Farm Image */}
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80"
              alt="Aerial Farm Field Monitoring"
              className="absolute inset-0 w-full h-full object-cover brightness-75 dark:brightness-[0.65] saturate-125 transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07150e]/85 via-transparent to-[#07150e]/30" />

            {/* Glowing Green Highlighted Plot Polygon */}
            <div
              className="hidden md:block absolute w-48 h-24 border-2 border-emerald-400/90 bg-emerald-400/15 shadow-[0_0_25px_rgba(74,222,128,0.45)] rounded-lg transform -skew-x-12 rotate-6 pointer-events-none transition-all duration-500"
              style={{ top: '44%', left: '44%' }}
            />

            {/* Clickable Glowing Map Pins */}
            {mapFields.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFieldId(f.id)}
                style={{ top: f.pinPos.top, left: f.pinPos.left }}
                className={`hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 items-center justify-center w-9 h-9 rounded-full border-2 transition-all z-20 ${
                  selectedFieldId === f.id
                    ? 'bg-emerald-400 border-white text-slate-950 scale-115 shadow-[0_0_20px_rgba(74,222,128,0.9)]'
                    : 'bg-emerald-950/80 border-emerald-400/80 text-emerald-300 hover:scale-110'
                }`}
                title={f.name}
              >
                <Sprout className="w-4 h-4" />
              </button>
            ))}

            {/* Left Floating Glass Card: Field Health Overview */}
            <div className="relative sm:absolute sm:top-4 sm:left-4 sm:bottom-4 sm:w-72 m-3 sm:m-0 p-5 rounded-2xl bg-white/90 dark:bg-[#0d2217]/85 backdrop-blur-xl border border-slate-200 dark:border-emerald-400/20 shadow-2xl flex flex-col justify-between z-20">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {language === 'te' ? 'పొలం ఆరోగ్య వివరాలు' : 'Field Health Overview'}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  AI-powered vegetation & soil analysis
                </p>
              </div>

              {/* Donut Gauge + Legend */}
              <div className="flex items-center gap-3 my-3">
                <div className="relative w-24 h-24 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={healthOverviewData}
                        dataKey="value"
                        innerRadius={30}
                        outerRadius={42}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {healthOverviewData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-lg font-extrabold text-slate-900 dark:text-white leading-none font-mono">
                      86
                    </span>
                    <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold">
                      Good
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 text-[11px]">
                  {healthOverviewData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                        <i className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-white font-mono">
                        {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 pt-2 border-t border-slate-200/70 dark:border-emerald-500/15">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>12% improvement from last week</span>
              </div>
            </div>

            {/* Right Floating Selected Field Info Card */}
            <div
              onClick={() => navigate('/satellite')}
              className="hidden sm:flex absolute bottom-4 right-4 p-3.5 rounded-2xl bg-white/90 dark:bg-[#0c2015]/85 backdrop-blur-xl border border-emerald-400/30 shadow-2xl cursor-pointer hover:border-emerald-400 transition-all items-center gap-3 z-20"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    {activeField.name}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                  {activeField.crop} · {activeField.area}
                </span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block">
                  Health Score: {activeField.health} · Moisture {activeField.moisture}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Weather Today + Soil Health Summary */}
        <div className="xl:col-span-4 space-y-5 flex flex-col">
          {/* Weather Today Glass Card */}
          <div
            onClick={() => navigate('/weather')}
            className="p-5 rounded-3xl glass-card glow-card cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {language === 'te' ? 'నేటి వాతావరణం' : 'Weather Today'}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-emerald-500" />
                  {user.village || 'Paderu'}, {user.state || 'AP'}
                </p>
              </div>
              <CloudSun className="w-9 h-9 text-amber-400 drop-shadow" />
            </div>

            <div className="flex items-baseline gap-2.5 my-3">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">
                {current.temp}°C
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                {language === 'te' ? current.teluguCondition : current.condition}
              </span>
            </div>

            {/* Humidity / Wind / Rain */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-200/70 dark:border-emerald-500/15 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-cyan-400" /> Humidity
                </span>
                <span className="font-bold text-slate-800 dark:text-white mt-0.5 block font-mono">
                  {current.humidity}%
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Wind className="w-3 h-3 text-emerald-400" /> Wind
                </span>
                <span className="font-bold text-slate-800 dark:text-white mt-0.5 block font-mono">
                  {current.windSpeed} km/h
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <CloudRain className="w-3 h-3 text-blue-400" /> Rain
                </span>
                <span className="font-bold text-slate-800 dark:text-white mt-0.5 block font-mono">
                  {current.rainProbability}%
                </span>
              </div>
            </div>

            {/* 5-Day Mini Forecast Row */}
            <div className="grid grid-cols-5 gap-1.5 pt-3 text-center">
              {daily.slice(0, 5).map((d, idx) => (
                <div
                  key={idx}
                  className={`py-2 px-1 rounded-xl text-[10px] ${
                    idx === 0
                      ? 'bg-emerald-500/20 border border-emerald-400/30 font-bold text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span className="block mb-1">{d.day}</span>
                  {d.rain > 35 ? (
                    <CloudRain className="w-3.5 h-3.5 text-blue-400 mx-auto mb-1" />
                  ) : d.rain > 15 ? (
                    <CloudSun className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                  )}
                  <span className="font-mono text-[9px] block text-slate-700 dark:text-slate-200">
                    {d.maxTemp}°/{d.minTemp}°
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Soil Health Summary Glass Card */}
          <div
            onClick={() => navigate('/soil')}
            className="p-5 rounded-3xl glass-card glow-card cursor-pointer flex-1 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {language === 'te' ? 'నేల ఆరోగ్య సారాంశం' : 'Soil Health Summary'}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Average across all fields
              </p>
            </div>

            {/* N / P / K Circular Glowing Badges */}
            <div className="grid grid-cols-3 gap-2.5 my-4">
              {[
                { code: 'N', name: 'Nitrogen', level: 'Medium', color: 'border-emerald-400/50 text-emerald-400' },
                { code: 'P', name: 'Phosphorus', level: 'High', color: 'border-green-400/60 text-green-400' },
                { code: 'K', name: 'Potassium', level: 'Medium', color: 'border-lime-400/50 text-lime-400' },
              ].map((nut) => (
                <div
                  key={nut.code}
                  className="p-2.5 rounded-2xl bg-slate-100/80 dark:bg-emerald-950/60 border border-slate-200 dark:border-emerald-500/20 flex items-center gap-2"
                >
                  <span
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 bg-emerald-500/10 ${nut.color}`}
                  >
                    {nut.code}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-slate-800 dark:text-white block truncate">
                      {nut.name}
                    </span>
                    <span className="text-[9px] text-slate-500 dark:text-emerald-300/80 block">
                      {nut.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Soil Organic Matter Glowing Progress */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Soil Organic Matter
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">2.8%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-emerald-950 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-400 to-lime-400 shadow-[0_0_12px_rgba(74,222,128,0.6)]"
                  style={{ width: '74%' }}
                />
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1.5 block">
                Good level
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Row: Upcoming Tasks + Soil Moisture Trend + Crop Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Upcoming Tasks */}
        <div className="p-5 rounded-3xl glass-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {language === 'te' ? 'రాబోయే పనులు' : 'Upcoming Tasks'}
              </h3>
              <button
                onClick={togglePump}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all ${
                  irrigation.isPumpActive
                    ? 'bg-red-500 text-white'
                    : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30'
                }`}
              >
                {irrigation.isPumpActive ? 'Pump ON' : 'Pump Standby'}
              </button>
            </div>

            <div className="space-y-2.5">
              {upcomingTasks.map((task, idx) => {
                const Icon = task.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => navigate(task.path)}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15 hover:border-emerald-400/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-xs text-slate-800 dark:text-white block truncate">
                          {task.title}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                          {task.sub} · {task.time}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0 ml-2">
                      Upcoming
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => navigate('/notifications')}
            className="w-full mt-4 py-2 rounded-xl bg-slate-100 dark:bg-emerald-950/60 hover:bg-slate-200 dark:hover:bg-emerald-900/60 border border-slate-200 dark:border-emerald-500/20 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            View All Tasks
          </button>
        </div>

        {/* Card 2: Soil Moisture Trend (Actual vs Forecast) */}
        <div className="p-5 rounded-3xl glass-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {language === 'te' ? 'నేల తేమ ధోరణి' : 'Soil Moisture Trend'}
              </h3>
              <span className="text-[10px] text-slate-400">% Volumetric Water Content</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-mono font-extrabold text-xs shadow-md">
              68% Live
            </span>
          </div>

          <div className="h-44 w-full my-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moistureTrendData} margin={{ top: 10, right: 10, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#091a12',
                    borderRadius: '12px',
                    border: '1px solid rgba(74,222,128,0.3)',
                    color: '#fff',
                    fontSize: '11px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual %"
                  stroke="#4ade80"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#4ade80' }}
                  connectNulls
                />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  name="Forecast %"
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 2, fill: '#cbd5e1' }}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-5 text-[11px] text-slate-500 dark:text-slate-300 pt-2 border-t border-slate-200/70 dark:border-emerald-500/15">
            <span className="flex items-center gap-1.5">
              <i className="w-3 h-0.5 bg-emerald-400 inline-block" /> Actual
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-3 h-0.5 border-t-2 border-dashed border-slate-400 inline-block" /> Forecast
            </span>
          </div>
        </div>

        {/* Card 3: Crop Distribution (Donut Chart) */}
        <div className="p-5 rounded-3xl glass-card flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {language === 'te' ? 'పంటల విస్తీర్ణ విభజన' : 'Crop Distribution'}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">By Area</p>
          </div>

          <div className="flex items-center gap-3 my-3">
            <div className="relative w-32 h-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cropDistData}
                    dataKey="value"
                    innerRadius={38}
                    outerRadius={54}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {cropDistData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono leading-none">
                  {totalAcres.toFixed(1)} ac
                </span>
                <span className="text-[9px] text-slate-400 mt-0.5">Total</span>
              </div>
            </div>

            <div className="flex-1 space-y-2 text-[11px]">
              {cropDistData.map((c) => (
                <div key={c.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 truncate">
                    <i className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="truncate">{c.name}</span>
                  </span>
                  <span className="font-mono font-bold text-slate-600 dark:text-slate-300 shrink-0">
                    {c.value} ac · {c.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('/crops')}
            className="w-full py-2 rounded-xl bg-slate-100 dark:bg-emerald-950/60 hover:bg-slate-200 dark:hover:bg-emerald-900/60 border border-slate-200 dark:border-emerald-500/20 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
