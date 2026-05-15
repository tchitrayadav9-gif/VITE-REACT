import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scan, ShoppingBag, CloudSun, Bot } from 'lucide-react';
import { useTranslation } from '../context/ThemeLanguageContext';

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-green-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070" 
            alt="Farming" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
              {t('home_title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-50 mb-10 drop-shadow-md font-medium">
              {t('home_subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/crop-analysis" className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full shadow-xl flex items-center justify-center gap-2 transition-transform hover:scale-105">
                <Scan className="h-6 w-6" /> {t('home_btn_upload')}
              </Link>
              <Link to="/marketplace" className="px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold rounded-full shadow-xl flex items-center justify-center gap-2 border border-white/30 transition-transform hover:scale-105">
                <ShoppingBag className="h-6 w-6" /> {t('home_btn_market')}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">{t('home_features_title')}</h2>
          <p className="text-gray-600 dark:text-gray-400 font-medium max-w-2xl mx-auto">{t('home_features_subtitle')}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Scan, title: t('home_feat1_title'), desc: t('home_feat1_desc') },
            { icon: CloudSun, title: t('home_feat2_title'), desc: t('home_feat2_desc') },
            { icon: ShoppingBag, title: t('home_feat3_title'), desc: t('home_feat3_desc') },
            { icon: Bot, title: t('home_feat4_title'), desc: t('home_feat4_desc') }
          ].map((f, i) => (
            <motion.div whileHover={{ y: -5 }} key={i} className="glass-panel p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-lg">
              <div className="bg-green-100 dark:bg-green-900/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <f.icon className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
