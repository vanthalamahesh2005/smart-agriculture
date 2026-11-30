import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Globe, Radio, Layers, Satellite as SatelliteIcon, ShieldCheck, 
  AlertTriangle, RefreshCw, Eye, MapPin, Sparkles, ArrowRight 
} from 'lucide-react';
import { satelliteNdviData } from '../data/mockData';

export default function Satellite() {
  const { language, t, showToast } = useApp();

  const [activeZone, setActiveZone] = useState(satelliteNdviData.zones[0]);
  const [filterLayer, setFilterLayer] = useState('ndvi'); // 'ndvi' or 'rgb'
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSyncSatellite = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast(
        language === 'te'
          ? 'యూరోపియన్ స్పేస్ ఏజెన్సీ (Sentinel-2) ఉపగ్రహ డేటా విజయవంతంగా అప్‌డేట్ అయింది!'
          : 'Sentinel-2 L2A Multispectral imagery synchronized successfully!'
      );
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-7 h-7 text-emerald-600" />
            {t('satelliteTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('satelliteSub')}
          </p>
        </div>

        <button
          onClick={handleSyncSatellite}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'Querying Sentinel-2...' : 'Fetch Latest Satellite Overpass'}</span>
        </button>
      </div>

      {/* Top Telemetry Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">{t('ndviScore')}</span>
          <span className="text-3xl font-extrabold text-emerald-600 font-mono">
            {satelliteNdviData.averageNdvi}
          </span>
          <span className="text-[11px] text-emerald-600 font-bold block mt-1">
            +0.06 vs Last Month
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">Satellite Constellation</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white">
            Sentinel-2 L2A
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">ESA Copernicus Program</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">Spatial Resolution</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono">
            10m / Pixel
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">13 Spectral Bands</span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">Cloud Interference</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono">
            {satelliteNdviData.cloudCoverage}
          </span>
          <span className="text-[11px] text-emerald-600 font-bold block mt-1">Clear Atmospheric Pass</span>
        </div>
      </div>

      {/* Satellite Imagery Viewport and Plot Health Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Satellite Heatmap Visualizer (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Multispectral Satellite Field Map
              </h3>
            </div>

            {/* Layer switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
              <button
                onClick={() => setFilterLayer('ndvi')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  filterLayer === 'ndvi'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                NDVI False Color
              </button>
              <button
                onClick={() => setFilterLayer('rgb')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  filterLayer === 'rgb'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                True Color RGB
              </button>
            </div>
          </div>

          {/* Interactive Satellite Canvas Container */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner flex items-center justify-center group">
            <img
              src={
                filterLayer === 'ndvi'
                  ? 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80'
                  : 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1000&q=80'
              }
              alt="Satellite Farm NDVI Imagery"
              className={`w-full h-full object-cover transition-all duration-700 ${
                filterLayer === 'ndvi' ? 'hue-rotate-60 saturate-150 contrast-125' : ''
              }`}
            />

            {/* Simulated Plot Outlines & Pins */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white font-mono text-[10px] border border-white/20">
                  LAT: 18.083° N | LON: 82.667° E
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/90 text-slate-950 font-bold text-[10px]">
                  PASS: 26 NOV 10:42 UTC
                </span>
              </div>

              {/* Interactive Plot Pills */}
              <div className="flex flex-wrap gap-2 pointer-events-auto">
                {satelliteNdviData.zones.map((zone) => (
                  <button
                    key={zone.name}
                    onClick={() => setActiveZone(zone)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg backdrop-blur-md transition-all ${
                      activeZone.name === zone.name
                        ? 'bg-emerald-500 text-slate-950 scale-105 ring-2 ring-white'
                        : 'bg-slate-900/80 text-white hover:bg-slate-900'
                    }`}
                  >
                    {zone.name}: {zone.ndvi}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* NDVI Legend bar */}
          <div className="pt-2">
            <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
              <span>0.0 (Bare Soil / Water)</span>
              <span>0.5 (Moderate Vigor)</span>
              <span>1.0 (Dense Healthy Canopy)</span>
            </div>
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-amber-400 via-lime-400 to-emerald-700" />
          </div>
        </div>

        {/* Right: Zone Breakdown & Biomass Distribution (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Active Zone Detail Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 uppercase tracking-wider">
              Selected Parcel Telemetry
            </span>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {activeZone.name}
            </h3>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-emerald-600 font-mono">
                {activeZone.ndvi}
              </span>
              <span className="text-xs text-slate-400">Normalized Difference Vegetative Index</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Canopy Status:</span>
                <span className="font-bold text-emerald-600">{activeZone.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Chlorophyll Absorption:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">High (Near Infrared Peak)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Water Stress Index:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">Low (Well Hydrated)</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Farm Canopy Density Distribution
              </span>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Vigorous Canopy (&gt; 0.75 NDVI)</span>
                    <span className="text-emerald-600">68%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: '68%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Moderate Growth (0.55 - 0.75)</span>
                    <span className="text-amber-500">24%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '24%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Low Vigor / Water Stress (&lt; 0.55)</span>
                    <span className="text-red-500">8%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: '8%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Overpass Alert */}
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-3">
            <Radio className="w-5 h-5 text-emerald-600 shrink-0 animate-pulse" />
            <div>
              <span className="font-bold block">Next Sentinel-2 Overpass:</span>
              <span className="text-slate-600 dark:text-slate-300">
                01 December 2026 at 10:40 AM IST (Predicted 10% cloud cover).
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
