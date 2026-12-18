
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import {
  Database,
  Lock,
  Unlock,
  ArrowDown,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

const stages = [
  {
    period: "TODAY",
    title: "Harvest",
    description:
      "Cybercriminals can collect encrypted information, even if they cannot currently read it.",
    icon: Database,
    colour: "#fca5a5",
  },
  {
    period: "TOMORROW",
    title: "Store",
    description:
      "Stolen encrypted information can be retained for years, waiting for more powerful decryption technologies to become available.",
    icon: Lock,
    colour: "#fcd34d",
  },
  {
    period: "THE FUTURE",
    title: "Decrypt",
    description:
      "Sufficiently powerful quantum computers could break certain public-key cryptographic methods used to protect information today.",
    icon: Unlock,
    colour: "#fca5a5",
  },
];

export default function QuantumThreat() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="quantum-threat"
      className="relative isolate overflow-hidden bg-[#10395c] text-white"
    >

      {/* CINEMATIC QUANTUM COMPUTER IMAGE */}
      <div className="relative h-[260px] w-full overflow-hidden sm:h-[380px] md:h-[460px] lg:h-[550px]">

        <motion.div
          initial={reduceMotion ? false : { scale: 1 }}
          whileInView={{
            scale: reduceMotion ? 1 : 1.06,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 20,
            ease: "linear",
          }}
          className="absolute inset-0"
        >

          <Image
            src="/images/security/quantum-threat.png"
            alt="Illustration of a quantum computer connected to a glowing digital padlock"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

        </motion.div>

        {/* Subtle blue image overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#10395c]/10"
        />

        {/* Blend previous section into the image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#10395c] via-[#10395c]/40 to-transparent"
        />

        {/* Blend image into the content below */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#12466e] via-[#12466e]/70 to-transparent"
        />

        {/* Atmospheric blue glow */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { opacity: 0.1 }
              : { opacity: [0.05, 0.25, 0.05] }
          }
          transition={{
            duration: 6,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_50%,rgba(34,211,238,0.25),transparent_60%)]"
        />

      </div>

      {/* PROGRESSIVELY BRIGHTER BLUE BACKGROUND */}
      <div className="relative bg-[linear-gradient(180deg,#12466e_0%,#155782_25%,#12659a_55%,#0871b0_82%,#0075bf_100%)]">

        {/* Atmospheric cyan lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(34,211,238,0.12),transparent_65%)]"
        />

        {/* MAIN CONTENT */}
        <div className="relative mx-auto -mt-8 max-w-7xl px-6 pb-24 md:pb-32">

          {/* Section introduction */}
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

            <p className="mb-6 text-sm font-bold tracking-[0.2em] text-cyan-300 md:text-base">

              THE NEXT GENERATION OF CYBER THREATS

            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

              What Protects Your Business Today

              <br className="hidden lg:block" />

              {" "}May Not Protect It{" "}

              <span className="text-red-300">
                Tomorrow.
              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-blue-50 md:text-xl">

              Quantum computing has the potential to
              fundamentally change the cybersecurity
              landscape.

            </p>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-blue-100 md:text-lg">

              Many of the cryptographic systems that protect
              our communications, financial transactions
              and confidential information rely on
              mathematical problems that conventional
              computers find extremely difficult to solve.

              Sufficiently powerful quantum computers could
              solve some of these problems far more efficiently.

            </p>

          </motion.div>

          {/* GLOWING CYAN DIVIDER */}
          <div className="relative mx-auto mt-16 max-w-5xl">

            <div className="h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? { opacity: 0.5 }
                  : { opacity: [0.3, 1, 0.3] }
              }
              transition={{
                duration: 4,
                repeat: reduceMotion ? 0 : Infinity,
              }}
              className="absolute left-1/3 right-1/3 top-0 h-[2px] bg-cyan-300 blur-sm"
            />

          </div>

          {/* HARVEST NOW DECRYPT LATER */}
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
            className="mx-auto mt-16 max-w-5xl text-center"
          >

            <h3 className="text-4xl font-bold tracking-tight text-red-300 md:text-5xl">

              Harvest Now. Decrypt Later.

            </h3>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-blue-100">

              The quantum threat is not simply a problem
              for the future. Information collected today
              could remain valuable to attackers for
              many years.

            </p>

          </motion.div>

          {/* ANIMATED THREE-STAGE PROCESS */}
          <div className="mx-auto mt-16 max-w-4xl">

            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <div key={stage.title}>

                  <motion.article
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: -25 }
                    }
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.8,
                      delay: reduceMotion ? 0 : index * 0.15,
                    }}
                    className="group flex items-center gap-5 rounded-2xl border border-[#467da2] bg-[#16486d] bg-[linear-gradient(135deg,#19476b_0%,#16486d_50%,#1b557e_100%)] p-5 shadow-[0_8px_35px_rgba(0,30,60,0.12)] transition-colors duration-300 hover:border-cyan-300/60 md:gap-8 md:p-8"
                  >

                    {/* Illuminated stage icon */}
                    <motion.div
                      animate={
                        reduceMotion
                          ? { scale: 1 }
                          : { scale: [1, 1.05, 1] }
                      }
                      transition={{
                        duration: 3,
                        repeat: reduceMotion ? 0 : Infinity,
                        delay: index * 0.5,
                        ease: "easeInOut",
                      }}
                      style={{
                        color: stage.colour,
                        borderColor: `${stage.colour}55`,
                        backgroundColor: `${stage.colour}12`,
                        boxShadow: `0 0 30px ${stage.colour}18`,
                      }}
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border md:h-24 md:w-24"
                    >

                      <Icon
                        size={36}
                        aria-hidden="true"
                      />

                    </motion.div>

                    {/* Stage description */}
                    <div>

                      <p
                        style={{ color: stage.colour }}
                        className="mb-2 text-xs font-bold tracking-[0.2em] md:text-sm"
                      >

                        {stage.period}

                      </p>

                      <h4 className="text-2xl font-bold text-white md:text-3xl">

                        {stage.title}

                      </h4>

                      <p className="mt-3 text-sm leading-relaxed text-blue-50 md:text-lg">

                        {stage.description}

                      </p>

                    </div>

                  </motion.article>

                  {/* Animated data connector */}
                  {index < stages.length - 1 && (

                    <div
                      aria-hidden="true"
                      className="relative mx-auto flex h-20 w-12 items-center justify-center overflow-hidden"
                    >

                      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-red-300/60 via-cyan-300/80 to-red-300/60" />

                      {!reduceMotion &&
                        [0, 1, 2].map((particle) => (

                          <motion.span
                            key={particle}
                            initial={{
                              y: -40,
                              opacity: 0,
                            }}
                            animate={{
                              y: [-40, 40],
                              opacity: [0, 1, 1, 0],
                            }}
                            transition={{
                              duration: 1.8,
                              repeat: Infinity,
                              delay: particle * 0.6,
                              ease: "linear",
                            }}
                            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]"
                          />

                        ))}

                      <ArrowDown
                        size={22}
                        className="relative text-cyan-100"
                      />

                    </div>

                  )}

                </div>
              );
            })}

          </div>

          {/* LONG-TERM DATA EXPOSURE MESSAGE */}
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
            className="mx-auto mt-20 max-w-5xl text-center"
          >

            <div className="mb-12 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

            <h3 className="text-3xl font-bold leading-tight md:text-5xl">

              The Information You Protect Today
              Could Be Exposed Years From Now.

            </h3>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-blue-100">

              Medical records, intellectual property,
              government information, financial records
              and commercially sensitive information
              may need to remain confidential for decades.

              Protecting that information requires
              planning beyond today&apos;s security requirements.

            </p>

          </motion.div>

          {/* INTRODUCTION TO POST-QUANTUM CRYPTOGRAPHY */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
            className="relative mx-auto mt-20 max-w-6xl overflow-hidden rounded-3xl border border-cyan-300/40 bg-[#125c8d] bg-[linear-gradient(135deg,#164d75_0%,#125c8d_55%,#126b9d_100%)] p-8 shadow-[0_0_60px_rgba(34,211,238,0.12)] md:p-14"
          >

            {/* Cyan background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_20%,rgba(34,211,238,0.22),transparent_65%)]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

              {/* PQC message */}
              <div>

                <p className="mb-5 text-sm font-bold tracking-[0.18em] text-cyan-200">

                  THE GOOD NEWS

                </p>

                <h3 className="text-3xl font-bold leading-tight md:text-4xl">

                  The Technology to Prepare
                  Is Already Here.

                </h3>

                <p className="mt-6 text-lg leading-relaxed text-blue-50">

                  Post-quantum cryptography, or PQC,
                  introduces new cryptographic methods
                  designed to resist attacks from both
                  conventional and quantum computers.

                </p>

                <p className="mt-5 leading-relaxed text-blue-100">

                  These technologies can operate on
                  conventional computing systems.
                  Organisations do not need to own
                  quantum computers to begin preparing
                  for the quantum era.

                </p>

                <p className="mt-6 leading-relaxed text-blue-100">

                  Early preparation can help organisations
                  identify vulnerable cryptography,
                  evaluate suitable technologies and
                  plan a controlled migration towards
                  quantum-resistant security.

                </p>

              </div>

              {/* Animated protective shield */}
              <div className="relative flex min-h-[260px] items-center justify-center">

                <motion.div
                  aria-hidden="true"
                  animate={
                    reduceMotion
                      ? { scale: 1, opacity: 0.2 }
                      : {
                          scale: [0.9, 1.2, 0.9],
                          opacity: [0.15, 0.4, 0.15],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl"
                />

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
                  className="absolute h-60 w-60 rounded-full border border-dashed border-cyan-200/60"
                />

                <div
                  aria-hidden="true"
                  className="absolute h-48 w-48 rounded-full border border-cyan-200/30"
                />

                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-cyan-200/60 bg-cyan-300/15 shadow-[0_0_50px_rgba(103,232,249,0.3)]">

                  <ShieldCheck
                    size={84}
                    className="text-cyan-200"
                    aria-hidden="true"
                  />

                </div>

                <div className="absolute bottom-0 flex items-center gap-2 text-sm font-semibold text-cyan-100">

                  <Cpu size={18} />

                  Quantum-resistant cryptography

                </div>

              </div>

            </div>

          </motion.div>

          {/* FINAL TRANSITION MESSAGE */}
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
            className="mx-auto mt-24 max-w-5xl text-center"
          >

            <h3 className="text-4xl font-bold leading-tight text-white md:text-6xl">

              The Time to Prepare Is Now.

            </h3>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-blue-50 md:text-xl">

              Preparing for tomorrow&apos;s threats begins
              with understanding the technologies
              available today.

            </p>

          </motion.div>

          {/* TECHNICAL REFERENCES */}
          <div className="mx-auto mt-16 max-w-4xl border-t border-cyan-200/30 pt-8 text-center">

            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-blue-100">

              Further Information

            </p>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">

              <a
                href="https://csrc.nist.gov/projects/post-quantum-cryptography"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-50 transition-colors hover:text-cyan-100"
              >

                NIST — Post-Quantum Cryptography

                <ArrowUpRight size={15} />

              </a>

              <a
                href="https://www.cyber.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-50 transition-colors hover:text-cyan-100"
              >

                Australian Signals Directorate

                <ArrowUpRight size={15} />

              </a>

            </div>

            <p className="mx-auto mt-6 max-w-3xl text-xs leading-relaxed text-blue-100">

              Quantum computers have not publicly demonstrated
              the ability to break widely deployed RSA and
              elliptic-curve cryptography at practical key sizes.
              The timeline for such capabilities remains uncertain.
              Post-quantum cryptography addresses specific
              cryptographic risks and complements, rather than
              replaces, broader cybersecurity measures.

            </p>

          </div>

        </div>

      </div>

      {/* Seamless transition into QSi Security */}
      <div
        aria-hidden="true"
        className="h-16 bg-[#0075bf]"
      />

    </section>
  );
}
