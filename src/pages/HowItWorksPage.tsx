/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useEffect } from "react";
import { 
  ClipboardCheck, 
  Search, 
  Settings, 
  Truck, 
  ShieldCheck, 
  Zap, 
  Building2, 
  Calendar,
  ArrowRight,
  MessageSquare,
  Clock
} from "lucide-react";

const STEPS = [
  {
    icon: <ClipboardCheck className="w-8 h-8" />,
    title: "Create a Ticket",
    description: "Fill out our simple repair form with your device details and the issue you're facing. It takes less than 2 minutes.",
    color: "bg-blue-500"
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Free Pickup",
    description: "Our logistics partner will collect your device from your doorstep at a time that suits you best.",
    color: "bg-indigo-500"
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: "Expert Repair",
    description: "Our certified technicians diagnose and fix your device using only genuine, high-quality spare parts.",
    color: "bg-slate-900"
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Quick Return",
    description: "After rigorous testing, we deliver your device back to you, fully repaired and covered by our warranty.",
    color: "bg-brand-blue"
  }
];

const CORPORATE_FEATURES = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Bulk Fleet Support",
    text: "Comprehensive IT support for your entire office hardware fleet with dedicated account managers."
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Scheduled Maintenance",
    text: "Proactive AMC services to ensure your business operations never face unexpected downtime."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "SLA Guarantees",
    text: "Strict service level agreements with guaranteed 4-hour response times for critical issues."
  }
];

export default function HowItWorksPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 skew-x-12 translate-x-20 pointer-events-none" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand-blue font-black text-xs uppercase tracking-[0.3em] mb-4"
            >
              The iFixPC Process
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1]"
            >
              Repairing your device <br />
              <span className="text-brand-blue">Simplified.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed"
            >
              From the moment you create a ticket to the final delivery, we provide a transparent, fast, and professional experience tailored to your needs.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-white relative">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="mb-8 relative">
                  <div className={`w-20 h-20 ${step.color} rounded-2xl md:rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-slate-200 group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-4 -right-4 text-6xl font-black text-slate-50 opacity-[0.05] pointer-events-none">
                    0{i + 1}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-px border-t-2 border-dashed border-slate-100 -z-0" />
                  )}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="py-24 bg-slate-900 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(0,97,255,0.05),transparent)]" />
        <div className="container-custom relative z-10">
          <div className="flex flex-col md:flex-row items-stretch gap-12 lg:gap-20">
            <div className="flex-1 w-full flex flex-col">
              <div className="inline-flex items-center self-start gap-2 px-4 py-2 bg-brand-blue/10 border border-brand-blue/20 rounded-full mb-6">
                <Search className="w-4 h-4 text-brand-blue" />
                <span className="text-brand-blue text-[10px] font-black uppercase tracking-widest">Real-time Visibility</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-black text-white mb-8 leading-tight">
                Track your repair <br />
                <span className="text-brand-blue">Step-by-Step.</span>
              </h2>
              <p className="text-slate-400 text-base font-medium mb-10 max-w-lg">
                Never wonder about the status of your device. Our advanced tracking system provides live updates from diagnosis to delivery.
              </p>
              
              <div className="space-y-4 mt-auto">
                {[
                  { label: "Ticket Created", status: "Completed", time: "10:30 AM" },
                  { label: "Device Picked Up", status: "Completed", time: "02:15 PM" },
                  { label: "In Diagnosis", status: "Active", time: "Now" }
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-4 lg:gap-6 p-5 lg:p-6 rounded-3xl border transition-all ${item.status === 'Active' ? 'bg-slate-800/50 border-brand-blue shadow-lg shadow-brand-blue/10' : 'bg-slate-800/20 border-white/5'}`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${item.status === 'Active' ? 'bg-brand-blue animate-pulse' : 'bg-slate-600'}`} />
                    <div className="flex-1">
                      <p className={`text-sm lg:text-base font-black ${item.status === 'Active' ? 'text-white' : 'text-slate-400'}`}>{item.label}</p>
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{item.time}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 w-full flex justify-center">
              <div className="bg-white p-6 md:p-10 lg:p-12 rounded-2xl md:rounded-3xl shadow-2xl relative w-full max-w-xl flex flex-col justify-center">
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-blue rounded-2xl flex items-center justify-center text-white shadow-xl rotate-12 hidden sm:flex">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-8 text-center">Create Your Ticket</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Device Model</label>
                      <input type="text" placeholder="e.g. MacBook Pro M1" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                      <input type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Describe Issue</label>
                    <textarea rows={4} placeholder="Tell us what's wrong..." className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all resize-none" />
                  </div>
                  <button className="w-full bg-brand-blue text-white py-5 rounded-xl font-black shadow-xl shadow-brand-blue/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 mt-4 text-sm uppercase tracking-widest">
                    Create Ticket Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate & Subscription Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-stretch gap-8 lg:gap-16">
            {/* Organizations */}
            <div className="flex-1 bg-slate-50 p-6 md:p-8 lg:p-12 rounded-3xl md:rounded-[32px] border border-slate-100 flex flex-col">
              <div className="w-14 h-14 bg-slate-900 rounded-3xl flex items-center justify-center text-white mb-8">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-black text-slate-900 mb-6">For Organizations</h3>
              <p className="text-slate-500 text-sm lg:text-base font-medium mb-10 leading-relaxed">
                Empower your business with our enterprise-grade IT support. We manage the hardware, so you can manage the growth.
              </p>
              <div className="space-y-6 lg:space-y-8 mb-10 flex-1">
                {CORPORATE_FEATURES.map((f, i) => (
                  <div key={i} className="flex gap-4 lg:gap-5">
                    <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-2xl flex items-center justify-center text-brand-blue shadow-sm">
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="text-sm lg:text-base font-black text-slate-900 mb-1">{f.title}</h4>
                      <p className="text-xs lg:text-sm text-slate-500 font-medium">{f.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 text-sm">
                Register as Business
              </button>
            </div>

            {/* Subscriptions */}
            <div className="flex-1 bg-brand-blue p-6 md:p-8 lg:p-12 rounded-3xl md:rounded-[32px] relative overflow-hidden group flex flex-col">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center text-brand-blue mb-8">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-black text-white mb-6">Annual Membership</h3>
                <p className="text-white/80 text-sm lg:text-base font-medium mb-10 leading-relaxed">
                  Join our exclusive subscription program for unlimited support, free pickup-drop, and priority turnaround.
                </p>
                <div className="space-y-4 lg:space-y-6 mb-12 flex-1">
                  {[
                    "Zero diagnostic fees for 12 months",
                    "Unlimited free pickup and delivery",
                    "15% Discount on all spare parts",
                    "Direct line to senior technicians"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 text-white font-bold text-sm lg:text-base">
                      <div className="w-5 h-5 lg:w-6 lg:h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                      </div>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/10 border border-white/20 rounded-2xl md:rounded-3xl p-8 mb-10">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl lg:text-4xl font-black text-white">₹2,999</span>
                    <span className="text-white/60 font-bold text-sm">/year</span>
                  </div>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Peace of mind guaranteed</p>
                </div>
                <button className="w-full py-5 bg-white text-brand-blue rounded-2xl font-black hover:bg-slate-50 transition-all shadow-2xl text-sm">
                  Become a Member
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">Ready to get your <br /> device fixed?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-5 bg-brand-blue text-white rounded-2xl font-black shadow-xl shadow-brand-blue/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                <MessageSquare className="w-5 h-5" />
                Chat with Expert
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-slate-900 text-slate-900 rounded-2xl font-black hover:bg-slate-900 hover:text-white transition-all">
                View All Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
