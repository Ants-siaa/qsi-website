
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ShieldCheck,
  ShieldAlert,
  LockKeyhole,
  FileText,
  BookOpen,
  ClipboardCheck,
  Cpu,
  Network,
  ExternalLink,
  ArrowRight,
  ArrowDown,
  Clock,
  LibraryBig,
} from "lucide-react";

/* ==========================================
   QSI PUBLICATIONS

   Add the PDF path to "href" when each
   publication is ready for download.
========================================== */

const publications = [
  {
    title: "QSi Security Introduction",
    category: "COMPANY BROCHURE",
    icon: ShieldCheck,
    description:
      "An introduction to QSi Security, our technology focus, commercial ambitions and opportunities for Australian industry.",
    href: "",
  },
  {
    title: "Understanding Post-Quantum Cryptography",
    category: "TECHNOLOGY GUIDE",
    icon: BookOpen,
    description:
      "A straightforward introduction to quantum computing threats and quantum-resistant cryptography for business leaders.",
    href: "",
  },
  {
    title: "Is Your Business Quantum Ready?",
    category: "BUSINESS CHECKLIST",
    icon: ClipboardCheck,
    description:
      "A practical starting point for organisations considering their future cryptographic security requirements.",
    href: "",
  },
];

/* ==========================================
   AUTHORITATIVE EXTERNAL RESOURCES
========================================== */

const externalResources = [
  {
    title: "Australian Cyber Threat Report",
    organisation: "Australian Signals Directorate",
    icon: ShieldAlert,
    description:
      "Explore Australia's cyber threat environment, emerging security challenges and guidance for Australian organisations.",
    href: "https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26",
  },
  {
    title: "Post-Quantum Cryptography",
    organisation: "NIST",
    icon: LockKeyhole,
    description:
      "Explore the international development and standardisation of quantum-resistant cryptographic algorithms.",
    href: "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography",
  },
  {
    title: "Preparing for Post-Quantum Cryptography",
    organisation: "Australian Signals Directorate",
    icon: ShieldCheck,
    description:
      "Understand the emerging quantum computing threat and the importance of preparing Australian technology systems.",
    href: "https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26/resilience/preparing-for-post-quantum-cryptography",
  },
  {
    title: "Post-Quantum Cryptography Standards",
    organisation: "NIST",
    icon: Cpu,
    description:
      "Explore published post-quantum cryptography standards and ongoing international standardisation activities.",
    href: "https://csrc.nist.gov/pqc-standardization",
  },
  {
    title: "Cryptographic Migration",
    organisation: "NIST",
    icon: Network,
    description:
      "Understand the transition from quantum-vulnerable cryptographic algorithms towards quantum-resistant standards.",
    href: "https://www.nist.gov/publications/transition-post-quantum-cryptography-standards",
  },
  {
    title: "Australian Cryptography Guidelines",
    organisation: "Australian Signals Directorate",
    icon: BookOpen,
    description:
      "Explore Australian Information Security Manual guidance relating to cryptographic technologies and their implementation.",
    href: "https://www.cyber.gov.au/ism/2026-12/guidelines-for-cryptography",
  },
];

/* ==========================================
   FUTURE QSI SECURITY ARTICLES

   Add article URLs when published.
========================================== */

const articles = [
  {
    title:
      "Why Australian Businesses Need to Prepare for Quantum Computing Now",
    category: "QUANTUM READINESS",
    icon: Cpu,
    href: "",
  },
  {
    title:
      "Harvest Now, Decrypt Later: The Invisible Threat",
    category: "EMERGING THREATS",
    icon: LockKeyhole,
    href: "",
  },
  {
    title:
      "Why Cybersecurity Must Start at the Semiconductor Level",
    category: "HARDWARE SECURITY",
    icon: ShieldCheck,
    href: "",
  },
  {
    title:
      "Is Your Business Ready for Post-Quantum Cryptography?",
    category: "BUSINESS SECURITY",
    icon: ClipboardCheck,
    href: "",
  },
  {
    title:
      "The Importance of Hardware-Based Security",
    category: "TRUSTED TECHNOLOGIES",
    icon: Network,
    href: "",
  },
  {
    title:
      "Protecting Australia's Critical Infrastructure in the Quantum Era",
    category: "CRITICAL INFRASTRUCTURE",
    icon: ShieldAlert,
    href: "",
  },
];

/* ==========================================
   ANIMATED BROCHURE COVER
========================================== */


function BrochureCover() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px]">

      {/* Atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl bg-sky-300/30 blur-3xl"
      />

      <motion.div
        animate={
          reduceMotion
            ? { y: 0 }
            : { y: [0, -8, 0] }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative isolate flex min-h-[400px] flex-col overflow-hidden rounded-r-xl rounded-l-sm border border-sky-300/50 bg-[#0057b8] p-5 text-white shadow-[15px_20px_45px_rgba(0,57,115,0.25)] sm:min-h-[455px] sm:p-7"
      >

        {/* Brochure background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,#0b1f3a_0%,#0057b8_45%,#0075bf_80%,#2698d4_100%)]"
        />

        {/* Technology grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:25px_25px]"
        />

        {/* Book spine */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-1.5 bg-black/20"
        />

        {/* Brochure branding */}
        <div className="relative shrink-0">

          <p className="text-4xl font-bold leading-none tracking-tight">

            QSi

          </p>

          <p className="mt-2 text-xs font-semibold tracking-[0.35em] text-cyan-100">

            SECURITY

          </p>

          <div className="mt-4 h-px w-full bg-gradient-to-r from-cyan-200 to-transparent" />

        </div>

        {/* Central shield graphic */}
        <div className="relative mx-auto my-6 flex h-28 w-28 shrink-0 items-center justify-center sm:h-36 sm:w-36">

          {/* Shield illumination */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-cyan-300/20 blur-2xl"
          />

          {/* Rotating outer ring */}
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
            className="absolute inset-0 rounded-full border border-dashed border-cyan-200/70"
          >

            <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 shadow-[0_0_12px_rgba(165,243,252,0.9)]" />

          </motion.div>

          {/* Inner technology ring */}
          <div className="absolute inset-3 rounded-full border border-white/30" />

          {/* Central shield */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/10 sm:h-24 sm:w-24">

            <ShieldCheck
              size={56}
              strokeWidth={1.2}
              className="text-white"
              aria-hidden="true"
            />

          </div>

        </div>

        {/* Brochure title */}
        <div className="relative">

          <h3 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">

            Securing Australia Today.

            <span className="mt-1 block text-cyan-100">

              Protecting Tomorrow.

            </span>

          </h3>

          {/* Technology descriptions */}
          <div className="mt-4 space-y-1 text-[10px] leading-relaxed text-sky-100 sm:text-xs">

            <p>Advanced Cybersecurity</p>

            <p>Post-Quantum Cryptography</p>

            <p>Semiconductor Hardware Security</p>

          </div>

        </div>

        {/* Flexible spacing */}
        <div className="min-h-5 flex-1" />

        {/* Website address */}
        <div className="relative shrink-0 border-t border-white/25 pt-3">

          <p className="text-xs font-medium tracking-wide text-cyan-100">

            www.qld-semi.com

          </p>

        </div>

      </motion.div>

    </div>
  );
}


/* ==========================================
   SECURITY RESOURCES SECTION
========================================== */

export default function SecurityResources() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="security-resources"
      className="relative isolate overflow-hidden bg-white text-[#0b1f3a]"
    >

      {/* Corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f4faff_35%,#f7fbfe_75%,#ffffff_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-40 -z-10 h-[600px] w-[600px] rounded-full bg-sky-100/40 blur-3xl"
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

            SECURITY KNOWLEDGE CENTRE

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Stay Informed. Stay Prepared.

            <br />

            <span className="text-[#0075bf]">

              Stay Secure.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Explore the technologies, insights and
            resources shaping the future of digital
            security.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Understanding emerging security threats
            and the technologies available to address
            them is an important first step towards
            building a more resilient organisation.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* FEATURED QSI BROCHURE */}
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
          className="relative mx-auto mt-20 overflow-hidden rounded-[2rem] border border-sky-200 bg-white p-8 shadow-[0_15px_60px_rgba(0,87,184,0.08)] md:p-14 lg:p-16"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(56,189,248,0.12),transparent_60%)]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

            <BrochureCover />

            <div>

              <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

                FEATURED QSi RESOURCE

              </p>

              <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">

                Introducing

                <br />

                <span className="text-[#0075bf]">

                  QSi Security.

                </span>

              </h3>

              <p className="mt-7 text-lg leading-relaxed text-slate-600">

                Discover how QSi aims to connect
                international security technology
                innovation with the needs of Australian
                businesses and critical infrastructure.

              </p>

              <div className="mt-8 space-y-4">

                {[
                  "The evolving Australian cyber threat environment",
                  "Understanding post-quantum cryptography",
                  "The importance of semiconductor hardware security",
                  "Opportunities for Australian industry",
                  "Pathways towards technology adoption",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >

                    <ShieldCheck
                      size={21}
                      strokeWidth={1.7}
                      className="mt-0.5 shrink-0 text-[#0075bf]"
                      aria-hidden="true"
                    />

                    <span className="leading-relaxed text-slate-700">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

              {/* Download only when a PDF is available */}
              {publications[0].href ? (

                <a
                  href={publications[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#0057b8] px-7 py-4 font-bold text-white transition-colors hover:bg-[#0075bf]"
                >

                  <FileText size={21} />

                  Download QSi Security Brochure

                </a>

              ) : (

                <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-6 py-3 font-semibold text-[#0057b8]">

                  <Clock
                    size={19}
                    aria-hidden="true"
                  />

                  Publication Coming Soon

                </div>

              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-500">

                A commercial introduction for business
                leaders, technology managers and industry
                decision-makers.

              </p>

            </div>

          </div>

        </motion.div>

        {/* QSI PUBLICATIONS HEADING */}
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

            QSi PUBLICATIONS

          </p>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Knowledge for

            <br />

            <span className="text-[#0075bf]">

              Better Business Decisions.

            </span>

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">

            Practical information designed to help
            Australian organisations understand
            emerging security technologies.

          </p>

        </motion.div>

        {/* QSI PUBLICATION CARDS */}
        <div className="mt-14 grid gap-7 md:grid-cols-3">

          {publications.map((publication, index) => {
            const Icon = publication.icon;

            return (
              <motion.article
                key={publication.title}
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
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200 bg-white p-8 shadow-[0_8px_30px_rgba(0,87,184,0.06)] transition-shadow hover:shadow-[0_18px_45px_rgba(0,87,184,0.12)]"
              >

                {/* Animated publication icon */}
                <div className="relative mb-7 flex h-24 w-24 items-center justify-center">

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

                    <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0075bf]" />

                  </motion.div>

                  <div className="absolute inset-2 rounded-full border border-sky-200" />

                  <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] transition-colors group-hover:bg-[#0057b8] group-hover:text-white">

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <p className="mb-4 text-xs font-bold tracking-[0.15em] text-[#0075bf]">

                  {publication.category}

                </p>

                <h4 className="text-2xl font-bold leading-tight">

                  {publication.title}

                </h4>

                <p className="mt-5 flex-1 leading-relaxed text-slate-600">

                  {publication.description}

                </p>

                <div className="my-7 h-px bg-sky-100" />

                {publication.href ? (

                  <a
                    href={publication.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#0057b8] hover:text-[#0075bf]"
                  >

                    <FileText size={18} />

                    Download Publication

                    <ArrowRight size={18} />

                  </a>

                ) : (

                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">

                    <Clock size={17} aria-hidden="true" />

                    Coming Soon

                  </div>

                )}

              </motion.article>
            );
          })}

        </div>

        {/* EXTERNAL RESOURCES HEADING */}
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
          className="mx-auto mt-28 max-w-5xl text-center"
        >

          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

            TRUSTED INFORMATION SOURCES

          </p>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Authoritative Information.

            <br />

            <span className="text-[#0075bf]">

              Informed Decisions.

            </span>

          </h3>

          <p className="mx-auto mt-7 max-w-4xl text-lg leading-relaxed text-slate-600">

            Explore official cybersecurity guidance,
            technical standards and emerging security
            information from recognised Australian
            and international organisations.

          </p>

        </motion.div>

        {/* EXTERNAL RESOURCE CARDS */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {externalResources.map((resource, index) => {
            const Icon = resource.icon;

            return (
              <motion.a
                key={resource.title}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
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
                    : { y: -5 }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200 bg-white p-8 shadow-[0_8px_30px_rgba(0,87,184,0.05)] transition-all hover:border-sky-400 hover:shadow-[0_18px_45px_rgba(0,87,184,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0057b8]"
              >

                <div className="absolute right-7 top-7 text-slate-400 transition-colors group-hover:text-[#0075bf]">

                  <ExternalLink
                    size={20}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                </div>

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-sky-200 bg-[#eaf5fc] text-[#0057b8] transition-colors group-hover:bg-[#0057b8] group-hover:text-white">

                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0075bf]">

                  {resource.organisation}

                </p>

                <h4 className="text-xl font-bold leading-tight text-[#0b1f3a]">

                  {resource.title}

                </h4>

                <p className="mt-5 flex-1 leading-relaxed text-slate-600">

                  {resource.description}

                </p>

                <div className="my-6 h-px bg-sky-100" />

                <div className="flex items-center gap-2 font-semibold text-[#0057b8]">

                  Explore Official Resource

                  <ArrowRight
                    size={18}
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  />

                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                />

              </motion.a>
            );
          })}

        </div>

        <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-relaxed text-slate-500">

          External resources are provided for
          informational purposes and open in a new
          browser tab. Their inclusion does not imply
          endorsement of QSi by the organisations
          concerned.

        </p>

        {/* FUTURE QSI SECURITY INSIGHTS */}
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
          className="relative mx-auto mt-24 overflow-hidden rounded-[2rem] border border-sky-200 bg-[#f0f8fd] p-8 md:p-14"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.12),transparent_65%)]"
          />

          <div className="relative">

            <div className="mx-auto max-w-4xl text-center">

              <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-sky-200 bg-white text-[#0057b8]">

                <LibraryBig
                  size={38}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />

              </div>

              <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

                QSi SECURITY INSIGHTS

              </p>

              <h3 className="text-3xl font-bold leading-tight md:text-5xl">

                Exploring the Future

                <br />

                <span className="text-[#0075bf]">

                  of Digital Security.

                </span>

              </h3>

              <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-600">

                Our planned series of technology articles
                and industry perspectives will explore
                the challenges and opportunities shaping
                Australia's digital security future.

              </p>

            </div>

            {/* Future article previews */}
            <div className="mt-12 grid gap-5 md:grid-cols-2">

              {articles.map((article, index) => {
                const Icon = article.icon;

                return (
                  <motion.article
                    key={article.title}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                      delay: reduceMotion
                        ? 0
                        : (index % 2) * 0.1,
                    }}
                    className="flex items-start gap-5 rounded-2xl border border-sky-200 bg-white p-6 transition-colors hover:border-sky-400"
                  >

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8]">

                      <Icon
                        size={26}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="flex-1">

                      <p className="mb-2 text-[10px] font-bold tracking-[0.15em] text-[#0075bf]">

                        {article.category}

                      </p>

                      <h4 className="text-lg font-bold leading-snug text-[#0b1f3a]">

                        {article.title}

                      </h4>

                      {article.href ? (

                        <a
                          href={article.href}
                          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0057b8] hover:text-[#0075bf]"
                        >

                          Read Article

                          <ArrowRight size={16} />

                        </a>

                      ) : (

                        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">

                          <Clock
                            size={14}
                            aria-hidden="true"
                          />

                          Planned Article

                        </div>

                      )}

                    </div>

                  </motion.article>
                );
              })}

            </div>

          </div>

        </motion.div>

        {/* TRANSITION TO FINAL CONTACT SECTION */}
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

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Knowledge Creates Awareness.

            <br />

            <span className="text-[#0075bf]">

              Action Creates Protection.

            </span>

          </h3>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-600">

            Understanding the threat is only the
            beginning. The next step is exploring
            what your organisation can do to prepare
            for a more secure future.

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
            className="mt-9 flex justify-center"
          >

            <ArrowDown
              size={32}
              strokeWidth={1.5}
              className="text-[#0075bf]"
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
