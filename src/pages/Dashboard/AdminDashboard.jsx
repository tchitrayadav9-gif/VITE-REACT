import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Activity, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-lg"><Users className="text-purple-600" /></div>
          <div>
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="font-bold text-gray-800 dark:text-white">1,204</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-lg"><Activity className="text-blue-600" /></div>
          <div>
            <p className="text-sm text-gray-500">AI Analyses Today</p>
            <p className="font-bold text-gray-800 dark:text-white">342</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-lg"><AlertCircle className="text-red-600" /></div>
          <div>
            <p className="text-sm text-gray-500">System Alerts</p>
            <p className="font-bold text-gray-800 dark:text-white">0 Critical</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Platform Activity</h2>
        <p className="text-gray-500">System running smoothly.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
