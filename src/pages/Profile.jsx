import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Globe, Camera } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    village: user?.village || '',
    language: user?.language || 'English',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-[80vh]">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">My Profile</h1>
      
      <div className="glass-panel rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="h-32 bg-gradient-to-r from-green-500 to-green-700"></div>
        <div className="px-8 pb-8 relative">
          <div className="relative -mt-16 mb-4 w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 bg-gray-200 overflow-hidden shadow-lg flex items-center justify-center">
            {user?.photoUrl ? (
              <img src={user.photoUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="h-16 w-16 text-gray-400" />
            )}
            <button className="absolute bottom-0 w-full bg-black/50 text-white py-1 flex items-center justify-center gap-1 text-xs hover:bg-black/70 transition-colors">
              <Camera className="h-3 w-3" /> Edit
            </button>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{user?.name || 'User'}</h2>
              <span className="inline-block mt-1 px-3 py-1 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 rounded-full text-xs font-bold uppercase tracking-wider">
                {user?.role || 'Farmer'}
              </span>
            </div>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-colors">
                Edit Profile
              </button>
            )}
          </div>

          <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8">
            {isEditing ? (
              <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 px-4 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 px-4 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Village/Location</label>
                  <input type="text" value={formData.village} onChange={(e) => setFormData({...formData, village: e.target.value})} className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 px-4 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Language</label>
                  <select value={formData.language} onChange={(e) => setFormData({...formData, language: e.target.value})} className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 px-4 py-2">
                    <option>English</option><option>Telugu</option><option>Hindi</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700">Save</button>
                  <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl font-bold hover:bg-gray-300">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <div className="bg-gray-100 dark:bg-slate-800 p-3 rounded-xl"><Phone className="h-5 w-5 text-blue-500" /></div>
                  <div><p className="text-sm text-gray-500 dark:text-gray-400">Phone</p><p className="font-semibold">{user?.phone || 'Not provided'}</p></div>
                </div>
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <div className="bg-gray-100 dark:bg-slate-800 p-3 rounded-xl"><MapPin className="h-5 w-5 text-red-500" /></div>
                  <div><p className="text-sm text-gray-500 dark:text-gray-400">Location</p><p className="font-semibold">{user?.village || 'Not provided'}</p></div>
                </div>
                <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <div className="bg-gray-100 dark:bg-slate-800 p-3 rounded-xl"><Globe className="h-5 w-5 text-green-500" /></div>
                  <div><p className="text-sm text-gray-500 dark:text-gray-400">Language</p><p className="font-semibold">{user?.language || 'English'}</p></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
