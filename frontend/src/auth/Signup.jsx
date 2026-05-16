import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import SocialLoginButtons from '../components/SocialLoginButtons';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const navigate = useNavigate();
  const { currentUser, signup } = useAuth();

  useEffect(() => {
    if (currentUser) navigate('/dashboard', { replace: true });
  }, [currentUser, navigate]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const getStrength = () => {
    if (!password) return { level: 0, text: '', color: '' };
    let s = 0;
    if (password.length >= 6) s++;
    if (password.length >= 10) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    if (s <= 1) return { level: 1, text: 'Weak', color: 'bg-red-500' };
    if (s <= 2) return { level: 2, text: 'Fair', color: 'bg-orange-500' };
    if (s <= 3) return { level: 3, text: 'Good', color: 'bg-yellow-500' };
    if (s <= 4) return { level: 4, text: 'Strong', color: 'bg-emerald-500' };
    return { level: 5, text: 'Excellent', color: 'bg-cyan-400' };
  };

  const strength = getStrength();
  const match = confirmPassword && password === confirmPassword;
  const mismatch = confirmPassword && password !== confirmPassword;

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) { setError("Passwords do not match"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setIsSigningUp(true);
    setError('');
    try {
      await signup(email, password, name);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to create an account.');
    } finally {
      setIsSigningUp(false);
    }
  };

  if (currentUser) return null;

  return (
    <AuthCard subtitle="Create an account to deploy AI workflows">
      {error && (
        <div className="mb-4 bg-red-500/8 border border-red-500/15 text-red-400 p-3 rounded-xl flex items-center text-sm fade-in">
          <AlertCircle size={16} className="mr-2.5 flex-shrink-0" />{error}
        </div>
      )}

      <form onSubmit={handleSignup} className="space-y-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Full Name</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <User size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input id="signup-name" type="text" value={name} onChange={(e) => setName(e.target.value)}
              className="input-dark block w-full pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="John Doe" required />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Email Address</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="input-dark block w-full pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="admin@agentflow.ai" required />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Password</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Lock size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input id="signup-password" type={showPassword ? 'text' : 'password'} value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-dark block w-full pl-11 pr-12 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="••••••••" required minLength={6} />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors" tabIndex={-1}>
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {password && (
            <div className="space-y-1.5 pt-1 fade-in">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength.level ? strength.color : 'bg-slate-800'}`} />
                ))}
              </div>
              <p className={`text-[11px] ${strength.level <= 2 ? 'text-orange-400' : 'text-emerald-400'}`}>{strength.text}</p>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Confirm Password</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Lock size={17} className={`transition-colors ${match ? 'text-emerald-400' : mismatch ? 'text-red-400' : 'text-slate-500 group-focus-within:text-blue-400'}`} />
            </div>
            <input id="signup-confirm" type={showConfirm ? 'text' : 'password'} value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`input-dark block w-full pl-11 pr-12 py-3 text-sm text-slate-200 focus:outline-none ${match ? '!border-emerald-500/40' : mismatch ? '!border-red-500/40' : ''}`}
              placeholder="••••••••" required />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors" tabIndex={-1}>
              {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {mismatch && <p className="text-[11px] text-red-400 fade-in">Passwords do not match</p>}
          {match && <p className="text-[11px] text-emerald-400 fade-in">Passwords match ✓</p>}
        </div>

        <button id="signup-submit" type="submit" disabled={isSigningUp}
          className={`btn-primary w-full mt-2 flex items-center justify-center py-3 px-4 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 focus:ring-offset-[#060810] transition-all ${isSigningUp ? 'opacity-70 cursor-not-allowed' : ''}`}>
          {isSigningUp ? (
            <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (<>Create Account<ArrowRight size={17} className="ml-2" /></>)}
        </button>
      </form>

      <SocialLoginButtons />

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Sign in</Link>
        </p>
      </div>
    </AuthCard>
  );
};

export default Signup;
