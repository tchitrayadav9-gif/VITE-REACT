import React from 'react';
import { Leaf, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-800 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-green-600 dark:text-green-400" />
            <span className="font-bold text-lg text-green-800 dark:text-green-300">Rythu Mitra AI</span>
          </div>
          
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-green-600 transition-colors">About Us</a>
            <a href="#" className="hover:text-green-600 transition-colors">Contact</a>
            <a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-600 transition-colors">Terms of Service</a>
          </div>

          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500" /> for Farmers
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
