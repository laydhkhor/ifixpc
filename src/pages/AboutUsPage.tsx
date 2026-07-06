/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useEffect } from "react";
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  Cpu, 
  ShieldCheck, 
  Clock, 
  ThumbsUp 
} from "lucide-react";

const VALUES = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Unmatched Trust",
    text: "We treat every device as our own, ensuring data privacy and hardware integrity at every step."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Genuine Parts",
    text: "We never compromise on quality. Every replacement part is sourced from certified manufacturers."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Timely Delivery",
    text: "We understand that your work depends on your device. Our priority is fast, reliable turnaround."
  },
  {
    icon: <ThumbsUp className="w-6 h-6" />,
    title: "Customer First",
    text: "Our success is measured by your satisfaction. We go the extra mile to ensure a seamless experience."
  }
];

const TEAM = [
  {
    name: "Alex Rivera",
    role: "Lead Hardware Architect",
    bio: "15+ years of experience in high-end laptop and server motherboard repairs."
  },
  {
    name: "Sarah Chen",
    role: "System Software Specialist",
    bio: "Expert in data recovery, OS optimization, and complex software troubleshooting."
  },
  {
    name: "Marcus Thorne",
    role: "Operations Manager",
    bio: "Ensures our logistics and customer service maintain the highest industry standards."
  }
];

export default function AboutUsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-slate-900 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,97,255,0.1),transparent)] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-blue font-black text-xs uppercase tracking-[0.3em] mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight"
          >
            Redefining <span className="text-brand-blue">Tech Repair</span> <br />
            with Precision.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto"
          >
            Founded on the principle that quality tech support should be transparent, fast, and accessible to everyone.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-slate-100 rounded-3xl md:rounded-[40px] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Target className="w-32 h-32 text-slate-200" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-blue p-6 md:p-8 rounded-2xl md:rounded-3xl text-white shadow-2xl">
                <Award className="w-10 h-10 mb-4" />
                <p className="text-2xl font-black">10k+</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Repairs Done</p>
              </div>
            </motion.div>
            
            <div className="space-y-12">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue">
                    <Target className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">Our Mission</h2>
                </div>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  To provide the most reliable, transparent, and expert computer repair services in the country, bridging the gap between hardware failures and user productivity through innovation and integrity.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">Our Vision</h2>
                </div>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  To become the global standard for professional electronics maintenance, where every customer feels empowered and supported by the technology they use daily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">The Values We Live By</h2>
            <p className="text-slate-500 font-medium">These principles guide every decision we make and every repair we perform.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                  {val.icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{val.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{val.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Meet the Experts</h2>
            <p className="text-slate-500 font-medium">The skilled hands and sharp minds behind your device's recovery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="aspect-[4/5] bg-slate-100 rounded-2xl md:rounded-3xl mb-8 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-20 h-20 text-slate-200" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-1">{member.name}</h3>
                <p className="text-brand-blue text-sm font-black uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-xs mx-auto">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-24 bg-brand-blue relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.1),transparent)]" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Work with the Best</h2>
          <p className="text-white/80 text-lg font-medium max-w-2xl mx-auto mb-12">
            Are you a passionate hardware expert or software troubleshooter? We're always looking for talented individuals to join our growing family.
          </p>
          <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 active:scale-95 transition-all shadow-2xl">
            View Career Openings
          </button>
        </div>
      </section>
    </div>
  );
}
