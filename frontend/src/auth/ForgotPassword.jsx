import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import AuthCard from '../components/AuthCard';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
    }, 1000);
  };

  if (isSent) {
    return (
      <AuthCard title="Check your email" subtitle="We sent a password reset link to your email">
        <div className="text-center py-6 slide-up">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-5">
            <CheckCircle size={28} className="text-emerald-400" />
          </div>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            Didn't receive the email?{' '}
            <button className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Click to resend
            </button>
          </p>
          <Link to="/login" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to login
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Reset Password" subtitle="Enter your email to receive a reset link">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300">Email Address</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Mail size={17} className="text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-dark block w-full pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none"
              placeholder="admin@agentflow.ai"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`btn-primary w-full flex items-center justify-center py-3 px-4 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 focus:ring-offset-[#060810] transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? (
            <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (
            <>Send Reset Link<ArrowRight size={17} className="ml-2" /></>
          )}
        </button>
      </form>
      
      <div className="mt-6 text-center">
        <Link to="/login" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Back to login
        </Link>
      </div>
    </AuthCard>
  );
};

export default ForgotPassword;
