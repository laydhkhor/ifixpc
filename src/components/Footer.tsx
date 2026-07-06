/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const logoImage = new URL("../../assets/logo1.png", import.meta.url).href;

export default function Footer() {
  const socialLinks = [
    { Icon: Facebook, color: "hover:text-brand-blue hover:bg-brand-blue/10" },
    { Icon: Instagram, color: "hover:text-brand-rose hover:bg-brand-rose/10" },
    { Icon: Twitter, color: "hover:text-brand-purple hover:bg-brand-purple/10" },
    { Icon: Youtube, color: "hover:text-brand-rose hover:bg-brand-rose/10" }
  ];

  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-rose/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="container-fluid relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link to="/" className="inline-block group transition-transform duration-500 hover:scale-105">
              <img 
                src={logoImage} 
                alt="I FIX PC Logo" 
                className="h-14 w-[150px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed font-medium max-w-xs">
              Professional computer repair and IT support at your doorstep. We specialize in fast, reliable, and affordable services.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ Icon, color }, i) => (
                <a key={i} href="#" className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 ${color} hover:border-transparent`}>
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Pricing", path: "/pricing" },
                { name: "How It Works", path: "/how-it-works" },
                { name: "About Us", path: "/about-us" }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-500 hover:text-white text-sm font-bold transition-all hover:translate-x-1 inline-block">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Our Services</h4>
            <ul className="space-y-4">
              {["Laptop Repair", "Desktop Repair", "Virus Removal", "Data Recovery", "AMC Support"].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-slate-500 hover:text-white text-sm font-bold transition-all hover:translate-x-1 inline-block">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10">Contact Details</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue flex-shrink-0 transition-transform group-hover:rotate-6">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Call Technician</p>
                  <p className="text-sm text-white font-black group-hover:text-brand-blue transition-colors">+91 98765 43210</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-rose/10 border border-brand-rose/20 flex items-center justify-center text-brand-rose flex-shrink-0 transition-transform group-hover:rotate-6">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Send Email</p>
                  <p className="text-sm text-white font-black group-hover:text-brand-rose transition-colors">support@ifixpc.com</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald flex-shrink-0 transition-transform group-hover:rotate-6">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Our Workshop</p>
                  <p className="text-sm text-white font-black group-hover:text-brand-emerald transition-colors leading-relaxed">Lake Town, Kolkata - 700089</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">© 2026 I FIX PC. Crafted with Precision.</p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-600 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-600 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
