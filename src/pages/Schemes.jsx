import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Landmark, Search, Bookmark, BookmarkCheck, ExternalLink, 
  FileText, CheckCircle2, Calculator, ShieldCheck, ArrowRight, X 
} from 'lucide-react';
import { governmentSchemes } from '../data/mockData';

export default function Schemes() {
  const { 
    language, bookmarkedSchemes, toggleBookmarkScheme, 
    user, t, showToast 
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState(null);

  // Form state for eligibility calculator
  const [calcData, setCalcData] = useState({
    acres: user.totalLand || 6.5,
    crop: 'Paddy',
    ownsLand: 'yes',
    hasBorewell: 'yes'
  });

  // Filter schemes
  const filteredSchemes = governmentSchemes.filter(sch => {
    const matchesSearch = `${sch.name} ${sch.teluguName || ''} ${sch.category} ${sch.description}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || sch.category.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const checkEligibility = (e) => {
    e.preventDefault();
    const eligibleList = [];
    if (calcData.ownsLand === 'yes') {
      eligibleList.push('PM-KISAN (₹6,000 / year direct benefit)');
      eligibleList.push('Soil Health Card Scheme (Free laboratory testing)');
    }
    if (calcData.crop) {
      eligibleList.push('PMFBY Crop Insurance Scheme (2% subsidized premium)');
    }
    if (calcData.hasBorewell === 'yes') {
      eligibleList.push('PMKSY Micro-Irrigation (Up to 90% subsidy on drip setup)');
    }

    setEligibilityResult(eligibleList);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Landmark className="w-7 h-7 text-emerald-600" />
            {t('schemesTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('schemesSub')}
          </p>
        </div>

        <button
          onClick={() => {
            setEligibilityResult(null);
            setShowEligibilityModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
        >
          <Calculator className="w-4 h-4" />
          <span>{t('eligibilityCheck')}</span>
        </button>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchSchemes')}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
          {['ALL', 'Income', 'Insurance', 'Irrigation', 'Soil'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              {cat === 'ALL' ? t('allCategories') : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchemes.map((scheme) => {
          const isSaved = bookmarkedSchemes.includes(scheme.id);
          return (
            <div
              key={scheme.id}
              className="p-6 md:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all glow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 uppercase tracking-wider">
                    {scheme.category}
                  </span>

                  <button
                    onClick={() => toggleBookmarkScheme(scheme.id)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title={isSaved ? 'Remove Bookmark' : 'Bookmark Scheme'}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                  {language === 'te' && scheme.teluguName ? scheme.teluguName : scheme.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {scheme.description}
                </p>

                {/* Key Benefits Card */}
                <div className="my-4 p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-500/20 text-xs">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200 block text-[11px] uppercase tracking-wider mb-1">
                    {t('benefitDetails')}
                  </span>
                  <p className="font-extrabold text-emerald-800 dark:text-emerald-300">
                    {scheme.benefit}
                  </p>
                </div>

                {/* Details Breakdown */}
                <div className="space-y-2 text-xs py-2 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Beneficiary:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                      {scheme.beneficiary}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Deadline:</span>
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      {scheme.deadline}
                    </span>
                  </div>
                </div>

                {/* Documents List */}
                <div className="mt-3">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                    {t('requiredDocs')}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {scheme.documents.map((doc, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                      >
                        ✓ {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Direct Official Portal</span>
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <span>{t('applyOnline')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Eligibility Calculator Modal */}
      {showEligibilityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-emerald-600 text-white">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                <h3 className="font-bold text-base">{t('eligibilityCheck')}</h3>
              </div>
              <button onClick={() => setShowEligibilityModal(false)} className="p-1 rounded-full hover:bg-white/20">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {!eligibilityResult ? (
                <form onSubmit={checkEligibility} className="space-y-4">
                  <div>
                    <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                      Total Agricultural Land Holding (Acres)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={calcData.acres}
                      onChange={(e) => setCalcData({ ...calcData, acres: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                      Do you own land records (Pattadar Passbook / RoR)?
                    </label>
                    <select
                      value={calcData.ownsLand}
                      onChange={(e) => setCalcData({ ...calcData, ownsLand: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      <option value="yes">Yes, registered landowner</option>
                      <option value="no">Tenant / Lease farmer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                      Primary Irrigation Source
                    </label>
                    <select
                      value={calcData.hasBorewell}
                      onChange={(e) => setCalcData({ ...calcData, hasBorewell: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      <option value="yes">Borewell / Open Well / Canal (Eligible for Drip)</option>
                      <option value="no">Rainfed only</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md transition-all"
                  >
                    Calculate My Scheme Benefits
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-900 dark:text-emerald-200">
                    <span className="font-extrabold text-sm block mb-1">
                      🎉 Congratulations! You are eligible for:
                    </span>
                    <ul className="space-y-1.5 list-disc pl-4 text-xs font-semibold">
                      {eligibilityResult.map((res, i) => (
                        <li key={i}>{res}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setEligibilityResult(null)}
                    className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold"
                  >
                    Check Another Calculation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
