import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, ShoppingBag, CloudSun, Target, Award, Clock } from 'lucide-react';

const FarmerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Farmer Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 font-medium">Welcome back, {user?.name || 'Farmer'}. Here is your farm overview.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Active Orders", value: "3 Items", icon: ShoppingBag, color: "blue" },
          { title: "Crop Analyses", value: "12 Scans", icon: Target, color: "green" },
          { title: "Weather Alert", value: "Rain Expected", icon: CloudSun, color: "amber" },
          { title: "Yield Prediction", value: "+15% YoY", icon: Award, color: "purple" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#121c17] p-6 rounded-3xl border border-gray-200 dark:border-[#1d2b24] shadow-sm flex items-center gap-4 group hover:border-green-500/50 transition-colors">
            <div className={`p-4 bg-${stat.color}-100 dark:bg-${stat.color}-900/20 rounded-2xl group-hover:scale-110 transition-transform`}>
              <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400">{stat.title}</p>
              <p className="text-xl font-black text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Recent AI Reports */}
          <div className="bg-white dark:bg-[#121c17] rounded-3xl p-8 border border-gray-200 dark:border-[#1d2b24] shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recent AI Scans</h2>
            <div className="space-y-4">
              {[
                { crop: "Rice Field A", disease: "Blast Disease", date: "Today", status: "Critical" },
                { crop: "Tomato Farm", disease: "Healthy", date: "2 Days ago", status: "Good" }
              ].map((scan, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#0b1410] rounded-2xl border border-gray-100 dark:border-[#1d2b24]">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{scan.crop}</h3>
                    <p className="text-sm text-gray-500">{scan.disease} • {scan.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${scan.status === 'Critical' ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-green-100 text-green-600 dark:bg-green-900/30'}`}>
                    {scan.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          
          {/* Upcoming Activities */}
          <div className="bg-white dark:bg-[#121c17] rounded-3xl p-8 border border-gray-200 dark:border-[#1d2b24] shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Farming Calendar</h2>
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-[#1d2b24] before:to-transparent">
              {[
                { title: "Fertilizer Application", desc: "Apply NPK 19-19-19 to Rice", day: "Tomorrow" },
                { title: "Pesticide Spray", desc: "Neem oil for Tomatoes", day: "In 3 Days" }
              ].map((event, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-[#121c17] bg-green-100 dark:bg-green-900/50 text-green-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-gray-50 dark:bg-[#0b1410] border border-gray-100 dark:border-[#1d2b24]">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-gray-900 dark:text-white">{event.title}</div>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">{event.desc}</div>
                    <div className="text-[10px] font-bold text-green-600 uppercase tracking-wider">{event.day}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
