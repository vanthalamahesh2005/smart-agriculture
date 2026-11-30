import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CloudSun, Droplets, Wind, CloudRain, Sun, ThermometerSun, 
  Gauge, Eye, Sunrise, Sunset, AlertTriangle, ShieldCheck, 
  CalendarDays, CheckCircle2, ArrowRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { weatherForecastData } from '../data/mockData';

export default function Weather() {
  const { language, t } = useApp();
  const [selectedLocation, setSelectedLocation] = useState('Paderu, ASR District (Farm Site)');

  const { current, hourly, daily, advisories } = weatherForecastData;

  const weeklyRainData = daily.map(d => ({
    day: d.day,
    rain: d.rain,
    maxTemp: d.maxTemp,
    minTemp: d.minTemp
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('weatherTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('weatherSub')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-xs focus:outline-none"
          >
            <option>Paderu, ASR District (Farm Site)</option>
            <option>Chintapalli Agri Research Station</option>
            <option>Anakapalli Regional Market</option>
          </select>
        </div>
      </div>

      {/* Hero Weather Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 text-white shadow-xl relative overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Main Temp & Condition */}
          <div className="lg:col-span-1">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/20 uppercase tracking-wider">
              {language === 'te' ? 'ప్రత్యక్ష వాతావరణం' : 'Live Field Station'}
            </span>
            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
                {current.temp}°
              </span>
              <span className="text-xl font-bold text-emerald-200">C</span>
            </div>
            <h3 className="text-xl font-bold mt-1 text-emerald-50">
              {language === 'te' && current.teluguCondition ? current.teluguCondition : current.condition}
            </h3>
            <p className="text-xs text-emerald-100/90 mt-1">
              {t('feelsLike')} {current.feelsLike}°C · {selectedLocation}
            </p>
          </div>

          {/* Meteorological Metrics Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Droplets className="w-4 h-4 text-cyan-300" />
                <span>{t('humidity')}</span>
              </div>
              <span className="text-lg font-bold">{current.humidity}%</span>
              <span className="text-[10px] text-emerald-200 block">Relative</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Wind className="w-4 h-4 text-emerald-300" />
                <span>{t('windSpeed')}</span>
              </div>
              <span className="text-lg font-bold">{current.windSpeed} km/h</span>
              <span className="text-[10px] text-emerald-200 block">{current.windDirection}</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <CloudRain className="w-4 h-4 text-blue-300" />
                <span>{t('rainChance')}</span>
              </div>
              <span className="text-lg font-bold">{current.rainProbability}%</span>
              <span className="text-[10px] text-emerald-200 block">Today</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <ThermometerSun className="w-4 h-4 text-amber-300" />
                <span>{t('uvIndex')}</span>
              </div>
              <span className="text-lg font-bold">{current.uvIndex} / 10</span>
              <span className="text-[10px] text-emerald-200 block">{current.uvStatus}</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Gauge className="w-4 h-4 text-purple-300" />
                <span>{t('baroPressure')}</span>
              </div>
              <span className="text-lg font-bold">{current.pressure} hPa</span>
              <span className="text-[10px] text-emerald-200 block">Stable</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Eye className="w-4 h-4 text-teal-300" />
                <span>{t('dewPoint')}</span>
              </div>
              <span className="text-lg font-bold">{current.dewPoint}°C</span>
              <span className="text-[10px] text-emerald-200 block">Condensation</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Sunrise className="w-4 h-4 text-amber-300" />
                <span>Sunrise</span>
              </div>
              <span className="text-sm font-bold">{current.sunrise}</span>
              <span className="text-[10px] text-emerald-200 block">Dawn</span>
            </div>

            <div className="p-2.5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-100 mb-1">
                <Sunset className="w-4 h-4 text-orange-300" />
                <span>Sunset</span>
              </div>
              <span className="text-sm font-bold">{current.sunset}</span>
              <span className="text-[10px] text-emerald-200 block">Dusk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spray Window & Farming Action Advisories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {advisories.map((adv, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-3xl border ${
              adv.type === 'warning'
                ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-500/30 text-amber-950 dark:text-amber-100'
                : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2.5 rounded-2xl ${
                  adv.type === 'warning'
                    ? 'bg-amber-500 text-white'
                    : 'bg-emerald-500 text-white'
                }`}
              >
                {adv.type === 'warning' ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <ShieldCheck className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm">
                    {language === 'te' && adv.teluguTitle ? adv.teluguTitle : adv.title}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-white/50 dark:bg-slate-900/50">
                    {adv.action}
                  </span>
                </div>
                <p className="text-xs mt-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {adv.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 24-Hour Hourly Micro-Forecast */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4">
          {t('hourlyForecast')}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {hourly.map((h, i) => (
            <div
              key={i}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-center"
            >
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                {h.time}
              </span>
              <CloudSun className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
              <span className="text-base font-extrabold text-slate-900 dark:text-white block">
                {h.temp}°C
              </span>
              <span className="text-[11px] font-semibold text-blue-500 flex items-center justify-center gap-1 mt-1">
                <Droplets className="w-3 h-3" /> {h.rain}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Extended Agro-Forecast & Rainfall Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rainfall Probability Bar Chart */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t('weeklyRainfall')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('rainfallForecastDemo')}
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
              Precipitation mm
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyRainData}>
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
                <Bar
                  dataKey="rain"
                  name={language === 'te' ? 'వర్షం సంభావ్యత (%)' : 'Rain Chance (%)'}
                  fill="#0ea5e9"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 7-Day Extended Cards List */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-4">
            {t('sevenDayForecast')}
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 space-y-2">
            {daily.map((day, idx) => (
              <div key={idx} className="flex items-center justify-between py-2.5 first:pt-0">
                <div className="flex items-center gap-3">
                  <div className="text-left w-16">
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-100 block">
                      {day.day}
                    </span>
                    <span className="text-[10px] text-slate-400">{day.date}</span>
                  </div>
                  <CloudSun className="w-5 h-5 text-emerald-500" />
                  <span className="text-xs text-slate-600 dark:text-slate-300 hidden sm:inline">
                    {day.condition}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs text-blue-500 font-semibold w-12">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>{day.rain}%</span>
                  </div>

                  <div className="text-right text-xs font-mono font-bold">
                    <span className="text-slate-900 dark:text-white">{day.maxTemp}°</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="text-slate-400">{day.minTemp}°</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
