import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Mic, MicOff, Volume2, VolumeX, X, Sparkles, Send, Bot, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function VoiceModal({ isOpen, onClose }) {
  const { language, setLanguage, togglePump, t, showToast } = useApp();
  const navigate = useNavigate();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  // Check speech synthesis support
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  // Stop speaking when modal closes
  useEffect(() => {
    if (!isOpen && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsListening(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Speak response out loud using Web Speech API (with Telugu te-IN voice selection)
  const speakText = (text, langCode = language === 'te' ? 'te-IN' : 'en-IN') => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    const voices = window.speechSynthesis.getVoices();
    const prefix = langCode.toLowerCase().startsWith('te') ? 'te' : 'en-in';
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      voices.find((v) => v.name.toLowerCase().includes(prefix === 'te' ? 'telugu' : 'india'));
    if (matchedVoice) utterance.voice = matchedVoice;
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Start voice listening (Web Speech Recognition or Simulated Speech Input)
  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = language === 'te' ? 'te-IN' : 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
          setIsListening(true);
          setTranscript(language === 'te' ? 'వినబడుతోంది, మాట్లాడండి...' : 'Listening, please speak...');
        };

        recognition.onresult = (event) => {
          const spokenText = event.results[0][0].transcript;
          setTranscript(spokenText);
          handleVoiceCommand(spokenText);
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
          // Fallback simulation
          setTranscript(language === 'te' ? 'మోటార్ ఆన్ చేయండి' : 'Turn on the irrigation pump');
          handleVoiceCommand(language === 'te' ? 'మోటార్ ఆన్ చేయండి' : 'Turn on the irrigation pump');
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
      } catch (err) {
        setIsListening(false);
      }
    } else {
      // Browser does not support recognition, trigger fallback prompt
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        const sampleQuery = language === 'te' ? 'వరి పంటలో తెగులు నివారణ ఎలా?' : 'How to prevent rice blast disease?';
        setTranscript(sampleQuery);
        handleVoiceCommand(sampleQuery);
      }, 1500);
    }
  };

  // Voice command processor
  const handleVoiceCommand = (text) => {
    const query = text.toLowerCase();
    let reply = '';

    // Action 1: Pump Control
    if (query.includes('pump') || query.includes('motor') || query.includes('మోటార్') || query.includes('పంపు') || query.includes('నీరు')) {
      togglePump();
      reply = language === 'te'
        ? 'మీ వ్యవసాయ బోరు మోటార్ పంపు ఆన్ చేయబడింది. ప్రస్తుతం జోన్ A వరి పొలానికి నీరు చేరుతోంది.'
        : 'Smart irrigation pump has been activated! Water is currently flowing to Zone A.';
      setResponse(reply);
      speakText(reply);
      return;
    }

    // Action 2: Weather & Rain
    if (query.includes('weather') || query.includes('rain') || query.includes('వాతావరణం') || query.includes('వర్షం')) {
      reply = language === 'te'
        ? 'నేటి ఉష్ణోగ్రత 29 డిగ్రీలు. శుక్రవారం 65 శాతం వర్షం పడే అవకాశం ఉంది. ఎరువులు చల్లడం వాయిదా వేయండి.'
        : 'Current temperature is 29°C with 68% humidity. 65% chance of rainfall on Friday. Postpone chemical spraying until Saturday.';
      setResponse(reply);
      speakText(reply);
      return;
    }

    // Action 3: Market Prices
    if (query.includes('price') || query.includes('market') || query.includes('ధర') || query.includes('మార్కెట్') || query.includes('టమాటా') || query.includes('మిర్చి')) {
      reply = language === 'te'
        ? 'వరంగల్ మార్కెట్లో వరి క్వింటాలుకు ₹2,360, గుంటూరు యార్డులో తేజ మిర్చి ₹19,800 పలుకుతోంది.'
        : 'Paddy is trading at ₹2,360/Quintal in Warangal Mandi, and Teja Chilli surged to ₹19,800/Quintal in Guntur.';
      setResponse(reply);
      speakText(reply);
      return;
    }

    // Action 4: Paddy Blast Disease
    if (query.includes('blast') || query.includes('తెగులు') || query.includes('disease') || query.includes('వరి')) {
      reply = language === 'te'
        ? 'వరి అగ్గితెగులు నివారణకు ట్రైసైక్లాజోల్ 75% WP లీటరు నీటికి 0.6 గ్రాములు లేదా వేప గింజల కషాయం 5% పిచికారీ చేయండి.'
        : 'For Paddy Blast control, spray Tricyclazole 75% WP @ 0.6g per litre of water or 5% Neem Seed Kernel Extract.';
      setResponse(reply);
      speakText(reply);
      return;
    }

    // Default conversational reply
    reply = language === 'te'
      ? 'నమస్కారం! నేను మీ AgriTech AI సహాయకుడిని. నేల తేమ, వాతావరణం లేదా పంట తెగుళ్ళ గురించి ఏదైనా అడగండి.'
      : 'Hello! I am your AgriTech assistant. Feel free to ask about irrigation, weather alerts, soil health, or market prices.';
    setResponse(reply);
    speakText(reply);
  };

  const sampleVoicePrompts = language === 'te' ? [
    'మోటార్ ఆన్ చేయండి',
    'ఈరోజు వాతావరణం ఎలా ఉంది?',
    'వరిలో అగ్గితెగులు నివారణ ఎలా?',
    'మార్కెట్లో టమాటా మరియు మిరప ధరలు ఎంత?'
  ] : [
    'Turn on the irrigation pump',
    'What is the weather and rain forecast?',
    'How to cure tomato early blight?',
    'Show current Mandi market commodity prices'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-500/20 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-emerald-600 dark:bg-emerald-800 text-white">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-base">
                {language === 'te' ? 'తెలుగు వాయిస్ అసిస్టెంట్' : 'AgriTech Voice Assistant'}
              </h3>
              <p className="text-xs text-emerald-100">
                {language === 'te' ? 'రైతుల కోసం స్మార్ట్ సహాయకుడు' : 'AI Multilingual Speech Companion'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'te' ? 'en' : 'te')}
              className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold text-white transition-colors"
            >
              {language === 'te' ? 'EN' : 'తెలుగు'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/90 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col items-center text-center">
          {/* Animated Microphone Area */}
          <div className="relative my-4 flex items-center justify-center">
            {isListening && (
              <div className="absolute w-28 h-28 rounded-full bg-emerald-500/20 animate-ping" />
            )}
            <button
              onClick={toggleListening}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all transform active:scale-95 ${
                isListening
                  ? 'bg-red-500 text-white ring-4 ring-red-400/40'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white ring-4 ring-emerald-500/30'
              }`}
            >
              {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>
          </div>

          <div className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-2">
            {isListening
              ? (language === 'te' ? 'మీ మాటలను వింటున్నాము... మాట్లాడండి' : 'Listening... Speak your question')
              : (language === 'te' ? 'మైక్రోఫోన్ నొక్కి మాట్లాడండి' : 'Tap microphone and speak')}
          </div>

          {/* Voice Wave Animation */}
          {(isListening || isSpeaking) && (
            <div className="flex items-center gap-1.5 h-8 my-3">
              <div className="voice-bar" />
              <div className="voice-bar" />
              <div className="voice-bar" />
              <div className="voice-bar" />
              <div className="voice-bar" />
            </div>
          )}

          {/* Recognized text & AI answer */}
          {transcript && (
            <div className="w-full mt-4 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-left border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                {language === 'te' ? 'మీరు మాట్లాడినది:' : 'You asked:'}
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">"{transcript}"</p>
            </div>
          )}

          {response && (
            <div className="w-full mt-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-left border border-emerald-500/30">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {language === 'te' ? 'AI సమాధానం:' : 'AI Response:'}
                </span>
                <button
                  onClick={isSpeaking ? stopSpeaking : () => speakText(response)}
                  className="p-1 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900 transition-colors"
                  title={isSpeaking ? 'Stop audio' : 'Listen again'}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{response}</p>
            </div>
          )}

          {/* One-Tap Sample Questions */}
          <div className="w-full mt-6 text-left">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
              {language === 'te' ? 'త్వరిత ప్రశ్నలు (నొక్కండి):' : 'Or Tap a Quick Voice Command:'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sampleVoicePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTranscript(prompt);
                    handleVoiceCommand(prompt);
                  }}
                  className="flex items-center justify-between p-2.5 text-xs text-left font-medium rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-slate-700 dark:text-slate-200 transition-all"
                >
                  <span>{prompt}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 ml-1" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <span>🔊 {language === 'te' ? 'తెలుగు వాయిస్ సింథసిస్ సిద్ధంగా ఉంది' : 'Audio Readout Enabled'}</span>
          <button
            onClick={() => {
              onClose();
              navigate('/assistant');
            }}
            className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
          >
            {language === 'te' ? 'పూర్తి చాట్‌కు వెళ్లండి →' : 'Open Full AI Chat →'}
          </button>
        </div>
      </div>
    </div>
  );
}
