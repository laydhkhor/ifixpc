/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  Globe, 
  Instagram, 
  Twitter, 
  Linkedin,
  ArrowRight
} from "lucide-react";

const CONTACT_INFO = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Call Us",
    details: "+91 98765 43210",
    subDetails: "Mon-Sat: 9am - 8pm",
    link: "tel:+919876543210",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email Support",
    details: "support@ifixpc.com",
    subDetails: "Online help 24/7",
    link: "mailto:support@ifixpc.com",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10"
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Our Studio",
    details: "Sector 18, NOIDA",
    subDetails: "Uttar Pradesh, 201301",
    link: "https://maps.google.com",
    color: "text-slate-900",
    bg: "bg-slate-100"
  }
];

export default function ContactUsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-32 pb-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue/5 skew-x-12 translate-x-20 pointer-events-none" />
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand-blue font-black text-xs uppercase tracking-[0.3em] mb-4"
            >
              Get in Touch
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1]"
            >
              Let's fix your <br />
              <span className="text-brand-blue">Tech problems.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed"
            >
              Have a question about our services or need a quick quote? Reach out to us through any of the channels below.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 bg-white relative -mt-10">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
            
            {/* Contact Form */}
            <div className="flex-[1.5] flex flex-col">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-5 md:p-12 rounded-3xl md:rounded-[32px] border border-slate-100 shadow-[0_48px_100px_-24px_rgba(0,0,0,0.12)] flex-1 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900">Send a Message</h3>
                </div>

                <form className="space-y-6 flex-1 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                      <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                      <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Device Model</label>
                      <input type="text" placeholder="e.g. MacBook Air" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Service Type</label>
                      <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all appearance-none">
                        <option>General Hardware Repair</option>
                        <option>Screen Replacement</option>
                        <option>Data Recovery</option>
                        <option>OS Optimization</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 flex-1 flex flex-col">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Message</label>
                    <textarea placeholder="Tell us more about the issue..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all resize-none flex-1 min-h-[120px]" />
                  </div>

                  <button className="w-full py-5 bg-brand-blue text-white rounded-2xl font-black shadow-xl shadow-brand-blue/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-[0.98] mt-auto">
                    Send Message
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Contact Info & Socials */}
            <div className="flex-1 flex flex-col gap-6 lg:gap-8">
              {CONTACT_INFO.map((item, i) => (
                <motion.a 
                  key={i}
                  href={item.link}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="block group"
                >
                  <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[24px] border border-slate-100 shadow-md group-hover:shadow-xl transition-all duration-500 flex items-center gap-6">
                    <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.title}</p>
                      <h4 className="text-lg font-black text-slate-900 group-hover:text-brand-blue transition-colors">{item.details}</h4>
                      <p className="text-xs font-bold text-slate-500">{item.subDetails}</p>
                    </div>
                  </div>
                </motion.a>
              ))}

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-900 p-10 rounded-3xl md:rounded-[40px] text-white overflow-hidden relative flex-1 flex flex-col"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                  <Globe className="w-5 h-5 text-brand-blue" />
                  Follow Our Updates
                </h3>
                <div className="flex gap-4 mb-auto">
                  {[
                    { icon: <Instagram className="w-5 h-5" />, label: "Instagram" },
                    { icon: <Twitter className="w-5 h-5" />, label: "Twitter" },
                    { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn" }
                  ].map((social, i) => (
                    <button key={i} className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-brand-blue hover:scale-110 transition-all duration-300">
                      {social.icon}
                    </button>
                  ))}
                </div>
                <div className="mt-10 pt-10 border-t border-white/10">
                  <p className="text-slate-400 text-xs font-medium mb-4 leading-relaxed">
                    Check out our repair videos and tech tips on social media!
                  </p>
                  <button className="flex items-center gap-2 text-brand-blue font-black text-sm group">
                    Visit YouTube Channel
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="bg-slate-200 rounded-3xl md:rounded-[40px] h-[500px] relative overflow-hidden flex items-center justify-center border-4 border-white shadow-inner">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500 font-bold">Interactive map integration would be here</p>
            </div>
            {/* Simulated UI for map */}
            <div className="absolute bottom-10 left-10 bg-white p-6 rounded-3xl shadow-2xl max-w-xs border border-slate-100">
              <p className="text-xs font-black text-brand-blue uppercase tracking-widest mb-2">Visit Our Center</p>
              <h4 className="font-black text-slate-900 mb-2">Sector 18 Studio</h4>
              <p className="text-xs text-slate-500 font-medium mb-4">Walk-in repairs available. Free parking for customers.</p>
              <a href="#" className="text-slate-900 text-xs font-black underline">Get Directions</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
