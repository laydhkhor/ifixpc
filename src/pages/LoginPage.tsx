import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Chrome, Facebook, Eye, EyeOff } from 'lucide-react';

const logoImage = new URL("../../assets/logo1.png", import.meta.url).href;

const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 md:p-6 lg:p-10 overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl bg-slate-900 rounded-3xl md:rounded-[40px] overflow-hidden shadow-2xl border border-white/5 flex flex-col md:flex-row min-h-0 md:min-h-[600px] relative z-10"
      >
        {/* Left Side: Form */}
        <div className="flex-1 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <div className="mb-6 md:mb-10">
            <Link to="/" className="inline-block mb-6 md:mb-8">
              <img src={logoImage} alt="I FIX PC Logo" className="h-12 w-[140px] object-cover object-center" />
            </Link>
            <h1 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-slate-400 text-sm md:text-base font-medium">Please enter your details to sign in.</p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="group flex items-center justify-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#4285F4]/30 text-white py-4 px-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95">
                <div className="w-5 h-5 flex items-center justify-center">
                  <Chrome className="w-5 h-5 text-[#4285F4]" />
                </div>
                Google
              </button>
              <button className="group flex items-center justify-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#1877F2]/30 text-white py-4 px-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95">
                <div className="w-5 h-5 flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-[#1877F2] fill-[#1877F2]" />
                </div>
                Facebook
              </button>
            </div>

            <div className="relative flex items-center gap-4 py-2">
              <div className="flex-1 h-px bg-white/5" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Or continue with</span>
              <div className="flex-1 h-px bg-white/5" />
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type="email" 
                    placeholder="name@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Password</label>
                  <Link to="/forgot-password" className="text-[10px] font-black text-brand-blue uppercase tracking-widest hover:underline">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-blue transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 px-1">
                <input 
                  type="checkbox" 
                  id="remember" 
                  className="w-4 h-4 rounded border-white/10 bg-white/5 text-brand-blue focus:ring-brand-blue/20 focus:ring-offset-slate-900"
                />
                <label htmlFor="remember" className="text-xs font-bold text-slate-400 cursor-pointer">Remember me for 30 days</label>
              </div>
            </div>

            <button className="w-full bg-brand-blue hover:bg-blue-600 text-white py-4.5 rounded-2xl font-black shadow-xl shadow-brand-blue/20 transition-all active:scale-95 flex items-center justify-center gap-3">
              SIGN IN
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-center text-sm text-slate-500 font-medium">
              Don't have an account? <Link to="/signup" className="text-brand-blue font-bold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>

        {/* Right Side: Image/Visual */}
        <div className="hidden md:flex flex-1 bg-gradient-to-br from-brand-blue via-brand-purple to-brand-rose relative overflow-hidden items-center justify-center p-12">
          {/* Abstract geometric patterns */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          </div>
          
          <div className="relative z-10 text-center text-white max-w-sm">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-[32px] border border-white/20 flex items-center justify-center mx-auto mb-10 shadow-2xl"
            >
              <Lock className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-3xl lg:text-4xl font-black mb-6 tracking-tight leading-tight">Secure & Professional Service</h2>
            <p className="text-white/80 font-medium leading-relaxed">
              Access your dashboard to track repairs, view history, and manage your service tickets with ease.
            </p>
          </div>

          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
