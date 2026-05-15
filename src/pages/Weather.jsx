import React from 'react';
import { CloudRain } from 'lucide-react';

const Weather = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Weather Forecast</h1>
      
      <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 bg-blue-50 dark:bg-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Hyderabad, TS</h2>
          <p className="text-gray-600 dark:text-gray-400 text-xl mb-4">Moderate Rain</p>
          <p className="text-sm text-gray-500">Humidity: 85% | Wind: 12 km/h</p>
        </div>
        
        <div className="flex items-center gap-4">
          <CloudRain className="h-24 w-24 text-blue-500" />
          <span className="text-6xl font-bold text-gray-800 dark:text-white">26°C</span>
        </div>
      </div>

      <div className="mt-8 glass-panel p-6 rounded-2xl">
        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4">AI Farming Recommendations</h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
          <li>High chance of rain today. Do not spray fertilizers or pesticides.</li>
          <li>Monitor crops for fungal infections due to high humidity.</li>
          <li>Ensure proper field drainage.</li>
        </ul>
      </div>
    </div>
  );
};

export default Weather;
