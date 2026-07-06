/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import LazyImage from "./LazyImage";

const reviews = [
  {
    name: "Rohit Sharma",
    location: "Kolkata",
    comment: "My laptop was fixed within 2 hours. Excellent service and very professional staff!",
    rating: 5
  },
  {
    name: "Priya Saha",
    location: "Kolkata",
    comment: "Got my PC cleaned and upgraded. Now it works like new. Highly recommended!",
    rating: 5
  },
  {
    name: "Arindam Das",
    location: "Kolkata",
    comment: "Doorstep service is super convenient. Technician was very polite and helpful.",
    rating: 5
  }
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-center md:text-left">
            <p className="text-brand-blue font-bold text-xs uppercase tracking-widest mb-4">Customer Reviews</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Our Customers Say</h2>
          </div>
          <div className="flex justify-center gap-4 mt-8 md:mt-0">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-colors bg-white shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-colors bg-white shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Carousel (Visible on small screens) */}
        <div className="md:hidden relative h-[380px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(reviews[activeIndex].rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 font-medium mb-8 leading-relaxed italic text-lg">"{reviews[activeIndex].comment}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-slate-200 border-2 border-white overflow-hidden shadow-sm">
                    <LazyImage
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${reviews[activeIndex].name}`}
                      alt={reviews[activeIndex].name}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{reviews[activeIndex].name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{reviews[activeIndex].location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Grid (Visible on medium and larger screens) */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 font-medium mb-8 leading-relaxed italic">"{r.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white overflow-hidden shadow-sm">
                   <LazyImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${r.name}`}
                    alt={r.name}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{r.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{r.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-8 bg-brand-blue' : 'w-2 bg-slate-200'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
