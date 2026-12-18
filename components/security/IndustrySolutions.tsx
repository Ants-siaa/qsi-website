
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import {
  ShieldCheck,
  Landmark,
  Zap,
  HeartPulse,
  Server,
  RadioTower,
  Factory,
  Building2,
  Truck,
  ShoppingCart,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

const industries = [
  {
    title: "Defence & National Security",
    image: "defence.png",
    icon: ShieldCheck,
    description:
      "Strengthening the protection of sensitive information, secure communications and trusted electronic systems.",
    priorities: [
      "Sensitive information protection",
      "Secure communications",
      "Trusted electronic systems",
    ],
  },
  {
    title: "Banking & Finance",
    image: "banking.png",
    icon: Landmark,
    description:
      "Helping financial organisations prepare for evolving threats to transactions, customer information and digital identities.",
    priorities: [
      "Financial transaction security",
      "Customer data protection",
      "Quantum-resistant encryption",
    ],
  },
  {
    title: "Energy & Utilities",
    image: "energy.png",
    icon: Zap,
    description:
      "Supporting stronger protection for essential services, industrial control systems and critical infrastructure.",
    priorities: [
      "Critical infrastructure",
      "Industrial control systems",
      "Secure operational networks",
    ],
  },
  {
    title: "Healthcare",
    image: "healthcare.png",
    icon: HeartPulse,
    description:
      "Protecting sensitive patient information and strengthening the security of connected healthcare environments.",
    priorities: [
      "Patient information protection",
      "Connected medical devices",
      "Secure healthcare communications",
    ],
  },
  {
    title: "Data Centres & AI",
    image: "data-centres.png",
    icon: Server,
    description:
      "Exploring advanced security technologies for sensitive workloads, computing infrastructure and long-term information protection.",
    priorities: [
      "Computing infrastructure",
      "Sensitive AI workloads",
      "Hardware-based security",
    ],
  },
  {
    title: "Telecommunications",
    image: "telecommunications.png",
    icon: RadioTower,
    description:
      "Strengthening the security of communications infrastructure, connected devices and the networks that connect Australia.",
    priorities: [
      "Secure communications networks",
      "Connected device security",
      "Cryptographic migration",
    ],
  },
  {
    title: "Advanced Manufacturing",
    image: "manufacturing.png",
    icon: Factory,
    description:
      "Protecting valuable intellectual property, connected production systems and increasingly automated manufacturing environments.",
    priorities: [
      "Intellectual property protection",
      "Industrial automation",
      "Connected production systems",
    ],
  },
  {
    title: "Government & Public Services",
    image: "government.png",
    icon: Building2,
    description:
      "Supporting the protection of government information, citizen records and essential digital public services.",
    priorities: [
      "Sensitive government information",
      "Citizen data protection",
      "Long-term cryptographic security",
    ],
  },
  {
    title: "Transport & Logistics",
    image: "transport.png",
    icon: Truck,
    description:
      "Helping strengthen the resilience of connected transport infrastructure, logistics networks and supply chains.",
    priorities: [
      "Connected transport systems",
      "Supply chain security",
      "Operational resilience",
    ],
  },
  {
    title: "Retail & E-Commerce",
    image: "retail.png",
    icon: ShoppingCart,
    description:
      "Strengthening protection for customer information, digital payment systems and increasingly connected retail operations.",
    priorities: [
      "Customer information security",
      "Digital payment protection",
      "Secure online transactions",
    ],
  },
  {
    title: "Education & Research",
    image: "education.png",
    icon: GraduationCap,
    description:
      "Protecting valuable research, intellectual property, student information and collaborative digital environments.",
    priorities: [
      "Research data protection",
      "Intellectual property security",
      "Secure research collaboration",
    ],
  },
  {
    title: "Small & Medium Businesses",
    image: "small-business.png",
    icon: BriefcaseBusiness,
    description:
      "Exploring practical and scalable pathways towards stronger digital protection for Australian small and medium businesses.",
    priorities: [
      "Business information protection",
      "Secure digital communications",
      "Practical technology adoption",
    ],
  },
];

/* ==========================================
   INDUSTRY SOLUTIONS SECTION
========================================== */

export default function IndustrySolutions() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="industry-solutions"
      className="relative isolate overflow-hidden bg-[#f7fbfe] text-[#0b1f3a]"
    >

      {/* Progressive transition towards white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f7fbfe_0%,#f9fcff_35%,#ffffff_100%)]"
      />

      {/* Subtle atmospheric illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[600px] w-[600px] rounded-full bg-sky-100/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-40 -z-10 h-[600px] w-[600px] rounded-full bg-cyan-100/30 blur-3xl"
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

            INDUSTRIES WE CAN SUPPORT

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Different Industries.

            <br />

            Shared Threats.

            <br />

            <span className="text-[#0075bf]">

              Tailored Protection.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Advanced security technologies for the
            organisations that power Australia&apos;s
            economy.

          </p>

          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            From national infrastructure and financial
            institutions to manufacturers, research
            organisations and small businesses, every
            industry faces its own security challenges.

            QSi aims to help organisations explore
            advanced security technologies aligned with
            their specific operational requirements.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* INDUSTRY PHOTOGRAPHIC CARDS */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 xl:grid-cols-4">

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.article
                key={industry.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 35 }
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
                    : { y: -6 }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200/70 bg-white shadow-[0_8px_30px_rgba(0,87,184,0.06)] transition-shadow duration-300 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(0,87,184,0.14)]"
              >

                {/* INDUSTRY PHOTOGRAPH */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-100">

                  <Image
                    src={`/images/security/industries/${industry.image}`}
                    alt={`Illustrative image of ${industry.title}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
                  />

                  {/* Photographic gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b1f3a]/45 via-transparent to-transparent"
                  />

                  {/* Blue hover illumination */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0057b8]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                </div>

                {/* INDUSTRY CONTENT */}
                <div className="relative flex flex-1 flex-col px-6 pb-7">

                  {/* Overlapping circular technology icon */}
                  <div className="relative -mt-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#0057b8] text-white shadow-lg">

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
                      className="absolute inset-1.5 rounded-full border border-dashed border-cyan-200/60"
                    >

                      <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />

                    </motion.div>

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="relative"
                    />

                  </div>

                  {/* Industry title */}
                  <h3 className="text-xl font-bold leading-tight text-[#0b1f3a]">

                    {industry.title}

                  </h3>

                  {/* Industry description */}
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 md:text-base">

                    {industry.description}

                  </p>

                  {/* Protection priorities */}
                  <div className="mt-6 border-t border-sky-100 pt-5">

                    <p className="mb-4 text-[10px] font-bold tracking-[0.16em] text-[#0075bf]">

                      KEY PROTECTION AREAS

                    </p>

                    <div className="space-y-3">

                      {industry.priorities.map(
                        (priority) => (

                          <div
                            key={priority}
                            className="flex items-start gap-2.5"
                          >

                            <CheckCircle2
                              size={17}
                              strokeWidth={1.7}
                              className="mt-0.5 shrink-0 text-[#0075bf]"
                              aria-hidden="true"
                            />

                            <span className="text-sm font-medium leading-relaxed text-slate-700">

                              {priority}

                            </span>

                          </div>

                        )
                      )}

                    </div>

                  </div>

                </div>

                {/* Animated bottom accent */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] via-[#0075bf] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                />

              </motion.article>
            );
          })}

        </div>

        {/* UNIVERSAL SECURITY MESSAGE */}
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
          className="relative mx-auto mt-24 max-w-6xl overflow-hidden rounded-3xl border border-sky-200 bg-[#f0f8fd] px-7 py-12 text-center md:px-16 md:py-16"
        >

          {/* Decorative illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.13),transparent_70%)]"
          />

          <div className="relative">

            {/* Animated shield */}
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
                className="absolute inset-0 rounded-full border border-dashed border-sky-400"
              >

                <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#0075bf]" />

              </motion.div>

              <div className="absolute inset-2 rounded-full border border-sky-200" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0057b8] shadow-[0_0_30px_rgba(0,117,191,0.12)]">

                <ShieldCheck
                  size={48}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />

              </div>

            </div>

            <h3 className="mx-auto max-w-5xl text-3xl font-bold leading-tight tracking-tight text-[#0b1f3a] md:text-5xl">

              Cyber Threats Don&apos;t Discriminate

              <br />

              <span className="text-[#0075bf]">

                by Industry or Business Size.

              </span>

            </h3>

            <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

              Whether you operate a national
              infrastructure network, manage sensitive
              financial information, develop advanced
              technologies or run a small Australian
              business, protecting your digital assets
              is increasingly important to your future.

            </p>

            <p className="mx-auto mt-8 max-w-4xl text-xl font-semibold leading-relaxed text-[#0057b8] md:text-2xl">

              Every Australian business deserves the
              opportunity to protect its future.

            </p>

          </div>

        </motion.div>

        {/* Image and capability clarification */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">

          Industry images are illustrative and do not
          represent existing QSi customers or installations.
          Technology suitability and availability are subject
          to evaluation and individual industry requirements.

        </p>

        {/* TRANSITION TO GLOBAL TECHNOLOGY PARTNERSHIPS */}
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

            Global Innovation.

            <br />

            <span className="text-[#0075bf]">

              Australian Opportunity.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            Connecting international security innovation
            with the evolving needs of Australian industry.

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
