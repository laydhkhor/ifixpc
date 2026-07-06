/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from "react-router-dom";
import { Check, ArrowRight, Shield, Zap, Building2 } from "lucide-react";

const plans = [
  {
    name: "Standard Repair",
    price: "₹499",
    icon: <Shield className="w-6 h-6" />,
    features: ["Standard diagnosis", "30-day warranty", "Certified parts", "Email support"],
    popular: false,
    color: "brand-blue"
  },
  {
    name: "Priority Fix",
    price: "₹999",
    icon: <Zap className="w-6 h-6" />,
    features: ["Same-day diagnosis", "90-day warranty", "Premium parts", "Priority support", "Free pickup & drop"],
    popular: true,
    color: "brand-purple"
  },
  {
    name: "Enterprise",
    price: "Custom",
    icon: <Building2 className="w-6 h-6" />,
    features: ["Bulk repair support", "1-year AMC", "On-site technician", "24/7 Dedicated support"],
    popular: false,
    color: "brand-rose"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="container-custom relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 mb-6">
            <span className="text-brand-purple font-black text-[10px] uppercase tracking-widest">Our Plans</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Transparent & Fair Pricing</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">No hidden costs. We provide upfront estimates before starting any repair work.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl border transition-all duration-500 flex flex-col group relative ${
                plan.popular 
                  ? "bg-slate-950 border-slate-800 shadow-2xl md:scale-105 z-10" 
                  : "bg-white border-slate-100 shadow-xl shadow-slate-200/50 hover:border-brand-blue/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-6 right-6 bg-gradient-to-r from-brand-purple to-brand-rose text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                  plan.color === "brand-blue" ? "bg-brand-blue/10 text-brand-blue" :
                  plan.color === "brand-purple" ? "bg-brand-purple/10 text-brand-purple" :
                  "bg-brand-rose/10 text-brand-rose"
                }`}>
                  {plan.icon}
                </div>
                <h3 className={`text-xl font-black mb-2 ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-black ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-500 text-sm font-medium">/service</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.popular ? "bg-brand-purple/20 text-brand-purple" : "bg-slate-100 text-slate-400"
                    }`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span className={`text-sm font-bold ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-black transition-all transform active:scale-95 ${
                plan.popular 
                  ? "bg-gradient-to-r from-brand-blue to-brand-purple text-white hover:shadow-lg hover:shadow-brand-blue/25" 
                  : "bg-slate-950 text-white hover:bg-slate-800"
              }`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            to="/pricing" 
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 group"
          >
            Explore Detailed Pricing
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
