import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bot, Send, Mic, MicOff, Volume2, VolumeX, RefreshCw, Languages
} from 'lucide-react';

const TELUGU_WELCOME =
  'నమస్కారం! నేను మీ Smart Agriculture AI వ్యవసాయ సహాయకుడిని. వరి, టమాటా, మొక్కజొన్న, నేల ఆరోగ్యం, తెగుళ్ళు, వాతావరణం లేదా మార్కెట్ ధరల గురించి తెలుగులో ఏదైనా అడగండి. మాట్లాడటానికి మైక్రోఫోన్ నొక్కండి!';

const ENGLISH_WELCOME =
  'Hello! I am your Smart Agriculture AI farming companion. Ask me anything about crop diseases, NPK fertilizer dosing, weather alerts, or Mandi prices. Tap the microphone to speak in Telugu or English!';

export default function Assistant() {
  const { language, setLanguage, togglePump, t, showToast } = useApp();

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [autoVoice, setAutoVoice] = useState(true);
  const messagesEndRef = useRef(null);

  // Pick a Telugu (te-IN) or English (en-IN) voice from browser SpeechSynthesis
  const getPreferredVoice = (langCode) => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const prefix = langCode === 'te' ? 'te' : 'en-in';
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      voices.find((v) => v.name.toLowerCase().includes(langCode === 'te' ? 'telugu' : 'india')) ||
      null
    );
  };

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('agri_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // fallback
      }
    }
    return [
      {
        sender: 'ai',
        text: language === 'te' ? TELUGU_WELCOME : ENGLISH_WELCOME,
        teluguText: TELUGU_WELCOME,
        englishText: ENGLISH_WELCOME,
        time: language === 'te' ? 'ఇప్పుడే' : 'Just now'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('agri_chat_history', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Switch assistant language and update greeting if it's the initial message
  const handleSwitchLanguage = (lang) => {
    setLanguage(lang);
    setMessages((prev) =>
      prev.map((m) => {
        if (m.sender === 'ai' && m.teluguText && m.englishText) {
          return { ...m, text: lang === 'te' ? m.teluguText : m.englishText };
        }
        return m;
      })
    );
    showToast(
      lang === 'te'
        ? 'AI సహాయకుడు తెలుగు భాషలోకి మార్చబడింది!'
        : 'AI Assistant switched to English!'
    );
  };

  // Read aloud message using SpeechSynthesis (with Telugu te-IN voice selection)
  const speakMessage = (text, index, forcedLang = null) => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis not supported on this device', 'error');
      return;
    }

    if (speakingIndex === index) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
      return;
    }

    const activeLang = forcedLang || language;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = activeLang === 'te' ? 'te-IN' : 'en-IN';
    const voice = getPreferredVoice(activeLang);
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;

    utterance.onstart = () => setSpeakingIndex(index);
    utterance.onend = () => setSpeakingIndex(null);
    utterance.onerror = () => setSpeakingIndex(null);

    window.speechSynthesis.speak(utterance);
  };

  // Toggle voice recognition
  const toggleSpeechInput = () => {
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

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (e) => {
          const spoken = e.results[0][0].transcript;
          setInput(spoken);
          setIsListening(false);
          handleSendMessage(spoken);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);

        recognition.start();
      } catch {
        setIsListening(false);
      }
    } else {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        const sample =
          language === 'te'
            ? 'వరి పంటలో అగ్గితెగులు నివారణ ఎలా?'
            : 'How to treat rice blast disease?';
        setInput(sample);
        handleSendMessage(sample);
      }, 1200);
    }
  };

  const generateBilingualResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('pump') || q.includes('motor') || q.includes('మోటార్') || q.includes('పంపు')) {
      togglePump();
      return {
        te: 'మోటార్ పంపు ఆన్ చేయబడింది! ప్రస్తుతం జోన్ A వరి పొలానికి నీరు అందుతోంది. 45 నిమిషాల తర్వాత ఆటోమేటిక్‌గా ఆగిపోతుంది.',
        en: 'Smart irrigation pump has been toggled! Water is flowing to Zone A. Auto-cutoff is scheduled in 45 minutes.'
      };
    }

    if (q.includes('tomato') || q.includes('blight') || q.includes('టమాటా') || q.includes('ఆకుమచ్చ')) {
      return {
        te: 'టమాటా ఆకుమచ్చ తెగులు (Early Blight) నివారణ:\n1. సేంద్రీయ చికిత్స: కాపర్ ఆక్సీక్లోరైడ్ 50% WP @ 2.5 గ్రా/లీటరు నీటికి లేదా వేప నూనె 3 మి.లీ/లీటరు పిచికారీ చేయండి.\n2. రసాయన చికిత్స: మాంకోజెబ్ 75% WP @ 2.5 గ్రా/లీటరు లేదా అజోక్సిస్ట్రోబిన్ @ 1 మి.లీ/లీటరు వాడండి.\n3. జాగ్రత్త: డ్రిప్ నీటిపారుదల వాడండి, పైనుండి నీరు చల్లకండి.',
        en: 'Tomato Early Blight Management:\n1. Organic: Spray Copper oxychloride 50% WP @ 2.5g/L or Neem oil @ 3ml/L.\n2. Chemical: Apply Mancozeb 75% WP @ 2.5g/L or Azoxystrobin @ 1ml/L.\n3. Prevention: Use drip irrigation at the root zone and prune lower infected leaves.'
      };
    }

    if (q.includes('blast') || q.includes('వరి') || q.includes('తెగులు') || q.includes('rice') || q.includes('paddy')) {
      return {
        te: 'వరి అగ్గితెగులు (Rice Blast) నివారణ:\n1. రసాయన నియంత్రణ: ట్రైసైక్లాజోల్ 75% WP @ 0.6 గ్రాములు లేదా ఐసోప్రోథియోలేన్ 40% EC @ 1.5 మి.లీ. లీటరు నీటికి కలిపి పిచికారీ చేయండి.\n2. సేంద్రీయ పద్ధతి: 5% వేప గింజల కషాయం (NSKE) లేదా సూడోమోనాస్ ఫ్లోరోసెన్స్ @ 10 గ్రా/లీటరు వాడండి.\n3. యూరియా (నత్రజని) ఎరువును అధికంగా వేయకండి.',
        en: 'Paddy Blast (Magnaporthe oryzae) Management:\n1. Chemical: Spray Tricyclazole 75% WP @ 0.6g/L or Isoprothiolane 40% EC @ 1.5ml/L.\n2. Organic: Spray 5% Neem Seed Kernel Extract (NSKE) or Pseudomonas fluorescens @ 10g/L.\n3. Avoid excess urea during high humidity.'
      };
    }

    if (q.includes('market') || q.includes('price') || q.includes('ధర') || q.includes('మార్కెట్') || q.includes('mandi')) {
      return {
        te: 'నేటి మార్కెట్ ధరల వివరాలు:\n• వరి (వరంగల్ APMC): ₹2,360 / క్వింటాల్ (+3.2%)\n• తేజ ఎండుమిర్చి (గుంటూరు యార్డు): ₹19,800 / క్వింటాల్ (+5.4%)\n• మొక్కజొన్న (నిజామాబాద్): ₹2,180 / క్వింటాల్\n• టమాటా (మదనపల్లె): ₹1,950 / క్వింటాల్',
        en: 'Today\'s Mandi Price Highlights:\n• Paddy (Warangal APMC): ₹2,360 / Quintal (+3.2%)\n• Teja Red Chilli (Guntur): ₹19,800 / Quintal (+5.4%)\n• Maize (Nizamabad): ₹2,180 / Quintal\n• Tomato (Madanapalle): ₹1,950 / Quintal'
      };
    }

    if (q.includes('weather') || q.includes('rain') || q.includes('వాతావరణం') || q.includes('వర్షం') || q.includes('spray')) {
      return {
        te: 'వాతావరణ హెచ్చరిక: శుక్రవారం 65% వర్షం పడే అవకాశం ఉంది. కాబట్టి మందు పిచికారీ లేదా ఎరువులు వేయడం శనివారం ఉదయానికి వాయిదా వేయండి. నేటి ఉష్ణోగ్రత 29°C మరియు తేమ 68% గా ఉంది.',
        en: 'Weather Advisory: 65% rain probability on Friday. Delay planned foliar spraying or urea application until Saturday morning. Current temperature is 29°C with 68% humidity.'
      };
    }

    if (q.includes('scheme') || q.includes('pm-kisan') || q.includes('పథకం') || q.includes('సబ్సిడీ') || q.includes('బీమా')) {
      return {
        te: 'ప్రభుత్వ రైతు పథకాలు:\n1. పీఎం-కిసాన్: సంవత్సరానికి ₹6,000 (3 విడతల్లో ₹2,000 చొప్పున)\n2. పీఎం ఫసల్ బీమా యోజన: తక్కువ ప్రీమియంతో పంట బీమా రక్షణ\n3. సూక్ష్మ నీటిపారుదల సబ్సిడీ: డ్రిప్ మరియు స్ప్రింక్లర్లపై 70%–90% రాయితీ.',
        en: 'Active Government Schemes:\n1. PM-KISAN: ₹6,000/year in three ₹2,000 installments.\n2. PMFBY Crop Insurance: Subsidized crop loss coverage.\n3. PMKSY Micro Irrigation: 70%–90% subsidy on drip & sprinkler systems.'
      };
    }

    return {
      te: 'మీ ప్రశ్న అర్థమైంది! మీ పొలం సెన్సార్ల ప్రకారం నేల pH 6.8 మరియు తేమ 68% వద్ద ఆరోగ్యంగా ఉన్నాయి. పంట తెగుళ్ళు, ఎరువులు లేదా మార్కెట్ ధరలపై మరింత సమాచారం కోసం నన్ను అడగండి.',
      en: 'Thank you for your query! Your farm sensors report soil pH at 6.8 and moisture at 68%. Ask me about specific crops, diseases, fertilizers, or market prices, or confirm critical dosages with your local AEO.'
    };
  };

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user', text: query, time: nowTime };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const bilingual = generateBilingualResponse(query);
      const replyText = language === 'te' ? bilingual.te : bilingual.en;
      const aiMsg = {
        sender: 'ai',
        text: replyText,
        teluguText: bilingual.te,
        englishText: bilingual.en,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => {
        const next = [...prev, aiMsg];
        if (autoVoice) {
          speakMessage(replyText, next.length - 1, language);
        }
        return next;
      });
    }, 550);
  };

  const translateSingleMessage = (idx) => {
    setMessages((prev) =>
      prev.map((m, i) => {
        if (i !== idx || m.sender !== 'ai') return m;
        if (m.teluguText && m.englishText) {
          const showingTe = m.text === m.teluguText;
          return { ...m, text: showingTe ? m.englishText : m.teluguText };
        }
        return { ...m, text: TELUGU_WELCOME };
      })
    );
  };

  const sampleQuestions =
    language === 'te'
      ? [
          'వరిలో అగ్గితెగులు నివారణ ఎలా?',
          'టమాటా ఆకుమచ్చ తెగులు చికిత్స ఏమిటి?',
          'మార్కెట్లో వరి మరియు మిరప ధరలు ఎంత?',
          'వాతావరణం ఎలా ఉంది? వర్షం పడుతుందా?',
          'బోరు మోటార్ పంపు ఆన్ చేయండి'
        ]
      : [
          'How to prevent rice blast disease?',
          'How to treat tomato early blight?',
          'What are current Mandi prices?',
          'Is it safe to spray pesticides today?',
          'Turn on the irrigation pump'
        ];

  const clearChat = () => {
    localStorage.removeItem('agri_chat_history');
    setMessages([
      {
        sender: 'ai',
        text: language === 'te' ? TELUGU_WELCOME : ENGLISH_WELCOME,
        teluguText: TELUGU_WELCOME,
        englishText: ENGLISH_WELCOME,
        time: language === 'te' ? 'ఇప్పుడే' : 'Just now'
      }
    ]);
  };

  return (
    <div className="space-y-4 animate-fade-in max-w-4xl mx-auto">
      {/* Header + Telugu/English Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="w-7 h-7 text-emerald-500" />
            <span>{t('assistantTitle')}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300/80 mt-1">
            {t('assistantSub')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Auto Voice Readout Toggle */}
          <button
            onClick={() => {
              const next = !autoVoice;
              setAutoVoice(next);
              if (!next && window.speechSynthesis) window.speechSynthesis.cancel();
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
              autoVoice
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-700 dark:text-emerald-300'
                : 'glass-card text-slate-500 dark:text-slate-400'
            }`}
            title="Auto-speak AI responses in Telugu / English"
          >
            {autoVoice ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{language === 'te' ? (autoVoice ? 'వాయిస్ ఆన్' : 'వాయిస్ ఆఫ్') : (autoVoice ? 'Auto Voice ON' : 'Auto Voice OFF')}</span>
          </button>

          {/* Direct Telugu / English Switcher inside AI Assistant */}
          <div className="flex items-center gap-1 p-1 rounded-xl glass-card text-xs font-bold">
            <button
              onClick={() => handleSwitchLanguage('te')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                language === 'te'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
              }`}
            >
              తెలుగు
            </button>
            <button
              onClick={() => handleSwitchLanguage('en')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10'
              }`}
            >
              English
            </button>
          </div>

          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-card text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{language === 'te' ? 'క్లియర్' : 'Clear'}</span>
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="h-[530px] rounded-3xl glass-card flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  m.sender === 'user'
                    ? 'bg-emerald-500 text-slate-950 font-extrabold text-xs'
                    : 'bg-emerald-500/15 text-emerald-500 border border-emerald-400/30'
                }`}
              >
                {m.sender === 'user' ? 'RV' : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[82%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-50/90 dark:bg-emerald-950/60 text-slate-800 dark:text-slate-100 border border-slate-200/70 dark:border-emerald-500/20'
                }`}
              >
                <div className="whitespace-pre-line">{m.text}</div>

                <div
                  className={`flex items-center justify-between gap-3 mt-2 pt-2 border-t text-[10px] ${
                    m.sender === 'user'
                      ? 'border-white/20 text-emerald-100'
                      : 'border-slate-200/60 dark:border-emerald-500/15 text-slate-400'
                  }`}
                >
                  <span>{m.time}</span>
                  {m.sender === 'ai' && (
                    <div className="flex items-center gap-2">
                      {m.teluguText && m.englishText && (
                        <button
                          onClick={() => translateSingleMessage(idx)}
                          className="px-2 py-0.5 rounded hover:bg-emerald-500/15 flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-300"
                        >
                          <Languages className="w-3 h-3" />
                          <span>{m.text === m.teluguText ? 'English' : 'తెలుగు'}</span>
                        </button>
                      )}
                      <button
                        onClick={() => speakMessage(m.text, idx)}
                        className="px-2 py-0.5 rounded hover:bg-emerald-500/15 flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400"
                      >
                        {speakingIndex === idx ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>{language === 'te' ? 'ఆపండి' : 'Stop'}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{language === 'te' ? 'వినండి' : 'Listen'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="px-4 py-2.5 border-t border-slate-200/70 dark:border-emerald-500/15 bg-slate-50/50 dark:bg-emerald-950/40 overflow-x-auto flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            {language === 'te' ? 'సూచించిన ప్రశ్నలు:' : 'Suggestions:'}
          </span>
          {sampleQuestions.map((sq, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(sq)}
              className="text-xs px-3 py-1 rounded-full whitespace-nowrap bg-white dark:bg-emerald-950/80 border border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-emerald-200 hover:border-emerald-400 transition-colors"
            >
              {sq}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 border-t border-slate-200/70 dark:border-emerald-500/15 bg-white/70 dark:bg-[#091a12]/80 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleSpeechInput}
            className={`p-3 rounded-2xl transition-all shadow-md active:scale-95 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-400/30 hover:bg-emerald-500/25'
            }`}
            title={language === 'te' ? 'తెలుగులో మాట్లాడండి' : 'Speak query in Telugu or English'}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isListening
                ? (language === 'te' ? 'మీ మాటలను వింటున్నాము... మాట్లాడండి' : 'Listening... Speak now')
                : t('chatPlaceholder')
            }
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-emerald-950/60 border border-slate-200 dark:border-emerald-500/20 text-xs md:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            type="submit"
            disabled={!input.trim()}
            className="p-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 shadow-lg shadow-emerald-500/30 transition-all active:scale-95"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>

      <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">
        🛡️ {t('disclaimerAI')}
      </p>
    </div>
  );
}
