import React, { useState } from 'react';
import { Search, Filter, Star, ShoppingCart, Heart, ChevronDown, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useCart } from '../context/CartContext';
import { useTranslation } from '../context/ThemeLanguageContext';
import { marketplaceData, CATEGORIES } from '../data/marketplaceData';
import '../styles/Marketplace.css';

const Marketplace = () => {
  const { user } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = marketplaceData.filter(p => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Marketplace</h1>
        <p className="text-gray-600 dark:text-gray-400 font-medium">Find the best agriculture products from verified sellers</p>
      </div>

      {/* Top Bar: Search & Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder={t('search_placeholder')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 dark:border-[#1d2b24] bg-white dark:bg-[#121c17] text-gray-900 dark:text-white focus:outline-none focus:border-green-500 transition-colors shadow-sm"
          />
        </div>
        <div className="flex gap-4">
          <button className="flex items-center justify-between gap-4 px-6 py-3.5 bg-white dark:bg-[#121c17] border border-gray-200 dark:border-[#1d2b24] rounded-2xl text-gray-700 dark:text-gray-200 font-bold hover:border-green-500 transition-colors w-full md:w-56">
            <span>{t('filter_popular')}</span>
            <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 hide-scrollbar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all border flex items-center gap-2 ${
              activeCategory === cat 
                ? 'bg-green-600 text-white border-green-600 shadow-md' 
                : 'bg-white dark:bg-[#121c17] text-gray-700 dark:text-gray-300 border-gray-200 dark:border-[#1d2b24] hover:border-green-500/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-6">
        {filteredProducts.length} {t('products_found')}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={product.id} 
            className="product-card bg-white dark:bg-[#121c17] rounded-3xl overflow-hidden border border-gray-200 dark:border-[#1d2b24] flex flex-col group transition-all duration-300"
          >
            {/* Image Box */}
            <div className="relative h-56 bg-gray-100 dark:bg-[#0b1410] overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-4 left-4 bg-red-600 text-white px-2.5 py-1 rounded-lg text-xs font-black shadow-lg discount-badge">
                  {product.discount}% OFF
                </div>
              )}
              
              {/* Wishlist Heart */}
              <button onClick={() => toggleWishlist(product)} className={`absolute top-4 right-4 p-2 backdrop-blur-md rounded-full transition-colors ${wishlist.some(w => w.id === product.id) ? 'bg-red-500 text-white' : 'bg-black/40 text-white hover:bg-red-500'}`}>
                <Heart className={`h-4 w-4 ${wishlist.some(w => w.id === product.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
            
            {/* Details Box */}
            <div className="p-5 flex-grow flex flex-col">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">{product.sellerName}</p>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-green-500 transition-colors">{product.name}</h3>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-green-600 dark:text-green-400 font-bold text-sm bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-md">
                  ★ {product.rating}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">({product.reviews})</span>
              </div>

              <div className="mt-auto flex items-end justify-between">
                <div>
                  <span className="font-black text-2xl text-gray-900 dark:text-white">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through ml-2 font-medium">₹{product.originalPrice}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingCart className="h-4 w-4" /> {t('add_to_cart_btn') || 'Add'}
                </button>
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-chat', { detail: { sellerName: product.sellerName } }))}
                  className="p-3 bg-white dark:bg-[#121c17] border border-gray-200 dark:border-[#1d2b24] hover:bg-green-50 dark:hover:bg-[#1a2820] rounded-xl text-gray-500 hover:text-green-600 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Marketplace;
