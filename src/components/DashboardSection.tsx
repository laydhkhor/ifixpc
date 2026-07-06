/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import LazyImage from "./LazyImage";

const dashboardPreview = new URL(
  "../assets/images/customer_dashboard_preview_1783010793709.jpg",
  import.meta.url
).href;

export default function DashboardSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-4">Customer Dashboard</p>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Track everything in one place</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">Access your service history, track real-time repair progress, and manage your payments through our intuitive customer portal.</p>
        </div>

        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 flex justify-center"
          >
            <LazyImage
              src={dashboardPreview}
              alt="Customer Dashboard Preview"
              wrapperClassName="aspect-[22/12] w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-100 shadow-[0_40px_80px_rgba(0,0,0,0.15)]"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-blue/5 rounded-full blur-[150px] pointer-events-none" />
        </div>

        <div className="flex justify-center mt-16">
          <button className="bg-transparent hover:bg-slate-50 text-slate-600 border border-slate-200 px-10 py-4 rounded-xl font-bold transition-all">
            Explore Dashboard
          </button>
        </div>
      </div>
    </section>
  );
}
