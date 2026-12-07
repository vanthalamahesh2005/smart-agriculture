import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Wheat, Plus, Search, Filter, Calendar, MapPin, 
  Droplets, CheckCircle2, AlertTriangle, Trash2, Edit3, 
  X, Sparkles, Sprout, ScanSearch
} from 'lucide-react';

export default function Crops() {
  const { language, crops, addCrop, updateCrop, deleteCrop, t } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCrop, setEditingCrop] = useState(null);

  // Form State for Add/Edit
  const [formData, setFormData] = useState({
    name: '',
    telugu: '',
    category: 'Cereal',
    area: '1.5 Acres',
    field: 'Plot A',
    sownDate: '2026-10-01',
    harvestDate: '2027-02-01',
    stage: 'Vegetative',
    stageProgress: 45,
    healthStatus: 'Optimal',
    waterRequirement: 'Moderate',
    expectedYield: '25 Quintals/Acre',
    notes: ''
  });

  // Filter crops
  const filteredCrops = crops.filter(c => {
    const matchesSearch = `${c.name} ${c.telugu || ''} ${c.field || ''} ${c.category || ''}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStage = stageFilter === 'ALL' || c.stage.toLowerCase().includes(stageFilter.toLowerCase());
    return matchesSearch && matchesStage;
  });

  const handleOpenAdd = () => {
    setEditingCrop(null);
    setFormData({
      name: '',
      telugu: '',
      category: 'Cereal',
      area: '1.5 Acres',
      field: 'Plot A',
      sownDate: '2026-10-01',
      harvestDate: '2027-02-01',
      stage: 'Vegetative',
      stageProgress: 45,
      healthStatus: 'Optimal',
      waterRequirement: 'Moderate',
      expectedYield: '25 Quintals/Acre',
      notes: ''
    });
    setShowAddModal(true);
  };

  const handleOpenEdit = (crop) => {
    setEditingCrop(crop);
    setFormData({ ...crop });
    setShowAddModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingCrop) {
      updateCrop(editingCrop.id, formData);
    } else {
      addCrop(formData);
    }
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Add Crop button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('cropTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('cropSub')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/disease')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all"
          >
            <ScanSearch className="w-4 h-4" />
            <span>Crop Doctor (AI Scan)</span>
          </button>

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{t('addNewCrop')}</span>
          </button>
        </div>
      </div>

      {/* Smart Crop Root & IoT Growth Showcase Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-emerald-400/25 shadow-xl h-52 sm:h-64 group">
        <img
          src="/images/crop-iot-hero.jpg"
          alt="Smart Crop Root IoT Monitoring"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e]/90 via-[#07150e]/45 to-transparent" />
        <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
              🌱 IoT Root-Zone Telemetry Active
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-cyan-400/40 text-cyan-300 text-[11px] font-mono font-bold">
              Moisture 68% · Optimal Growth
            </span>
          </div>
          <div className="max-w-lg">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              {language === 'te' ? 'పంటల పెరుగుదల & IoT వేరు పర్యవేక్షణ' : 'Precision Crop Lifecycle & Root-Zone Analytics'}
            </h2>
            <p className="text-xs text-slate-200/85 mt-1">
              {language === 'te'
                ? 'ప్రతి ప్లాట్ యొక్క నేల తేమ, పెరుగుదల దశ మరియు AI ఆరోగ్య విశ్లేషణ.'
                : 'Real-time nutrient uptake tracking, growth stage monitoring, and AI Crop Doctor diagnostics.'}
            </p>
          </div>
        </div>
      </div>

      {/* Summary KPI Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm text-xs">
        <div>
          <span className="text-slate-400 block mb-0.5">
            {language === 'te' ? 'నమోదైన పంటలు' : 'Registered Crops'}
          </span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {crops.length}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block mb-0.5">
            {language === 'te' ? 'ఆరోగ్యకరమైనవి' : 'Optimal Health'}
          </span>
          <span className="text-lg font-bold text-emerald-600">
            {crops.filter(c => c.healthStatus === 'Optimal').length}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block mb-0.5">
            {language === 'te' ? 'శ్రద్ధ అవసరమైనవి' : 'Attention Needed'}
          </span>
          <span className="text-lg font-bold text-amber-500">
            {crops.filter(c => c.healthStatus !== 'Optimal').length}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block mb-0.5">
            {language === 'te' ? 'సగటు పురోగతి' : 'Avg Stage Progress'}
          </span>
          <span className="text-lg font-bold text-blue-500">
            {Math.round(crops.reduce((acc, c) => acc + (Number(c.stageProgress) || 0), 0) / (crops.length || 1))}%
          </span>
        </div>
      </div>

      {/* Search and Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchCrops')}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs"
          />
        </div>

        {/* Stage Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
          {['ALL', 'Vegetative', 'Flowering', 'Fruiting'].map((st) => (
            <button
              key={st}
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                stageFilter === st
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              {st === 'ALL' ? t('allStages') : st}
            </button>
          ))}
        </div>
      </div>

      {/* Crops Cards Grid */}
      {filteredCrops.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <Sprout className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
            {language === 'te' ? 'ఎటువంటి పంటలు కనుగొనబడలేదు' : 'No crops found matching criteria'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {language === 'te' ? 'శోధన పదాన్ని మార్చండి లేదా కొత్త పంటను జోడించండి.' : 'Try adjusting your search query or stage filter.'}
          </p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
          >
            {t('addNewCrop')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all glow-card flex flex-col justify-between"
            >
              <div>
                {/* Top header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      {crop.icon || '🌾'}
                    </span>
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {language === 'te' && crop.telugu ? crop.telugu : crop.name}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                        {crop.field} · {crop.area}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      crop.healthStatus === 'Optimal'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {crop.healthStatus}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="my-4">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      {crop.stage}
                    </span>
                    <span>{crop.stageProgress}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-700"
                      style={{ width: `${crop.stageProgress}%` }}
                    />
                  </div>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-2 text-xs py-3 border-y border-slate-100 dark:border-slate-800/80 mb-3">
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t('sownDate')}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {crop.sownDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t('expectedHarvest')}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {crop.harvestDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t('waterNeed')}</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400 truncate block">
                      {crop.waterRequirement}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t('expectedYield')}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {crop.expectedYield}
                    </span>
                  </div>
                </div>

                {crop.notes && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                    💡 {crop.notes}
                  </p>
                )}
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => navigate('/disease')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-colors mr-auto"
                >
                  <ScanSearch className="w-3.5 h-3.5" />
                  <span>Crop Doctor</span>
                </button>
                <button
                  onClick={() => handleOpenEdit(crop)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t('actionEdit')}</span>
                </button>
                <button
                  onClick={() => deleteCrop(crop.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-semibold text-red-600 dark:text-red-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t('actionDelete')}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Crop Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-emerald-600 text-white">
              <h3 className="font-bold text-base">
                {editingCrop ? (language === 'te' ? 'పంట సవరణ' : 'Edit Crop Details') : t('addNewCrop')}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-full hover:bg-white/20">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Crop Name (English)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Paddy MTU 1010"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    పంట పేరు (తెలుగు)
                  </label>
                  <input
                    type="text"
                    value={formData.telugu}
                    onChange={(e) => setFormData({ ...formData, telugu: e.target.value })}
                    placeholder="ఉదా: వరి స్వర్ణ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Field Plot
                  </label>
                  <input
                    type="text"
                    value={formData.field}
                    onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                    placeholder="e.g. North Plot A"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Area (Acres)
                  </label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    placeholder="e.g. 2.0 Acres"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Growth Stage
                  </label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  >
                    <option>Sowing / Germination</option>
                    <option>Vegetative</option>
                    <option>Tillering / Tasseling</option>
                    <option>Flowering & Grain Filling</option>
                    <option>Fruiting & Ripening</option>
                    <option>Harvest Ready</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Progress Percentage: {formData.stageProgress}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.stageProgress}
                    onChange={(e) => setFormData({ ...formData, stageProgress: e.target.value })}
                    className="w-full mt-2 accent-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Sowing Date
                  </label>
                  <input
                    type="date"
                    value={formData.sownDate}
                    onChange={(e) => setFormData({ ...formData, sownDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                    Estimated Harvest
                  </label>
                  <input
                    type="date"
                    value={formData.harvestDate}
                    onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  Notes & Agri Observations
                </label>
                <textarea
                  rows="2"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Stem borer monitoring, organic spray applied..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 shadow-md"
                >
                  {t('saveCrop')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
