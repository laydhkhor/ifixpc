/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "../components/Hero";
import FeaturedBar from "../components/FeaturedBar";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import Stats from "../components/Stats";
import Reviews from "../components/Reviews";
import Pricing from "../components/Pricing";
import AboutUs from "../components/AboutUs";
import DashboardSection from "../components/DashboardSection";
import ContactCTA from "../components/ContactCTA";
import { motion } from "motion/react";

export default function HomePage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-950 text-slate-200"
    >
      <Hero />
      <FeaturedBar />
      <Services />
      <AboutUs />
      <HowItWorks />
      <Stats />
      <Pricing />
      <Reviews />
      <DashboardSection />
      <div id="contact">
        <ContactCTA />
      </div>
    </motion.div>
  );
}
