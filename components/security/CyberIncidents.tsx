
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  Plane,
  Ticket,
  CreditCard,
  HeartPulse,
  RadioTower,
  FlaskConical,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";

const incidents = [
  {
    company: "Qantas",
    industry: "Aviation",
    date: "July 2025",
    impact: "5.12 million",
    impactLabel: "Australians affected",
    description:
      "A cyber incident involving an overseas third-party service provider exposed customer information, including contact details and frequent flyer information.",
    consequence: "Third-party and customer data exposure",
    icon: Plane,
    source:
      "https://www.oaic.gov.au/privacy/privacy-assessments-and-decisions/privacy-decisions/Investigation-inquiry-reports/report-into-preliminary-inquiries-of-qantas",
  },
  {
    company: "Ticketek",
    industry: "Entertainment",
    date: "May 2024",
    impact: "Customer data",
    impactLabel: "Cloud-based information compromised",
    description:
      "A cyber incident affected customer account information stored on a cloud platform, leading to a representative privacy complaint.",
    consequence: "Cloud security and customer privacy",
    icon: Ticket,
    source:
      "https://www.oaic.gov.au/privacy/privacy-complaints/representative-complaint-about-the-handling-of-personal-information-by-ticketek-pty-ltd",
  },
  {
    company: "Latitude Financial",
    industry: "Financial Services",
    date: "March 2023",
    impact: "14.1 million",
    impactLabel: "Individuals across Australia and NZ",
    description:
      "Unauthorised access to company systems resulted in the theft of personal information belonging to millions of individuals.",
    consequence: "Identity theft and financial fraud risks",
    icon: CreditCard,
    source:
      "https://www.oaic.gov.au/news/media-centre/oaics-action-in-relation-to-the-2023-latitude-data-breach-and-information-to-update-and-assist-individuals",
    additionalSource:
      "https://www.oaic.gov.au/__data/assets/pdf_file/0027/263466/8d0e5879514c44b6a4f0c523e72e464b9dcd5832.pdf#page=7",
  },
  {
    company: "Medibank",
    industry: "Health Insurance",
    date: "October 2022",
    impact: "9.7 million",
    impactLabel: "Individuals affected",
    description:
      "Personal and sensitive information belonging to millions of current and former customers was accessed, with stolen information subsequently published on the dark web.",
    consequence: "Sensitive health and personal data exposure",
    icon: HeartPulse,
    source:
      "https://www.oaic.gov.au/news/media-centre/oaic-takes-civil-penalty-action-against-medibank",
  },
  {
    company: "Optus",
    industry: "Telecommunications",
    date: "September 2022",
    impact: "Millions",
    impactLabel: "Customers' information accessed",
    description:
      "A major data breach exposed personal information belonging to current, former and prospective customers, with some information subsequently published on the dark web.",
    consequence: "Customer privacy and identity security",
    icon: RadioTower,
    source:
      "https://www.oaic.gov.au/news/media-centre/australian-information-commissioner-takes-civil-penalty-action-against-optus",
  },
  {
    company: "Medlab Pathology",
    industry: "Healthcare",
    date: "February 2022",
    impact: "100,000+",
    impactLabel: "Individuals affected",
    description:
      "A cyber incident involving Australian Clinical Labs' Medlab Pathology business exposed personal, health and payment information.",
    consequence: "Medical and financial information exposure",
    icon: FlaskConical,
    source:
      "https://www.oaic.gov.au/news/media-centre/oaic-commences-federal-court-proceedings-against-australian-clinical-labs-limited",
  },
];

export default function CyberIncidents() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="cyber-incidents"
      className="relative isolate overflow-hidden bg-[#26354b] bg-[linear-gradient(180deg,#242738_0%,#292e42_18%,#26354b_48%,#20364f_82%,#15273c_100%)] px-6 py-24 text-white md:py-32"
    >

      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_20%,rgba(127,29,29,0.08),transparent_65%)]"
      />

      {/* Subtle blue atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_80%,rgba(0,87,184,0.10),transparent_65%)]"
      />

      {/* Top section divider */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/25 to-transparent"
      />

      <div className="mx-auto max-w-7xl">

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
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >

          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-red-400">
            REAL ORGANISATIONS. REAL CONSEQUENCES.
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            It Has Already{" "}
            <span className="text-red-400">
              Happened.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
            Some of Australia&apos;s most recognised organisations
            have experienced significant cyber incidents,
            exposing sensitive information and demonstrating
            the importance of stronger digital defences.
          </p>

          <p className="mt-5 text-sm text-slate-400">
            Documented Australian cybersecurity incidents
          </p>

        </motion.div>

        {/* Cyber incident cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {incidents.map((incident, index) => {
            const Icon = incident.icon;

            return (
              <motion.article
                key={incident.company}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#46546b] bg-[#303e54] bg-[linear-gradient(145deg,#343b50_0%,#303e54_55%,#2b3d55_100%)] p-7 transition-colors duration-300 hover:border-red-400/60"
              >

                {/* Decorative red glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red-500/5 blur-3xl transition-colors group-hover:bg-red-500/15"
                />

                {/* Icon and incident date */}
                <div className="relative mb-6 flex items-center justify-between gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-400/25 bg-red-500/10">

                    <Icon
                      size={25}
                      className="text-red-400"
                      aria-hidden="true"
                    />

                  </div>

                  <span className="rounded-full border border-[#526078] bg-[#243247]/70 px-3 py-1.5 text-xs text-slate-200">
                    {incident.date}
                  </span>

                </div>

                {/* Organisation */}
                <h3 className="text-2xl font-bold text-white">
                  {incident.company}
                </h3>

                <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-slate-300">
                  {incident.industry}
                </p>

                {/* Incident impact */}
                <div className="mt-6 border-t border-[#526078]/70 pt-6">

                  <p className="text-3xl font-bold tracking-tight text-red-400 md:text-4xl">
                    {incident.impact}
                  </p>

                  <p className="mt-2 text-sm font-medium text-slate-200">
                    {incident.impactLabel}
                  </p>

                </div>

                {/* Incident description */}
                <p className="mb-6 mt-5 flex-1 text-sm leading-relaxed text-slate-300">
                  {incident.description}
                </p>

                {/* Security implications */}
                <div className="rounded-lg border border-red-400/15 bg-red-500/5 px-4 py-3">

                  <div className="flex items-start gap-2">

                    <ShieldAlert
                      size={17}
                      className="mt-0.5 shrink-0 text-red-400"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-medium leading-relaxed text-red-300">
                      {incident.consequence}
                    </p>

                  </div>

                </div>

                {/* Official source */}
                <div className="mt-6 space-y-3">

                  <a
                    href={incident.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300"
                  >

                    Read official OAIC report

                    <ArrowUpRight size={15} />

                  </a>

                  {incident.additionalSource && (
                    <a
                      href={incident.additionalSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-cyan-300"
                    >

                      Supporting incident figures

                      <ArrowUpRight size={15} />

                    </a>
                  )}

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Closing message */}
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
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mt-24 max-w-5xl text-center"
        >

          <div className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.1)]">

            <ShieldAlert
              size={38}
              className="text-red-400"
              aria-hidden="true"
            />

          </div>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Different Industries.
            <br />

            Different Organisations.
            <br />

            <span className="text-red-400">
              One Shared Risk.
            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-slate-300">

            Every organisation has information worth protecting.
            Customer records, financial transactions, intellectual
            property, operational systems and confidential
            communications are all potential targets.

          </p>

          <p className="mt-8 text-xl font-semibold text-white md:text-2xl">
            How prepared is your organisation?
          </p>

        </motion.div>

        {/* Source and editorial clarification */}
        <div className="mx-auto mt-16 max-w-4xl border-t border-[#526078]/60 pt-8 text-center">

          <p className="text-xs leading-relaxed text-slate-300">

            Incident information is based on publicly available
            reports from the Office of the Australian Information
            Commissioner (OAIC). Figures refer to individual
            incidents and may use different reporting definitions.

          </p>

          <p className="mt-3 text-xs leading-relaxed text-slate-400">

            These examples illustrate cybersecurity risks and do
            not imply that the organisations remain compromised,
            that regulatory allegations have been proven, or
            that any single security technology would have
            prevented the incidents.

          </p>

        </div>

      </div>

    </section>
  );
}
