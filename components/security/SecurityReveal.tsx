
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ShieldCheck,
  Shield,
  LockKeyhole,
  Cpu,
  ArrowDown,
} from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Advanced Cybersecurity",
    description:
      "Protecting organisations, digital infrastructure and sensitive information.",
  },
  {
    icon: LockKeyhole,
    title: "Post-Quantum Cryptography",
    description:
      "Preparing Australian organisations for the next generation of cryptographic threats.",
  },
  {
    icon: Cpu,
    title: "Semiconductor Hardware Security",
    description:
      "Building stronger foundations for security at the hardware and silicon level.",
  },
];

export default function SecurityReveal() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="qsi-security"
      className="relative isolate overflow-hidden bg-[#0075bf] text-white"
    >

      {/* PROGRESSIVE CORPORATE BLUE BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0075bf_0%,#087fc7_35%,#168dce_70%,#2698d4_100%)]"
      />

      {/* Atmospheric cyan lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_25%,rgba(103,232,249,0.25),transparent_55%)]"
      />

      {/* Technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:60px_60px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 md:pb-28 md:pt-20">

        {/* ANIMATED SECURITY SHIELD */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.85 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1.4,
          }}
          className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center md:max-w-[460px]"
        >

          {/* Breathing atmospheric halo */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? { scale: 1, opacity: 0.3 }
                : {
                    scale: [0.9, 1.12, 0.9],
                    opacity: [0.2, 0.45, 0.2],
                  }
            }
            transition={{
              duration: 6,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[80%] w-[80%] rounded-full bg-cyan-300/40 blur-3xl"
          />

          {/* Outer rotating technology ring */}
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: reduceMotion ? 0 : 360,
            }}
            transition={{
              duration: 55,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="absolute inset-[5%] rounded-full border border-dashed border-cyan-100/60"
          >

            {Array.from({ length: 12 }).map((_, index) => {
              const angle = (index * 30 * Math.PI) / 180;

              return (
                <span
                  key={index}
                  style={{
                    left: `${50 + 50 * Math.cos(angle)}%`,
                    top: `${50 + 50 * Math.sin(angle)}%`,
                  }}
                  className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 shadow-[0_0_15px_#a5f3fc]"
                />
              );
            })}

          </motion.div>

          {/* Stationary outer ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[10%] rounded-full border border-white/20"
          />

          {/* Counter-rotating inner ring */}
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: reduceMotion ? 0 : -360,
            }}
            transition={{
              duration: 35,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="absolute inset-[16%] rounded-full border-2 border-transparent border-l-cyan-200/80 border-r-cyan-200/80"
          />

          {/* Inner technology ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[23%] rounded-full border border-cyan-100/40"
          />

          {/* Rotating illuminated connection points */}
          <motion.div
            aria-hidden="true"
            animate={{
              rotate: reduceMotion ? 0 : 360,
            }}
            transition={{
              duration: 25,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="absolute inset-[23%] rounded-full"
          >

            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_#ffffff]" />

            <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_20px_#a5f3fc]" />

          </motion.div>

          {/* Central illuminated shield */}
          <motion.div
            animate={
              reduceMotion
                ? { scale: 1 }
                : { scale: [1, 1.035, 1] }
            }
            transition={{
              duration: 5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-[43%] w-[43%] items-center justify-center rounded-full border border-cyan-100/60 bg-white/10 shadow-[0_0_70px_rgba(165,243,252,0.35)] backdrop-blur-sm"
          >

            <ShieldCheck
              strokeWidth={1.25}
              className="h-[65%] w-[65%] text-white drop-shadow-[0_0_15px_rgba(165,243,252,0.8)]"
              aria-hidden="true"
            />

          </motion.div>

        </motion.div>

        {/* QSI SECURITY BRAND REVEAL */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1,
          }}
          className="mx-auto max-w-6xl text-center"
        >

          <p className="mb-5 text-sm font-bold tracking-[0.4em] text-cyan-100 md:text-base">

            INTRODUCING

          </p>

          <h2 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">

            QSi{" "}

            <span className="font-light tracking-wide">
              SECURITY
            </span>

          </h2>

          <p className="mt-6 text-lg font-medium tracking-wide text-cyan-100 md:text-2xl">

            Securing Australia Today. Protecting Tomorrow.

          </p>

        </motion.div>

        {/* ILLUMINATED CORPORATE DIVIDER */}
        <div className="relative mx-auto mt-14 max-w-4xl">

          <div className="h-px bg-gradient-to-r from-transparent via-cyan-100 to-transparent" />

          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? { opacity: 0.5 }
                : { opacity: [0.3, 1, 0.3] }
            }
            transition={{
              duration: 5,
              repeat: reduceMotion ? 0 : Infinity,
            }}
            className="absolute left-1/4 right-1/4 top-0 h-[2px] bg-cyan-100 blur-sm"
          />

        </div>

        {/* CENTRAL MESSAGE */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1,
          }}
          className="mx-auto mt-16 max-w-6xl text-center"
        >

          <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-6xl">

            The Threat Is Real.

            <br />

            <span className="text-cyan-100">

              So Is the Opportunity to Protect Yourself.

            </span>

          </h3>

          <p className="mt-10 text-2xl font-semibold tracking-wide text-white md:text-4xl">

            From Silicon to Secure Systems.

          </p>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-blue-50 md:text-xl">

            QSi Security brings together semiconductor
            expertise, advanced cybersecurity and
            quantum-resistant technologies with the
            objective of helping Australian organisations
            protect their information, infrastructure
            and operations.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-blue-50 md:text-lg">

            Our vision is to make internationally developed
            security technologies accessible to Australian
            industry, supporting the evaluation, introduction
            and integration of advanced solutions that
            address both today's cybersecurity challenges
            and tomorrow&apos;s emerging threats.

          </p>

        </motion.div>

        {/* THREE TECHNOLOGY PILLARS */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.2,
              },
            },
          }}
          className="mx-auto mt-20 grid max-w-6xl gap-10 md:grid-cols-3 md:gap-8"
        >

          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 30,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                }}
                className="group text-center"
              >

                {/* Circular technology icon */}
                <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center md:h-36 md:w-36">

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-white/40 transition-all duration-500 group-hover:scale-110 group-hover:border-white/80"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full border border-cyan-100/40"
                  />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[0_0_35px_rgba(165,243,252,0.35)] transition-transform duration-500 group-hover:scale-105 md:h-28 md:w-28">

                    <Icon
                      size={48}
                      strokeWidth={1.5}
                      className="text-[#0057b8]"
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <h4 className="text-xl font-bold leading-tight text-white md:text-2xl">

                  {pillar.title}

                </h4>

                <p className="mx-auto mt-4 max-w-xs text-base leading-relaxed text-blue-50">

                  {pillar.description}

                </p>

              </motion.div>
            );
          })}

        </motion.div>

        {/* TRANSITION TO TECHNOLOGY SECTION */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="mx-auto mt-20 max-w-4xl text-center"
        >

          <p className="text-2xl font-semibold leading-relaxed text-white md:text-3xl">

            A Stronger Foundation for Australia's
            Digital Future.

          </p>

          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? { y: 0 }
                : { y: [0, 8, 0] }
            }
            transition={{
              duration: 2.5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="mt-8 flex justify-center"
          >

            <ArrowDown
              size={32}
              strokeWidth={1.5}
              className="text-cyan-100"
            />

          </motion.div>

        </motion.div>

      </div>

      {/* TRANSITION FROM CORPORATE BLUE TO PALE BLUE */}
      <div
        aria-hidden="true"
        className="h-32 bg-[linear-gradient(180deg,#2698d4_0%,#59b1df_25%,#91ccea_50%,#b9e0f4_75%,#d6edfa_100%)] md:h-48"
      />

    </section>
  );
}
