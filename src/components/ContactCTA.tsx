/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, MessageSquare } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container-custom">
        <div className="bg-gradient-to-br from-brand-blue via-brand-purple to-brand-rose rounded-3xl md:rounded-[48px] p-8 md:p-16 lg:p-24 text-center relative overflow-hidden shadow-[0_20px_80px_rgba(0,97,255,0.25)]">
          {/* Abstract background shapes */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute -top-10 -left-10 w-64 h-64 border-[40px] border-white/10 rounded-full" />
            <div className="absolute -bottom-20 -right-20 w-96 h-96 border-[60px] border-white/10 rounded-full" />
            <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/20 rotate-45 blur-sm" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-white font-black text-[10px] uppercase tracking-widest">Available Now</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter">Need Your PC Fixed <span className="underline decoration-white/30 underline-offset-8">Today?</span></h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">Book a certified technician in less than 60 seconds. Our experts are ready to get your device back in top shape.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="group w-full sm:w-auto bg-white text-slate-950 hover:bg-slate-50 px-12 py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95">
                <Play className="w-5 h-5 fill-current" />
                BOOK REPAIR NOW
              </button>
              <button className="w-full sm:w-auto bg-white/10 text-white border border-white/20 hover:bg-white/20 px-12 py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all backdrop-blur-md active:scale-95">
                <MessageSquare className="w-5 h-5" />
                GET IN TOUCH
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
