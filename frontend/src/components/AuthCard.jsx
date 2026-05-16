import React from 'react';
import { BrainCircuit, Sparkles } from 'lucide-react';

const AuthCard = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-[#060810] flex items-center justify-center relative overflow-hidden font-sans py-12">
      
      {/* ─── Animated Background Orbs ─── */}
      <div 
        className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] rounded-full blur-[140px] pointer-events-none animate-orb"
        style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-[-20%] right-[-15%] w-[50%] h-[50%] rounded-full blur-[140px] pointer-events-none animate-orb"
        style={{ 
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          animationDelay: '-5s'
        }}
      />
      <div 
        className="absolute top-[40%] right-[10%] w-[25%] h-[25%] rounded-full blur-[100px] pointer-events-none animate-orb"
        style={{ 
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.10) 0%, transparent 70%)',
          animationDelay: '-10s'
        }}
      />

      {/* ─── Grid Pattern ─── */}
      <div className="absolute inset-0 auth-grid-bg pointer-events-none" />
      
      {/* ─── Noise Texture ─── */}
      <div className="absolute inset-0 auth-noise pointer-events-none" />

      {/* ─── Decorative Ring (subtle) ─── */}
      <div className="absolute top-[15%] left-[8%] w-40 h-40 border border-white/[0.03] rounded-full animate-spin-slow pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-64 h-64 border border-white/[0.02] rounded-full animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse' }} />

      {/* ─── Content ─── */}
      <div className="w-full max-w-[440px] z-10 px-6 fade-in">

        {/* ─── Logo & Title ─── */}
        <div className="text-center mb-8 slide-up">
          <div className="relative inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-[#111827]/90 to-[#0d1117]/90 border border-white/[0.06] mb-5 group">
            {/* Glow behind icon */}
            <div className="absolute inset-0 rounded-2xl bg-blue-500/10 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
            <BrainCircuit size={34} className="text-blue-400 relative z-10" />
            <Sparkles size={14} className="absolute -top-1 -right-1 text-cyan-400 animate-pulse" />
          </div>
          
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
            {title || (
              <>AgentFlow <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">AI</span></>
            )}
          </h1>
          {subtitle && (
            <p className="text-slate-400/80 text-sm leading-relaxed max-w-xs mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* ─── Card ─── */}
        <div 
          className="glass-card gradient-border slide-up" 
          style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
        >
          {children}
        </div>

        {/* ─── Footer ─── */}
        <div className="text-center mt-6 slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          <p className="text-[11px] text-slate-600">
            Secured by end-to-end encryption · v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthCard;
