
"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  useReducedMotion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

import {
  Cpu,
  Globe2,
  LockKeyhole,
  Building2,
  Settings,
  Handshake,
  ShieldCheck,
  Network,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

const differentiators = [
  {
    title: "Semiconductor Expertise",
    icon: Cpu,
    description:
      "Understanding technology from the silicon level through to advanced electronic systems, supported by decades of semiconductor industry experience.",
    benefit:
      "Security thinking that begins at the hardware level.",
  },
  {
    title: "International Relationships",
    icon: Globe2,
    description:
      "Established international industry connections and ongoing discussions with developers of advanced security and post-quantum technologies.",
    benefit:
      "Connecting Australian industry with global innovation.",
  },
  {
    title: "Future-Focused Security",
    icon: LockKeyhole,
    description:
      "Exploring technologies designed to address emerging security challenges, including quantum-resistant cryptography and hardware-based protection.",
    benefit:
      "Preparing for tomorrow's security challenges today.",
  },
  {
    title: "Australian Commercial Focus",
    icon: Building2,
    description:
      "Developing commercial pathways to introduce advanced international security technologies into Australian businesses and critical infrastructure.",
    benefit:
      "International technology with Australian industry in mind.",
  },
  {
    title: "Practical Engineering Approach",
    icon: Settings,
    description:
      "Focusing on technology suitability, system compatibility, integration, validation and real-world operational requirements.",
    benefit:
      "Technology selected around practical business needs.",
  },
  {
    title: "Collaborative Development",
    icon: Handshake,
    description:
      "Working towards technology solutions aligned with individual business requirements through collaboration with industry and international technology developers.",
    benefit:
      "Building relationships around shared security objectives.",
  },
];

/* ==========================================
   ANIMATED EXPERIENCE COUNTER
========================================== */

function ExperienceCounter() {
  const reduceMotion = useReducedMotion();
  const counterRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.3,
  });

  const count = useMotionValue(0);
  const rounded = useTransform(count, (value) =>
    Math.round(value)
  );

  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const unsubscribe = rounded.on(
      "change",
      (value) => setDisplayCount(value)
    );

    return unsubscribe;
  }, [rounded]);

  useEffect(() => {
    if (reduceMotion) {
      count.set(40);
      return;
    }

    if (!isInView) return;

    const animation = animate(count, 40, {
      duration: 2.5,
      ease: "easeOut",
    });

    return () => animation.stop();
  }, [count, isInView, reduceMotion]);

  return (
    <div
      ref={counterRef}
      className="relative mx-auto max-w-5xl"
    >

      <div className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[360px] sm:w-[360px]">

        {/* Atmospheric illumination */}
        <div
          aria-hidden="true"
          className="absolute inset-5 rounded-full bg-sky-200/30 blur-3xl"
        />

        {/* Outer rotating technology ring */}
        <motion.div
          aria-hidden="true"
          animate={{
            rotate: reduceMotion ? 0 : 360,
          }}
          transition={{
            duration: 65,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-dashed border-sky-400"
        >

          {[0, 90, 180, 270].map((angle) => (
            <div
              key={angle}
              className="absolute inset-0"
              style={{
                transform: `rotate(${angle}deg)`,
              }}
            >
              <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#0075bf] shadow-[0_0_12px_rgba(0,117,191,0.5)]" />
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
            duration: 45,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
          className="absolute inset-4 rounded-full border border-sky-200"
        >

          <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400" />

          <div className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#0057b8]" />

        </motion.div>

        <div className="absolute inset-8 rounded-full border border-sky-100" />

        {/* Central experience counter */}
        <div className="relative flex h-[210px] w-[210px] flex-col items-center justify-center rounded-full border border-sky-200 bg-white shadow-[0_0_60px_rgba(0,117,191,0.10)] sm:h-[280px] sm:w-[280px]">

          <Cpu
            size={42}
            strokeWidth={1.3}
            className="mb-3 text-[#0075bf]"
            aria-hidden="true"
          />

          <div
            aria-hidden="true"
            className="text-7xl font-bold leading-none tracking-tight text-[#0057b8] sm:text-8xl"
          >

            {reduceMotion ? 40 : displayCount}+

          </div>

          <p className="mt-3 text-lg font-bold tracking-[0.2em] text-[#0075bf] sm:text-xl">

            YEARS

          </p>

          <span className="sr-only">
            More than 40 years of semiconductor industry
            experience within QSi leadership.
          </span>

        </div>

      </div>

      {/* Experience description */}
      <div className="mt-10 text-center">

        <h3 className="text-2xl font-bold leading-tight text-[#0b1f3a] md:text-4xl">

          Semiconductor Industry

          <br />

          <span className="text-[#0075bf]">

            Leadership Experience.

          </span>

        </h3>

        <p className="mt-5 text-base font-medium leading-relaxed text-slate-600 md:text-lg">

          Manufacturing · Engineering · Research &amp;
          Development

        </p>

        <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-slate-600">

          QSi&apos;s technical leadership brings more
          than four decades of semiconductor industry
          experience, spanning advanced manufacturing,
          engineering, research and development,
          technology management and international
          industry collaboration.

        </p>

      </div>

    </div>
  );
}

/* ==========================================
   WHY QSI SECURITY
========================================== */

export default function WhyQSiSecurity() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-qsi-security"
      className="relative isolate overflow-hidden bg-white text-[#0b1f3a]"
    >

      {/* Corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f4faff_40%,#f7fbfe_75%,#ffffff_100%)]"
      />

      {/* Subtle atmospheric illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-40 -z-10 h-[600px] w-[600px] rounded-full bg-sky-100/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-40 -z-10 h-[600px] w-[600px] rounded-full bg-cyan-100/30 blur-3xl"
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

            THE QSi DIFFERENCE

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            A Different Perspective.

            <br />

            <span className="text-[#0075bf]">

              A Stronger Foundation.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Connecting semiconductor expertise with
            the next generation of digital security.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* EXPERIENCE COUNTER */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.96 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 1,
          }}
          className="mt-16 md:mt-24"
        >

          <ExperienceCounter />

        </motion.div>

        {/* QSI DIFFERENTIATION MESSAGE */}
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

            Understanding Technology

            <br />

            <span className="text-[#0075bf]">

              From the Silicon Level Up.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            QSi approaches cybersecurity from a
            different perspective, recognising the
            importance of security from the hardware
            level through to complete technology systems.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Our ambition is to bridge the gap between
            international security technology innovation
            and practical Australian commercial adoption.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            We believe that the future of cybersecurity
            requires an integrated approach that considers
            hardware, cryptography, software, infrastructure
            and the evolving needs of industry.

          </p>

        </motion.div>

        {/* DIFFERENTIATORS HEADING */}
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
          className="mx-auto mt-24 max-w-5xl text-center"
        >

          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

            WHY ENGAGE WITH QSi?

          </p>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Six Reasons.

            <br />

            <span className="text-[#0075bf]">

              One Shared Security Vision.

            </span>

          </h3>

        </motion.div>

        {/* SIX DIFFERENTIATOR CARDS */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {differentiators.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : (index % 3) * 0.15,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -6 }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200 bg-white p-8 shadow-[0_8px_30px_rgba(0,87,184,0.06)] transition-shadow duration-300 hover:border-sky-400 hover:shadow-[0_18px_45px_rgba(0,87,184,0.13)]"
              >

                {/* Decorative card illumination */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(56,189,248,0.08),transparent_60%)]"
                />

                {/* Animated technology icon */}
                <div className="relative mb-8 flex h-24 w-24 items-center justify-center">

                  <motion.div
                    aria-hidden="true"
                    animate={{
                      rotate: reduceMotion ? 0 : 360,
                    }}
                    transition={{
                      duration: 35 + index * 4,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-sky-400"
                  >

                    <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0075bf]" />

                  </motion.div>

                  <div className="absolute inset-2 rounded-full border border-sky-200" />

                  <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] transition-colors duration-300 group-hover:bg-[#0057b8] group-hover:text-white">

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <h4 className="relative text-2xl font-bold leading-tight text-[#0b1f3a]">

                  {item.title}

                </h4>

                <p className="relative mt-5 flex-1 leading-relaxed text-slate-600">

                  {item.description}

                </p>

                <div className="relative my-7 h-px bg-sky-100" />

                <p className="relative font-semibold leading-relaxed text-[#0057b8]">

                  {item.benefit}

                </p>

                {/* Animated bottom accent */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] via-[#0075bf] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                />

              </motion.article>
            );
          })}

        </div>

        {/* COMMERCIAL POSITIONING BANNER */}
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
          className="relative isolate mx-auto mt-24 max-w-6xl overflow-hidden rounded-[2rem] bg-[#0057b8] px-7 py-16 text-center text-white md:px-16 md:py-20"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#004a9e_0%,#0057b8_45%,#0075bf_100%)]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-3xl"
          />

          {/* Connected technology icons */}
          <div className="mx-auto mb-12 flex items-center justify-center gap-3 sm:gap-6">

            {[Cpu, Network, ShieldCheck].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 sm:gap-6"
                >

                  {index > 0 && (
                    <div className="relative h-[2px] w-5 overflow-hidden bg-white/30 sm:w-12">

                      <motion.div
                        aria-hidden="true"
                        animate={{
                          left: reduceMotion
                            ? "40%"
                            : ["-30%", "100%"],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: reduceMotion ? 0 : Infinity,
                          ease: "linear",
                        }}
                        className="absolute top-0 h-full w-1/3 bg-cyan-200"
                      />

                    </div>
                  )}

                  <motion.div
                    animate={
                      reduceMotion
                        ? { y: 0 }
                        : { y: [0, -5, 0] }
                    }
                    transition={{
                      duration: 4,
                      repeat: reduceMotion ? 0 : Infinity,
                      delay: index * 0.5,
                      ease: "easeInOut",
                    }}
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 sm:h-24 sm:w-24"
                  >

                    <Icon
                      size={36}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                  </motion.div>

                </div>
              )
            )}

          </div>

          <h3 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">

            From Silicon

            <br />

            <span className="text-cyan-100">

              to Secure Systems.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-sky-50 md:text-xl">

            Technical understanding. International
            innovation. Australian commercial ambition.

          </p>

          <div className="mx-auto my-10 h-px max-w-3xl bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />

          <p className="mx-auto max-w-4xl text-lg leading-relaxed text-sky-100 md:text-xl">

            QSi aims to become a trusted Australian
            commercial partner for advanced security
            technologies, helping organisations explore
            practical solutions for today&apos;s challenges
            and tomorrow&apos;s emerging threats.

          </p>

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
            className="group mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-[#0057b8] shadow-lg transition-colors hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:text-lg"
          >

            Start a Conversation with QSi

            <ArrowRight
              size={22}
              strokeWidth={2}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />

          </motion.a>

        </motion.div>

        {/* Capability clarification */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">

          Industry experience refers to QSi&apos;s
          technical leadership. Security technology
          supply and integration capabilities remain
          subject to commercial development, technology
          evaluation and agreement.

        </p>

        {/* TRANSITION TO RESOURCES */}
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
          className="mx-auto mt-24 max-w-5xl text-center"
        >

          <h3 className="text-2xl font-bold leading-tight md:text-4xl">

            Knowledge Is the First Step

            <br />

            <span className="text-[#0075bf]">

              Towards Stronger Security.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            Explore the information, technologies and
            resources shaping the future of digital
            protection.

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
