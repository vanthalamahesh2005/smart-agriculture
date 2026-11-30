import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp, Search, MapPin, Bell, ArrowUpRight,
  ArrowDownRight, Globe, Sprout, Info
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { marketCommodities, indianStatesCrops } from '../data/mockData';

export default function Market() {
  const { language, t, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');
  const [activeCommodity, setActiveCommodity] = useState(marketCommodities[0]);
  const [priceAlertThreshold, setPriceAlertThreshold] = useState('2400');
  const [stateDirectorySearch, setStateDirectorySearch] = useState('');

  // Filter APMC items
  const filteredItems = marketCommodities.filter((item) => {
    const matchesSearch = `${item.crop} ${item.telugu || ''} ${item.mandi} ${item.state}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesState = selectedState === 'ALL' || item.state === selectedState;
    return matchesSearch && matchesState;
  });

  // Filter 28 States Directory
  const filteredStates = indianStatesCrops.filter((s) => {
    const q = stateDirectorySearch.toLowerCase();
    const matchesQuery =
      s.state.toLowerCase().includes(q) ||
      s.crops.some((c) => c.toLowerCase().includes(q));
    const matchesDropdown = selectedState === 'ALL' || s.state === selectedState;
    return matchesQuery && matchesDropdown;
  });

  const handleSetAlert = (e) => {
    e.preventDefault();
    showToast(
      language === 'te'
        ? `ధర హెచ్చరిక సెట్ చేయబడింది: ₹${priceAlertThreshold} చేరినప్పుడు మీకు SMS అందుతుంది!`
        : `Price alert set! You will be notified when ${activeCommodity.crop} reaches ₹${priceAlertThreshold}`
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-7 h-7 text-emerald-500" />
            {t('marketTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300/80 mt-1">
            {t('marketSub')}
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-700 dark:text-emerald-300 w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>e-NAM & All 28 States Coverage</span>
        </div>
      </div>

      {/* Top Commodity Price Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {marketCommodities.slice(0, 3).map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveCommodity(item)}
            className={`p-5 rounded-3xl cursor-pointer transition-all glass-card glow-card ${
              activeCommodity.id === item.id
                ? 'ring-2 ring-emerald-400/70'
                : ''
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'te' && item.telugu ? item.telugu : item.crop}
                </h3>
                <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  {item.mandi}, {item.state}
                </span>
              </div>

              <span
                className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                  item.trend === 'up'
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-red-500/20 text-red-700 dark:text-red-300'
                }`}
              >
                {item.trend === 'up' ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5" />
                )}
                {item.changePercent}
              </span>
            </div>

            <div className="flex items-baseline gap-1 my-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                ₹{item.modalPrice.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400">/ Qtl</span>
            </div>

            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-emerald-500/15">
              <span>Range: ₹{item.minPrice} - ₹{item.maxPrice}</span>
              <span>Arrivals: {item.arrivals}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Price History Chart & Price Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl glass-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 uppercase">
                {activeCommodity.mandi}
              </span>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-1">
                {language === 'te' && activeCommodity.telugu ? activeCommodity.telugu : activeCommodity.crop} — {t('priceTrendChart')}
              </h3>
            </div>

            <div className="text-right">
              <span className="text-xl font-mono font-extrabold text-emerald-500 block">
                ₹{activeCommodity.modalPrice.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400">Modal Rate Today</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeCommodity.history}>
                <defs>
                  <linearGradient id="mktGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#091a12',
                    borderRadius: '12px',
                    border: '1px solid rgba(74,222,128,0.3)',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  formatter={(val) => [`₹${val}`, 'Mandi Price']}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#4ade80"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#mktGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Price Alert Setup */}
        <div className="p-6 rounded-3xl glass-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-xl bg-amber-500/15 text-amber-500">
                <Bell className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Set Price SMS Alert
              </h4>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Get an instant WhatsApp / SMS notification when {activeCommodity.crop} crosses your target mandi selling rate.
            </p>

            <form onSubmit={handleSetAlert} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Target Price (₹ / Quintal)
                </label>
                <input
                  type="number"
                  value={priceAlertThreshold}
                  onChange={(e) => setPriceAlertThreshold(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/20 bg-slate-50 dark:bg-emerald-950/60 font-mono text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Notification Channel
                </label>
                <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-500/20 bg-slate-50 dark:bg-emerald-950/60">
                  <option className="bg-white dark:bg-slate-900">SMS & WhatsApp (+91 98480 22334)</option>
                  <option className="bg-white dark:bg-slate-900">Smart Agriculture Push Alert</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-md transition-all active:scale-95"
              >
                Set Mandi Alert
              </button>
            </form>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 text-[11px] text-emerald-800 dark:text-emerald-300 mt-4">
            💡 <strong>Farmer Tip:</strong> Compare rates across all 28 state mandis below before transporting produce.
          </div>
        </div>
      </div>

      {/* APMC Commodity Table */}
      <div className="p-6 rounded-3xl glass-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchCommodity')}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-emerald-950/60 border border-slate-200 dark:border-emerald-500/20 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* All 28 States Dropdown + Quick Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['ALL', 'Telangana', 'Andhra Pradesh', 'Madhya Pradesh'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedState(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedState === st
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                    : 'bg-slate-100 dark:bg-emerald-950/60 text-slate-600 dark:text-slate-300 hover:bg-emerald-500/20'
                }`}
              >
                {st === 'ALL' ? t('allStates') : st}
              </button>
            ))}

            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-emerald-950/80 border border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-emerald-300 focus:outline-none"
            >
              <option value="ALL" className="bg-white dark:bg-slate-900">Select Any of 28 States...</option>
              {indianStatesCrops.map((s) => (
                <option key={s.no} value={s.state} className="bg-white dark:bg-slate-900">
                  {s.no}. {s.state}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100/80 dark:bg-emerald-950/70 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Commodity</th>
                <th className="p-3">APMC Mandi</th>
                <th className="p-3">State</th>
                <th className="p-3">Modal Price</th>
                <th className="p-3">Min - Max</th>
                <th className="p-3">Arrivals</th>
                <th className="p-3 rounded-r-xl">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-emerald-500/10">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-slate-400">
                    No live APMC ticker rows for {selectedState}. See major crops for {selectedState} in the 28-State Directory below!
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setActiveCommodity(item)}
                    className="hover:bg-slate-50 dark:hover:bg-emerald-950/40 cursor-pointer transition-colors"
                  >
                    <td className="p-3 font-bold text-slate-800 dark:text-slate-100">
                      {language === 'te' && item.telugu ? item.telugu : item.crop}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{item.mandi}</td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">{item.state}</td>
                    <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">
                      ₹{item.modalPrice.toLocaleString()}
                    </td>
                    <td className="p-3 font-mono text-slate-500 dark:text-slate-400">
                      ₹{item.minPrice} - ₹{item.maxPrice}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{item.arrivals}</td>
                    <td className="p-3">
                      <span
                        className={`font-semibold flex items-center gap-1 ${
                          item.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
                        }`}
                      >
                        {item.trend === 'up' ? (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowDownRight className="w-3.5 h-3.5" />
                        )}
                        {item.changePercent}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* All 28 States in India & Their Major Crops Directory */}
      <div className="p-6 rounded-3xl glass-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-emerald-500" />
              <span>Names of All 28 States in India and Their Major Crops</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Search by state name or any crop (e.g., Rice, Cotton, Chilli, Coffee, Apple, Mustard)
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={stateDirectorySearch}
              onChange={(e) => setStateDirectorySearch(e.target.value)}
              placeholder="Search state or crop..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-emerald-950/60 border border-slate-200 dark:border-emerald-500/20 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto max-h-[460px] overflow-y-auto rounded-2xl border border-slate-200/70 dark:border-emerald-500/15">
          <table className="w-full text-xs text-left">
            <thead className="sticky top-0 bg-slate-100 dark:bg-[#0d2419] text-slate-500 dark:text-emerald-300 uppercase tracking-wider text-[10px] z-10">
              <tr>
                <th className="p-3 w-14">No.</th>
                <th className="p-3 w-48">State</th>
                <th className="p-3">Major Crops Grown</th>
                <th className="p-3 hidden md:table-cell">Major Mandi Hub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-emerald-500/10">
              {filteredStates.map((row) => (
                <tr
                  key={row.no}
                  className="hover:bg-slate-50 dark:hover:bg-emerald-950/40 transition-colors"
                >
                  <td className="p-3 font-mono font-bold text-slate-400">{row.no}</td>
                  <td className="p-3 font-extrabold text-slate-900 dark:text-white">
                    {row.state}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {row.crops.map((cropName) => (
                        <span
                          key={cropName}
                          onClick={() => setStateDirectorySearch(cropName)}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 cursor-pointer hover:bg-emerald-500/25 transition-colors"
                        >
                          <Sprout className="w-3 h-3 text-emerald-500" />
                          {cropName}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-slate-500 dark:text-slate-400 hidden md:table-cell">
                    {row.mandi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer Note */}
        <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15 text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-2">
          <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          <span>
            <strong>Note:</strong> These are examples of major crops grown in each state. Actual crops vary by district, soil type, rainfall, irrigation facilities and season.
          </span>
        </div>
      </div>
    </div>
  );
}
