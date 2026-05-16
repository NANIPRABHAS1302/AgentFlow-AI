import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, User, Wrench, Eye, EyeOff, Info } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import SocialLoginButtons from '../components/SocialLoginButtons';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { currentUser, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('creator');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDemoHint, setShowDemoHint] = useState(true);

  // Auto-redirect if already logged in
  useEffect(() => {
    if (currentUser) navigate('/dashboard', { replace: true });
  }, [currentUser, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');
    
    try {
      await login(email, password, role);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError('Failed to log in. Please check your credentials.');
      console.error(err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('anvil_judge@example.com');
    setPassword('anvil2026');
    setRole('creator');
  };

  if (currentUser) return null;

  return (
    <AuthCard subtitle="Sign in to your autonomous operations dashboard">

      {/* ─── Demo Credentials Banner ─── */}
      {showDemoHint && (
        <div className="demo-badge mb-5 relative slide-up">
          <button
            onClick={() => setShowDemoHint(false)}
            className="absolute top-2 right-2 text-slate-500 hover:text-slate-300 transition-colors p-1"
            aria-label="Dismiss"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 mt-0.5">
              <Info size={14} className="text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-emerald-400/90 mb-1">Quick Demo Access</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Use any email & password to login, or try the{' '}
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="text-cyan-400 hover:text-cyan-300 font-medium underline underline-offset-2 decoration-cyan-400/30 transition-colors"
                >
                  judge credentials
                </button>
                {' '}for full creator access.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ─── Error Alert ─── */}
      {error && (
        <div className="mb-4 bg-red-500/8 border border-red-500/15 text-red-400 p-3 rounded-xl flex items-center text-sm fade-in">
          <AlertCircle size={16} className="mr-2.5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* ─── Role Toggle ─── */}
      <div className="mb-5">
        <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em] mb-2.5">
          Login as
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setRole('user')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
              role === 'user' ? 'role-toggle-active' : 'role-toggle-inactive'
            }`}
          >
            <User size={15} /> User
          </button>
          <button
            type="button"
            onClick={() => setRole('creator')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
              role === 'creator' ? 'role-toggle-active' : 'role-toggle-inactive'
            }`}
          >
            <Wrench size={15} /> Creator
          </button>
        </div>
        <p className="text-[11px] text-slate-500/70 mt-2 leading-relaxed">
          {role === 'creator'
            ? 'Full access — configure agents, API keys, and deploy workflows.'
            : 'Run workflows, view traces, and read reports.'}
        </p>
      </div>

      {/* ─── Login Form ─── */}
      <form onSubmit={handleLogin} className="space-y-4">

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Email Address</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors duration-200" />
            </div>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-dark block w-full pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="admin@agentflow.ai"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300">Password</label>
            <Link 
              to="/forgot-password" 
              className="text-xs text-blue-400/70 hover:text-blue-400 transition-colors duration-200"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Lock size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors duration-200" />
            </div>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-dark block w-full pl-11 pr-12 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center pt-1">
          <div className="relative">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="peer sr-only"
            />
            <label
              htmlFor="remember-me"
              className="flex h-5 w-5 items-center justify-center rounded-md border border-slate-700 bg-[#0a0c14] cursor-pointer transition-all peer-checked:bg-blue-600 peer-checked:border-blue-500 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30"
            >
              <svg 
                className="h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </label>
          </div>
          <label htmlFor="remember-me" className="ml-2.5 block text-sm text-slate-400 cursor-pointer select-none">
            Remember me for 30 days
          </label>
        </div>

        {/* Submit Button */}
        <button
          id="login-submit"
          type="submit"
          disabled={isLoggingIn}
          className={`btn-primary w-full mt-1 flex items-center justify-center py-3 px-4 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 focus:ring-offset-[#060810] transition-all ${
            isLoggingIn ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isLoggingIn ? (
            <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Enter Dashboard
              <ArrowRight size={17} className="ml-2" />
            </>
          )}
        </button>
      </form>
      
      {/* ─── Social Login ─── */}
      <SocialLoginButtons />
      
      {/* ─── Footer Link ─── */}
      <div className="mt-6 text-center">
        <p className="text-sm text-slate-500">
          Don't have an account?{' '}
          <Link 
            to="/signup" 
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
          >
            Sign up
          </Link>
        </p>
      </div>
    </AuthCard>
  );
};

export default Login;
