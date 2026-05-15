import React, { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeSeller, setActiveSeller] = useState(null);
  const [messages, setMessages] = useState([]);

  // Mock global messages listener
  useEffect(() => {
    const handleOpenChat = (e) => {
      if (e.detail && e.detail.sellerName) {
        setActiveSeller(e.detail.sellerName);
        
        // Mock some chat history based on the seller
        setMessages([
          { id: 1, sender: 'seller', text: `Hi there! I'm ${e.detail.sellerName}. How can I help you today?`, time: new Date(Date.now() - 3600000).toISOString() },
        ]);
      } else {
        // Just open general inbox if no specific seller
        setActiveSeller("General Inbox");
        setMessages([]);
      }
      setIsChatOpen(true);
    };

    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
  }, []);

  const sendMessage = (text) => {
    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMsg]);

    // Simulate seller reply
    if (activeSeller !== "General Inbox") {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          sender: 'seller',
          text: `Thanks for your message! I will get back to you shortly regarding your inquiry.`,
          time: new Date().toISOString()
        }]);
      }, 1500);
    }
  };

  const closeChat = () => setIsChatOpen(false);

  return (
    <ChatContext.Provider value={{ isChatOpen, activeSeller, messages, sendMessage, closeChat }}>
      {children}
    </ChatContext.Provider>
  );
};
