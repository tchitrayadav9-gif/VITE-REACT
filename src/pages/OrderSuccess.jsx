import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Truck, Home, ChevronRight, MessageSquare } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useTranslation } from '../context/ThemeLanguageContext';
import '../styles/Tracking.css';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');
  const { getOrderById } = useOrder();
  const { t } = useTranslation();
  
  const order = getOrderById(orderId);

  // Expected delivery 2 days from now (shipping after 2 days)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 2);

  return (
    <div className="max-w-[800px] mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center">
      
      <motion.div 
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}
        className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-8 shadow-xl shadow-green-500/40"
      >
        <CheckCircle className="h-12 w-12" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center w-full">
        <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">Order Successful!</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg mb-8">Thank you for shopping on Rythu Mitra AI.</p>

        <div className="bg-white dark:bg-[#121c17] rounded-[2rem] p-8 shadow-sm border border-gray-200 dark:border-[#1d2b24] w-full max-w-2xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-6 border-b border-gray-100 dark:border-[#1d2b24]">
            <div className="text-left w-full md:w-auto">
              <p className="text-sm text-gray-500">Order ID</p>
              <p className="font-extrabold text-gray-900 dark:text-white font-mono">{orderId}</p>
            </div>
            <div className="text-left md:text-right w-full md:w-auto">
              <p className="text-sm text-gray-500">Amount Paid</p>
              <p className="font-extrabold text-green-600 text-xl">₹{order?.total || '0'}</p>
            </div>
          </div>

          <div className="pt-6 text-left border-t border-gray-100 dark:border-[#1d2b24] mt-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">{t('order_expected_delivery')}</h3>
            <p className="text-green-600 dark:text-green-400 font-black text-xl">
              {deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-sm text-gray-500 mt-1">Shipping after 2 days.</p>
          </div>
        </div>

        {/* Tracking UI Preview */}
        <div className="bg-white dark:bg-[#121c17] rounded-3xl p-6 md:p-10 border border-gray-200 dark:border-[#1d2b24] shadow-sm mb-10 w-full max-w-3xl mx-auto relative overflow-hidden">
          <h3 className="text-left font-bold text-lg mb-8 text-gray-900 dark:text-white">Order Status</h3>
          
          <div className="relative">
            <div className="progress-line" />
            <div className="progress-line-fill" style={{ width: '25%' }} />
            
            <div className="relative z-10 flex justify-between">
              {[
                { label: 'Ordered', icon: CheckCircle, active: true },
                { label: 'Packed', icon: Package, active: false },
                { label: 'Shipped', icon: Truck, active: false },
                { label: 'Delivered', icon: Home, active: false }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${step.active ? 'bg-green-600 text-white shadow-lg shadow-green-600/30' : 'bg-gray-100 dark:bg-[#1d2b24] text-gray-400'}`}>
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className={`text-xs md:text-sm font-bold ${step.active ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{step.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated Seller Interaction */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-8 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-4 flex gap-4 text-left items-start">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 mt-1">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm">Seller Notification</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">The seller has acknowledged your order and is currently packing your items. You will receive an SMS when it ships.</p>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/marketplace" className="px-8 py-4 rounded-xl font-bold bg-gray-100 dark:bg-[#1d2b24] text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            Continue Shopping
          </Link>
          <button className="px-8 py-4 rounded-xl font-bold bg-green-600 text-white hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20">
            View Order Details
          </button>
        </div>
      </motion.div>

    </div>
  );
};

export default OrderSuccess;
