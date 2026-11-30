import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FlaskConical, Droplets, RefreshCw, Sparkles, AlertCircle, 
  CheckCircle2, Gauge, Activity, ShieldCheck, ArrowRight, Layers
} from 'lucide-react';
import { soilMetrics } from '../data/mockData';

export default function Soil() {
  const { language, t, showToast } = useApp();

  const [metrics, setMetrics] = useState(soilMetrics);
  const [isSyncing, setIsSyncing] = useState(false);

  // Simulate IoT telemetry refresh
  const handleRefreshSensors = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setMetrics(prev => ({
        ...prev,
        depthProbes: [
          { depth: '10 cm (Topsoil)', moisture: Math.floor(60 + Math.random() * 8), status: 'Optimal' },
          { depth: '30 cm (Root Zone)', moisture: Math.floor(70 + Math.random() * 6), status: 'Ideal Hydration' },
          { depth: '60 cm (Subsoil)', moisture: Math.floor(78 + Math.random() * 4), status: 'Water Reservoir Good' },
        ],
        temperature: +(24 + Math.random() * 1.5).toFixed(1)
      }));
      setIsSyncing(false);
      showToast(
        language === 'te'
          ? 'IoT నేల సెన్సార్ రీడింగ్‌లు విజయవంతంగా సమకాలీకరించబడ్డాయి!'
          : 'IoT Soil moisture probes synchronized successfully!'
      );
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('soilTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('soilSub')}
          </p>
        </div>

        <button
          onClick={handleRefreshSensors}
          disabled={isSyncing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{isSyncing ? 'Syncing Probes...' : t('refreshSensor')}</span>
        </button>
      </div>

      {/* Top Banner: Soil Health Score & Key Indices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Ring Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-6">
          <div className="relative flex items-center justify-center w-24 h-24 shrink-0 rounded-full border-8 border-emerald-500/20 bg-emerald-50 dark:bg-emerald-950/40">
            <div className="text-center">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white block font-mono">
                {metrics.overallScore}
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">/ 100</span>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              {t('overallSoilScore')}
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              {metrics.status}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'te'
                ? 'నేల జీవక్రియలు మరియు సేంద్రీయ కర్బనం మంచి స్థాయిలో ఉన్నాయి.'
                : 'Balanced fertility index with rich microbial activity and low salinity.'}
            </p>
          </div>
        </div>

        {/* pH Balance Meter */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {t('phLevel')}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {metrics.phStatus}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                {metrics.phLevel}
              </span>
              <span className="text-xs text-slate-400">Optimal Range: 6.5 - 7.2</span>
            </div>

            {/* Visual pH color gradient scale */}
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-green-500 to-purple-600 relative overflow-hidden">
              {/* Marker pin */}
              <div
                className="absolute top-0 bottom-0 w-2 bg-white shadow-md rounded-full border border-slate-800"
                style={{ left: `${(metrics.phLevel / 14) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono">
            <span>Acidic (0)</span>
            <span>Neutral (7)</span>
            <span>Alkaline (14)</span>
          </div>
        </div>

        {/* Salinity & Organic Carbon Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                {t('salinityEC')}
              </span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                {metrics.ecValue}
              </span>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                {t('organicMatter')}
              </span>
              <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                {metrics.organicCarbon}
              </span>
            </div>
          </div>

          <span className="text-[11px] text-slate-400 mt-2">
            Sensor Temp: {metrics.temperature}°C · Loam Composition
          </span>
        </div>
      </div>

      {/* IoT Multi-Depth Moisture Probes */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-500" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              {t('depthProbes')}
            </h3>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            Real-Time Capacitive Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.depthProbes.map((probe, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-xs text-slate-700 dark:text-slate-300">
                  {probe.depth}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {probe.status}
                </span>
              </div>

              <div className="flex items-baseline gap-1 my-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {probe.moisture}%
                </span>
                <span className="text-xs text-slate-400">Volumetric Water</span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${probe.moisture}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Macronutrient & Micronutrient Balance */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">
          {t('nutrientBalance')}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          {language === 'te'
            ? 'నమూనా ల్యాబ్ మరియు సెన్సార్ రీడింగ్‌ల ఆధారంగా N-P-K మరియు సూక్ష్మ పోషకాల విశ్లేషణ.'
            : 'Assessed against optimal Kharif crop benchmark requirements.'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {metrics.nutrients.map((n) => (
            <div
              key={n.name}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60"
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    {n.name}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Current: <strong>{n.current} {n.unit}</strong> · Target: {n.target} {n.unit}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    n.status.includes('Low')
                      ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  {n.status}
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${n.percentage}%`, backgroundColor: n.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Soil Care Recommendation Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-700 to-green-800 text-white shadow-xl flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-white/20 shrink-0">
          <Sparkles className="w-6 h-6 text-lime-300" />
        </div>
        <div>
          <h4 className="font-extrabold text-base mb-1">
            {t('soilCarePlan')}
          </h4>
          <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed">
            {metrics.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
}
