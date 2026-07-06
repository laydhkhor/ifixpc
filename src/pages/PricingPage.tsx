/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, HelpCircle, Phone, ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

const COMPARISON_FEATURES = [
  { name: "Diagnostic Fee", standard: "₹499", priority: "Included", enterprise: "Included" },
  { name: "Repair Turnaround", standard: "2-3 Days", priority: "Same Day", enterprise: "Instant/On-site" },
  { name: "Warranty Period", standard: "30 Days", priority: "90 Days", enterprise: "1 Year" },
  { name: "Genuine Parts", standard: true, priority: true, enterprise: true },
  { name: "Pickup & Drop", standard: "₹150 Extra", priority: "Free", enterprise: "Unlimited" },
  { name: "Remote Support", standard: false, priority: "1 Session", enterprise: "Unlimited" },
  { name: "Priority Support", standard: false, priority: true, enterprise: true },
  { name: "Dedicated Technician", standard: false, priority: false, enterprise: true },
];

const FAQS = [
  {
    q: "Is there a diagnostic charge if I don't repair?",
    a: "Yes, a minimal diagnostic fee of ₹499 is applicable for the Standard plan. This covers the technician's time and expertise to identify the issue."
  },
  {
    q: "How long does a typical repair take?",
    a: "Most software issues and hardware upgrades are completed within 24 hours. Complex motherboard repairs may take 2-4 business days."
  },
  {
    q: "Do you provide on-site repair services?",
    a: "Yes, we provide on-site services for software issues, networking, and basic hardware upgrades. For complex repairs, we offer free pickup and drop."
  },
  {
    q: "What kind of warranty do you provide?",
    a: "We provide a minimum of 30 days warranty on all repairs. Priority and Enterprise plans come with extended warranty periods up to 1 year."
  }
];

export default function PricingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Header */}
      <section className="pt-32 pb-16 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,97,255,0.1),transparent)] pointer-events-none" />
        <div className="container-custom relative z-10 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-blue font-bold text-xs uppercase tracking-[0.3em] mb-4"
          >
            Transparent Pricing
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
          >
            Compare Our <span className="text-brand-blue">Service Plans</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            Choose the perfect plan for your repair needs. No hidden charges, just professional service at honest prices.
          </motion.p>
        </div>
      </section>

      {/* Main Pricing Section */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {/* Standard Plan */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="group bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl md:rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col hover:border-brand-blue/20 transition-all duration-300"
            >
              <div className="mb-8">
                <h3 className="text-xl font-black text-slate-900 mb-2">Standard Fix</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">₹499</span>
                  <span className="text-slate-500 text-sm font-bold">/base</span>
                </div>
              </div>
              <p className="text-slate-500 text-sm font-medium mb-8">Perfect for home users needing basic troubleshooting and repairs.</p>
              <ul className="space-y-4 mb-10 flex-1">
                {["Standard diagnosis", "30-day warranty", "Genuine parts used", "Email support"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <Check className="w-4 h-4 text-brand-blue" /> {f}
                  </li>
                ))}
              </ul>
              <a 
                href="tel:+919876543210"
                className="w-full py-4 bg-slate-900 text-white border-2 border-slate-900 rounded-2xl font-bold hover:bg-white hover:text-slate-900 transition-all duration-300 text-center"
              >
                Get Started
              </a>
            </motion.div>

            {/* Priority Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl md:rounded-[32px] border border-slate-800 shadow-2xl md:scale-105 z-10 flex flex-col relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute top-6 right-6 bg-brand-blue text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Most Popular</div>
              <div className="mb-8">
                <h3 className="text-xl font-black text-white mb-2">Priority Plus</h3>
                <div className="flex items-baseline gap-1 text-white">
                  <span className="text-4xl font-black">₹999</span>
                  <span className="text-slate-400 text-sm font-bold">/base</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm font-medium mb-8">Our most recommended plan for fast, reliable repair services.</p>
              <ul className="space-y-4 mb-10 flex-1">
                {["Same-day diagnosis", "90-day warranty", "Free pickup & drop", "Priority support", "Certified parts"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                    <Check className="w-4 h-4 text-brand-blue" /> {f}
                  </li>
                ))}
              </ul>
              <a 
                href="tel:+919876543210"
                className="w-full py-4 bg-brand-blue text-white rounded-2xl font-bold hover:bg-blue-700 transition-all duration-300 text-center"
              >
                Select Priority
              </a>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl md:rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col group hover:border-brand-blue/20 transition-all duration-300"
            >
              <div className="mb-8">
                <h3 className="text-xl font-black text-slate-900 mb-2">Business/AMC</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">Custom</span>
                </div>
              </div>
              <p className="text-slate-500 text-sm font-medium mb-8">Full-service IT support and annual maintenance for offices.</p>
              <ul className="space-y-4 mb-10 flex-1">
                {["Unlimited visits", "1-year warranty", "Dedicated technician", "24/7 Phone support", "IT Consulting"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <Check className="w-4 h-4 text-brand-blue" /> {f}
                  </li>
                ))}
              </ul>
              <a 
                href="mailto:contact@ifixpc.com"
                className="w-full py-4 border-2 border-slate-900 text-slate-900 rounded-2xl font-bold hover:bg-slate-900 hover:text-white transition-colors text-center"
              >
                Contact Sales
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Comparison Table */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Detailed Comparison</h2>
            <p className="text-slate-500 font-medium">Find the perfect balance of speed, support, and value.</p>
          </div>

          <div className="overflow-x-auto no-scrollbar rounded-2xl md:rounded-[32px] border border-slate-100 shadow-sm bg-white">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100">
                  <th className="py-8 px-8 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Service Features</th>
                  <th className="py-8 px-6 text-sm font-black text-slate-900 uppercase tracking-widest text-center">Standard</th>
                  <th className="py-8 px-6 text-sm font-black text-brand-blue uppercase tracking-widest text-center relative">
                    Priority
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-brand-blue" />
                  </th>
                  <th className="py-8 px-6 text-sm font-black text-slate-900 uppercase tracking-widest text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {COMPARISON_FEATURES.map((feature, i) => (
                  <tr key={i} className="group hover:bg-brand-blue/[0.02] transition-colors odd:bg-slate-50/30">
                    <td className="py-6 px-8 text-sm font-bold text-slate-700">{feature.name}</td>
                    <td className="py-6 px-6 text-sm font-medium text-slate-500">
                      <div className="flex justify-center">
                        {typeof feature.standard === 'boolean' ? (
                          feature.standard ? <Check className="w-5 h-5 text-brand-blue/70" /> : <X className="w-5 h-5 text-slate-200" />
                        ) : <span className="text-slate-600 font-bold">{feature.standard}</span>}
                      </div>
                    </td>
                    <td className="py-6 px-6 text-sm font-bold text-slate-900 bg-brand-blue/[0.01]">
                      <div className="flex justify-center">
                        {typeof feature.priority === 'boolean' ? (
                          feature.priority ? <Check className="w-5 h-5 text-brand-blue" /> : <X className="w-5 h-5 text-slate-200" />
                        ) : <span className="text-brand-blue font-black">{feature.priority}</span>}
                      </div>
                    </td>
                    <td className="py-6 px-6 text-sm font-medium text-slate-500">
                      <div className="flex justify-center">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? <Check className="w-5 h-5 text-brand-blue/70" /> : <X className="w-5 h-5 text-slate-200" />
                        ) : <span className="text-slate-600 font-bold">{feature.enterprise}</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-brand-blue rounded-2xl flex items-center justify-center text-white">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black text-slate-900">Common Questions</h2>
            </div>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl md:rounded-3xl border border-slate-100 overflow-hidden shadow-sm transition-all duration-300">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full p-8 flex items-center justify-between text-left group"
                  >
                    <span className={`text-lg font-black transition-colors ${activeFaq === i ? 'text-brand-blue' : 'text-slate-900 group-hover:text-brand-blue'}`}>
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${activeFaq === i ? 'rotate-180 text-brand-blue' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-8 pb-8">
                          <div className="h-px bg-slate-50 mb-8" />
                          <p className="text-slate-500 font-medium leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-20 bg-slate-900 border-t border-white/5">
        <div className="container-custom">
          <div className="bg-brand-blue rounded-3xl md:rounded-[32px] p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="relative z-10 text-center md:text-left max-w-xl">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Still have questions about pricing?</h2>
              <p className="text-white/80 text-lg font-medium">Our specialists are ready to provide a custom quote tailored to your specific hardware needs.</p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a 
                href="tel:+919876543210"
                className="bg-white text-brand-blue px-8 py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Talk to Expert
              </a>
              <button className="bg-slate-900 text-white px-8 py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-slate-800 transition-colors shadow-xl">
                Get Custom Quote
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            {/* Abstract Background Element */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </section>
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
