import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useThemeLanguage, useTranslation } from '../../context/ThemeLanguageContext';
import { useNotifications } from '../../context/NotificationContext';
import { useCart } from '../../context/CartContext';
import { Leaf, Bell, User, LayoutDashboard, Heart, Settings, LogOut, ShoppingBag, Globe, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CartDrawer from '../UI/CartDrawer';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { language, changeLanguage } = useThemeLanguage();
  const { t } = useTranslation();
  const { notifications, unreadCount, markAllRead } = useNotifications();
  const { cartItemCount, setIsCartOpen } = useCart();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: t('nav_home'), path: '/' },
    { name: t('nav_marketplace'), path: '/marketplace' },
    { name: t('nav_analysis'), path: '/crop-analysis' },
    { name: t('nav_weather'), path: '/weather' },
    { name: t('nav_community'), path: '/community' },
  ];

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
    navigate('/login');
  };

  const handleAuthClick = (e, path) => {
    if (user) {
      e.preventDefault();
      setShowAuthModal(true);
    }
  };

  const LANGUAGES = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
    { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ்', flag: '🇮🇳' },
    { code: 'kn', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'ml', label: 'മലയാളം', flag: '🇮🇳' }
  ];

  const activeLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <nav className="sticky top-0 z-50 navbar-glass">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="bg-green-600 p-1.5 rounded-xl group-hover:scale-105 transition-transform">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="font-extrabold text-xl text-gray-900 dark:text-white tracking-tight">Rythu Mitra AI</span>
          </Link>

          {/* Center Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${isActive
                      ? 'bg-green-600/10 text-green-700 dark:bg-green-500/20 dark:text-green-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-50 dark:hover:bg-[#121c17]'
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">

            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <button 
                onClick={() => { setIsLangOpen(!isLangOpen); setIsNotifOpen(false); setIsProfileOpen(false); }}
                className="flex items-center gap-2 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-[#121c17] transition-colors"
              >
                <Globe className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{activeLang.flag} {activeLang.code.toUpperCase()}</span>
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#121c17] rounded-2xl shadow-xl border border-gray-200 dark:border-[#1d2b24] overflow-hidden z-50 p-2"
                  >
                    {LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => { changeLanguage(lang.code); setIsLangOpen(false); }}
                        className={`w-full flex items-center gap-3 p-3 text-sm font-bold rounded-xl transition-colors ${
                          language === lang.code 
                            ? 'bg-green-50 dark:bg-[#1d2b24] text-green-600' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1a2820]'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span> {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Messages Icon */}
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))} className="p-2 relative rounded-full hover:bg-gray-100 dark:hover:bg-[#121c17] text-gray-600 dark:text-gray-300 transition-colors">
              <MessageCircle className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button onClick={() => { setIsNotifOpen(!isNotifOpen); markAllRead(); setIsProfileOpen(false); }} className="p-2 relative rounded-full hover:bg-gray-100 dark:hover:bg-[#121c17] text-gray-600 dark:text-gray-300 transition-colors">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0b1410]"></span>
                )}
              </button>

              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#121c17] rounded-2xl shadow-xl border border-gray-200 dark:border-[#1d2b24] overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-gray-100 dark:border-[#1d2b24] font-bold text-gray-900 dark:text-white">Notifications</div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-gray-500 text-sm">No new notifications</div>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-4 border-b border-gray-50 dark:border-[#1d2b24]/50 ${!n.read ? 'bg-green-50/50 dark:bg-green-900/10' : ''}`}>
                            <p className="text-sm text-gray-800 dark:text-gray-200">{n.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{new Date(n.time).toLocaleTimeString()}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Icon */}
            <button onClick={() => setIsCartOpen(true)} className="p-2 relative rounded-full hover:bg-gray-100 dark:hover:bg-[#121c17] text-gray-600 dark:text-gray-300 transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white dark:border-[#0b1410]">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Auth Buttons - Always Visible per prompt */}
            <Link onClick={(e) => handleAuthClick(e, '/login')} to="/login" className="hidden sm:block text-gray-800 dark:text-gray-200 text-sm font-bold hover:text-green-600">{t('nav_login')}</Link>
            <Link onClick={(e) => handleAuthClick(e, '/register')} to="/register" className="hidden sm:block bg-green-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-green-700 shadow-sm transition-transform hover:scale-105">{t('nav_register')}</Link>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1d2b24] border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:border-green-500 transition-colors ml-2"
              >
                <User className="h-5 w-5" />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#121c17] rounded-2xl shadow-xl border border-gray-200 dark:border-[#1d2b24] overflow-hidden z-50 p-2"
                  >
                    {user ? (
                      <>
                        <div className="p-4 border-b border-gray-100 dark:border-[#1d2b24] mb-2">
                          <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                          <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                        </div>
                        <Link onClick={() => setIsProfileOpen(false)} to={user.role === 'admin' ? '/admin-dashboard' : user.role === 'seller' ? '/seller-dashboard' : '/dashboard'} className="flex items-center gap-3 p-3 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-[#1d2b24] rounded-xl transition-colors">
                          <LayoutDashboard className="h-4 w-4" /> {t('nav_dashboard')}
                        </Link>
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors">
                          <LogOut className="h-4 w-4" /> {t('nav_logout')}
                        </button>
                      </>
                    ) : (
                      <div className="p-4 text-center">
                        <p className="text-sm text-gray-500 mb-4">Please login to access your profile.</p>
                        <Link to="/login" className="block w-full bg-green-600 text-white py-2 rounded-xl font-bold text-sm hover:bg-green-700">Go to Login</Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
      
      <CartDrawer />

      {/* Auth Modal when clicking login/register while logged in */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowAuthModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-sm bg-white dark:bg-[#121c17] rounded-3xl p-6 border border-gray-200 dark:border-[#1d2b24] shadow-2xl text-center"
            >
              <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                <User className="h-8 w-8 text-green-600 dark:text-green-500" />
              </div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">You are already logged in!</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                You are currently logged in as <span className="font-bold text-gray-900 dark:text-white">{user?.name}</span>. Would you like to continue or switch accounts?
              </p>
              
              <div className="space-y-3">
                <button onClick={() => setShowAuthModal(false)} className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-colors">
                  Continue Current Session
                </button>
                <button 
                  onClick={() => { setShowAuthModal(false); handleLogout(); }} 
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 dark:bg-[#1d2b24] dark:hover:bg-[#2a3f35] text-gray-900 dark:text-white rounded-xl font-bold transition-colors"
                >
                  Switch Account
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
