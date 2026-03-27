import React, { useState } from 'react';
import { Zap, Sparkles, LogIn, ShieldCheck, ArrowRight, Mail, Lock, ChevronLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoggingIn(true);
    // Simulate Google account selection delay
    setTimeout(() => {
      onLogin();
      setIsLoggingIn(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggingIn(true);
      setTimeout(() => {
        onLogin();
        setIsLoggingIn(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-orange/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-orange/5 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass rounded-[40px] p-12 border border-white/10 relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-20 h-20 bg-brand-orange rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-orange/40 mb-8"
          >
            <Zap className="w-10 h-10 text-black" fill="currentColor" />
          </motion.div>
          <h1 className="text-4xl font-serif font-bold mb-3 tracking-tight">FocusFlow AI</h1>
          <p className="text-white/40 text-sm font-mono uppercase tracking-[0.2em]">The Intelligent Workspace</p>
        </div>

        <AnimatePresence mode="wait">
          {!showEmailForm ? (
            <motion.div 
              key="google"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/60 text-sm mb-2">
                  <ShieldCheck className="w-4 h-4 text-brand-orange" />
                  <span>Secure Enterprise Access</span>
                </div>
                <button 
                  onClick={handleGoogleLogin}
                  disabled={isLoggingIn}
                  className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-orange transition-all group shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoggingIn ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <LogIn className="w-5 h-5" />
                  )}
                  {isLoggingIn ? 'Connecting to Google...' : 'Sign in with Google'}
                  {!isLoggingIn && (
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  )}
                </button>
                
                <button 
                  onClick={() => setShowEmailForm(true)}
                  className="w-full bg-white/5 text-white/60 py-4 rounded-2xl font-medium flex items-center justify-center gap-3 hover:bg-white/10 transition-all border border-white/5"
                >
                  <Mail className="w-5 h-5" />
                  Continue with Email
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form 
              key="email"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <button 
                type="button"
                onClick={() => setShowEmailForm(false)}
                className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors mb-4"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to options
              </button>

              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input 
                    type="email" 
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input 
                    type="password" 
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-orange/50 transition-all"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-brand-orange text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-xl shadow-brand-orange/20"
                >
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="pt-8 mt-8 border-t border-white/5 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/20">
            <Sparkles className="w-3 h-3" />
            Powered by Gemini 3.1 Pro
          </div>
          <p className="text-[10px] text-white/10 text-center leading-relaxed">
            By signing in, you agree to our Terms of Service and Privacy Policy. 
            FocusFlow uses AI to optimize your productivity.
          </p>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
    </div>
  );
};
