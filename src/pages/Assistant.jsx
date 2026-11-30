import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bot, Send, Mic, MicOff, Volume2, VolumeX, Sparkles, 
  User, RefreshCw, AlertCircle, CheckCircle2, ArrowRight
} from 'lucide-react';

export default function Assistant() {
  const { language, togglePump, t, showToast } = useApp();

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const messagesEndRef = useRef(null);

  // Initial greeting
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('agri_chat_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [
      {
        sender: 'ai',
        text: language === 'te'
          ? 'నమస్కారం రమేష్ గారు! నేను మీ AgriTech AI వ్యవసాయ సహాయకుడిని. వరి, మొక్కజొన్న, నేల ఆరోగ్యం, తెగుళ్ళు లేదా మార్కెట్ ధరల గురించి నన్ను ఏదైనా అడగవచ్చు. మాట్లాడటానికి మైక్రోఫోన్ నొక్కండి!'
          : 'Hello Ramesh! I am your AgriTech AI farming companion. Ask me anything about crop diseases, NPK fertilizer dosing, weather alerts, or Mandi prices. You can also tap the microphone to speak in Telugu or English!',
        time: 'Just now'
      }
    ];
  });

  // Persist messages in LocalStorage
  useEffect(() => {
    localStorage.setItem('agri_chat_history', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Read aloud message using SpeechSynthesis
  const speakMessage = (text, index) => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis not supported on this device', 'error');
      return;
    }

    if (speakingIndex === index) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-IN';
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
      } catch (e) {
        setIsListening(false);
      }
    } else {
      // Browser fallback simulation
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        const sample = language === 'te' ? 'వరి పంటలో అగ్గితెగులు నివారణ ఎలా?' : 'How to treat rice blast disease?';
        setInput(sample);
        handleSendMessage(sample);
      }, 1200);
    }
  };

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Generate intelligent AI Agronomic Response
    setTimeout(() => {
      let aiReply = generateAiResponse(query);
      const aiMsg = {
        sender: 'ai',
        text: aiReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      // Automatically read aloud the answer for farmer convenience
      speakMessage(aiReply, messages.length + 1);
    }, 700);
  };

  const generateAiResponse = (query) => {
    const q = query.toLowerCase();

    // Pump trigger
    if (q.includes('pump') || q.includes('motor') || q.includes('మోటార్') || q.includes('పంపు')) {
      togglePump();
      return language === 'te'
        ? 'మోటార్ పంపు ఆన్ చేయబడింది. ప్రస్తుతం జోన్ A వరి పొలానికి నీరు చేరుతోంది. 45 నిమిషాల తర్వాత ఆటోమేటిక్‌గా ఆగిపోతుంది.'
        : 'Smart irrigation pump has been toggled! Water is flowing to Zone A. Auto-cutoff is scheduled in 45 minutes.';
    }

    // Rice blast
    if (q.includes('blast') || q.includes('వరి') || q.includes('తెగులు') || q.includes('rice')) {
      return language === 'te'
        ? 'వరి అగ్గితెగులు (Rice Blast) నివారణకు:\n1. ట్రైసైక్లాజోల్ 75% WP @ 0.6 గ్రాములు లేదా ఐసోప్రోథియోలేన్ 40% EC @ 1.5 మి.లీ. లీటరు నీటికి కలిపి పిచికారీ చేయండి.\n2. సేంద్రీయ పద్ధతి: 5% వేప గింజల కషాయం లేదా సూడోమోనాస్ ఫ్లోరోసెన్స్ వాడండి.\n3. నత్రజని (యూరియా) ఎరువులను అధికంగా వాడకండి.'
        : 'For Paddy Blast (Magnaporthe oryzae) management:\n1. Chemical Control: Spray Tricyclazole 75% WP @ 0.6g/L or Isoprothiolane 40% EC @ 1.5ml/L.\n2. Organic: Spray 5% Neem Seed Kernel Extract (NSKE) or Pseudomonas fluorescens @ 10g/L.\n3. Avoid excess urea application during high humidity conditions.';
    }

    // Market prices
    if (q.includes('market') || q.includes('price') || q.includes('ధర') || q.includes('మార్కెట్') || q.includes('mandi')) {
      return language === 'te'
        ? 'నేటి మార్కెట్ ధరల వివరాలు:\n• వరి (వరంగల్ మార్కెట్): ₹2,360 / క్వింటాల్ (+3.2%)\n• తేజ ఎండుమిర్చి (గుంటూరు యార్డు): ₹19,800 / క్వింటాల్ (+5.4%)\n• మొక్కజొన్న (నిజామాబాద్): ₹2,180 / క్వింటాల్\n• టమాటా (మదనపల్లె): ₹1,950 / క్వింటాల్'
        : 'Today\'s Live Mandi Highlights:\n• Paddy (Warangal APMC): ₹2,360 / Quintal (+3.2%)\n• Teja Red Chilli (Guntur): ₹19,800 / Quintal (+5.4%)\n• Maize (Nizamabad): ₹2,180 / Quintal\n• Tomato (Madanapalle): ₹1,950 / Quintal';
    }

    // Weather & Spraying
    if (q.includes('weather') || q.includes('rain') || q.includes('వాతావరణం') || q.includes('వర్షం') || q.includes('spray')) {
      return language === 'te'
        ? 'వాతావరణ హెచ్చరిక: శుక్రవారం 65% వర్షపాతం నమోదయ్యే అవకాశం ఉంది. కాబట్టి రేపు మందు పిచికారీ లేదా ఎరువులు వేయడాన్ని శనివారం ఉదయానికి వాయిదా వేయడం మంచిది. నేటి ఉష్ణోగ్రత 29°C మరియు గాలి వేగం 14 km/h గా ఉంది.'
        : 'Weather Advisory: 65% precipitation probability is predicted for Friday. Please delay any planned chemical foliar spraying or urea top-dressing until Saturday morning to prevent nutrient wash-off. Current temperature is 29°C with 68% humidity.';
    }

    // Govt Schemes
    if (q.includes('scheme') || q.includes('pm-kisan') || q.includes('పథకం') || q.includes('సబ్సిడీ') || q.includes('బీమా')) {
      return language === 'te'
        ? 'ముఖ్యమైన రైతు పథకాలు:\n1. పీఎం-కిసాన్: సంవత్సరానికి ₹6,000 (3 విడతల్లో ₹2,000 చొప్పున)\n2. పీఎం ఫసల్ బీమా యోజన: తక్కువ ప్రీమియంతో పంట నష్టపరిహారం\n3. సూక్ష్మ నీటిపారుదల సబ్సిడీ: డ్రిప్ మరియు స్ప్రింక్లర్లపై 70% నుండి 90% వరకు రాయితీ.'
        : 'Active Government Farmer Schemes:\n1. PM-KISAN: Direct income support of ₹6,000/year in three ₹2,000 installments.\n2. PMFBY Crop Insurance: Subsidized insurance coverage against drought, flood, and pests.\n3. Micro Irrigation (PMKSY): 70% - 90% subsidy on drip and sprinkler installations.';
    }

    // Fallback general response
    return language === 'te'
      ? 'మీ ప్రశ్న పరిశీలించబడింది. మీ నేల pH 6.8 మరియు తేమ 68% వద్ద స్థిరంగా ఉన్నాయి. మరింత నిర్దిష్టమైన సలహా కోసం స్థానిక వ్యవసాయ విస్తరణ అధికారిని (AEO) కూడా సంప్రదించండి.'
      : 'Thank you for your agronomic query. Your farm sensors report soil pH at 6.8 and root zone moisture at 72%. For critical chemical dosages, always double-check with your local agricultural extension officer.';
  };

  const sampleQuestions = language === 'te' ? [
    'వరిలో అగ్గితెగులు నివారణ ఎలా?',
    'మార్కెట్లో టమాటా మరియు మిరప ధరలు ఎంత?',
    'వర్షం పడే అవకాశం ఉందా? స్ప్రే చేయవచ్చా?',
    'బోరు మోటార్ పంపు ఆన్ చేయండి'
  ] : [
    'How to prevent rice blast disease?',
    'What are current Mandi prices for Paddy and Chilli?',
    'Is it safe to spray pesticides today?',
    'Turn on the irrigation pump'
  ];

  const clearChat = () => {
    localStorage.removeItem('agri_chat_history');
    setMessages([
      {
        sender: 'ai',
        text: language === 'te'
          ? 'చాట్ చరిత్ర పునరుద్ధరించబడింది. మీ వ్యవసాయ ప్రశ్నలను అడగండి!'
          : 'Chat history cleared. How can I assist your farm operations today?',
        time: 'Just now'
      }
    ]);
  };

  return (
    <div className="space-y-4 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="w-7 h-7 text-emerald-600" />
            {t('assistantTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('assistantSub')}
          </p>
        </div>

        <button
          onClick={clearChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Chat Messages Box */}
      <div className="h-[520px] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
        {/* Messages container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white font-bold text-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                }`}
              >
                {m.sender === 'user' ? 'RV' : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border border-slate-200/60 dark:border-slate-700/60 shadow-xs'
                }`}
              >
                <div className="whitespace-pre-line">{m.text}</div>

                <div
                  className={`flex items-center justify-between gap-3 mt-2 pt-2 border-t text-[10px] ${
                    m.sender === 'user'
                      ? 'border-white/20 text-emerald-100'
                      : 'border-slate-200/60 dark:border-slate-700/60 text-slate-400'
                  }`}
                >
                  <span>{m.time}</span>
                  {m.sender === 'ai' && (
                    <button
                      onClick={() => speakMessage(m.text, idx)}
                      className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400"
                      title={speakingIndex === idx ? 'Stop audio' : 'Listen in Telugu/English'}
                    >
                      {speakingIndex === idx ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{language === 'te' ? 'వినండి' : 'Listen'}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 overflow-x-auto flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            {language === 'te' ? 'సూచించినవి:' : 'Suggestions:'}
          </span>
          {sampleQuestions.map((sq, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(sq)}
              className="text-xs px-2.5 py-1 rounded-full whitespace-nowrap bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 transition-colors shadow-xs"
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
          className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
        >
          {/* Microphone button */}
          <button
            type="button"
            onClick={toggleSpeechInput}
            className={`p-3 rounded-2xl transition-all shadow-md active:scale-95 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-100'
            }`}
            title="Speak query in Telugu or English"
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isListening
                ? (language === 'te' ? 'మీ మాటలను వింటున్నాము... మాట్లాడండి' : 'Listening... Speak now')
                : t('chatPlaceholder')
            }
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs md:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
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
