/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  CalendarDays,
  Home,
  PhoneCall,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import LazyImage from "./LazyImage";

const heroImage = new URL(
  "../../assets/heroimage.png",
  import.meta.url
).href;

export default function Hero() {
  return (
    <section className="relative z-0 overflow-hidden bg-[#030a1d] pt-20 lg:pt-24">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[650px] w-[850px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute left-[35%] top-[20%] h-[450px] w-[450px] rounded-full bg-blue-500/5 blur-[120px]" />

        <div
          className="
            absolute inset-0 opacity-[0.05]
            [background-image:linear-gradient(rgba(59,130,246,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.2)_1px,transparent_1px)]
            [background-size:45px_45px]
          "
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid items-end gap-5 lg:grid-cols-[43%_57%] lg:gap-0">
          {/* Left content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative z-20 pb-4 pt-6 text-center lg:pb-12 lg:pt-4 lg:text-left"
          >
            {/* Trusted badge */}
            <div
              className="
                mb-6 inline-flex items-center gap-2
                rounded-full border border-blue-500/20
                bg-blue-500/10 px-3 py-2
                backdrop-blur-md
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

              <span className="text-[10px] font-bold uppercase tracking-wide text-blue-400 sm:text-[11px]">
                #1 Trusted PC Repair Service
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                mb-5 text-[42px] font-extrabold
                leading-[1.04] tracking-[-0.035em]
                text-white
                sm:text-[52px]
                lg:text-[54px]
                xl:text-[62px]
              "
            >
              <span className="block">Fast &amp; Reliable</span>

              <span
                className="
                  block bg-gradient-to-r
                  from-blue-500 via-blue-500 to-blue-400
                  bg-clip-text text-transparent
                "
              >
                Computer Repair
              </span>

              <span className="block">Services</span>
            </h1>

            {/* Description */}
            <p
              className="
                mx-auto mb-8 max-w-[500px]
                text-sm leading-7 text-slate-300
                sm:text-base
                lg:mx-0
              "
            >
              Expert Laptop &amp; Desktop Repair, Home Service,
              <br className="hidden xl:block" />
              {" "}
              Virus Removal &amp; Hardware Upgrades.
            </p>

            {/* Action buttons */}
            <div className="mb-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/services"
                className="
                  flex h-[54px] w-full items-center
                  justify-center gap-3 rounded-lg
                  bg-blue-600 px-7 text-sm font-bold
                  text-white
                  shadow-[0_10px_30px_rgba(37,99,235,0.3)]
                  transition duration-300
                  hover:-translate-y-0.5 hover:bg-blue-500
                  active:translate-y-0
                  sm:w-auto
                "
              >
                <CalendarDays className="h-[18px] w-[18px]" />
                Book Service Now
              </Link>

              <a
                href="tel:+919876543210"
                className="
                  flex h-[54px] w-full items-center
                  justify-center gap-3 rounded-lg
                  border border-white/50
                  bg-white/[0.03] px-7
                  text-sm font-bold text-white
                  transition duration-300
                  hover:-translate-y-0.5
                  hover:border-blue-400
                  hover:bg-white/[0.07]
                  active:translate-y-0
                  sm:w-auto
                "
              >
                <PhoneCall className="h-[18px] w-[18px]" />
                Call Technician
              </a>
            </div>

            {/* Customer statistics */}
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row lg:justify-start">
              {/* Happy customers */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[1, 2, 3, 4].map((customer) => (
                    <div
                      key={customer}
                      className="
                        h-9 w-9 overflow-hidden
                        rounded-full border-2
                        border-[#030a1d] bg-slate-800
                      "
                    >
                      <LazyImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=customer-${customer}`}
                        alt={`Customer ${customer}`}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>

                <div className="text-left">
                  <p className="text-base font-bold leading-none text-white">
                    5000+
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    Happy Customers
                  </p>
                </div>
              </div>

              <div className="hidden h-10 w-px bg-white/20 sm:block" />

              {/* Rating */}
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center gap-2 sm:justify-start">
                  <p className="text-base font-bold leading-none text-white">
                    4.9
                  </p>

                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-1 text-[11px] text-slate-400">
                  Customer Rating
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              y: 18,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
              duration: 0.5,
            }}
            className="
              relative z-20 mx-auto
              w-[128px] rounded-2xl
              border border-blue-500/80
              bg-[#06152f]/95
              mb-8
              px-3 py-4 text-center
              shadow-[0_0_25px_rgba(0,102,255,0.45)]
              backdrop-blur-xl
              lg:absolute
              lg:mb-0
              lg:right-[1%]
              lg:top-[17%]
              xl:right-[2%]
            "
          >
            <div
              className="
                mx-auto mb-3 flex h-11 w-11
                items-center justify-center
                rounded-xl border border-blue-500/70
                bg-blue-600/10
                shadow-[0_0_18px_rgba(37,99,235,0.4)]
              "
            >
              <Home className="h-6 w-6 text-blue-500" />
            </div>

            <p className="text-xs font-bold leading-[1.35] text-white">
              Doorstep
              <br />
              Service
              <br />
              Available
            </p>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="
              relative z-10 mx-auto
              flex w-full items-end justify-center pb-5
              lg:mx-0 lg:min-h-[500px] lg:justify-end lg:pb-6
            "
          >
            {/* Technician image */}
            <LazyImage
              src={heroImage}
              alt="Computer technician repairing a desktop computer"
              loading="eager"
              wrapperClassName="
                pointer-events-none relative z-10
                aspect-[6967/3921] w-full max-w-[780px]
                -translate-y-4
                sm:-translate-y-5
                lg:w-[124%]
                lg:max-w-none
                lg:translate-x-[3%]
                lg:-translate-y-8
                xl:w-[128%]
                xl:-translate-y-10
              "
              className="
                h-full w-full
                select-none object-contain
                drop-shadow-[0_20px_50px_rgba(0,0,0,0.55)]
              "
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
