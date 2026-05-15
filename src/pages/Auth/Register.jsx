import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Leaf, Eye, EyeOff, User, Phone, MapPin, Mail, Lock, Tractor, ShoppingBag, Apple } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', location: '', email: '', password: '', role: 'farmer' });
  const [showPassword, setShowPassword] = useState(false);
  const { register, user } = useAuth();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      register(formData); 
      navigate('/');
    } catch (error) {
      addNotification(error.message, 'error');
    }
  };

  const ROLES = [
    { id: 'farmer', label: 'Farmer', icon: Tractor, desc: 'Buy inputs, rent machines, use AI tools' },
    { id: 'seller', label: 'Seller', icon: ShoppingBag, desc: 'Sell seeds, fertilizers, and equipment' },
    { id: 'buyer', label: 'Buyer', icon: Apple, desc: 'Purchase wholesale agriculture produce' }
  ];

  const activeRole = ROLES.find(r => r.id === formData.role);

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-[#09100d] overflow-hidden">
      {/* Dynamic Background based on role */}
      <div className="absolute inset-0 z-0 opacity-40 transition-colors duration-700">
        <div className={`absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full blur-[120px] ${
          formData.role === 'farmer' ? 'bg-green-900/30' : 
          formData.role === 'seller' ? 'bg-blue-900/30' : 'bg-orange-900/30'
        }`} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-[#121c17]/80 backdrop-blur-xl p-8 rounded-[2rem] border border-[#1d2b24] shadow-2xl relative z-10 my-8"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-500 p-3 rounded-2xl mb-4 shadow-lg shadow-green-500/20">
            <Leaf className="h-8 w-8 text-[#09100d]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-1">Join Rythu Mitra AI</h2>
          <p className="text-gray-400 font-medium text-sm">India's #1 Smart Agriculture Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Role Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">I AM A...</label>
            <div className="grid grid-cols-3 gap-3">
              {ROLES.map((role) => {
                const Icon = role.icon;
                const isSelected = formData.role === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: role.id })}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 ${
                      isSelected 
                        ? (role.id === 'farmer' ? 'border-green-500 bg-green-900/20' : role.id === 'seller' ? 'border-blue-500 bg-blue-900/20' : 'border-orange-500 bg-orange-900/20')
                        : 'border-[#2a3f35] bg-[#0b1410] hover:bg-[#1a2820]'
                    }`}
                  >
                    <div className={`p-2 rounded-xl mb-2 ${
                      isSelected
                        ? (role.id === 'farmer' ? 'bg-green-500 text-[#09100d]' : role.id === 'seller' ? 'bg-blue-500 text-white' : 'bg-orange-500 text-white')
                        : 'bg-[#1d2b24] text-gray-400'
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <motion.p 
                key={formData.role}
                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                className="text-center text-xs text-gray-400 font-medium h-4"
              >
                {activeRole?.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Input Fields */}
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="text" required placeholder="Full Name"
                className="w-full bg-[#0b1410] border border-[#2a3f35] text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="tel" required placeholder="Phone Number"
                className="w-full bg-[#0b1410] border border-[#2a3f35] text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="text" required placeholder="Village / Location"
                className="w-full bg-[#0b1410] border border-[#2a3f35] text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="email" placeholder="Email (Optional)"
                className="w-full bg-[#0b1410] border border-[#2a3f35] text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type={showPassword ? "text" : "password"} required placeholder="Password"
                className="w-full bg-[#0b1410] border border-[#2a3f35] text-white pl-12 pr-12 py-3.5 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full text-white font-extrabold py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 ${
              formData.role === 'farmer' ? 'bg-green-500 hover:bg-green-400 shadow-green-500/20 text-[#09100d]' : 
              formData.role === 'seller' ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20' : 
              'bg-orange-600 hover:bg-orange-500 shadow-orange-600/20'
            }`}
          >
            Join as {activeRole?.label}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 font-medium text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:text-green-400 font-bold transition-colors underline decoration-green-500/30 underline-offset-4">
            Login here
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
