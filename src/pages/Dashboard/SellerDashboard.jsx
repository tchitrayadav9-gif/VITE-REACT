import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Package, IndianRupee, TrendingUp } from 'lucide-react';

const SellerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Seller Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-lg"><Package className="text-blue-600" /></div>
          <div>
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="font-bold text-gray-800 dark:text-white">14 Active</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-lg"><IndianRupee className="text-green-600" /></div>
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="font-bold text-gray-800 dark:text-white">₹ 45,000</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-amber-100 rounded-lg"><TrendingUp className="text-amber-600" /></div>
          <div>
            <p className="text-sm text-gray-500">Pending Orders</p>
            <p className="font-bold text-gray-800 dark:text-white">5 New</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Recent Orders</h2>
        <p className="text-gray-500">No recent orders to show.</p>
      </div>
    </div>
  );
};

export default SellerDashboard;
