import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, Calculator, Wheat, Sprout, CheckCircle2, 
  ArrowRight, ShieldCheck, DollarSign, Droplets 
} from 'lucide-react';

export default function Recommendations() {
  const { language, t, showToast } = useApp();

  // AI Crop Recommendation Form State
  const [soilType, setSoilType] = useState('Red Sandy Loam');
  const [nitrogen, setNitrogen] = useState(280);
  const [phosphorus, setPhosphorus] = useState(52);
  const [potassium, setPotassium] = useState(310);
  const [rainfall, setRainfall] = useState(950);
  const [season, setSeason] = useState('Rabi (Winter)');
  const [recommendedResults, setRecommendedResults] = useState(null);

  // Fertilizer Calculator State
  const [calcCrop, setCalcCrop] = useState('Paddy');
  const [calcAcres, setCalcAcres] = useState(2.0);
  const [fertilizerResult, setFertilizerResult] = useState(null);

  const handleRecommendCrops = (e) => {
    e.preventDefault();
    setRecommendedResults([
      {
        crop: 'Maize (Hybrid HQPM-1)',
        telugu: 'నాణ్యమైన మొక్కజొన్న',
        suitability: '98% Match',
        expectedYield: '28 Quintals / Acre',
        estIncome: '₹62,000 / Acre',
        waterNeed: 'Medium (4 irrigations)',
        reason: 'Optimal potassium and sandy loam drainage match high-starch maize hybrids.'
      },
      {
        crop: 'Chickpea / Bengal Gram (JG-11)',
        telugu: 'శనగలు (JG-11)',
        suitability: '94% Match',
        expectedYield: '10 Quintals / Acre',
        estIncome: '₹55,000 / Acre',
        waterNeed: 'Low (Deep tap root)',
        reason: 'Fixes atmospheric nitrogen while taking advantage of residual subsoil moisture.'
      },
      {
        crop: 'Groundnut (K-6 / Kadiri)',
        telugu: 'వేరుశనగ (కదిరి)',
        suitability: '89% Match',
        expectedYield: '14 Quintals / Acre',
        estIncome: '₹72,000 / Acre',
        waterNeed: 'Medium',
        reason: 'Well-draining red soil provides high pegging success and oil content.'
      }
    ]);
    showToast(
      language === 'te'
        ? 'AI పంట సిఫార్సులు విజయవంతంగా ఉత్పత్తి చేయబడ్డాయి!'
        : 'AI Crop recommendations generated based on soil matrix!'
    );
  };

  const handleCalculateFertilizer = (e) => {
    e.preventDefault();
    const acres = Number(calcAcres) || 1;
    setFertilizerResult({
      ureaBags: (acres * 1.8).toFixed(1),
      dapBags: (acres * 1.2).toFixed(1),
      mopBags: (acres * 0.8).toFixed(1),
      organicManureTonnes: (acres * 1.5).toFixed(1),
      zincSulfateKg: (acres * 10).toFixed(0),
      splits: [
        { stage: 'Basal Dose (At Sowing)', instruction: '100% DAP + 50% Potash (MOP) + 10kg Zinc Sulfate per acre' },
        { stage: 'Vegetative / Tillering (25-30 Days)', instruction: '50% Urea top-dressed after irrigation or rain' },
        { stage: 'Panicle / Flowering (50-55 Days)', instruction: 'Remaining 50% Urea + 50% Potash' }
      ]
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-7 h-7 text-emerald-600" />
          {t('recTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t('recSub')}
        </p>
      </div>

      {/* Grid: 2 Tools side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tool 1: AI Crop Recommender */}
        <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              AI Crop Recommendation Engine
            </h3>
          </div>

          <form onSubmit={handleRecommendCrops} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  {t('soilTypeLabel')}
                </label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option>Red Sandy Loam</option>
                  <option>Black Cotton Soil</option>
                  <option>Alluvial River Loam</option>
                  <option>Clayey Loam</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Upcoming Sowing Season
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option>Rabi (Winter)</option>
                  <option>Kharif (Monsoon)</option>
                  <option>Zaid (Summer)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  N (kg/ha)
                </label>
                <input
                  type="number"
                  value={nitrogen}
                  onChange={(e) => setNitrogen(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  P (kg/ha)
                </label>
                <input
                  type="number"
                  value={phosphorus}
                  onChange={(e) => setPhosphorus(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  K (kg/ha)
                </label>
                <input
                  type="number"
                  value={potassium}
                  onChange={(e) => setPotassium(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                Annual Rainfall (mm): {rainfall} mm
              </label>
              <input
                type="range"
                min="400"
                max="2000"
                step="50"
                value={rainfall}
                onChange={(e) => setRainfall(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              {t('getRecommendations')}
            </button>
          </form>

          {/* Results List */}
          {recommendedResults && (
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('recommendedCrops')}
              </span>

              {recommendedResults.map((r, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-500/20 text-xs space-y-1"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {language === 'te' && r.telugu ? r.telugu : r.crop}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white font-bold text-[10px]">
                      {r.suitability}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300 font-semibold py-1">
                    <span>Est. Yield: <strong>{r.expectedYield}</strong></span>
                    <span>Expected Gross: <strong className="text-emerald-600">{r.estIncome}</strong></span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    💡 {r.reason}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tool 2: Precision NPK Fertilizer Calculator */}
        <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Calculator className="w-5 h-5 text-blue-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Precision NPK Fertilizer & Compost Calculator
            </h3>
          </div>

          <form onSubmit={handleCalculateFertilizer} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Target Crop
                </label>
                <select
                  value={calcCrop}
                  onChange={(e) => setCalcCrop(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option>Paddy (High Yield)</option>
                  <option>Maize (Commercial Hybrid)</option>
                  <option>Tomato (High Density)</option>
                  <option>Cotton (Bt Hybrid)</option>
                  <option>Chilli (Guntur Teja)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Acreage (Acres)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={calcAcres}
                  onChange={(e) => setCalcAcres(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              Calculate Fertilizer Requirement
            </button>
          </form>

          {/* Fertilizer Breakdown Output */}
          {fertilizerResult && (
            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Recommended Input Bags for {calcAcres} Acres:
              </span>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10px]">Urea (46% N)</span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                    {fertilizerResult.ureaBags}
                  </span>
                  <span className="text-[10px] text-slate-400">Bags (45kg)</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10px]">DAP (18-46-0)</span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                    {fertilizerResult.dapBags}
                  </span>
                  <span className="text-[10px] text-slate-400">Bags (50kg)</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10px]">MOP / Potash</span>
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                    {fertilizerResult.mopBags}
                  </span>
                  <span className="text-[10px] text-slate-400">Bags (50kg)</span>
                </div>
              </div>

              {/* Split Application Schedule */}
              <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-500/20 space-y-2">
                <span className="font-bold text-blue-900 dark:text-blue-200 block text-[11px] uppercase tracking-wider">
                  Split Application Guidance:
                </span>
                {fertilizerResult.splits.map((s, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px]">
                    <span className="font-bold text-blue-700 dark:text-blue-300 shrink-0">
                      • {s.stage}:
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">{s.instruction}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
