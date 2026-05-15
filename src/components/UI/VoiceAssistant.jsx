import React, { useState, useEffect, useRef } from 'react';
import { Mic, Volume2, X, AlertCircle, Bot, Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { useNotifications } from '../../context/NotificationContext';
import '../../styles/VoiceAssistant.css';

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [conversation, setConversation] = useState([
    { type: 'ai', text: "Hello! I am Rythu Mitra, your AI farming assistant. How can I help you today?" }
  ]);
  const [error, setError] = useState(null);
  
  const { language } = useThemeLanguage();
  const { addNotification } = useNotifications();
  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation, isTyping]);

  useEffect(() => {
    // Initial greeting update based on language
    const greetings = {
      en: "Hello! I am Rythu Mitra, your AI farming assistant. How can I help you today?",
      te: "నమస్కారం! నేను రైతు మిత్ర, మీ AI వ్యవసాయ సహాయకారిని. నేను మీకు ఎలా సహాయం చేయగలను?",
      hi: "नमस्ते! मैं रयथु मित्रा हूँ, आपका कृत्रिम बुद्धिमत्ता कृषि सहायक। मैं आज आपकी कैसे मदद कर सकता हूँ?",
      ta: "வணக்கம்! நான் Rythu Mitra, உங்கள் AI விவசாய உதவியாளர். நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
      kn: "ನಮಸ್ಕಾರ! ನಾನು ರೈತು ಮಿತ್ರ, ನಿಮ್ಮ AI ಕೃಷಿ ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      ml: "നമസ്കാരം! ഞാൻ റൈതു മിത്ര, നിങ്ങളുടെ AI കാർഷിക സഹായി. ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?"
    };
    if (conversation.length === 1 && conversation[0].type === 'ai') {
      setConversation([{ type: 'ai', text: greetings[language] || greetings.en }]);
    }
  }, [language]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognitionRef.current.onresult = (event) => {
        const finalTranscript = event.results[0][0].transcript;
        if (finalTranscript) {
          handleUserMessage(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        setIsListening(false);
        if (event.error !== 'no-speech') {
          setError(`Microphone error: ${event.error}`);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
    return () => recognitionRef.current?.stop();
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        const langMap = { en: 'en-IN', te: 'te-IN', hi: 'hi-IN', ta: 'ta-IN', kn: 'kn-IN', ml: 'ml-IN' };
        recognitionRef.current.lang = langMap[language] || 'en-IN';
        recognitionRef.current.start();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleUserMessage = (text) => {
    setConversation(prev => [...prev, { type: 'user', text }]);
    setIsTyping(true);
    
    // Simulate AI thinking time
    setTimeout(() => {
      processCommand(text);
      setIsTyping(false);
    }, 1500);
  };

  const processCommand = (text) => {
    const cmd = text.toLowerCase();
    
    const responses = {
      en: {
        default: "I didn't quite catch that. You can ask me about crop diseases, fertilizers, weather, or marketplace orders.",
        fertilizer: "Based on the latest agricultural data, I highly recommend NPK 19-19-19 for optimal vegetative growth. You can easily find high-quality options directly in our Marketplace.",
        weather: "Currently, the weather is partly cloudy with a 20% chance of rain. It's a great day for spraying pesticides if needed.",
        disease: "If you're noticing yellowing leaves, it could indicate a nitrogen deficiency or a mild fungal infection. Please head over to the Crop Analysis tool and upload a photo for a precise diagnosis.",
        order: "Your recent order has been packed by the seller and is preparing for shipment. You can track it in your Dashboard!"
      },
      te: {
        default: "క్షమించండి, నాకు స్పష్టంగా అర్థం కాలేదు. మీరు పంట వ్యాధులు, ఎరువులు, వాతావరణం లేదా ఆర్డర్‌ల గురించి నన్ను అడగవచ్చు.",
        fertilizer: "తాజా డేటా ఆధారంగా, మంచి పెరుగుదల కోసం నేను NPK 19-19-19 ని గట్టిగా సిఫార్సు చేస్తున్నాను. మీరు మార్కెట్‌ప్లేస్‌లో కొనుగోలు చేయవచ్చు.",
        weather: "ప్రస్తుతం వాతావరణం మేఘావృతమై ఉంది. వర్షం పడే అవకాశం 20% ఉంది. పురుగుమందులు చల్లడానికి ఇది మంచి సమయం.",
        disease: "ఆకులు పసుపు రంగులోకి మారడం నత్రజని లోపం లేదా ఫంగస్ ఇన్ఫెక్షన్ కావచ్చు. దయచేసి పంట విశ్లేషణ విభాగంలో ఫోటోను అప్‌లోడ్ చేసి ఖచ్చితమైన నిర్ధారణ పొందండి.",
        order: "మీ ఆర్డర్ ప్యాక్ చేయబడింది మరియు రవాణా కోసం సిద్ధంగా ఉంది. మీరు డాష్‌బోర్డ్‌లో ట్రాక్ చేయవచ్చు!"
      },
      hi: {
        default: "मुझे ठीक से समझ नहीं आया। आप मुझसे फसल की बीमारियों, उर्वरकों, मौसम या मार्केटप्लेस ऑर्डर के बारे में पूछ सकते हैं।",
        fertilizer: "नवीनतम डेटा के आधार पर, मैं बेहतर वृद्धि के लिए NPK 19-19-19 की सलाह देता हूं। आप इसे आसानी से हमारे मार्केटप्लेस में पा सकते हैं।",
        weather: "वर्तमान में मौसम में आंशिक रूप से बादल छाए हुए हैं। बारिश की 20% संभावना है।",
        disease: "पीले पत्ते नाइट्रोजन की कमी या फंगल संक्रमण का संकेत हो सकते हैं। सटीक निदान के लिए कृपया फसल विश्लेषण में एक फोटो अपलोड करें।",
        order: "आपका हालिया ऑर्डर पैक कर दिया गया है और शिपमेंट के लिए तैयार है। आप इसे ट्रैक कर सकते हैं!"
      },
      ta: {
        default: "மன்னிக்கவும், எனக்கு சரியாக புரியவில்லை. பயிர் நோய்கள், உரங்கள் அல்லது வானிலை பற்றி நீங்கள் என்னிடம் கேட்கலாம்.",
        fertilizer: "சமீபத்திய தரவுகளின் அடிப்படையில், சிறந்த வளர்ச்சிக்கு NPK 19-19-19 ஐ பரிந்துரைக்கிறேன். எங்கள் சந்தையில் நீங்கள் அதை வாங்கலாம்.",
        weather: "தற்போது வானிலை மேகமூட்டமாக உள்ளது. மழை பெய்ய 20% வாய்ப்பு உள்ளது.",
        disease: "மஞ்சள் இலைகள் நைட்ரஜன் குறைபாடு அல்லது பூஞ்சை தொற்றுக்கான அறிகுறியாக இருக்கலாம். சரியான நோயறிதலுக்கு புகைப்படத்தை பதிவேற்றவும்.",
        order: "உங்கள் ஆர்டர் பேக் செய்யப்பட்டு ஏற்றுமதிக்கு தயாராக உள்ளது!"
      },
      kn: {
        default: "ಕ್ಷಮಿಸಿ, ನನಗೆ ಸರಿಯಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಬೆಳೆ ರೋಗಗಳು, ರಸಗೊಬ್ಬರಗಳು ಅಥವಾ ಹವಾಮಾನದ ಬಗ್ಗೆ ಕೇಳಬಹುದು.",
        fertilizer: "ಉತ್ತಮ ಬೆಳವಣಿಗೆಗೆ ನಾನು NPK 19-19-19 ಅನ್ನು ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ.",
        weather: "ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಮೋಡಕವಿದಿದೆ. ಮಳೆ ಬರುವ ಸಾಧ್ಯತೆ 20% ಇದೆ.",
        disease: "ಹಳದಿ ಎಲೆಗಳು ಸಾರಜನಕದ ಕೊರತೆಯ ಲಕ್ಷಣವಾಗಿರಬಹುದು. ದಯವಿಟ್ಟು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        order: "ನಿಮ್ಮ ಆದೇಶವನ್ನು ಪ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆ!"
      },
      ml: {
        default: "ക്ഷമിക്കണം, എനിക്ക് വ്യക്തമായി മനസ്സിലായില്ല. വിള രോഗങ്ങൾ, വളങ്ങൾ അല്ലെങ്കിൽ കാലാവസ്ഥയെക്കുറിച്ച് ചോദിക്കാം.",
        fertilizer: "നല്ല വളർച്ചയ്ക്ക് NPK 19-19-19 ഞാൻ ശുപാർശ ചെയ്യുന്നു.",
        weather: "ഇപ്പോൾ മേഘാവൃതമായ കാലാവസ്ഥയാണ്. 20% മഴയ്ക്ക് സാധ്യതയുണ്ട്.",
        disease: "മഞ്ഞ ഇലകൾ നൈട്രജന്റെ കുറവായിരിക്കാം. ദയവായി ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക.",
        order: "നിങ്ങളുടെ ഓർഡർ പായ്ക്ക് ചെയ്തു!"
      }
    };

    const currentLang = responses[language] || responses['en'];
    let response = currentLang.default;

    if (cmd.includes('fertilizer') || cmd.includes('urea') || cmd.includes('npk') || cmd.includes('ఎరువులు') || cmd.includes('удобрения') || cmd.includes('urav') || cmd.includes('उर्वरक')) {
      response = currentLang.fertilizer;
    } else if (cmd.includes('weather') || cmd.includes('rain') || cmd.includes('వాతావరణం') || cmd.includes('వర్షం') || cmd.includes('मौसम') || cmd.includes('வானிலை')) {
      response = currentLang.weather;
    } else if (cmd.includes('disease') || cmd.includes('yellow') || cmd.includes('పసుపు') || cmd.includes('వ్యాధి') || cmd.includes('बीमारी') || cmd.includes('நோய்')) {
      response = currentLang.disease;
    } else if (cmd.includes('order') || cmd.includes('track') || cmd.includes('ఆర్డర్') || cmd.includes('ऑर्डर') || cmd.includes('ஆர்டர்')) {
      response = currentLang.order;
    }

    setConversation(prev => [...prev, { type: 'ai', text: response }]);
    speakResponse(response);
  };

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      const langMap = { en: 'en-IN', te: 'te-IN', hi: 'hi-IN', ta: 'ta-IN', kn: 'kn-IN', ml: 'ml-IN' };
      msg.lang = langMap[language] || 'en-IN';
      window.speechSynthesis.speak(msg);
    }
  };

  const stopVoice = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  const suggestions = [
    { en: "Best fertilizer?", te: "ఉత్తమ ఎరువులు?", hi: "सर्वश्रेष्ठ उर्वरक?", ta: "சிறந்த உரம்?", kn: "ಉತ್ತಮ ರಸಗೊಬ್ಬರ?", ml: "മികച്ച വളം?" },
    { en: "Check Weather", te: "వాతావరణం", hi: "मौसम की जांच", ta: "வானிலை", kn: "ಹವಾಮಾನ ಪರಿಶೀಲಿಸಿ", ml: "കാലാവസ്ഥ" },
    { en: "Track Order", te: "ఆర్డర్ ట్రాక్", hi: "ऑर्डर ट्रैक करें", ta: "ஆர்டரை கண்காணிக்க", kn: "ಆದೇಶ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ", ml: "ഓർഡർ ട്രാക്ക്" }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 md:w-96 bg-white dark:bg-[#121c17] rounded-3xl shadow-2xl border border-gray-200 dark:border-[#1d2b24] overflow-hidden flex flex-col max-h-[600px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 p-4 flex justify-between items-center text-white relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-md">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-extrabold tracking-tight leading-tight">Rythu AI</h3>
                  <p className="text-xs font-medium text-green-100 flex items-center gap-1"><Sparkles className="h-3 w-3" /> Online</p>
                </div>
              </div>
              <button onClick={() => { setIsOpen(false); stopVoice(); if(isListening) toggleListening(); }} className="hover:bg-black/20 p-1.5 rounded-full transition-colors relative z-10">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Chat Area */}
            <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto custom-scrollbar bg-gray-50 dark:bg-[#0b1410] min-h-[300px]">
              {error && (
                <div className="flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-xl text-sm font-medium">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  {error}
                </div>
              )}

              {conversation.map((msg, i) => (
                <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.type === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 mr-2 shrink-0 border border-green-200 dark:border-green-800">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium shadow-sm ${
                    msg.type === 'user' 
                      ? 'bg-green-600 text-white rounded-br-sm' 
                      : 'bg-white dark:bg-[#1d2b24] text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-[#2a3f35] rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-2 shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-white dark:bg-[#1d2b24] p-3 rounded-2xl rounded-bl-sm border border-gray-100 dark:border-[#2a3f35] flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions */}
            <div className="px-4 py-2 bg-white dark:bg-[#121c17] flex gap-2 overflow-x-auto hide-scrollbar border-t border-gray-100 dark:border-[#1d2b24]">
              {suggestions.map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => handleUserMessage(s[language] || s.en)}
                  className="suggestion-chip whitespace-nowrap px-3 py-1.5 rounded-full border border-gray-200 dark:border-[#2a3f35] text-xs font-bold text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-[#0b1410]"
                >
                  {s[language] || s.en}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-100 dark:border-[#1d2b24] bg-white dark:bg-[#121c17]">
              <button
                onClick={toggleListening}
                className={`w-full py-3.5 rounded-xl flex items-center justify-center gap-2 font-black transition-all ${
                  isListening 
                    ? 'bg-red-50 dark:bg-red-900/20 text-red-600 border border-red-200 dark:border-red-900/50 shadow-inner' 
                    : 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30'
                }`}
              >
                {isListening ? (
                  <><motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}><Mic className="h-5 w-5" /></motion.div> Listening... Speak Now</>
                ) : (
                  <><Mic className="h-5 w-5" /> Tap to Speak</>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="ai-avatar w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white"
      >
        <Bot className="h-7 w-7" />
        {isOpen && isListening && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping border-2 border-white" />
        )}
      </motion.button>
    </div>
  );
};

export default VoiceAssistant;
