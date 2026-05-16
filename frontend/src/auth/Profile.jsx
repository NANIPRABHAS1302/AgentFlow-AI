import React, { useState } from 'react';
import { Camera, Mail, User, Shield, Key } from 'lucide-react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@agentflow.ai',
    role: 'Administrator'
  });

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Your Profile</h2>
        <p className="text-slate-400 text-sm mt-1">Manage your public information and avatar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 flex flex-col items-center">
            <div className="relative group cursor-pointer mb-4">
              <div className="h-24 w-24 rounded-full bg-primary-600/20 flex items-center justify-center border-2 border-dark-700 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" alt="Avatar" className="h-full w-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={24} className="text-white" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
            <p className="text-sm text-slate-400 mb-4">{profile.role}</p>
            <span className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-medium rounded-full border border-green-500/20">
              Active Session
            </span>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-100">Personal Information</h3>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="text-sm text-primary-500 hover:text-primary-400 transition-colors"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    disabled={!isEditing}
                    className="block w-full pl-10 pr-3 py-2 bg-dark-900 border border-dark-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary-500 disabled:opacity-75 disabled:bg-dark-800 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-500" />
                  </div>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    disabled={!isEditing}
                    className="block w-full pl-10 pr-3 py-2 bg-dark-900 border border-dark-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary-500 disabled:opacity-75 disabled:bg-dark-800 transition-colors"
                  />
                </div>
              </div>
              
              {isEditing && (
                <div className="pt-4 flex justify-end">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm shadow-lg shadow-primary-500/20"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
