/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserCheck, Zap, ShieldCheck, Truck } from "lucide-react";

const features = [
  {
    icon: <UserCheck className="w-6 h-6 text-brand-blue" />,
    title: "Expert Technicians",
    desc: "Certified & experienced professionals."
  },
  {
    icon: <Zap className="w-6 h-6 text-brand-blue" />,
    title: "Same-Day Service",
    desc: "Most repairs done on the same day."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-brand-blue" />,
    title: "Service Warranty",
    desc: "Up to 30 days warranty on all services."
  },
  {
    icon: <Truck className="w-6 h-6 text-brand-blue" />,
    title: "Doorstep Support",
    desc: "We come to you, wherever you are."
  }
];

export default function FeaturedBar() {
  return (
    <section className="bg-white py-12 border-b border-slate-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group flex items-start gap-4 p-2"
            >
              <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
