
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function SecurityHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#030810] px-6 pb-20 pt-36 text-white">

      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_50%,#10243b_0%,#030810_65%)]"
      />

      {/* Main hero layout */}
      <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

        {/* LEFT SIDE - HEADLINE AND MESSAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
          className="relative z-10"
        >

          {/* Animated threat alert */}
          <div className="mb-8 flex items-center gap-3">

            <span
              aria-hidden="true"
              className="relative flex h-4 w-4 shrink-0"
            >

              {/* Expanding red pulse */}
              <motion.span
                animate={
                  reduceMotion
                    ? { scale: 1, opacity: 0 }
                    : {
                        scale: [1, 2.8],
                        opacity: [0.9, 0],
                      }
                }
                transition={{
                  duration: 1.8,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeOut",
                }}
                className="absolute inset-0 rounded-full bg-red-500"
              />

              {/* Glowing warning light */}
              <motion.span
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: [0.65, 1, 0.65] }
                }
                transition={{
                  duration: 1.8,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-4 w-4 rounded-full bg-red-500 shadow-[0_0_20px_#ef4444]"
              />

            </span>

            <p className="text-sm font-bold tracking-[0.18em] text-red-500 md:text-base">
              AUSTRALIA IS UNDER CYBER ATTACK.
            </p>

          </div>

          {/* Main headline */}
          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">

            Your Business
            <br />
            Could Be{" "}
            <span className="text-red-500">
              Next.
            </span>

          </h1>

          {/* Supporting message */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.4,
            }}
            className="mt-8 space-y-2 text-lg leading-relaxed text-slate-300 md:text-xl"
          >

            <p>The threats are real.</p>
            <p>The consequences can be devastating.</p>
            <p>The time to act is now.</p>

          </motion.div>

          {/* Business challenge */}
          <p className="mt-8 max-w-lg text-lg font-medium leading-relaxed text-white">
            If Australia&apos;s largest organisations are vulnerable,
            how secure is your business?
          </p>

          {/* Discover the Threat button */}
          <a
            href="#cyber-threat"
            className="group mt-10 inline-flex items-center gap-4 rounded-full border border-red-500/70 bg-red-500/10 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-red-500 hover:bg-red-500/20 hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]"
          >

            Discover the Threat

            <ArrowDown
              size={18}
              className="transition-transform group-hover:translate-y-1"
            />

          </a>

          {/* QSi Security branding */}
          <div className="mt-12 border-l-2 border-cyan-400 pl-5">

            <p className="text-3xl font-bold text-cyan-400">
              QSi Security
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Securing Australia Today. Protecting Tomorrow.
            </p>

          </div>

        </motion.div>

        {/* RIGHT SIDE - AUSTRALIAN CYBER THREAT MAP */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.96 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 1.4,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="relative w-full"
        >

          {/* Animated atmospheric glow */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? { opacity: 0.25 }
                : { opacity: [0.15, 0.45, 0.15] }
            }
            transition={{
              duration: 6,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-8 rounded-full bg-red-600/30 blur-[90px]"
          />

          {/* Australian map container */}
          <div className="relative">

            {/* Australian cyber threat image */}
            <Image
              src="/images/security/australia-cyber-threat.png"
              alt="Illustration of Australia connected by glowing cyber threat networks"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="relative h-auto w-full object-contain"
              style={{
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, rgba(0,0,0,0.9) 55%, transparent 74%)",
              }}
            />

            {/* Animated cyber scanning effect */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 75%)",
              }}
            >

              <motion.div
                initial={{ top: "-15%" }}
                animate={
                  reduceMotion
                    ? { opacity: 0 }
                    : { top: ["-15%", "110%"] }
                }
                transition={{
                  duration: 4.5,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                  repeatDelay: 0.5,
                }}
                className="absolute left-0 right-0 h-20"
              >

                {/* Scanning glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-red-500/30" />

                {/* Bright scanning line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_18px_#ef4444]" />

              </motion.div>

            </div>

          </div>

          {/* Image caption */}
          <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Australian cyber threat landscape — illustrative visualisation
          </p>

        </motion.div>

      </div>

      {/* Bottom section transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"
      />

    </section>
  );
}
