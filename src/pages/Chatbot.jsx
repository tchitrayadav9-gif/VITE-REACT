import React, { useState } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI Farming Assistant. Ask me about crops, fertilizers, or weather.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Mock AI response
    setTimeout(() => {
      let botResponse = "I can help you with that! For specific details, please try uploading a crop image.";
      
      const lowerInput = userMsg.text.toLowerCase();
      if (lowerInput.includes('tomato')) {
        botResponse = "For tomatoes, ensure consistent watering to prevent blossom end rot. Use a fertilizer rich in phosphorus and potassium like NPK 10-20-20 when blooming starts.";
      } else if (lowerInput.includes('yield')) {
        botResponse = "To increase yield, maintain proper soil pH, use crop rotation, and ensure adequate spacing between plants to prevent fungal diseases.";
      } else if (lowerInput.includes('pesticide')) {
        botResponse = "For leaf insects, Neem oil spray is an excellent organic pesticide. Mix 2 tablespoons of Neem oil with 1 gallon of water.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[80vh] flex flex-col">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
        <Bot className="h-8 w-8 text-green-600" /> Farm AI Assistant
      </h1>

      <div className="glass-panel flex-1 rounded-2xl shadow-xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50/50 dark:bg-slate-900/50">
          {messages.map((msg, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx} 
              className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-green-600 text-white'}`}>
                {msg.sender === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-sm' 
                  : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm shadow-sm'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about crops, fertilizers, pests..." 
            className="flex-1 bg-gray-100 dark:bg-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl shadow-md transition-colors flex items-center justify-center">
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
