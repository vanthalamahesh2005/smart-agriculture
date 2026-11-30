import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  ScanSearch, Upload, Camera, Sparkles, AlertTriangle, ShieldAlert,
  Volume2, RefreshCw, ShieldCheck, Bug, CloudRain, Wifi, WifiOff,
  Download, BookmarkCheck, Mic, History, CheckCircle2, Info, XCircle, Leaf
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import { diseaseCatalog, weatherForecastData } from '../data/mockData';
import { analyzeCropImage } from '../utils/cropVisionAnalyzer';
import { analyzeWithRoboflow, checkRoboflowHealth } from '../utils/roboflowService';
import VoiceModal from '../components/VoiceModal';

export default function Disease() {
  const { language, crops, showToast } = useApp();

  const [aiEngine, setAiEngine] = useState('roboflow'); // 'roboflow' | 'tensorflow'
  const [roboflowStatus, setRoboflowStatus] = useState({ checked: false, configured: false, diseaseModelId: '', pestModelId: '' });
  const [scanMode, setScanMode] = useState('pest'); // 'disease' | 'pest'
  const [imageSrc, setImageSrc] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [treatmentTab, setTreatmentTab] = useState('organic'); // 'organic' | 'chemical' | 'prevention'
  const [voiceOpen, setVoiceOpen] = useState(false);

  const imgRef = useRef(null);

  useEffect(() => {
    checkRoboflowHealth()
      .then((info) => setRoboflowStatus({ checked: true, configured: info.roboflowConfigured, diseaseModelId: info.diseaseModelId, pestModelId: info.pestModelId }))
      .catch(() => setRoboflowStatus({ checked: true, configured: false, diseaseModelId: '', pestModelId: '' }));
  }, []);

  // Offline Support state (persisted in LocalStorage)
  const [isOfflineMode, setIsOfflineMode] = useState(() => !navigator.onLine);
  const [savedOfflineReports, setSavedOfflineReports] = useState(() => {
    const saved = localStorage.getItem('agri_offline_reports');
    return saved ? JSON.parse(saved) : [];
  });

  // Crop Health Monitoring History (persisted in LocalStorage)
  const [healthHistory, setHealthHistory] = useState(() => {
    const saved = localStorage.getItem('agri_health_history');
    return saved
      ? JSON.parse(saved)
      : [
          { date: 'Nov 10', score: 78, crop: 'Paddy', note: 'Mild leaf spot' },
          { date: 'Nov 15', score: 82, crop: 'Tomato', note: 'Drip optimized' },
          { date: 'Nov 20', score: 85, crop: 'Maize', note: 'Neem spray applied' },
          { date: 'Nov 24', score: 88, crop: 'Paddy', note: 'Healthy canopy' },
          { date: 'Nov 28', score: 86, crop: 'All Fields', note: 'Baseline average' },
        ];
  });

  useEffect(() => {
    localStorage.setItem('agri_offline_reports', JSON.stringify(savedOfflineReports));
  }, [savedOfflineReports]);

  useEffect(() => {
    localStorage.setItem('agri_health_history', JSON.stringify(healthHistory));
  }, [healthHistory]);

  useEffect(() => {
    const goOnline = () => setIsOfflineMode(false);
    const goOffline = () => setIsOfflineMode(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const filteredSamples = diseaseCatalog.filter((item) =>
    scanMode === 'all' ? true : item.type === scanMode || item.type === 'healthy'
  );

  // Run real AI analysis (Roboflow Tomato API via Base64 or Local TensorFlow.js)
  const performRealAnalysis = async (fileOverride = null) => {
    const fileToSend = fileOverride || uploadedFile;

    if (aiEngine === 'roboflow') {
      if (!fileToSend) return;
      setIsAnalyzing(true);
      setUploadError('');

      try {
        const result = await analyzeWithRoboflow(fileToSend, scanMode);
        setAnalysisResult(result);

        if (!result.isValidCrop) {
          showToast(result.message, 'error');
        } else {
          const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          setHealthHistory((prev) => [
            ...prev.slice(-6),
            {
              date: todayLabel,
              score: result.healthScore,
              crop: result.cropName,
              note: result.isPestScan ? result.status : result.isHealthy ? 'Healthy' : result.diseaseName
            }
          ]);
          showToast(
            result.isPestScan
              ? result.status
              : result.isHealthy
              ? `${result.cropName}: Healthy (${result.confidence}% Roboflow confidence)`
              : `${result.diseaseName} (${result.confidence}% Roboflow confidence)`
          );
        }
      } catch (err) {
        setUploadError(err.message || 'Roboflow API error. Please check your API key in .env and backend server.');
        setAnalysisResult(null);
        showToast(err.message || 'Roboflow API error', 'error');
      } finally {
        setIsAnalyzing(false);
      }
      return;
    }

    // Local TensorFlow.js MobileNet + HSV Pathology mode
    if (!imgRef.current) return;
    setIsAnalyzing(true);
    setUploadError('');

    try {
      const result = await analyzeCropImage(imgRef.current);
      setAnalysisResult(result);

      if (!result.isValidCrop) {
        showToast(result.message, 'error');
      } else {
        const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        setHealthHistory((prev) => [
          ...prev.slice(-6),
          {
            date: todayLabel,
            score: result.healthScore,
            crop: result.cropName,
            note: result.isHealthy ? 'Healthy' : result.diseaseName
          }
        ]);
        showToast(
          result.isHealthy
            ? `${result.cropName}: Healthy (${result.confidence}% AI confidence)`
            : `${result.cropName}: ${result.diseaseName} (${result.confidence}% AI confidence)`
        );
      }
    } catch (err) {
      setUploadError('Failed to run TensorFlow.js model on this image. Please try another JPG or PNG photo.');
      setAnalysisResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle user file upload or camera capture
  const handleImageInput = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
    if (!validTypes.includes(file.type)) {
      setUploadError('Unsupported file format. Please upload a valid JPG, PNG, or WebP crop leaf image.');
      setAnalysisResult(null);
      setUploadedFile(null);
      return;
    }

    setUploadError('');
    setAnalysisResult(null);
    setUploadedFile(file);
    const url = URL.createObjectURL(file);
    setImageSrc(url);

    if (aiEngine === 'roboflow') {
      performRealAnalysis(file);
    }
  };

  // Handle sample selection (only in Local TensorFlow.js mode — never hardcoded in Roboflow mode)
  const handleSelectSample = (sample) => {
    setAiEngine('tensorflow');
    setUploadedFile(null);
    setUploadError('');
    setAnalysisResult(null);
    setImageSrc(sample.sampleImage);
  };

  // Save valid diagnosis offline
  const handleSaveOffline = () => {
    if (!analysisResult || !analysisResult.isValidCrop) return;
    const offlineItem = {
      id: `off-${Date.now()}`,
      name: analysisResult.isHealthy
        ? `${analysisResult.cropName} — Healthy`
        : `${analysisResult.cropName}: ${analysisResult.diseaseName}`,
      crop: analysisResult.cropName,
      healthScore: analysisResult.healthScore,
      isHealthy: analysisResult.isHealthy,
      resultData: analysisResult,
      savedAt: new Date().toLocaleDateString()
    };
    setSavedOfflineReports((prev) => [offlineItem, ...prev.slice(0, 7)]);
    localStorage.setItem('agri_offline_crops_pack', JSON.stringify(crops));
    showToast(
      language === 'te'
        ? 'ఆఫ్‌లైన్ వినియోగం కోసం నివేదిక సేవ్ చేయబడింది!'
        : 'Diagnosis & essential crop pack saved for offline access!'
    );
  };

  // Voice readout for actual analysis result
  const speakDiagnosis = () => {
    if (!('speechSynthesis' in window) || !analysisResult || !analysisResult.isValidCrop) return;
    window.speechSynthesis.cancel();
    const text = analysisResult.isHealthy
      ? `${analysisResult.cropName}. Status: Healthy. No visible disease detected. Health score ${analysisResult.healthScore} out of 100.`
      : `${analysisResult.cropName}. Detected: ${analysisResult.diseaseName}. Severity: ${analysisResult.severity}. Symptoms: ${analysisResult.symptoms}. Organic treatment: ${analysisResult.organicTreatment}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-IN';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header + Offline / Voice Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <ScanSearch className="w-7 h-7 text-emerald-500" />
            <span>
              {language === 'te'
                ? 'క్రాప్ డాక్టర్: AI వ్యాధి & పురుగుల గుర్తింపు'
                : 'Crop Doctor: AI Disease & Pest Detection'}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300/80 mt-1">
            Real-time TensorFlow.js vision validation, crop identification, leaf pathology analysis, and offline support.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setIsOfflineMode(!isOfflineMode);
              showToast(
                !isOfflineMode
                  ? 'Offline Mode active — reading from cached device storage'
                  : 'Back Online — TensorFlow.js & weather sync ready',
                'info'
              );
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
              isOfflineMode
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-700 dark:text-amber-300'
                : 'glass-card text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {isOfflineMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            <span>{isOfflineMode ? 'Offline Mode (Cached)' : 'Online · AI Model Ready'}</span>
          </button>

          <button
            onClick={() => setVoiceOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-lg shadow-emerald-500/25 transition-all active:scale-95"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{language === 'te' ? 'తెలుగు వాయిస్ అడగండి' : 'Ask Voice (TE / EN)'}</span>
          </button>
        </div>
      </div>

      {/* Weather-Based Disease Risk Alert Banner */}
      <div className="p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 shrink-0">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 uppercase">
                Weather-Based Disease Alert
              </span>
              <span className="text-xs font-mono text-amber-700 dark:text-amber-300">
                Humidity {weatherForecastData.current.humidity}% · Rain {weatherForecastData.daily[1].rain}% (Fri)
              </span>
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-1">
              Elevated Fungal Blight & Rice Blast Risk Due to Upcoming Rain & High Humidity
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Preventive Recommendation: Apply bio-fungicide (Pseudomonas fluorescens) before Friday showers and avoid excess nitrogen.
            </p>
          </div>
        </div>
      </div>

      {/* AI Engine & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl glass-card w-fit">
          {[
            { id: 'roboflow', label: 'Roboflow Tomato AI (API)' },
            { id: 'tensorflow', label: 'Local TensorFlow.js' },
          ].map((eng) => (
            <button
              key={eng.id}
              onClick={() => {
                setAiEngine(eng.id);
                setAnalysisResult(null);
                setUploadError('');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                aiEngine === eng.id
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
              }`}
            >
              {eng.label}
            </button>
          ))}
        </div>

        {aiEngine === 'roboflow' && roboflowStatus.checked && (
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
              roboflowStatus.configured
                ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-600 dark:text-emerald-300'
                : 'bg-amber-500/15 border-amber-400/30 text-amber-700 dark:text-amber-300'
            }`}
          >
            {roboflowStatus.configured
              ? `✓ Roboflow Key Active (${roboflowStatus.modelId})`
              : '⚠ Add ROBOFLOW_API_KEY in .env & run npm run server'}
          </span>
        )}
      </div>

      {/* Main Scanner & Crop Doctor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Leaf Photo Upload / Camera Capture (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl glass-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 dark:text-emerald-400 uppercase tracking-wider">
                {aiEngine === 'roboflow' ? 'Tomato Leaf Scanner (Base64 → Roboflow)' : 'Leaf Photo Scanner'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                {aiEngine === 'roboflow' ? 'Roboflow Cloud AI' : 'TensorFlow.js MobileNet'}
              </span>
            </div>

            {/* Scanner Viewport */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border-2 border-emerald-500/40 shadow-inner">
              {imageSrc ? (
                <img
                  ref={imgRef}
                  src={imageSrc}
                  crossOrigin="anonymous"
                  onLoad={() => {
                    if (aiEngine === 'tensorflow') performRealAnalysis();
                  }}
                  onError={() => {
                    setIsAnalyzing(false);
                    setUploadError('Could not load this image for analysis. Please upload a local JPG or PNG photo.');
                  }}
                  alt="Uploaded crop leaf"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <Leaf className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-semibold text-slate-300">
                    {aiEngine === 'roboflow'
                      ? 'Upload or capture a tomato leaf photo to analyze via Roboflow AI'
                      : 'Upload or capture a crop leaf photo to start real AI analysis'}
                  </p>
                </div>
              )}

              {isAnalyzing && (
                <>
                  <div className="scanner-laser" />
                  <div className="absolute inset-0 bg-emerald-950/60 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="px-4 py-2.5 rounded-xl bg-slate-900/95 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/40 flex items-center gap-2 shadow-xl">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>
                        {aiEngine === 'roboflow'
                          ? 'Converting to Base64 & Calling Roboflow AI...'
                          : 'Running TensorFlow.js Analysis...'}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* Reticle corners */}
              <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-emerald-400 pointer-events-none" />
              <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-emerald-400 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-emerald-400 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-emerald-400 pointer-events-none" />
            </div>

            {/* Upload, Camera Capture & Re-Analyze Buttons */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <label className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 hover:bg-emerald-500/10 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-emerald-500" />
                <span>Upload</span>
                <input type="file" accept="image/*" onChange={handleImageInput} className="hidden" />
              </label>

              <label className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-slate-200 dark:border-emerald-500/25 hover:bg-emerald-500/10 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors">
                <Camera className="w-3.5 h-3.5 text-emerald-500" />
                <span>Capture</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageInput}
                  className="hidden"
                />
              </label>

              <button
                onClick={() => performRealAnalysis()}
                disabled={!imageSrc || isAnalyzing}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-extrabold shadow-md transition-all active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAnalyzing ? 'Analyzing' : 'Re-Scan'}</span>
              </button>
            </div>
          </div>

          {/* Sample Leaf Images (hidden in Roboflow API mode to ensure zero hardcoded/sample results) */}
          {aiEngine === 'tensorflow' && (
            <div className="p-5 rounded-3xl glass-card">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-3">
                Test Sample Leaf Photos (Runs Local AI):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredSamples.map((leaf) => (
                  <button
                    key={leaf.id}
                    onClick={() => handleSelectSample(leaf)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl text-left border text-xs transition-all ${
                      imageSrc === leaf.sampleImage
                        ? 'border-emerald-400 bg-emerald-500/15 text-slate-900 dark:text-white'
                        : 'border-slate-200/70 dark:border-emerald-500/15 hover:bg-emerald-500/10 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <img
                      src={leaf.sampleImage}
                      alt={leaf.crop}
                      className="w-9 h-9 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-bold block truncate">{leaf.crop}</span>
                      <span className="text-[10px] text-slate-400 block truncate">
                        {leaf.name.split('(')[0]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Real AI Diagnostic Output (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Error Banner for Unsupported Files */}
          {uploadError && (
            <div className="p-6 rounded-3xl bg-red-500/10 border border-red-500/40 text-red-700 dark:text-red-300 flex items-start gap-3">
              <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-extrabold text-base">Upload Error</h3>
                <p className="text-xs mt-1">{uploadError}</p>
              </div>
            </div>
          )}

          {/* Idle State (No Hardcoded Default Disease) */}
          {!imageSrc && !uploadError && !isAnalyzing && (
            <div className="p-10 rounded-3xl glass-card text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-500">
                <ScanSearch className="w-8 h-8" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Ready for Real Crop Leaf Analysis
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Upload or capture a photo of any crop leaf. Our TensorFlow.js vision model validates that the image is a real plant leaf before identifying crop type, health status, and disease treatments.
              </p>
            </div>
          )}

          {/* Loading State */}
          {isAnalyzing && (
            <div className="p-10 rounded-3xl glass-card text-center space-y-3">
              <RefreshCw className="w-10 h-10 text-emerald-500 animate-spin mx-auto" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Analyzing Uploaded Image...
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Validating plant foliage with TensorFlow.js MobileNet and scanning leaf pixels for chlorosis, blight, or lesions.
              </p>
            </div>
          )}

          {/* Invalid / Non-Crop Image State (e.g., Animal, Human, Vehicle, Object) */}
          {!isAnalyzing && analysisResult && !analysisResult.isValidCrop && (
            <div className="p-6 rounded-3xl bg-red-500/10 border-2 border-red-500/40 space-y-4">
              <div className="flex items-start gap-3">
                <XCircle className="w-7 h-7 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-700 dark:text-red-300 uppercase">
                    Validation Failed
                  </span>
                  <h2 className="text-xl font-extrabold text-red-700 dark:text-red-300 mt-1.5">
                    {analysisResult.message}
                  </h2>
                  {analysisResult.detectedLabel && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                      Model detected: <strong className="text-slate-900 dark:text-white">{analysisResult.detectedLabel}</strong> ({analysisResult.confidence}% confidence) — This is not a crop or plant leaf.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Valid Crop: HEALTHY State */}
          {!isAnalyzing && analysisResult && analysisResult.isValidCrop && analysisResult.isHealthy && (
            <div className="p-6 rounded-3xl glass-card space-y-5 border border-emerald-500/40">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-emerald-500/15">
                <div>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 uppercase">
                    🌿 Crop Leaf Verified · Healthy
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                    {analysisResult.cropName}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={speakDiagnosis}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 text-xs font-bold"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Listen</span>
                  </button>
                  <button
                    onClick={handleSaveOffline}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-emerald-950/60 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-emerald-500/25 text-xs font-bold"
                  >
                    <Download className="w-4 h-4 text-emerald-500" />
                    <span>Save Offline</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Status</span>
                  <span className="text-lg font-extrabold text-emerald-500 block mt-1">
                    {analysisResult.status}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Crop Health Score</span>
                  <span className="text-2xl font-extrabold text-emerald-500 font-mono block mt-1">
                    {analysisResult.healthScore}<span className="text-xs text-slate-400">/100</span>
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">AI Confidence</span>
                  <span className="text-2xl font-extrabold text-emerald-500 font-mono block mt-1">
                    {analysisResult.confidence}%
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-800 dark:text-emerald-200 text-sm font-bold">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{analysisResult.message}</span>
              </div>
            </div>
          )}

          {/* Valid Crop: DISEASED State */}
          {!isAnalyzing && analysisResult && analysisResult.isValidCrop && !analysisResult.isHealthy && (
            <div className="p-6 rounded-3xl glass-card space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-emerald-500/15">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                        analysisResult.isPest
                          ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                          : 'bg-red-500/20 text-red-700 dark:text-red-300'
                      }`}
                    >
                      {analysisResult.isPest
                        ? '🐛 Crop Doctor · Pest Attack Detected'
                        : '🦠 Crop Doctor · Disease Detected'}
                    </span>
                    <span className="text-xs font-bold text-emerald-500">{analysisResult.cropName}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {analysisResult.diseaseName}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={speakDiagnosis}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 text-xs font-bold"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Listen</span>
                  </button>
                  <button
                    onClick={handleSaveOffline}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-emerald-950/60 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-emerald-500/25 text-xs font-bold"
                  >
                    <Download className="w-4 h-4 text-emerald-500" />
                    <span>Save Offline</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Crop Health Score</span>
                  <span className="text-2xl font-extrabold text-amber-500 font-mono block mt-1">
                    {analysisResult.healthScore}<span className="text-xs text-slate-400">/100</span>
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">AI Confidence</span>
                  <span className="text-2xl font-extrabold text-emerald-500 font-mono block mt-1">
                    {analysisResult.confidence}%
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Disease Severity</span>
                  <span className="text-xs font-extrabold text-red-500 block mt-2 leading-tight">
                    {analysisResult.severity}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/40 border border-slate-200/70 dark:border-emerald-500/15">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Disease Symptoms
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {analysisResult.symptoms}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-emerald-950/40 border border-slate-200/70 dark:border-emerald-500/15">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    Possible Causes
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {analysisResult.causes}
                  </p>
                </div>
              </div>

              {/* Treatment Tabs */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-emerald-500/20 overflow-hidden">
                <div className="flex bg-slate-100/80 dark:bg-emerald-950/70 border-b border-slate-200/80 dark:border-emerald-500/15 text-xs font-bold">
                  <button
                    onClick={() => setTreatmentTab('organic')}
                    className={`flex-1 py-2.5 px-3 transition-colors ${
                      treatmentTab === 'organic'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
                    }`}
                  >
                    🌿 Organic Treatment
                  </button>
                  <button
                    onClick={() => setTreatmentTab('chemical')}
                    className={`flex-1 py-2.5 px-3 transition-colors ${
                      treatmentTab === 'chemical'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
                    }`}
                  >
                    🧪 Chemical Treatment
                  </button>
                  <button
                    onClick={() => setTreatmentTab('prevention')}
                    className={`flex-1 py-2.5 px-3 transition-colors ${
                      treatmentTab === 'prevention'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
                    }`}
                  >
                    🛡️ Preventive Measures
                  </button>
                </div>

                <div className="p-4 bg-white/60 dark:bg-[#0b1e14]/70 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {treatmentTab === 'organic' && (
                    <p className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{analysisResult.organicTreatment}</span>
                    </p>
                  )}
                  {treatmentTab === 'chemical' && (
                    <p className="flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{analysisResult.chemicalTreatment}</span>
                    </p>
                  )}
                  {treatmentTab === 'prevention' && (
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{analysisResult.prevention}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Crop Health Monitoring History + Offline Saved Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-3xl glass-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-500" />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Crop Health Score & Monitoring History
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-500 font-mono">
              {healthHistory.length} Records
            </span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthHistory} margin={{ top: 10, right: 10, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#091a12',
                    borderRadius: '12px',
                    border: '1px solid rgba(74,222,128,0.3)',
                    color: '#fff',
                    fontSize: '11px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Health Score"
                  stroke="#4ade80"
                  strokeWidth={2.5}
                  fill="url(#healthGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-3xl glass-card flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-emerald-500" />
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Offline Saved Crop Guides
                </h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300">
                {savedOfflineReports.length} Cached
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Saved diagnoses remain available without internet in rural fields.
            </p>

            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {savedOfflineReports.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-4 text-center">
                  No offline reports saved yet. Scan a leaf and click "Save Offline".
                </p>
              ) : (
                savedOfflineReports.map((rep) => (
                  <div
                    key={rep.id}
                    onClick={() => rep.resultData && setAnalysisResult(rep.resultData)}
                    className="p-2.5 rounded-xl bg-slate-50/80 dark:bg-emerald-950/50 border border-slate-200/70 dark:border-emerald-500/15 hover:border-emerald-400/50 cursor-pointer flex items-center justify-between text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-slate-800 dark:text-white block truncate">
                        {rep.name}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {rep.crop} · Score: {rep.healthScore}/100 · {rep.savedAt}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-500 shrink-0 ml-2">
                      Offline Ready
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={handleSaveOffline}
            disabled={!analysisResult || !analysisResult.isValidCrop}
            className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 disabled:opacity-40 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all"
          >
            + Save Current Diagnosis Offline
          </button>
        </div>
      </div>

      <VoiceModal isOpen={voiceOpen} onClose={() => setVoiceOpen(false)} />
    </div>
  );
}
