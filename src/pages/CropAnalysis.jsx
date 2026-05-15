import React, { useState, useRef } from 'react';
import { Upload, Camera, Leaf, Droplets, ThermometerSun, AlertTriangle, ShieldCheck, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cropsData } from '../data/cropsData';
import { useTranslation } from '../context/ThemeLanguageContext';
import '../styles/CropAnalysis.css';

const CropAnalysis = () => {
  const { t } = useTranslation();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [activeCropInfo, setActiveCropInfo] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      handleUpload();
    }
  };

  const triggerUpload = () => {
    fileInputRef.current.click();
  };

  const handleUpload = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        crop: "Rice",
        disease: "Blast Disease",
        confidence: "94%",
        cure: "Spray Tricyclazole 75 WP at 0.6g/litre of water immediately.",
      });
    }, 2500);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">{t('analysis_title')}</h1>
        <p className="text-gray-600 dark:text-gray-400 font-medium">{t('analysis_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: AI Disease Detection */}
        <div className="flex flex-col gap-6">
          <div className="bg-white dark:bg-[#121c17] rounded-3xl p-8 border border-gray-200 dark:border-[#1d2b24] shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('ai_disease_title')}</h2>
            
            <div className="upload-scanner rounded-2xl p-10 flex flex-col items-center justify-center text-center bg-gray-50 dark:bg-[#0b1410] cursor-pointer group" onClick={triggerUpload}>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/png, image/jpeg, image/jpg" 
                className="hidden" 
              />
              {selectedImage ? (
                <div className="relative w-48 h-48 mb-6 rounded-2xl overflow-hidden border-4 border-green-500/30">
                   <img src={selectedImage} alt="Crop" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Camera className="h-8 w-8 text-green-600 dark:text-green-500" />
                </div>
              )}
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('upload_crop_image')}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{t('upload_supports')}</p>
              
              <button 
                onClick={(e) => { e.stopPropagation(); triggerUpload(); }}
                disabled={analyzing}
                className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2"
              >
                {analyzing ? (
                  <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Upload className="h-5 w-5" /></motion.div> {t('analyzing_btn')}</>
                ) : (
                  <><Upload className="h-5 w-5" /> {t('select_image')}</>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-[#121c17] rounded-3xl p-8 border border-red-200 dark:border-red-900/30 shadow-lg relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-2xl">
                    <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">{t('analysis_result')}</h2>
                    <p className="text-red-600 dark:text-red-400 font-bold">{result.confidence} {t('confidence_score')}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-[#0b1410] p-4 rounded-2xl border border-gray-100 dark:border-[#1d2b24]">
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{t('detected_crop')}</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{result.crop}</p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl border border-red-100 dark:border-red-900/20">
                    <p className="text-sm text-red-400 font-medium mb-1">{t('detected_disease')}</p>
                    <p className="text-xl font-black text-red-600 dark:text-red-400">{result.disease}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/10 p-5 rounded-2xl border border-green-100 dark:border-green-900/20">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck className="h-5 w-5 text-green-600" />
                      <p className="text-sm text-green-600 font-bold">{t('recommended_cure')}</p>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 font-medium">{result.cure}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Crop Database */}
        <div className="bg-white dark:bg-[#121c17] rounded-3xl p-6 md:p-8 border border-gray-200 dark:border-[#1d2b24] shadow-sm max-h-[85vh] overflow-y-auto custom-scrollbar">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 sticky top-0 bg-white dark:bg-[#121c17] py-2 z-10">{t('crop_database')}</h2>
          
          <div className="space-y-4">
            {Object.entries(cropsData).map(([key, crop]) => {
              const isOpen = activeCropInfo === key;
              return (
                <div key={key} className={`accordion-item border border-gray-200 dark:border-[#1d2b24] rounded-2xl overflow-hidden ${isOpen ? 'accordion-item-open' : 'bg-white dark:bg-[#121c17] hover:border-green-500/50'}`}>
                  
                  {/* Accordion Header */}
                  <button 
                    onClick={() => setActiveCropInfo(isOpen ? null : key)}
                    className="w-full p-5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <Leaf className="h-6 w-6 text-green-600 dark:text-green-500" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{crop.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{crop.region}</p>
                      </div>
                    </div>
                    <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-5 border-t border-gray-200 dark:border-[#1d2b24] pt-4"
                      >
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div>
                            <p className="text-xs text-gray-500 font-bold flex items-center gap-1 mb-1"><ThermometerSun className="h-3 w-3" /> {t('soil')}</p>
                            <p className="text-sm text-gray-900 dark:text-white font-medium">{crop.soilType}</p>
                          </div>
                          <div>
                            <p className="text-xs text-blue-500 font-bold flex items-center gap-1 mb-1"><Droplets className="h-3 w-3" /> {t('water')}</p>
                            <p className="text-sm text-gray-900 dark:text-white font-medium">{crop.waterReq}</p>
                          </div>
                          <div>
                            <p className="text-xs text-green-500 font-bold flex items-center gap-1 mb-1"><Leaf className="h-3 w-3" /> {t('growth')}</p>
                            <p className="text-sm text-gray-900 dark:text-white font-medium">{crop.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-purple-500 font-bold flex items-center gap-1 mb-1"><Upload className="h-3 w-3" /> {t('yield')}</p>
                            <p className="text-sm text-gray-900 dark:text-white font-medium">{crop.yield}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-xs text-gray-500 font-bold mb-2">{t('recommended_fert')}</p>
                          <div className="flex flex-wrap gap-2">
                            {crop.recommendedFertilizers.map((fert, i) => (
                              <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-lg border border-green-200 dark:border-green-800/50">
                                {fert}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 font-bold mb-2">{t('common_diseases')}</p>
                          <div className="flex flex-wrap gap-2">
                            {crop.diseases.map((dis, i) => (
                              <span key={i} className="px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-lg border border-red-100 dark:border-red-900/30">
                                {dis.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default CropAnalysis;
