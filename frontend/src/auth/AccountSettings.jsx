import React from 'react';
import { Bell, Lock, Shield, CreditCard, Smartphone } from 'lucide-react';

const AccountSettings = () => {
  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Account Settings</h2>
        <p className="text-slate-400 text-sm mt-1">Manage your account security, notifications, and billing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full flex items-center px-4 py-3 bg-primary-600/10 text-primary-500 border-l-2 border-primary-500 text-sm font-medium">
            <Lock size={18} className="mr-3" /> Security & Password
          </button>
          <button className="w-full flex items-center px-4 py-3 text-slate-400 hover:bg-dark-800 hover:text-slate-200 text-sm font-medium transition-colors">
            <Bell size={18} className="mr-3" /> Notifications
          </button>
          <button className="w-full flex items-center px-4 py-3 text-slate-400 hover:bg-dark-800 hover:text-slate-200 text-sm font-medium transition-colors">
            <Smartphone size={18} className="mr-3" /> Two-Factor Auth
          </button>
          <button className="w-full flex items-center px-4 py-3 text-slate-400 hover:bg-dark-800 hover:text-slate-200 text-sm font-medium transition-colors">
            <CreditCard size={18} className="mr-3" /> Billing & Plan
          </button>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Current Password</label>
                <input 
                  type="password" 
                  className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">New Password</label>
                <input 
                  type="password" 
                  className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Confirm New Password</label>
                <input 
                  type="password" 
                  className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-primary-500"
                />
              </div>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors text-sm glow-blue mt-2">
                Update Password
              </button>
            </div>
          </div>
          
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6 border-red-500/20">
            <h3 className="text-lg font-semibold text-red-400 mb-2">Danger Zone</h3>
            <p className="text-sm text-slate-400 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors text-sm">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
