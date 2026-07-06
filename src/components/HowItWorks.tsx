/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, UserPlus, ShieldAlert, CheckCircle2, CreditCard, ArrowRight, Circle } from "lucide-react";

const steps = [
  { icon: <Calendar />, title: "Book Service", desc: "Choose a service and schedule instantly." },
  { icon: <UserPlus />, title: "Technician Assigned", desc: "We assign the best technician for you." },
  { icon: <ShieldAlert />, title: "Diagnosis & Quote", desc: "We diagnose the issue & give you a fair quote." },
  { icon: <CheckCircle2 />, title: "Repair Completed", desc: "Your device is repaired with care." },
  { icon: <CreditCard />, title: "Online Payment", desc: "Pay online securely & hassle-free." }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          
          {/* Left: Process */}
          <div className="lg:col-span-3">
            <div className="mb-12 text-center lg:text-left">
               <p className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-4">How it works</p>
               <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Simple Steps, Better Service</h2>
               <p className="text-slate-500 font-medium max-w-2xl mx-auto lg:mx-0">We make it easy to get your device fixed. Follow our streamlined process for a stress-free experience.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap items-start justify-between gap-8 lg:gap-4">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center gap-6 lg:gap-0 flex-1">
                  <div className="relative">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-0 lg:mb-6 text-brand-blue shadow-sm flex-shrink-0">
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 -right-6 -translate-y-1/2">
                        <ArrowRight className="w-5 h-5 text-slate-200" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-base lg:text-sm font-bold text-slate-900 mb-1 lg:mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium max-w-[200px] lg:max-w-[140px]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Status Card */}
          <div className="lg:col-span-2 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="bg-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white">Live Service Status</h3>
                <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">In Real Time</span>
                </div>
              </div>

              <div className="bg-slate-950/50 border border-white/5 rounded-2xl p-6 mb-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-white">Ticket #PC1024</h4>
                    <p className="text-[10px] text-slate-500 font-medium">Dell Laptop - Screen Repair</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { label: "Request Received", time: "10:30 AM", status: "completed" },
                    { label: "Technician Assigned", time: "10:45 AM", status: "completed" },
                    { label: "Diagnosis Complete", time: "11:15 AM", status: "completed" },
                    { label: "Repair In Progress", time: "01:30 PM", status: "active" },
                    { label: "Ready for Delivery", time: "Pending", status: "upcoming" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          item.status === 'completed' ? 'bg-green-500 text-white' : 
                          item.status === 'active' ? 'border-2 border-brand-blue text-brand-blue' : 
                          'border-2 border-slate-700 text-slate-700'
                        }`}>
                          {item.status === 'completed' ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3 fill-current" />}
                        </div>
                        <span className={`text-xs font-bold ${item.status === 'upcoming' ? 'text-slate-600' : 'text-slate-300'}`}>{item.label}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-4 text-brand-blue text-sm font-bold border border-brand-blue/20 rounded-xl hover:bg-brand-blue/5 transition-colors">
                View All Requests
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
