
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ShieldCheck,
  LockKeyhole,
  Cpu,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

const technologies = [
  {
    number: "01",
    action: "PROTECT",
    title: "Advanced Cybersecurity",
    subtitle:
      "Protecting your business in an increasingly connected world.",
    description:
      "As organisations become increasingly dependent on digital systems, protecting information, communications and critical infrastructure has never been more important.",
    detail:
      "QSi is working to bring advanced security technologies to Australian organisations, helping strengthen existing cybersecurity strategies and reduce exposure to evolving threats.",
    capabilities: [
      "Secure communications",
      "Data and information protection",
      "Identity and authentication",
      "Critical infrastructure protection",
    ],
  },
  {
    number: "02",
    action: "PREPARE",
    title: "Post-Quantum Cryptography",
    subtitle:
      "Preparing today for the cryptographic threats of tomorrow.",
    description:
      "Quantum computing has the potential to undermine some of the cryptographic technologies that currently protect our most sensitive information.",
    detail:
      "QSi is exploring internationally developed post-quantum cryptographic technologies that could help Australian organisations prepare for this transition without waiting for quantum computing to become a practical security threat.",
    capabilities: [
      "Quantum-resistant cryptographic technologies",
      "Long-term information protection",
      "Cryptographic migration",
      "Quantum readiness assessments",
    ],
  },
  {
    number: "03",
    action: "STRENGTHEN",
    title: "Semiconductor Hardware Security",
    subtitle:
      "Building security into the foundations of technology.",
    description:
      "Effective cybersecurity extends beyond software. Semiconductor devices and hardware-based security technologies can provide an additional foundation of trust within digital systems.",
    detail:
      "Drawing on QSi's semiconductor expertise, we aim to introduce technologies that strengthen security at the device, component and system level.",
    capabilities: [
      "Hardware-based cryptographic protection",
      "Secure key storage",
      "Hardware roots of trust",
      "Embedded and semiconductor security",
    ],
  },
];

/* ==========================================
   ADVANCED CYBERSECURITY GRAPHIC
========================================== */

function CybersecurityGraphic() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center">

      {/* Atmospheric background */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { scale: 1, opacity: 0.3 }
            : {
                scale: [0.9, 1.15, 0.9],
                opacity: [0.2, 0.4, 0.2],
              }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-[12%] rounded-full bg-sky-300/40 blur-3xl"
      />

      {/* Outer technology ring */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: 45,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-[7%] rounded-full border border-dashed border-sky-500/50"
      >

        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index * 45 * Math.PI) / 180;

          return (
            <div
              key={index}
              style={{
                left: `${50 + 50 * Math.cos(angle)}%`,
                top: `${50 + 50 * Math.sin(angle)}%`,
              }}
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#0075bf] shadow-[0_0_15px_rgba(0,117,191,0.5)]"
            />
          );
        })}

      </motion.div>

      {/* Network connections */}
      <svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >

        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index * 45 * Math.PI) / 180;

          return (
            <line
              key={index}
              x1={150 + 65 * Math.cos(angle)}
              y1={150 + 65 * Math.sin(angle)}
              x2={150 + 110 * Math.cos(angle)}
              y2={150 + 110 * Math.sin(angle)}
              stroke="#0284c7"
              strokeWidth="1.5"
              strokeOpacity="0.3"
            />
          );
        })}

      </svg>

      {/* Inner rings */}
      <div className="absolute inset-[15%] rounded-full border border-sky-400/30" />

      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduceMotion ? 0 : -360,
        }}
        transition={{
          duration: 28,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-[22%] rounded-full border-2 border-transparent border-l-sky-500 border-r-sky-500"
      />

      {/* Central shield */}
      <motion.div
        animate={
          reduceMotion
            ? { scale: 1 }
            : { scale: [1, 1.04, 1] }
        }
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative flex h-[43%] w-[43%] items-center justify-center rounded-full border border-sky-300 bg-white shadow-[0_0_50px_rgba(14,165,233,0.25)]"
      >

        <ShieldCheck
          strokeWidth={1.3}
          className="h-[65%] w-[65%] text-[#0057b8]"
          aria-hidden="true"
        />

      </motion.div>

    </div>
  );
}

/* ==========================================
   POST-QUANTUM CRYPTOGRAPHY GRAPHIC
========================================== */

function QuantumGraphic() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center">

      {/* Quantum atmospheric glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { scale: 1, opacity: 0.3 }
            : {
                scale: [0.85, 1.15, 0.85],
                opacity: [0.2, 0.5, 0.2],
              }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-[15%] rounded-full bg-cyan-300/40 blur-3xl"
      />

      {/* Rotating quantum orbital system */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={{
          duration: 50,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "linear",
        }}
        className="absolute inset-0"
      >

        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
        >

          {[0, 60, 120].map((angle, index) => (

            <g
              key={angle}
              transform={`rotate(${angle} 160 160)`}
            >

              <ellipse
                cx="160"
                cy="160"
                rx="143"
                ry="58"
                fill="none"
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />

              <ellipse
                cx="160"
                cy="160"
                rx="133"
                ry="48"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="0.8"
                strokeOpacity="0.3"
              />

              <motion.circle
                r="5"
                fill="#06b6d4"
                stroke="white"
                strokeWidth="1.5"
                initial={{
                  cx: 303,
                  cy: 160,
                }}
                animate={{
                  cx: reduceMotion
                    ? 303
                    : [303, 160, 17, 160, 303],
                  cy: reduceMotion
                    ? 160
                    : [160, 218, 160, 102, 160],
                }}
                transition={{
                  duration: reduceMotion ? 0 : 5 + index,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                  delay: reduceMotion ? 0 : index * 0.7,
                }}
              />

            </g>

          ))}

        </svg>

      </motion.div>

      {/* Central quantum-resistant lock */}
      <div className="relative flex h-[37%] w-[37%] items-center justify-center rounded-full border border-cyan-300 bg-white shadow-[0_0_45px_rgba(6,182,212,0.25)]">

        <LockKeyhole
          strokeWidth={1.4}
          className="h-[58%] w-[58%] text-[#0057b8]"
          aria-hidden="true"
        />

      </div>

      {/* Outer orbital boundary */}
      <div
        aria-hidden="true"
        className="absolute inset-[3%] rounded-full border border-dashed border-sky-400/20"
      />

    </div>
  );
}

/* ==========================================
   SEMICONDUCTOR HARDWARE SECURITY GRAPHIC
========================================== */

function HardwareGraphic() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center">

      {/* Silicon atmospheric glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { opacity: 0.3 }
            : { opacity: [0.2, 0.5, 0.2] }
        }
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
        }}
        className="absolute inset-[15%] rounded-full bg-sky-300/40 blur-3xl"
      />

      {/* Animated semiconductor circuit */}
      <svg
        viewBox="0 0 320 320"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >

        {[0, 90, 180, 270].map((angle, side) => (

          <g
            key={angle}
            transform={`rotate(${angle} 160 160)`}
          >

            {[110, 135, 160, 185, 210].map((x, index) => (

              <g key={x}>

                {/* Circuit traces */}
                <path
                  d={`M${x} 92 V52 H${x + (index - 2) * 8} V20`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />

                {/* Connection terminal */}
                <circle
                  cx={x + (index - 2) * 8}
                  cy="20"
                  r="4"
                  fill="#38bdf8"
                />

                {/* Animated electrical signal */}
                <motion.circle
                  cx={x}
                  r="3.5"
                  fill="#06b6d4"
                  initial={{ cy: 52 }}
                  animate={{
                    cy: reduceMotion
                      ? 52
                      : [52, 92],
                    opacity: reduceMotion
                      ? 1
                      : [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: reduceMotion ? 0 : Infinity,
                    delay: reduceMotion
                      ? 0
                      : index * 0.25 + side * 0.15,
                    ease: "linear",
                  }}
                />

              </g>

            ))}

          </g>

        ))}

        {/* Semiconductor package */}
        <rect
          x="84"
          y="84"
          width="152"
          height="152"
          rx="16"
          fill="#dbeafe"
          stroke="#0057b8"
          strokeWidth="2"
        />

        <rect
          x="96"
          y="96"
          width="128"
          height="128"
          rx="10"
          fill="#0057b8"
        />

        <rect
          x="106"
          y="106"
          width="108"
          height="108"
          rx="8"
          fill="#0075bf"
          stroke="#7dd3fc"
          strokeWidth="1"
        />

      </svg>

      {/* Secure silicon core */}
      <motion.div
        animate={
          reduceMotion
            ? { scale: 1 }
            : { scale: [1, 1.05, 1] }
        }
        transition={{
          duration: 4,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative flex h-[25%] w-[25%] items-center justify-center rounded-xl border border-cyan-200/60 bg-white/10 shadow-[0_0_25px_rgba(103,232,249,0.35)]"
      >

        <ShieldCheck
          strokeWidth={1.4}
          className="h-[70%] w-[70%] text-white"
          aria-hidden="true"
        />

      </motion.div>

    </div>
  );
}

/* ==========================================
   MAIN SECURITY TECHNOLOGIES SECTION
========================================== */

export default function SecurityTechnologies() {
  const reduceMotion = useReducedMotion();

  const graphics = [
    CybersecurityGraphic,
    QuantumGraphic,
    HardwareGraphic,
  ];

  return (
    <section
      id="security-technologies"
      className="relative isolate overflow-hidden bg-[#d6edfa] text-[#0b1f3a]"
    >

      {/* Light corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#d6edfa_0%,#e0f2fc_35%,#eaf5fc_75%,#eaf5fc_100%)]"
      />

      {/* Subtle technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(#0057b8_1px,transparent_1px),linear-gradient(90deg,#0057b8_1px,transparent_1px)] [background-size:70px_70px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">

        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="mx-auto max-w-5xl text-center"
        >

          <p className="mb-6 text-sm font-bold tracking-[0.22em] text-[#0057b8] md:text-base">

            OUR TECHNOLOGY PLATFORM

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Technology That Protects.

            <br />

            <span className="text-[#0075bf]">

              Security That Evolves.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Three complementary technology platforms.

            <br className="hidden md:block" />

            One integrated approach to security.

          </p>

          <div className="mx-auto mt-10 h-px max-w-3xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* THREE ALTERNATING TECHNOLOGY PANELS */}
        <div className="mt-16 space-y-10 md:mt-20 md:space-y-14">

          {technologies.map((technology, index) => {
            const Graphic = graphics[index];
            const reversed = index % 2 !== 0;

            return (
              <motion.article
                key={technology.number}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 35 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.9,
                }}
                className="group relative overflow-hidden rounded-3xl border border-sky-200/80 bg-white/90 shadow-[0_12px_45px_rgba(0,87,184,0.07)] transition-shadow duration-500 hover:shadow-[0_15px_55px_rgba(0,87,184,0.12)]"
              >

                {/* Decorative background number */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 select-none text-[160px] font-bold leading-none text-sky-100/60 md:text-[240px] ${
                    reversed ? "left-4" : "right-4"
                  }`}
                >

                  {technology.number}

                </div>

                <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-14">

                  {/* TECHNOLOGY CONTENT */}
                  <div
                    className={
                      reversed
                        ? "lg:order-2"
                        : "lg:order-1"
                    }
                  >

                    {/* Technology identifier */}
                    <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-4 py-2">

                      <span className="text-sm font-bold text-[#0057b8]">

                        {technology.number}

                      </span>

                      <span className="h-4 w-px bg-sky-300" />

                      <span className="text-xs font-bold tracking-[0.18em] text-[#0075bf]">

                        {technology.action}

                      </span>

                    </div>

                    <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#0b1f3a] md:text-4xl">

                      {technology.title}

                    </h3>

                    <p className="mt-5 text-lg font-semibold leading-relaxed text-[#0075bf] md:text-xl">

                      {technology.subtitle}

                    </p>

                    <p className="mt-6 leading-relaxed text-slate-600 md:text-lg">

                      {technology.description}

                    </p>

                    <p className="mt-4 leading-relaxed text-slate-600">

                      {technology.detail}

                    </p>

                    {/* Technology capabilities */}
                    <div className="mt-8 space-y-4 border-t border-sky-100 pt-7">

                      <p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#0057b8]">

                        TECHNOLOGY FOCUS AREAS

                      </p>

                      {technology.capabilities.map(
                        (capability, capabilityIndex) => (

                          <motion.div
                            key={capability}
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, x: -12 }
                            }
                            whileInView={{
                              opacity: 1,
                              x: 0,
                            }}
                            viewport={{ once: true }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.5,
                              delay: reduceMotion
                                ? 0
                                : capabilityIndex * 0.12,
                            }}
                            className="flex items-start gap-3"
                          >

                            <CheckCircle2
                              size={21}
                              strokeWidth={1.8}
                              className="mt-0.5 shrink-0 text-[#0075bf]"
                              aria-hidden="true"
                            />

                            <span className="font-medium leading-relaxed text-slate-700">

                              {capability}

                            </span>

                          </motion.div>

                        )
                      )}

                    </div>

                  </div>

                  {/* ANIMATED TECHNOLOGY GRAPHIC */}
                  <div
                    className={`relative flex items-center justify-center ${
                      reversed
                        ? "lg:order-1"
                        : "lg:order-2"
                    }`}
                  >

                    <Graphic />

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* CLOSING TECHNOLOGY MESSAGE */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="mx-auto mt-20 max-w-5xl text-center md:mt-28"
        >

          <div className="mx-auto mb-12 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-sky-200 bg-white shadow-[0_0_30px_rgba(0,117,191,0.12)]">

            <Cpu
              size={40}
              strokeWidth={1.4}
              className="text-[#0057b8]"
              aria-hidden="true"
            />

          </div>

          <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#0b1f3a] md:text-5xl">

            Security Is More Than Software.

          </h3>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">

            From the silicon inside a device to the
            systems that connect an entire organisation,
            security should be considered at every level
            of the technology infrastructure.

          </p>

          <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold leading-relaxed text-[#0075bf] md:text-xl">

            Stronger foundations. Smarter protection.
            Greater resilience.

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
            className="mt-10 flex justify-center"
          >

            <ArrowDown
              size={30}
              strokeWidth={1.5}
              className="text-[#0075bf]"
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
