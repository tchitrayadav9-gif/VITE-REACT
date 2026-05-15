import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Store, User } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const ChatDrawer = () => {
  const { isChatOpen, closeChat, activeSeller, messages, sendMessage } = useChat();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [messages, isChatOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText("");
  };

  return (
    <AnimatePresence>
      {isChatOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeChat}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-white dark:bg-[#09100d] border-l border-gray-200 dark:border-[#1d2b24] shadow-2xl z-[110] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#1d2b24] bg-white dark:bg-[#121c17]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-[#1d2b24] flex items-center justify-center text-green-600">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                    {activeSeller || 'Inbox'}
                  </h2>
                  <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={closeChat}
                className="p-2 hover:bg-gray-100 dark:hover:bg-[#1d2b24] rounded-full text-gray-500 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gray-50 dark:bg-[#0b1410]">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
                  <Store className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 font-medium">No messages yet.</p>
                  <p className="text-sm text-gray-400 mt-1">Send a message to start the conversation.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        msg.sender === 'user' ? 'bg-green-600 text-white' : 'bg-gray-200 dark:bg-[#1d2b24] text-gray-500'
                      }`}>
                        {msg.sender === 'user' ? <User className="h-3 w-3" /> : <Store className="h-3 w-3" />}
                      </div>
                      
                      <div className={`p-3 rounded-2xl shadow-sm ${
                        msg.sender === 'user' 
                          ? 'bg-green-600 text-white rounded-br-sm' 
                          : 'bg-white dark:bg-[#1d2b24] border border-gray-100 dark:border-[#2a3f35] text-gray-800 dark:text-gray-200 rounded-bl-sm'
                      }`}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 mx-8">
                      {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-gray-200 dark:border-[#1d2b24] bg-white dark:bg-[#121c17]">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..." 
                  className="w-full bg-gray-100 dark:bg-[#09100d] border border-transparent dark:border-[#1d2b24] text-gray-900 dark:text-white rounded-full py-3.5 pl-5 pr-12 focus:outline-none focus:border-green-500 transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!inputText.trim()}
                  className="absolute right-2 p-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:dark:bg-gray-700 text-white rounded-full transition-colors"
                >
                  <Send className="h-4 w-4 ml-0.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ChatDrawer;
