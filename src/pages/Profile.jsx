import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, MapPin, Phone, Award, ShieldCheck, 
  LandPlot, Droplets, Zap, Save, CheckCircle2, 
  Edit3, Tractor, Plus 
} from 'lucide-react';

export default function Profile() {
  const { language, user, setUser, t, showToast } = useApp();

  const [formData, setFormData] = useState({ ...user });
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setUser(formData);
    setIsSaved(true);
    showToast(
      language === 'te'
        ? 'రైతు ప్రొఫైల్ మరియు భూమి వివరాలు విజయవంతంగా సేవ్ అయ్యాయి!'
        : 'Farmer profile and agricultural land holding records saved!'
    );
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <User className="w-7 h-7 text-emerald-600" />
          {t('profileTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t('profileSub')}
        </p>
      </div>

      {/* Hero Farmer Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-emerald-700 via-green-700 to-teal-800 text-white shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center ring-4 ring-white/30 shadow-xl shrink-0">
          <User className="w-12 h-12 text-white" />
        </div>

        <div className="text-center sm:text-left space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-2xl font-extrabold tracking-tight">
              {language === 'te' && formData.teluguName ? formData.teluguName : formData.name}
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-emerald-100 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Kisan
            </span>
          </div>

          <p className="text-xs text-emerald-100 font-mono">
            Kisan ID: {formData.kisanId}
          </p>
          <p className="text-xs text-emerald-100/90 flex items-center justify-center sm:justify-start gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {formData.village}, {formData.district}, {formData.state}
          </p>
          <p className="text-xs text-emerald-200">
            FPO: {formData.fpoMember}
          </p>
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6 text-xs">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          Farmer Personal & Contact Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Full Name (English)
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              రైతు పేరు (తెలుగు)
            </label>
            <input
              type="text"
              value={formData.teluguName || ''}
              onChange={(e) => setFormData({ ...formData, teluguName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Mobile Contact (Aadhaar Seeded)
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Village / Mandal
            </label>
            <input
              type="text"
              value={formData.village}
              onChange={(e) => setFormData({ ...formData, village: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              District
            </label>
            <input
              type="text"
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              State & PIN Code
            </label>
            <input
              type="text"
              value={`${formData.state} - ${formData.pincode}`}
              readOnly
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-slate-500"
            />
          </div>
        </div>

        <h3 className="font-extrabold text-base text-slate-900 dark:text-white pt-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          Agricultural Land & Infrastructure Records
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Total Cultivated Land (Acres)
            </label>
            <input
              type="number"
              step="0.5"
              value={formData.totalLand}
              onChange={(e) => setFormData({ ...formData, totalLand: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Owned Land (Acres)
            </label>
            <input
              type="number"
              step="0.5"
              value={formData.ownedLand}
              onChange={(e) => setFormData({ ...formData, ownedLand: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
              Leased / Tenant Land (Acres)
            </label>
            <input
              type="number"
              step="0.5"
              value={formData.leasedLand}
              onChange={(e) => setFormData({ ...formData, leasedLand: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
            Primary Soil Classification
          </label>
          <input
            type="text"
            value={formData.soilType}
            onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <span className="text-slate-400">
            {isSaved ? 'Changes saved locally on device!' : 'Updates reflect in AI and Irrigation calculations.'}
          </span>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>{t('saveProfile')}</span>
          </button>
        </div>
      </form>

      {/* Farm Equipment & Machinery Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tractor className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Registered Farm Equipment & Machinery
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="font-bold text-slate-800 dark:text-slate-100 block">Mahindra 475 DI (45 HP)</span>
            <span className="text-[11px] text-slate-400">Tractor · Registration AP-31-TR-4921</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="font-bold text-slate-800 dark:text-slate-100 block">Submersible Pump (7.5 HP)</span>
            <span className="text-[11px] text-slate-400">IoT Switch Connected · Borewell #1</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="font-bold text-slate-800 dark:text-slate-100 block">Drip Irrigation System (3,000 m)</span>
            <span className="text-[11px] text-slate-400">Jain Irrigation · PMKSY Subsidized</span>
          </div>
        </div>
      </div>
    </div>
  );
}
