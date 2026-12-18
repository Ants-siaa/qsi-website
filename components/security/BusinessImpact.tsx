
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import {
  Lock,
  Database,
  CreditCard,
  Factory,
  PhoneCall,
  Clock,
} from "lucide-react";

const consequences = [
  {
    icon: Lock,
    text: "Your employees cannot access their systems.",
  },
  {
    icon: Database,
    text: "Your customer information may have been stolen.",
  },
  {
    icon: CreditCard,
    text: "Your financial transactions are disrupted.",
  },
  {
    icon: Factory,
    text: "Your business operations come to a standstill.",
  },
  {
    icon: PhoneCall,
    text: "Your customers are demanding answers.",
  },
  {
    icon: Clock,
    text: "Every hour of downtime is costing you money.",
  },
];

export default function BusinessImpact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="business-impact"
      className="relative isolate overflow-hidden bg-[#1d3854] text-white"
    >

      {/* CINEMATIC OFFICE IMAGE */}
      <div className="relative h-[260px] w-full overflow-hidden sm:h-[380px] md:h-[460px] lg:h-[550px]">

        <motion.div
          initial={
            reduceMotion
              ? false
              : { scale: 1 }
          }
          whileInView={{
            scale: reduceMotion ? 1 : 1.08,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 18,
            ease: "linear",
          }}
          className="absolute inset-0"
        >

          <Image
            src="/images/security/business-cyber-attack.png"
            alt="Illustration of an Australian office with computer monitors displaying cybersecurity breach warnings"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

        </motion.div>

        {/* Blue atmospheric overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#15273c]/15"
        />

        {/* Blend previous section into the office image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#15273c] via-[#15273c]/40 to-transparent"
        />

        {/* Blend image into the content below */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1b3048] via-[#1b3048]/70 to-transparent"
        />

        {/* Subtle red atmospheric glow */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { opacity: 0.1 }
              : { opacity: [0.05, 0.2, 0.05] }
          }
          transition={{
            duration: 5,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(239,68,68,0.25),transparent_55%)]"
        />

      </div>

      {/* MAIN CONTENT BACKGROUND */}
      <div className="relative bg-[linear-gradient(180deg,#1b3048_0%,#1d3854_35%,#194064_78%,#10395c_100%)]">

        {/* Subtle blue atmospheric glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,rgba(0,117,191,0.12),transparent_70%)]"
        />

        {/* MAIN CONTENT */}
        <div className="relative mx-auto -mt-8 max-w-7xl px-6 pb-24 md:pb-32">

          {/* Section heading */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
            }}
            className="mx-auto max-w-5xl text-center"
          >

            <p className="mb-6 text-sm font-bold tracking-[0.22em] text-red-400 md:text-base">
              IMAGINE TOMORROW MORNING
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

              You Arrive at Work.

              <br />

              Your Systems Are{" "}

              <span className="text-red-400">
                Down.
              </span>

            </h2>

          </motion.div>

          {/* BUSINESS CONSEQUENCES */}
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.18,
                },
              },
            }}
            className="mx-auto mt-14 max-w-3xl"
          >

            {consequences.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.text}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: -20,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                    },
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    ease: "easeOut",
                  }}
                  className="group flex items-center gap-5 border-b border-[#45617c]/60 py-5 last:border-b-0 md:gap-7"
                >

                  {/* Illuminated red icon */}
                  <motion.div
                    variants={{
                      hidden: {
                        opacity: 0,
                        scale: 0.8,
                      },
                      visible: {
                        opacity: 1,
                        scale: 1,
                      },
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                    }}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-red-400/30 bg-red-500/10 shadow-[0_0_20px_rgba(239,68,68,0.08)] transition-all duration-300 group-hover:border-red-400/60 group-hover:bg-red-500/20 group-hover:shadow-[0_0_25px_rgba(239,68,68,0.2)] md:h-16 md:w-16"
                  >

                    <Icon
                      size={28}
                      className="text-red-400"
                      aria-hidden="true"
                    />

                  </motion.div>

                  {/* Consequence text */}
                  <p className="text-lg font-medium leading-relaxed text-slate-200 transition-colors group-hover:text-white md:text-xl">

                    {item.text}

                  </p>

                </motion.div>
              );
            })}

          </motion.div>

          {/* GLOWING RED DIVIDER */}
          <div className="relative mx-auto mt-16 max-w-5xl">

            <div className="h-px w-full bg-gradient-to-r from-transparent via-red-400 to-transparent" />

            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? { opacity: 0.6 }
                  : { opacity: [0.3, 0.9, 0.3] }
              }
              transition={{
                duration: 4,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/4 right-1/4 top-0 h-[2px] bg-red-400 blur-sm"
            />

          </div>

          {/* CLOSING BUSINESS QUESTION */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
            className="mx-auto mt-16 max-w-5xl text-center"
          >

            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">

              How Long Could Your Business Survive?

            </h3>

            {/* Hours, days and weeks */}
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: reduceMotion ? 0 : 0.45,
                  },
                },
              }}
              className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 md:gap-x-8"
            >

              {["Hours?", "Days?", "Weeks?"].map((word) => (

                <motion.span
                  key={word}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 10,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                  }}
                  className="text-2xl font-semibold text-slate-300 md:text-3xl"
                >

                  {word}

                </motion.span>

              ))}

            </motion.div>

            {/* Transition to the quantum threat */}
            <motion.p
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 15 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.5,
              }}
              className="mx-auto mt-12 max-w-4xl text-2xl font-bold leading-relaxed text-red-400 md:text-3xl"
            >

              And what if the next generation of cyber threats
              is even more sophisticated?

            </motion.p>

          </motion.div>

          {/* Bottom glowing divider */}
          <div className="relative mx-auto mt-16 max-w-5xl">

            <div className="h-px w-full bg-gradient-to-r from-transparent via-red-400/70 to-transparent" />

            <div
              aria-hidden="true"
              className="absolute left-1/3 right-1/3 top-0 h-px bg-red-400 blur-sm"
            />

          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Illustrative scenario — potential consequences of a
            significant cybersecurity incident.
          </p>

        </div>

      </div>

    </section>
  );
}
