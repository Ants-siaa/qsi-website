
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ShieldCheck,
  LockKeyhole,
  Building2,
  ArrowRight,
  ArrowUp,
} from "lucide-react";

const priorities = [
  {
    icon: ShieldCheck,
    title: "Protect Today",
    description:
      "Explore opportunities to strengthen your existing security infrastructure.",
  },
  {
    icon: LockKeyhole,
    title: "Prepare for Tomorrow",
    description:
      "Begin preparing your organisation for emerging quantum computing threats.",
  },
  {
    icon: Building2,
    title: "Strengthen Your Business",
    description:
      "Build a more resilient foundation for your organisation's digital future.",
  },
];

/* ==========================================
   ANIMATED SECURITY SHIELD
========================================== */

function FinalSecurityShield() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[240px] w-[240px] items-center justify-center sm:h-[320px] sm:w-[320px] md:h-[360px] md:w-[360px]">

      {/* Atmospheric illumination */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { opacity: 0.5 }
            : {
                opacity: [0.3, 0.7, 0.3],
                scale: [0.95, 1.1, 0.95],
              }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-5 rounded-full bg-cyan-300/30 blur-3xl"
      />

      {/* Outer rotating technology ring */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: 60,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 rounded-full border border-dashed border-cyan-200/60"
      >

        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <div
            key={angle}
            className="absolute inset-0"
            style={{
              transform: `rotate(${angle}deg)`,
            }}
          >

            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 shadow-[0_0_18px_rgba(165,243,252,0.9)]" />

          </div>
        ))}

      </motion.div>

      {/* Counter-rotating inner ring */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduceMotion ? 0 : -360,
        }}
        transition={{
          duration: 40,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-5 rounded-full border border-white/30"
      >

        <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />

        <div className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-200" />

      </motion.div>

      {/* Inner security rings */}
      <div className="absolute inset-10 rounded-full border border-cyan-100/25" />

      <div className="absolute inset-14 rounded-full border border-white/15" />

      {/* Pulsing security wave */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { opacity: 0 }
            : {
                scale: [0.8, 1.4],
                opacity: [0.6, 0],
              }
        }
        transition={{
          duration: 4,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeOut",
        }}
        className="absolute inset-12 rounded-full border border-cyan-100"
      />

      {/* Central security shield */}
      <motion.div
        animate={
          reduceMotion
            ? { y: 0 }
            : { y: [0, -6, 0] }
        }
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative flex h-[145px] w-[145px] items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-[0_0_70px_rgba(103,232,249,0.25)] sm:h-[200px] sm:w-[200px] md:h-[220px] md:w-[220px]"
      >

        <ShieldCheck
          strokeWidth={1.15}
          className="h-24 w-24 text-white drop-shadow-[0_0_18px_rgba(165,243,252,0.6)] sm:h-32 sm:w-32"
          aria-hidden="true"
        />

      </motion.div>

    </div>
  );
}

/* ==========================================
   FINAL COMMERCIAL CONTACT SECTION
========================================== */

export default function SecurityContact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="security-contact"
      className="relative isolate overflow-hidden bg-[#0057b8] text-white"
    >

      {/* Main corporate gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(160deg,#0075bf_0%,#0057b8_40%,#004a9e_75%,#0b1f3a_100%)]"
      />

      {/* Atmospheric background illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 -z-10 h-[650px] w-[650px] rounded-full bg-cyan-300/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/3 -z-10 h-[650px] w-[650px] rounded-full bg-sky-300/15 blur-3xl"
      />

      {/* Digital technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      {/* Moving background illumination */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { x: "0%" }
            : { x: ["-100%", "200%"] }
        }
        transition={{
          duration: 18,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/2 bg-gradient-to-r from-transparent via-cyan-200/5 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* Animated security shield */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.9 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
          }}
        >

          <FinalSecurityShield />

        </motion.div>

        {/* FINAL COMMERCIAL MESSAGE */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="mx-auto mt-14 max-w-6xl text-center"
        >

          <p className="mb-7 text-sm font-bold tracking-[0.25em] text-cyan-100 md:text-base">

            YOUR SECURITY. YOUR FUTURE.

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">

            Don&apos;t Wait Until Your Business

            <br className="hidden md:block" />

            <span className="text-cyan-100">

              {" "}Becomes the Next Headline.

            </span>

          </h2>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />

          <p className="mx-auto mt-10 max-w-4xl text-xl font-medium leading-relaxed text-sky-50 md:text-2xl">

            The threats are real.

            <br />

            The technologies are emerging.

            <br />

            <span className="font-bold text-cyan-100">

              The opportunity to prepare is now.

            </span>

          </p>

          <p className="mx-auto mt-9 max-w-4xl text-base leading-relaxed text-sky-100 md:text-xl">

            Whether you&apos;re looking to strengthen
            your existing cybersecurity infrastructure,
            prepare for the quantum era or explore
            advanced hardware-based security, the
            conversation starts here.

          </p>

        </motion.div>

        {/* THREE SECURITY PRIORITIES */}
        <div className="mx-auto mt-20 grid max-w-6xl gap-7 md:grid-cols-3">

          {priorities.map((priority, index) => {
            const Icon = priority.icon;

            return (
              <motion.article
                key={priority.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="group rounded-3xl border border-white/20 bg-white/[0.07] p-8 text-center backdrop-blur-sm transition-colors hover:border-cyan-200/60 hover:bg-white/[0.12]"
              >

                <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">

                  <motion.div
                    aria-hidden="true"
                    animate={{
                      rotate: reduceMotion ? 0 : 360,
                    }}
                    transition={{
                      duration: 35 + index * 5,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-cyan-200/60"
                  >

                    <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100" />

                  </motion.div>

                  <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/20 bg-white/10">

                    <Icon
                      size={36}
                      strokeWidth={1.5}
                      className="text-cyan-100"
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <h3 className="text-2xl font-bold leading-tight">

                  {priority.title}

                </h3>

                <p className="mt-5 leading-relaxed text-sky-100">

                  {priority.description}

                </p>

              </motion.article>
            );
          })}

        </div>

        {/* COMMERCIAL ENQUIRY */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="mx-auto mt-20 max-w-5xl text-center"
        >

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Your Next Step

            <br />

            <span className="text-cyan-100">

              Starts with a Conversation.

            </span>

          </h3>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-sky-100 md:text-xl">

            Talk to QSi about your organisation&apos;s
            security requirements, emerging technology
            opportunities and potential pathways
            towards stronger digital protection.

          </p>

          {/* Primary commercial contact button */}
          <motion.a
            href="/#contact"
            whileHover={
              reduceMotion
                ? undefined
                : { scale: 1.04 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.98 }
            }
            className="group mt-10 inline-flex items-center justify-center gap-4 rounded-full bg-white px-8 py-5 text-lg font-bold text-[#0057b8] shadow-[0_10px_40px_rgba(0,0,0,0.2)] transition-colors hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-12 md:text-xl"
          >

            Talk to QSi Security

            <ArrowRight
              size={25}
              strokeWidth={2}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />

          </motion.a>

          <p className="mt-6 text-sm leading-relaxed text-sky-100">

            Commercial Enquiries · Technology Collaboration
            · Security Opportunities

          </p>

        </motion.div>

        {/* FINAL QSI SECURITY BRANDING */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mt-24 max-w-5xl border-t border-white/20 pt-16 text-center"
        >

          <p className="text-6xl font-bold leading-none tracking-tight md:text-8xl">

            QSi

          </p>

          <p className="mt-4 text-xl font-semibold tracking-[0.4em] text-cyan-100 md:text-3xl">

            SECURITY

          </p>

          <div className="mx-auto my-9 h-px max-w-sm bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />

          <p className="text-2xl font-semibold leading-relaxed md:text-4xl">

            Securing Australia Today.

            <br />

            <span className="text-cyan-100">

              Protecting Tomorrow.

            </span>

          </p>

          <p className="mt-8 text-sm font-medium tracking-wide text-sky-100 md:text-base">

            An initiative of QSi Semiconductors

          </p>

          <p className="mx-auto mt-6 max-w-3xl text-xs leading-relaxed text-sky-100/80">

            QSi Security is an emerging commercial
            initiative. Technology availability,
            implementation and supply arrangements
            remain subject to evaluation and agreement.

          </p>

        </motion.div>

        {/* RETURN TO TOP */}
        <div className="mt-16 flex justify-center">

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "instant" : "smooth",
              })
            }
            className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-sky-100 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >

            <ArrowUp
              size={18}
              className="transition-transform motion-safe:group-hover:-translate-y-1"
              aria-hidden="true"
            />

            Back to Top

          </button>

        </div>

      </div>

    </section>
  );
}
