import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Tractor, Radio, Wifi, Sparkles, Navigation, Battery, Gauge, Compass, CheckCircle2
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip
} from 'recharts';

export default function Fleet() {
  const { language, showToast } = useApp();

  const [droneActive, setDroneActive] = useState(true);
  const [tractorActive, setTractorActive] = useState(false);

  const droneAnalyticsData = [
    { plot: 'Plot A', coverage: 94 },
    { plot: 'Plot B', coverage: 82 },
    { plot: 'Plot C', coverage: 91 },
    { plot: 'Plot D', coverage: 76 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Tractor className="w-7 h-7 text-emerald-500" />
            <span>
              {language === 'te'
                ? 'స్మార్ట్ డ్రోన్ & ట్రాక్టర్ నియంత్రణ'
                : 'Autonomous Fleet & AI Crop Analytics'}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300/80 mt-1">
            Real-time aerial spraying, NDVI drone scanning, and GPS tractor telemetry.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 w-fit">
          <Wifi className="w-3.5 h-3.5 text-emerald-500" />
          <span>IoT Mesh Network 98%</span>
        </span>
      </div>

      {/* Main Autonomous Fleet Showcase Card */}
      <div className="p-5 md:p-6 rounded-3xl glass-card grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Futuristic Smart Farm Visual with Live HUD Overlays (7 cols) */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-emerald-400/25 shadow-xl aspect-[16/9]">
          <img
            src="/images/smart-farm-hero.jpg"
            alt="Autonomous Agri-Drones and Smart Tractor AI Analytics"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07150e]/85 via-transparent to-[#07150e]/30" />

          {/* Top HUD Pills */}
          <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-emerald-400/40 text-emerald-300 text-[11px] font-bold flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
              {droneActive ? 'Agri-Drone #01 Flying · 18m Alt' : 'Agri-Drone #01 Docked'}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5" />
              IoT Mesh 98%
            </span>
          </div>

          {/* Bottom HUD Overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="px-3 py-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-emerald-500/30 text-white">
              <span className="text-[10px] text-emerald-400 uppercase font-bold block">
                Autonomous Fleet & AI Crop Analytics
              </span>
              <span className="font-semibold text-xs">
                Real-time aerial spraying, NDVI scanning & GPS tractor telemetry
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Drone & Tractor Controls + Analytics (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span>Fleet Operations Control</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Live aerial drone & GPS tractor operations
            </p>
          </div>

          {/* Interactive Unit Controls */}
          <div className="space-y-3">
            {/* Drone Control Card */}
            <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-500">
                  <Navigation className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-xs text-slate-900 dark:text-white block">
                    Agri-Drone Sprayer #01
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {droneActive ? 'Scanning Plot A · Battery 84%' : 'Charging at Base · 100%'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  const next = !droneActive;
                  setDroneActive(next);
                  showToast(next ? 'Agri-Drone #01 launched for aerial scan!' : 'Agri-Drone #01 returning to dock.', 'info');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  droneActive
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-200 dark:bg-emerald-900/60 text-slate-700 dark:text-emerald-300'
                }`}
              >
                {droneActive ? 'Flying' : 'Launch'}
              </button>
            </div>

            {/* Smart Tractor Control Card */}
            <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-500">
                  <Tractor className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-xs text-slate-900 dark:text-white block">
                    Smart Tractor GPS #01
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {tractorActive ? 'Auto-Steer · 8.4 km/h · Plot B' : 'Standby · Fuel 78%'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  const next = !tractorActive;
                  setTractorActive(next);
                  showToast(next ? 'Smart Tractor GPS Auto-Steer activated!' : 'Smart Tractor placed on standby.', 'info');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                  tractorActive
                    ? 'bg-cyan-400 text-slate-950'
                    : 'bg-slate-200 dark:bg-emerald-900/60 text-slate-700 dark:text-emerald-300'
                }`}
              >
                {tractorActive ? 'Active' : 'Start GPS'}
              </button>
            </div>
          </div>

          {/* Mini AI Coverage Bar Chart */}
          <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/40 border border-slate-200/70 dark:border-emerald-500/15">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-slate-700 dark:text-slate-200">Drone Scan Coverage (%)</span>
              <span className="text-emerald-500 font-mono">Avg 86%</span>
            </div>
            <div className="h-28 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={droneAnalyticsData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                  <XAxis dataKey="plot" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#091a12',
                      borderRadius: '10px',
                      border: '1px solid rgba(74,222,128,0.3)',
                      color: '#fff',
                      fontSize: '11px'
                    }}
                  />
                  <Bar dataKey="coverage" fill="#4ade80" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Telemetry Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-card">
          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Battery className="w-3.5 h-3.5 text-emerald-400" /> Drone Battery
          </span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 block">
            {droneActive ? '84%' : '100%'}
          </span>
        </div>
        <div className="p-4 rounded-2xl glass-card">
          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400" /> GPS Accuracy
          </span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 block">
            ±2.5 cm
          </span>
        </div>
        <div className="p-4 rounded-2xl glass-card">
          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-amber-400" /> Tractor Speed
          </span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 block">
            {tractorActive ? '8.4 km/h' : '0.0 km/h'}
          </span>
        </div>
        <div className="p-4 rounded-2xl glass-card">
          <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Area Covered
          </span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 block">
            5.6 ac
          </span>
        </div>
      </div>
    </div>
  );
}
