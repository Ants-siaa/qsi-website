
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  LockKeyhole,
  MessagesSquare,
  Fingerprint,
  KeyRound,
  Cpu,
  RefreshCw,
  Network,
  ClipboardCheck,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "Post-Quantum Encryption",
    description:
      "Prepare sensitive information and communications for the emerging cryptographic threats associated with quantum computing.",
    benefit:
      "Long-term protection of sensitive information.",
    icon: LockKeyhole,
  },
  {
    number: "02",
    title: "Secure Communications",
    description:
      "Strengthen the protection of information exchanged between people, organisations, electronic devices and connected systems.",
    benefit:
      "Greater confidence in digital communications.",
    icon: MessagesSquare,
  },
  {
    number: "03",
    title: "Identity & Authentication",
    description:
      "Explore advanced authentication technologies that establish trusted digital identities and strengthen protection against unauthorised access.",
    benefit:
      "Stronger digital identity and access protection.",
    icon: Fingerprint,
  },
  {
    number: "04",
    title: "Cryptographic Key Protection",
    description:
      "Protect the cryptographic keys that underpin encryption, authentication, secure transactions and trusted digital systems.",
    benefit:
      "Reduced exposure of critical security credentials.",
    icon: KeyRound,
  },
  {
    number: "05",
    title: "Hardware Security",
    description:
      "Explore semiconductor-based and hardware-enabled security technologies that strengthen protection at the device and system level.",
    benefit:
      "A stronger physical foundation of digital trust.",
    icon: Cpu,
  },
  {
    number: "06",
    title: "Cryptographic Migration",
    description:
      "Develop a structured pathway towards quantum-resistant cryptographic technologies while considering existing systems and operational requirements.",
    benefit:
      "A more manageable transition to quantum readiness.",
    icon: RefreshCw,
  },
  {
    number: "07",
    title: "Enterprise Integration",
    description:
      "Identify advanced security technologies that can complement existing business infrastructure, applications and cybersecurity strategies.",
    benefit:
      "Technology adoption aligned with business needs.",
    icon: Network,
  },
  {
    number: "08",
    title: "Security Readiness & Advisory",
    description:
      "Understand emerging technology risks, identify potential security requirements and establish a practical pathway towards implementation.",
    benefit:
      "Greater clarity and confidence in security planning.",
    icon: ClipboardCheck,
  },
];

const advantages = [
  "Complement existing cybersecurity strategies",
  "Explore internationally developed technologies",
  "Support phased technology adoption",
  "Consider hardware and software security together",
];

/* ==========================================
   COMMERCIAL SOLUTIONS SECTION
========================================== */

export default function CommercialSolutions() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="commercial-solutions"
      className="relative isolate overflow-hidden bg-[#f0f8fd] text-[#0b1f3a]"
    >

      {/* Progressive corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f0f8fd_0%,#f4faff_40%,#f7fbfe_75%,#f7fbfe_100%)]"
      />

      {/* Subtle technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] [background-image:linear-gradient(#0057b8_1px,transparent_1px),linear-gradient(90deg,#0057b8_1px,transparent_1px)] [background-size:70px_70px]"
      />

      {/* Atmospheric illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-sky-200/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">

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
          className="mx-auto max-w-6xl text-center"
        >

          <p className="mb-6 text-sm font-bold tracking-[0.22em] text-[#0057b8] md:text-base">

            COMMERCIAL SECURITY SOLUTIONS

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Advanced Security.

            <br />

            <span className="text-[#0075bf]">

              Real-World Solutions.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Bringing internationally developed security
            technologies to Australian businesses and
            critical infrastructure.

          </p>

          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            QSi is developing a commercial security
            technology offering designed to help
            organisations strengthen existing protection,
            address emerging threats and prepare for
            the next generation of digital security.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* COMMERCIAL SOLUTION CARDS */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">

          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.article
                key={solution.number}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : (index % 4) * 0.12,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -7 }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(0,87,184,0.06)] transition-shadow duration-300 hover:border-sky-300 hover:shadow-[0_15px_45px_rgba(0,87,184,0.13)]"
              >

                {/* Decorative card number */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1 select-none text-[90px] font-bold leading-none text-sky-50"
                >

                  {solution.number}

                </div>

                {/* Hover illumination */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(56,189,248,0.10),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Animated circular technology icon */}
                <div className="relative mb-7 flex h-24 w-24 items-center justify-center">

                  <motion.div
                    aria-hidden="true"
                    animate={{
                      rotate: reduceMotion ? 0 : 360,
                    }}
                    transition={{
                      duration: 35 + index * 2,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-sky-300"
                  >

                    <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#0075bf]" />

                    <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-400" />

                  </motion.div>

                  <div className="absolute inset-[7px] rounded-full border border-sky-200" />

                  <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] transition-colors duration-300 group-hover:bg-[#0057b8] group-hover:text-white">

                    <Icon
                      size={32}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                {/* Solution title */}
                <h3 className="relative text-xl font-bold leading-tight text-[#0b1f3a] md:text-2xl">

                  {solution.title}

                </h3>

                {/* Solution description */}
                <p className="relative mt-5 flex-1 text-base leading-relaxed text-slate-600">

                  {solution.description}

                </p>

                {/* Commercial benefit */}
                <div className="relative mt-7 border-t border-sky-100 pt-5">

                  <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-[#0075bf]">

                    POTENTIAL BUSINESS BENEFIT

                  </p>

                  <div className="flex items-start gap-2.5">

                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-[#0075bf]"
                      aria-hidden="true"
                    />

                    <p className="text-sm font-semibold leading-relaxed text-[#0b1f3a]">

                      {solution.benefit}

                    </p>

                  </div>

                </div>

                {/* Animated bottom accent */}
                <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] via-[#0075bf] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100" />

              </motion.article>
            );
          })}

        </div>

        {/* TECHNOLOGY ADOPTION MESSAGE */}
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

          <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#0b1f3a] md:text-4xl">

            Advanced Protection.

            <span className="text-[#0075bf]">

              {" "}Practical Adoption.

            </span>

          </h3>

          <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-slate-600">

            Introducing advanced security technologies
            does not necessarily require replacing an
            entire technology infrastructure. A carefully
            planned approach can help organisations
            evaluate new technologies alongside their
            existing systems and operational requirements.

          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">

            {advantages.map((advantage, index) => (

              <motion.div
                key={advantage}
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
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion
                    ? 0
                    : index * 0.1,
                }}
                className="flex items-center gap-4 rounded-xl border border-sky-200/70 bg-white/80 p-5 text-left"
              >

                <CheckCircle2
                  size={24}
                  strokeWidth={1.7}
                  className="shrink-0 text-[#0075bf]"
                  aria-hidden="true"
                />

                <span className="font-medium leading-relaxed text-slate-700">

                  {advantage}

                </span>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* COMMERCIAL ENQUIRY BANNER */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 1,
          }}
          className="relative isolate mx-auto mt-20 overflow-hidden rounded-[2rem] bg-[#0057b8] px-7 py-14 text-center text-white shadow-[0_20px_60px_rgba(0,87,184,0.20)] md:mt-24 md:px-16 md:py-20"
        >

          {/* Corporate blue gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#004a9e_0%,#0057b8_35%,#0075bf_75%,#168dce_100%)]"
          />

          {/* Atmospheric cyan illumination */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? { opacity: 0.3 }
                : { opacity: [0.2, 0.5, 0.2] }
            }
            transition={{
              duration: 7,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-20 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-300/30 blur-3xl"
          />

          {/* Decorative technology rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-36 -top-24 -z-10 h-[420px] w-[420px] rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-12 -z-10 h-[330px] w-[330px] rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -right-20 -z-10 h-[450px] w-[450px] rounded-full border border-white/10"
          />

          {/* Banner shield */}
          <div className="relative mx-auto mb-9 flex h-28 w-28 items-center justify-center">

            <motion.div
              aria-hidden="true"
              animate={{
                rotate: reduceMotion ? 0 : 360,
              }}
              transition={{
                duration: 40,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-200/70"
            >

              <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_15px_rgba(103,232,249,0.9)]" />

            </motion.div>

            <div className="absolute inset-2 rounded-full border border-white/30" />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/10">

              <ShieldCheck
                size={46}
                strokeWidth={1.4}
                aria-hidden="true"
              />

            </div>

          </div>

          <p className="mb-6 text-xs font-bold tracking-[0.22em] text-cyan-100 md:text-sm">

            START PROTECTING YOUR FUTURE

          </p>

          <h3 className="mx-auto max-w-5xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">

            You Don&apos;t Have to Replace Everything

            <br className="hidden md:block" />

            <span className="text-cyan-100">

              {" "}to Start Protecting Your Future.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-sky-50 md:text-xl">

            Explore how advanced cybersecurity,
            post-quantum cryptography and hardware-based
            security technologies could complement
            your existing infrastructure.

          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-sky-100">

            Whether you are beginning to assess emerging
            security threats or already planning your
            transition towards quantum-resistant
            technologies, QSi welcomes the opportunity
            to discuss your requirements.

          </p>

          {/* Customer enquiry button */}
          <motion.a
            href="/#contact"
            whileHover={
              reduceMotion
                ? undefined
                : { scale: 1.035 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.98 }
            }
            className="group mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-base font-bold text-[#0057b8] shadow-lg transition-colors duration-300 hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:px-9 md:py-5 md:text-lg"
          >

            Discuss Your Security Requirements

            <ArrowRight
              size={22}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />

          </motion.a>

          <p className="mt-7 text-sm font-medium text-sky-100">

            Australian businesses. International technology.
            A stronger digital future.

          </p>

        </motion.div>

        {/* Commercial availability clarification */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">

          The solution areas outlined above represent
          QSi&apos;s developing commercial security
          technology portfolio. Specific product
          availability, technical capabilities and
          implementation requirements are subject to
          technology evaluation and commercial arrangements.

        </p>

        {/* TRANSITION TO INDUSTRIES */}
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
          className="mx-auto mt-20 max-w-5xl text-center"
        >

          <h3 className="text-2xl font-bold leading-tight text-[#0b1f3a] md:text-4xl">

            Cybersecurity Is Not Limited

            <br />

            <span className="text-[#0075bf]">

              to One Industry.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            Every connected organisation has information,
            infrastructure and operations worth protecting.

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
