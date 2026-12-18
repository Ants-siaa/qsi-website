
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  MessagesSquare,
  ClipboardCheck,
  FlaskConical,
  Network,
  ShieldCheck,
  CheckCircle2,
  Clock,
  CalendarDays,
  Rocket,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Initial Consultation",
    icon: MessagesSquare,
    description:
      "Understand your business, existing infrastructure, security concerns and future requirements.",
    activities: [
      "Understand business requirements",
      "Identify security priorities",
      "Review existing infrastructure",
    ],
    outcome: "Identify your security priorities.",
  },
  {
    number: "02",
    title: "Technology Evaluation",
    icon: ClipboardCheck,
    description:
      "Identify suitable security technologies and assess their compatibility with your existing systems.",
    activities: [
      "Evaluate available technologies",
      "Assess system compatibility",
      "Identify integration opportunities",
    ],
    outcome: "Establish a technology adoption strategy.",
  },
  {
    number: "03",
    title: "Pilot & Validation",
    icon: FlaskConical,
    description:
      "Evaluate selected technologies within a controlled environment before considering wider deployment.",
    activities: [
      "Define pilot requirements",
      "Evaluate technology performance",
      "Validate operational suitability",
    ],
    outcome: "Build confidence before implementation.",
  },
  {
    number: "04",
    title: "Integration & Deployment",
    icon: Network,
    description:
      "Plan and introduce suitable security technologies into your operational environment.",
    activities: [
      "Develop an integration plan",
      "Coordinate phased deployment",
      "Support operational transition",
    ],
    outcome: "Transition towards stronger protection.",
  },
  {
    number: "05",
    title: "Ongoing Security Readiness",
    icon: ShieldCheck,
    description:
      "Review technology performance, emerging threats and future security requirements.",
    activities: [
      "Review security performance",
      "Monitor technology developments",
      "Plan future security improvements",
    ],
    outcome: "Maintain long-term security resilience.",
  },
];

const timeframes = [
  {
    title: "Days",
    subtitle: "Initial Discussions",
    icon: Clock,
    description:
      "Begin understanding your organisation's requirements, security priorities and potential technology opportunities.",
  },
  {
    title: "Weeks",
    subtitle: "Potential Evaluation",
    icon: CalendarDays,
    description:
      "Where suitable technologies are available, initial evaluation and pilot planning could potentially begin within weeks.",
  },
  {
    title: "Phased",
    subtitle: "Implementation",
    icon: Rocket,
    description:
      "Introduce validated technologies through a structured deployment programme aligned with your business requirements.",
  },
];

/* ==========================================
   IMPLEMENTATION ROADMAP
========================================== */

export default function ImplementationRoadmap() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="implementation-roadmap"
      className="relative isolate overflow-hidden bg-white text-[#0b1f3a]"
    >

      {/* Light atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f4faff_45%,#ffffff_100%)]"
      />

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

            YOUR PATH TO IMPLEMENTATION

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Your Journey to a More

            <br />

            <span className="text-[#0075bf]">

              Secure Future Starts Here.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            A practical, structured approach to
            introducing advanced security technologies
            into your organisation.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Adopting advanced cybersecurity and
            post-quantum security technologies does
            not necessarily require replacing your
            entire technology infrastructure.

            QSi aims to help Australian organisations
            identify suitable solutions and develop
            practical pathways towards stronger
            digital protection.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* ROADMAP HEADING */}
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
          className="mt-20 text-center"
        >

          <h3 className="text-3xl font-bold leading-tight md:text-4xl">

            From Initial Conversation

            <br />

            <span className="text-[#0075bf]">

              to Practical Protection.

            </span>

          </h3>

        </motion.div>

        {/* FIVE-STAGE IMPLEMENTATION ROADMAP */}
        <div className="relative mt-16 lg:mt-24">

          {/* Desktop connection line */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-14 hidden h-[3px] overflow-hidden rounded-full bg-sky-200 lg:block"
          >

            <motion.div
              initial={false}
              animate={{
                left: reduceMotion ? "40%" : ["-15%", "100%"],
              }}
              transition={{
                duration: 5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute top-0 h-full w-[15%] bg-gradient-to-r from-transparent via-[#0075bf] to-transparent"
            />

          </div>

          {/* Mobile connection line */}
          <div
            aria-hidden="true"
            className="absolute bottom-20 left-10 top-10 w-[2px] overflow-hidden bg-sky-200 lg:hidden"
          >

            <motion.div
              initial={false}
              animate={{
                top: reduceMotion ? "40%" : ["-10%", "100%"],
              }}
              transition={{
                duration: 7,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute left-0 h-24 w-full bg-gradient-to-b from-transparent via-[#0075bf] to-transparent"
            />

          </div>

          <div className="relative grid gap-8 lg:grid-cols-5 lg:gap-4">

            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.article
                  key={stage.number}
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
                      : index * 0.15,
                  }}
                  className="group relative flex gap-5 lg:flex-col lg:items-center lg:gap-0"
                >

                  {/* Animated stage icon */}
                  <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white lg:mb-8 lg:h-28 lg:w-28">

                    <motion.div
                      aria-hidden="true"
                      animate={{
                        rotate: reduceMotion ? 0 : 360,
                      }}
                      transition={{
                        duration: 30 + index * 3,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 rounded-full border border-dashed border-sky-400"
                    >

                      <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]" />

                    </motion.div>

                    <div className="absolute inset-2 rounded-full border border-sky-200 bg-sky-50" />

                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0057b8] text-white shadow-[0_0_25px_rgba(0,87,184,0.2)] transition-colors duration-300 group-hover:bg-[#0075bf] lg:h-20 lg:w-20">

                      <Icon
                        size={34}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                    </div>

                  </div>

                  {/* Stage content card */}
                  <div className="relative flex flex-1 flex-col overflow-hidden rounded-3xl border border-sky-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(0,87,184,0.05)] transition-all duration-300 group-hover:border-sky-400 group-hover:shadow-[0_15px_40px_rgba(0,87,184,0.12)] lg:w-full">

                    <p className="mb-4 text-xs font-bold tracking-[0.18em] text-[#0075bf]">

                      STAGE {stage.number}

                    </p>

                    <h4 className="text-xl font-bold leading-tight text-[#0b1f3a] lg:min-h-[56px]">

                      {stage.title}

                    </h4>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">

                      {stage.description}

                    </p>

                    <div className="my-6 h-px bg-sky-100" />

                    {/* Stage activities */}
                    <div className="flex-1 space-y-3">

                      {stage.activities.map((activity) => (

                        <div
                          key={activity}
                          className="flex items-start gap-2"
                        >

                          <CheckCircle2
                            size={16}
                            strokeWidth={1.7}
                            className="mt-0.5 shrink-0 text-[#0075bf]"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-relaxed text-slate-700">

                            {activity}

                          </span>

                        </div>

                      ))}

                    </div>

                    {/* Stage outcome */}
                    <div className="mt-6 rounded-xl border border-sky-100 bg-[#f0f8fd] p-4">

                      <p className="mb-2 text-[10px] font-bold tracking-[0.15em] text-[#0075bf]">

                        OBJECTIVE

                      </p>

                      <p className="text-sm font-semibold leading-relaxed text-[#0057b8]">

                        {stage.outcome}

                      </p>

                    </div>

                    {/* Animated bottom accent */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                    />

                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>

        {/* IMPLEMENTATION SPEED SECTION */}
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
          className="relative mx-auto mt-28 max-w-6xl overflow-hidden rounded-[2rem] border border-sky-200 bg-white px-7 py-14 shadow-[0_15px_60px_rgba(0,87,184,0.06)] md:px-14 md:py-20"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.10),transparent_65%)]"
          />

          <div className="relative">

            <div className="mx-auto max-w-5xl text-center">

              <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

                ACCELERATING TECHNOLOGY ADOPTION

              </p>

              <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">

                Advanced Security Doesn&apos;t

                <br />

                <span className="text-[#0075bf]">

                  Have to Be Years Away.

                </span>

              </h3>

              <p className="mx-auto mt-7 max-w-4xl text-lg leading-relaxed text-slate-600">

                By exploring existing international
                technology solutions, QSi aims to help
                Australian organisations reduce the
                time between identifying a security
                requirement and evaluating a
                practical solution.

              </p>

            </div>

            {/* Indicative timeframe indicators */}
            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">

              {timeframes.map((timeframe, index) => {
                const Icon = timeframe.icon;

                return (
                  <motion.div
                    key={timeframe.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.7,
                      delay: reduceMotion
                        ? 0
                        : index * 0.2,
                    }}
                    className="relative text-center"
                  >

                    {/* Animated timeframe icon */}
                    <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">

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
                        className="absolute inset-0 rounded-full border border-dashed border-sky-400"
                      >

                        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0075bf]" />

                      </motion.div>

                      <div className="absolute inset-3 rounded-full border border-sky-200" />

                      <motion.div
                        animate={
                          reduceMotion
                            ? { scale: 1 }
                            : { scale: [1, 1.05, 1] }
                        }
                        transition={{
                          duration: 4,
                          repeat: reduceMotion ? 0 : Infinity,
                          delay: index * 0.5,
                          ease: "easeInOut",
                        }}
                        className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] shadow-[0_0_30px_rgba(0,117,191,0.08)]"
                      >

                        <Icon
                          size={44}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />

                      </motion.div>

                    </div>

                    <h4 className="text-5xl font-bold tracking-tight text-[#0075bf]">

                      {timeframe.title}

                    </h4>

                    <p className="mt-4 text-xl font-bold text-[#0b1f3a]">

                      {timeframe.subtitle}

                    </p>

                    <p className="mx-auto mt-5 max-w-sm leading-relaxed text-slate-600">

                      {timeframe.description}

                    </p>

                  </motion.div>
                );
              })}

            </div>

            <div className="mx-auto mt-12 h-px max-w-4xl bg-sky-100" />

            {/* Timeframe clarification */}
            <p className="mx-auto mt-7 max-w-4xl text-center text-sm leading-relaxed text-slate-500">

              Indicative timeframes only and not a
              commitment to delivery. Actual implementation
              depends on technology availability, system
              compatibility, testing, regulatory requirements,
              commercial arrangements and the complexity
              of individual deployments.

            </p>

          </div>

        </motion.div>

        {/* START YOUR SECURITY JOURNEY */}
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
          className="relative isolate mx-auto mt-20 max-w-6xl overflow-hidden rounded-[2rem] bg-[#0057b8] px-7 py-16 text-center text-white md:px-16 md:py-20"
        >

          {/* Blue gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#004a9e_0%,#0057b8_45%,#0075bf_100%)]"
          />

          {/* Atmospheric cyan illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-sky-300/10 blur-3xl"
          />

          {/* Animated shield icon */}
          <div className="relative mx-auto mb-10 flex h-32 w-32 items-center justify-center">

            <motion.div
              aria-hidden="true"
              animate={{
                rotate: reduceMotion ? 0 : 360,
              }}
              transition={{
                duration: 35,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-200/60"
            >

              <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_15px_rgba(103,232,249,0.9)]" />

            </motion.div>

            <div className="absolute inset-3 rounded-full border border-white/25" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-white/10">

              <ShieldCheck
                size={54}
                strokeWidth={1.4}
                aria-hidden="true"
              />

            </div>

          </div>

          <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">

            The First Step Could

            <br />

            <span className="text-cyan-100">

              Be Taken Today.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-sky-50 md:text-xl">

            You don&apos;t need to wait for the next
            cyberattack or the arrival of large-scale
            quantum computing to begin preparing
            your business.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-sky-100 md:text-lg">

            An initial conversation with QSi can help
            identify your security priorities, explore
            potential technology solutions and establish
            a pathway towards future protection.

          </p>

          {/* Contact button */}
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

            Start Your Security Journey

            <ArrowRight
              size={22}
              strokeWidth={2}
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />

          </motion.a>

          <p className="mt-6 text-sm text-sky-100">

            Explore the possibilities with QSi Security.

          </p>

        </motion.div>

        {/* TRANSITION TO SOVEREIGN CAPABILITY */}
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

          <h3 className="text-2xl font-bold leading-tight text-[#0b1f3a] md:text-4xl">

            Protecting Individual Businesses.

            <br />

            <span className="text-[#0075bf]">

              Strengthening an Entire Nation.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            Building a more secure Australia begins
            with strengthening the organisations
            that underpin its economy.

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
