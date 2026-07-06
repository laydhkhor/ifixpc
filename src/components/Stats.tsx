/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Monitor, Heart, Headphones, Award } from "lucide-react";

const stats = [
  { icon: <Monitor className="w-10 h-10" />, value: "5000+", label: "Devices Repaired", color: "text-brand-blue", bg: "bg-brand-blue/10" },
  { icon: <Heart className="w-10 h-10" />, value: "98%", label: "Customer Satisfaction", color: "text-brand-rose", bg: "bg-brand-rose/10" },
  { icon: <Headphones className="w-10 h-10" />, value: "24/7", label: "Support Available", color: "text-brand-purple", bg: "bg-brand-purple/10" },
  { icon: <Award className="w-10 h-10" />, value: "10+", label: "Certified Technicians", color: "text-brand-emerald", bg: "bg-brand-emerald/10" }
];

export default function Stats() {
  return (
    <section className="py-16 md:py-20 bg-slate-950 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-6 group">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 ${s.bg} rounded-2xl flex items-center justify-center ${s.color} shadow-lg shadow-black/20 flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                {s.icon}
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">{s.value}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
