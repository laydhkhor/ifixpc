/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { services } from "../data/services";
import ServiceCard from "./ServiceCard";
import { Link } from "react-router-dom";

export default function Services() {
  // Show only first 8 services on the home page
  const homeServices = services.slice(0, 8);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-4">What We Offer</p>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Our Popular Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">Complete range of computer repair and support services. We handle everything from software glitches to major hardware failures.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {homeServices.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        <div className="flex justify-center">
          <Link 
            to="/services" 
            className="bg-brand-blue hover:bg-blue-600 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-[0_10px_30px_rgba(0,97,255,0.2)]"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
