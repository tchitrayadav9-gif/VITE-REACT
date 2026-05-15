import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, ArrowRight } from 'lucide-react';
import { useTranslation } from '../context/ThemeLanguageContext';

const Landing = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#09100d] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-green-900/20 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-green-800/20 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20 flex flex-col items-center justify-center flex-grow">
        
        {/* Main CTA Card matching the screenshot */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="bg-green-500 w-full max-w-4xl rounded-[3rem] p-12 md:p-20 text-center shadow-2xl shadow-green-500/20 relative overflow-hidden"
        >
          {/* subtle pattern overlay */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
              Start Your Smart Farming Journey
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 font-medium mb-12 max-w-2xl mx-auto">
              Join thousands of farmers using AI technology to improve yields and profits.
            </p>
            
            <Link 
              to="/register" 
              className="inline-flex items-center gap-3 bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95"
            >
              Join Now <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>

      </div>

      {/* Footer matching screenshot */}
      <footer className="relative z-10 w-full py-8 text-center border-t border-[#1d2b24] bg-[#0b1410]/50 backdrop-blur-md">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="bg-green-600 p-1.5 rounded-lg">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <span className="font-extrabold text-white text-lg">Rythu Mitra AI</span>
        </div>
        <p className="text-gray-500 font-medium text-sm">
          © 2026 Rythu Mitra AI. Empowering farmers with technology.
        </p>
      </footer>
    </div>
  );
};

export default Landing;
