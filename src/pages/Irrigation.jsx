import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Droplets, Power, Clock, Zap, CheckCircle2, AlertTriangle, 
  Settings, ArrowRight, Gauge, Activity, Calendar, ShieldCheck
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';

export default function Irrigation() {
  const { 
    language, irrigation, setIrrigation, togglePump, 
    toggleAutoIrrigation, t, showToast 
  } = useApp();

  const [targetMoisture, setTargetMoisture] = useState(irrigation.moistureTarget || 70);
  const [duration, setDuration] = useState(irrigation.activeDuration || 30);
  const [selectedZone, setSelectedZone] = useState('irri-1');

  // Weekly water consumption chart data
  const waterHistory = [
    { day: 'Mon', liters: 1100, saved: 450 },
    { day: 'Tue', liters: 1250, saved: 520 },
    { day: 'Wed', liters: 980, saved: 410 },
    { day: 'Thu', liters: 1400, saved: 600 },
    { day: 'Fri', liters: 1240, saved: 510 },
    { day: 'Sat', liters: 1050, saved: 430 },
    { day: 'Sun', liters: 1150, saved: 480 },
  ];

  const handleSaveSettings = () => {
    setIrrigation(prev => ({
      ...prev,
      moistureTarget: targetMoisture,
      activeDuration: duration
    }));
    showToast(
      language === 'te'
        ? 'నీటిపారుదల సెట్టింగులు సేవ్ చేయబడ్డాయి!'
        : 'Smart irrigation threshold and duration saved!'
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('irrigationTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('irrigationSub')}
          </p>
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 border ${
              irrigation.isPumpActive
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                irrigation.isPumpActive ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'
              }`}
            />
            {irrigation.isPumpActive ? t('pumpRunning') : t('pumpStandby')}
          </span>
        </div>
      </div>

      {/* Main Pump Control Hero Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 uppercase tracking-wider">
              IoT Pump Node #01 · 7.5 HP
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {irrigation.isPumpActive
                ? (language === 'te' ? 'నీటి పంపు ప్రస్తుతం నడుస్తోంది' : 'Pump Active — Water Circulating')
                : (language === 'te' ? 'పంపు స్టాండ్‌బై మోడ్‌లో ఉంది' : 'Pump Standby — Ready for Operation')}
            </h2>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl">
              {irrigation.isPumpActive
                ? (language === 'te'
                  ? 'క్యానల్ లిఫ్ట్ మోటార్ ద్వారా జోన్ A వరి పొలానికి 240 లీ/నిమిషం ప్రవాహంతో నీరు అందుతోంది.'
                  : 'Delivering 240 Liters/min flow rate at 2.8 Bar manifold pressure. Auto-cutoff enabled.')
                : (language === 'te'
                  ? 'స్వయంచాలక మోడ్ ఆన్ చేయబడింది. నేల తేమ 70% కంటే తగ్గితే పంపు స్వయంగా ఆన్ అవుతుంది.'
                  : 'Auto-trigger enabled. The pump will autonomously fire if soil moisture drops below threshold.')}
            </p>

            {/* Telemetry chips */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-xl bg-white/10 text-emerald-300">
                ⚡ Voltage: 415 V (3-Phase)
              </span>
              <span className="px-3 py-1 rounded-xl bg-white/10 text-blue-300">
                🌊 Flow: {irrigation.isPumpActive ? '240 L/min' : '0 L/min'}
              </span>
              <span className="px-3 py-1 rounded-xl bg-white/10 text-purple-300">
                🎛 Pressure: {irrigation.isPumpActive ? '2.8 Bar' : '0 Bar'}
              </span>
            </div>
          </div>

          {/* Large Interactive Switch Button */}
          <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <button
              onClick={togglePump}
              className={`w-24 h-24 rounded-full flex flex-col items-center justify-center gap-1 shadow-2xl transition-all transform active:scale-95 ${
                irrigation.isPumpActive
                  ? 'bg-red-500 hover:bg-red-600 text-white ring-8 ring-red-400/30'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-white ring-8 ring-emerald-500/30'
              }`}
            >
              <Power className="w-8 h-8" />
              <span className="text-[11px] font-extrabold uppercase">
                {irrigation.isPumpActive ? 'OFF' : 'START'}
              </span>
            </button>
            <span className="text-xs text-slate-300 font-semibold mt-3">
              {irrigation.isPumpActive
                ? (language === 'te' ? 'ఆపడానికి నొక్కండి' : 'Tap to Stop Pump')
                : (language === 'te' ? 'ప్రారంభించడానికి నొక్కండి' : 'Tap to Start Pump')}
            </span>
          </div>
        </div>
      </div>

      {/* Settings & Threshold Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Moisture Threshold & Duration */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4">
            {t('targetMoisture')}
          </h3>

          <div className="space-y-4 text-xs">
            {/* Auto Mode Switch */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200 block text-sm">
                  {t('autoMode')}
                </span>
                <span className="text-slate-400">
                  {language === 'te'
                    ? 'నేల తేమ తగ్గినప్పుడు పంపు స్వయంగా ఆన్ అవుతుంది'
                    : 'Automatically start pump when moisture drops below threshold'}
                </span>
              </div>
              <button
                onClick={toggleAutoIrrigation}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  irrigation.autoMode ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    irrigation.autoMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Slider */}
            <div>
              <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Moisture Cutoff Level</span>
                <span className="text-emerald-600 font-mono text-sm">{targetMoisture}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="90"
                value={targetMoisture}
                onChange={(e) => setTargetMoisture(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                <span>30% (Dry Alert)</span>
                <span>70% (Target)</span>
                <span>90% (Saturated)</span>
              </div>
            </div>

            {/* Duration selector */}
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {t('wateringDuration')}
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold"
              >
                <option value={15}>15 Minutes (Micro-spray)</option>
                <option value={30}>30 Minutes (Recommended)</option>
                <option value={45}>45 Minutes (Deep Flood)</option>
                <option value={60}>60 Minutes (Canal Run)</option>
              </select>
            </div>

            <button
              onClick={handleSaveSettings}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              Save Irrigation Configuration
            </button>
          </div>
        </div>

        {/* Water Conservation & Weekly History */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              {t('waterSavings')}
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              42% Conservation
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {language === 'te'
              ? 'డ్రిప్ మరియు సెన్సార్ల ద్వారా ఆదా అయిన నీటి వివరాలు (లీటర్లలో).'
              : 'Water volume utilized vs conserved compared to traditional unmetered flooding.'}
          </p>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="liters" name="Water Used (L)" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                <Bar dataKey="saved" name="Water Saved (L)" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Field Irrigation Zones Cards */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4">
          {t('irrigationZones')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {irrigation.zones.map((zone) => (
            <div
              key={zone.id}
              className={`p-5 rounded-2xl border transition-all ${
                selectedZone === zone.id
                  ? 'border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                  {zone.zone}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {zone.status}
                </span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Method: {zone.method}
              </p>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Moisture:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{zone.currentMoisture}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Moisture:</span>
                  <span className="font-bold text-emerald-600">{zone.targetMoisture}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Next Scheduled:</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{zone.nextRun}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
