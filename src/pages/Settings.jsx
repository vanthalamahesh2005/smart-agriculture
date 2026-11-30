import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings as SettingsIcon, Sun, Moon, Languages, 
  RotateCcw, ShieldCheck, Bell, Radio, CheckCircle2, 
  Sliders, Volume2 
} from 'lucide-react';

export default function Settings() {
  const { 
    language, setLanguage, 
    theme, setTheme, 
    resetDemoData, t, showToast 
  } = useApp();

  const [unit, setUnit] = useState('metric');
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [voiceSpeech, setVoiceSpeech] = useState(true);
  const [pollInterval, setPollInterval] = useState('15');

  const handleReset = () => {
    if (window.confirm(language === 'te' ? 'డెమో సమాచారాన్ని ప్రారంభ విలువలకు రీసెట్ చేయాలనుకుంటున్నారా?' : 'Reset all demo data back to default initial values?')) {
      resetDemoData();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="w-7 h-7 text-emerald-600" />
          {t('settingsTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t('settingsSub')}
        </p>
      </div>

      <div className="space-y-4">
        {/* Appearance: Theme */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {t('appearance')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {theme === 'dark' ? t('darkMode') : t('lightMode')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setTheme('light')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
                theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Light</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 text-amber-400" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* System Language */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {t('languagePref')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'te' ? 'తెలుగు భాష సక్రియం చేయబడింది' : 'English is active'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                language === 'en'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('te')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                language === 'te'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              తెలుగు (Telugu)
            </button>
          </div>
        </div>

        {/* Voice Audio Readout Preference */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Speech Synthesis Voice Readout
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Automatically speak aloud AI diagnosis and farming answers
              </p>
            </div>
          </div>

          <label className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out">
            <input
              type="checkbox"
              checked={voiceSpeech}
              onChange={(e) => setVoiceSpeech(e.target.checked)}
              className="sr-only"
            />
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                voiceSpeech ? 'translate-x-5 bg-emerald-600' : 'translate-x-0 bg-slate-300'
              }`}
            />
          </label>
        </div>

        {/* Telemetry Polling Interval */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                IoT Sensor Telemetry Sync Interval
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Frequency for background soil probe and weather updates
              </p>
            </div>
          </div>

          <select
            value={pollInterval}
            onChange={(e) => setPollInterval(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="5">Every 5 Minutes (Real-Time)</option>
            <option value="15">Every 15 Minutes (Default)</option>
            <option value="60">Hourly (Battery Saver)</option>
          </select>
        </div>

        {/* Reset Demo Data Card */}
        <div className="p-6 rounded-3xl bg-red-50/50 dark:bg-red-950/20 border border-red-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-sm text-red-900 dark:text-red-200">
              {t('resetDemoData')}
            </h3>
            <p className="text-xs text-red-700/80 dark:text-red-300/80 mt-0.5">
              Restores initial crops, irrigation schedules, and simulated farm records.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
