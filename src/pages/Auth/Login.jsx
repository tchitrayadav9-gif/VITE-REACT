import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Leaf, Eye, EyeOff, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import '../../styles/Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { login, user } = useAuth();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login({ phone: formData.phone, password: formData.password });
      navigate('/');
    } catch (error) {
      addNotification(error.message, 'error');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-[#09100d]">
      {/* Background with abstract green glowing spheres */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-green-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-green-800/20 blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="auth-glass-panel w-full max-w-md p-8 sm:p-10 rounded-[2rem]"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-600 mb-6 shadow-lg shadow-green-600/30">
            <Leaf className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-400 font-medium">Rythu Mitra AI - Smart Farming Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-[#0b1410] border border-[#1d2b24] text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-[#0b1410] border border-[#1d2b24] text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors pr-12"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-bold text-green-500 hover:text-green-400 transition-colors">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-500 text-white font-extrabold py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
          >
            <Lock size={18} /> Secure Login
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 font-medium">
          New to Rythu Mitra?{' '}
          <Link to="/register" className="text-green-500 hover:text-green-400 font-bold transition-colors">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
