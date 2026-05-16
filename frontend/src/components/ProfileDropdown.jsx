import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 focus:outline-none"
      >
        <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium hover:ring-2 hover:ring-primary-500 hover:ring-offset-2 hover:ring-offset-dark-900 transition-all overflow-hidden">
          {currentUser?.photoURL ? (
            <img src={currentUser.photoURL} alt="Avatar" className="h-full w-full object-cover" />
          ) : (
            <span className="text-sm font-bold">{currentUser?.displayName?.charAt(0) || currentUser?.email?.charAt(0) || 'U'}</span>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-dark-800 rounded-md shadow-lg border border-dark-700 py-1 z-50 fade-in">
          <div className="px-4 py-2 border-b border-dark-700 mb-1">
            <p className="text-sm text-white font-medium truncate">{currentUser?.displayName || 'User'}</p>
            <p className="text-xs text-slate-400 truncate">{currentUser?.email}</p>
          </div>
          
          <button 
            onClick={() => { setIsOpen(false); navigate('/profile'); }}
            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-dark-700 flex items-center transition-colors"
          >
            <User size={16} className="mr-2" />
            Your Profile
          </button>
          
          <button 
            onClick={() => { setIsOpen(false); navigate('/account-settings'); }}
            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-dark-700 flex items-center transition-colors"
          >
            <Settings size={16} className="mr-2" />
            Account Settings
          </button>
          
          <div className="border-t border-dark-700 mt-1 pt-1">
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-dark-700 flex items-center transition-colors"
            >
              <LogOut size={16} className="mr-2" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
