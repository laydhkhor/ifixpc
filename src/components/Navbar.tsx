/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Phone, Menu, X, ChevronRight, Home, Settings, IndianRupee, HelpCircle, Info, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const logoImage = new URL("../../assets/logo1.png", import.meta.url).href;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/", icon: <Home className="w-5 h-5" />, color: "text-brand-blue", bg: "bg-brand-blue/10" },
    { name: "Services", path: "/services", icon: <Settings className="w-5 h-5" />, color: "text-brand-purple", bg: "bg-brand-purple/10" },
    { name: "Pricing", path: "/pricing", icon: <IndianRupee className="w-5 h-5" />, color: "text-brand-rose", bg: "bg-brand-rose/10" },
    { name: "How It Works", path: "/how-it-works", icon: <HelpCircle className="w-5 h-5" />, color: "text-brand-emerald", bg: "bg-brand-emerald/10" },
    { name: "About Us", path: "/about-us", icon: <Info className="w-5 h-5" />, color: "text-brand-blue", bg: "bg-brand-blue/10" },
    { name: "Contact", path: "/contact", icon: <Mail className="w-5 h-5" />, color: "text-brand-purple", bg: "bg-brand-purple/10" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled || location.pathname !== '/' ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-2' : 'bg-transparent py-4'}`}>
      <div className="container-fluid">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            <img 
              src={logoImage} 
              alt="I FIX PC Logo" 
              className="h-14 w-[150px] object-cover object-center transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  location.pathname === item.path 
                    ? 'text-white bg-white/10' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact & Button */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-blue/10 rounded-full group hover:bg-brand-blue hover:text-white transition-all duration-300">
                <Phone className="w-4 h-4 text-brand-blue group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-none mb-1">Support 24/7</p>
                <p className="text-sm text-white font-black leading-none">+91 98765 43210</p>
              </div>
            </div>
            <button className="bg-brand-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-[0_10px_30px_rgba(0,97,255,0.3)] hover:scale-105 active:scale-95">
              BOOK NOW
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(true)}
              className="p-3 text-slate-300 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[110] md:hidden"
            />

            {/* Sidebar Overlay */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full h-[100dvh] bg-slate-950 z-[120] md:hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-white/5 bg-slate-950 flex-shrink-0">
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center">
                  <img src={logoImage} alt="I FIX PC Logo" className="h-12 w-[140px] object-cover object-center" />
                </Link>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-3 text-slate-400 hover:text-white bg-white/5 rounded-xl border border-white/10 transition-all"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar py-8 px-4 space-y-2 bg-slate-950 scroll-smooth">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 px-4">Navigation Menu</p>
                {navItems.map((item) => (
                  <Link 
                    key={item.name} 
                    to={item.path}
                    className={`flex items-center group py-4 px-4 rounded-2xl text-base font-black transition-all ${
                      location.pathname === item.path 
                        ? 'text-white bg-white/5 shadow-inner' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 transition-all duration-300 ${
                      location.pathname === item.path ? `${item.bg} ${item.color} rotate-6` : 'bg-white/5 text-slate-500 group-hover:rotate-6'
                    }`}>
                      {item.icon}
                    </div>
                    {item.name}
                    <ChevronRight className={`ml-auto w-4 h-4 transition-transform duration-300 ${location.pathname === item.path ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                  </Link>
                ))}
              </div>

              <div className="p-6 border-t border-white/5 space-y-6 bg-slate-950 flex-shrink-0 pb-12">
                <div className="flex items-center gap-4 px-2">
                   <div className="w-14 h-14 bg-brand-rose/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-brand-rose" />
                   </div>
                   <div>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Emergency Support</p>
                    <p className="text-lg text-white font-black">+91 98765 43210</p>
                   </div>
                </div>
                <button className="w-full bg-gradient-to-r from-brand-blue to-brand-purple hover:scale-[1.02] active:scale-[0.98] py-5 rounded-2xl font-black text-white text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-brand-blue/20">
                  BOOK APPOINTMENT NOW
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
