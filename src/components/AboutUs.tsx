/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Users, ShieldCheck, Zap } from "lucide-react";
import LazyImage from "./LazyImage";

export default function AboutUs() {
  const values = [
    { icon: <Award className="w-5 h-5" />, title: "Certified", desc: "Certified tech experts.", color: "text-brand-blue", bg: "bg-brand-blue/10" },
    { icon: <Users className="w-5 h-5" />, title: "Team", desc: "Specialized experts.", color: "text-brand-purple", bg: "bg-brand-purple/10" },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Guaranteed", desc: "Standard warranty.", color: "text-brand-rose", bg: "bg-brand-rose/10" },
    { icon: <Zap className="w-5 h-5" />, title: "Fast Action", desc: "Same-day repairs.", color: "text-brand-emerald", bg: "bg-brand-emerald/10" }
  ];

  return (
    <section id="about-us" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="aspect-square bg-white p-3 rounded-3xl md:rounded-[40px] shadow-2xl relative z-10 overflow-hidden">
               <LazyImage
                 src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
                 alt="Our Workshop"
                 wrapperClassName="h-full w-full overflow-hidden rounded-2xl md:rounded-[32px]"
                 className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-slate-950 p-8 rounded-3xl text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-20 hidden md:block border border-white/5 backdrop-blur-xl">
              <p className="text-5xl font-black mb-1 bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">10+</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Years of Service</p>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 mb-6">
              <span className="text-brand-blue font-black text-[10px] uppercase tracking-widest">Our Journey</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">We are on a mission to solve your <span className="text-brand-blue">tech problems</span></h2>
            <p className="text-slate-500 text-lg font-medium mb-10 leading-relaxed">
              Founded in 2014, I FIX PC has grown into a leading provider of IT support and computer repair services. Our team of certified technicians is dedicated to providing high-quality solutions.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {values.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200 group">
                  <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 mb-0.5">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 font-bold leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
