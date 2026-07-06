/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Service } from "../data/services";

export interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const colorMap: Record<string, string> = {
    "brand-blue": "text-brand-blue bg-brand-blue/10 border-brand-blue/20 group-hover:bg-brand-blue group-hover:text-white group-hover:shadow-[0_0_20px_rgba(0,97,255,0.4)]",
    "brand-purple": "text-brand-purple bg-brand-purple/10 border-brand-purple/20 group-hover:bg-brand-purple group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]",
    "brand-rose": "text-brand-rose bg-brand-rose/10 border-brand-rose/20 group-hover:bg-brand-rose group-hover:text-white group-hover:shadow-[0_0_20px_rgba(244,63,94,0.4)]",
    "brand-emerald": "text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20 group-hover:bg-brand-emerald group-hover:text-white group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]",
  };

  const activeColor = colorMap[service.color] || colorMap["brand-blue"];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl hover:border-slate-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col items-center text-center group h-full relative overflow-hidden"
    >
      <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-6 transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-3 z-10 ${activeColor}`}>
        {service.icon}
      </div>
      <div className="flex-1 flex flex-col z-10">
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-blue transition-colors">{service.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium mb-4">{service.desc}</p>
        {service.price && (
          <p className="mt-auto text-slate-900 font-extrabold text-sm">{service.price}</p>
        )}
      </div>
      <div className="mt-6 z-10">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-full group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all duration-300">
          {service.category}
        </span>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
