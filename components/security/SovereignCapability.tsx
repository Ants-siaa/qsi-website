
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  Cpu,
  ShieldCheck,
  LockKeyhole,
  Users,
  Globe2,
  Network,
  ArrowDown,
} from "lucide-react";

const foundations = [
  {
    title: "Semiconductor Capability",
    icon: Cpu,
    description:
      "Support the development of trusted hardware and domestic semiconductor manufacturing capability.",
    objective:
      "Building stronger technological foundations.",
  },
  {
    title: "National Security Resilience",
    icon: ShieldCheck,
    description:
      "Strengthen the protection of Australian businesses, essential services and critical infrastructure.",
    objective:
      "Protecting the systems Australia depends on.",
  },
  {
    title: "Trusted Technologies",
    icon: LockKeyhole,
    description:
      "Introduce advanced cryptographic technologies, hardware-based security and quantum-resistant solutions.",
    objective:
      "Preparing Australia for emerging threats.",
  },
  {
    title: "Australian Expertise",
    icon: Users,
    description:
      "Develop local technical knowledge, integration capability and commercial expertise in advanced security technologies.",
    objective:
      "Building knowledge and capability within Australia.",
  },
];

/* ==========================================
   ANIMATED AUSTRALIAN SECURITY NETWORK
========================================== */

function AustralianSecurityNetwork() {
  const reduceMotion = useReducedMotion();

  const project = (longitude: number, latitude: number) => ({
    x: 120 + (longitude - 112) * 12,
    y: 110 + (-10 - latitude) * 12,
  });

  const coastline = [
    [113.2, -22],
    [114, -24],
    [113.5, -26],
    [114.6, -28.5],
    [115.5, -31],
    [115.1, -34],
    [117.5, -35],
    [120, -34],
    [123, -34],
    [125, -32.5],
    [129, -31.5],
    [132, -32],
    [134, -33],
    [135.5, -35],
    [137, -34],
    [138, -35.5],
    [140, -37],
    [142, -38.5],
    [145, -38.8],
    [147, -38],
    [149.8, -37.5],
    [150.5, -35.5],
    [151.5, -33],
    [153.2, -29],
    [153.4, -27],
    [152.5, -25],
    [150.5, -23],
    [149.5, -21],
    [147, -19.5],
    [146, -18],
    [145.5, -16],
    [144, -14],
    [143, -12],
    [142.5, -10.7],
    [141.5, -12.5],
    [141.5, -16],
    [140, -17.5],
    [138, -17],
    [136, -15],
    [136.5, -12],
    [134, -12],
    [132, -11.5],
    [130.5, -12.5],
    [129, -14],
    [127, -14],
    [125, -15],
    [123, -16.5],
    [122, -18],
    [119, -20],
    [116, -20.5],
  ];

  const tasmania = [
    [144.5, -40.7],
    [146.5, -40.8],
    [148.3, -41],
    [148, -43],
    [146.5, -43.6],
    [145, -42.5],
  ];

  const polygon = (coordinates: number[][]) =>
    coordinates
      .map(([longitude, latitude]) => {
        const point = project(longitude, latitude);
        return `${point.x},${point.y}`;
      })
      .join(" ");

  const centre = project(133.5, -25);

  const locations = [
    {
      name: "Perth",
      longitude: 115.86,
      latitude: -31.95,
    },
    {
      name: "Darwin",
      longitude: 130.84,
      latitude: -12.46,
    },
    {
      name: "Adelaide",
      longitude: 138.60,
      latitude: -34.93,
    },
    {
      name: "Melbourne",
      longitude: 144.96,
      latitude: -37.81,
    },
    {
      name: "Hobart",
      longitude: 147.33,
      latitude: -42.88,
    },
    {
      name: "Sydney",
      longitude: 151.21,
      latitude: -33.87,
    },
    {
      name: "Gold Coast",
      longitude: 153.40,
      latitude: -28.00,
    },
    {
      name: "Cairns",
      longitude: 145.77,
      latitude: -16.92,
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-4xl">

      {/* Atmospheric illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[15%] rounded-full bg-sky-200/40 blur-3xl"
      />

      <svg
        viewBox="0 0 760 650"
        className="relative h-auto w-full"
        role="img"
        aria-label="Conceptual Australian security network connecting major population centres"
      >

        <defs>

          <linearGradient
            id="sovereign-map-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2698d4" />
            <stop offset="55%" stopColor="#0075bf" />
            <stop offset="100%" stopColor="#0057b8" />
          </linearGradient>

          <radialGradient id="sovereign-map-halo">
            <stop
              offset="0%"
              stopColor="#38bdf8"
              stopOpacity="0.25"
            />
            <stop
              offset="100%"
              stopColor="#38bdf8"
              stopOpacity="0"
            />
          </radialGradient>

          <filter
            id="sovereign-map-glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur
              stdDeviation="3"
              result="blur"
            />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

        </defs>

        {/* Background halo */}
        <circle
          cx={centre.x}
          cy={centre.y}
          r="300"
          fill="url(#sovereign-map-halo)"
        />

        {/* Rotating outer security ring */}
        <motion.g
          style={{
            transformOrigin: `${centre.x}px ${centre.y}px`,
          }}
          animate={{
            rotate: reduceMotion ? 0 : 360,
          }}
          transition={{
            duration: 100,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
        >

          <circle
            cx={centre.x}
            cy={centre.y}
            r="285"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1"
            strokeDasharray="5 12"
          />

          {[0, 90, 180, 270].map((angle) => {
            const radians = (angle * Math.PI) / 180;

            return (
              <circle
                key={angle}
                cx={centre.x + 285 * Math.cos(radians)}
                cy={centre.y + 285 * Math.sin(radians)}
                r="5"
                fill="#0075bf"
              />
            );
          })}

        </motion.g>

        <circle
          cx={centre.x}
          cy={centre.y}
          r="265"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="1"
        />

        {/* Australian mainland */}
        <polygon
          points={polygon(coastline)}
          fill="url(#sovereign-map-gradient)"
          stroke="#0057b8"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Tasmania */}
        <polygon
          points={polygon(tasmania)}
          fill="url(#sovereign-map-gradient)"
          stroke="#0057b8"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Conceptual national network */}
        {locations.map((location, index) => {
          const point = project(
            location.longitude,
            location.latitude
          );

          const connection = `
            M ${centre.x} ${centre.y}
            Q ${(centre.x + point.x) / 2}
              ${(centre.y + point.y) / 2 - 25}
              ${point.x} ${point.y}
          `;

          return (
            <g key={location.name}>

              <path
                d={connection}
                fill="none"
                stroke="#67e8f9"
                strokeWidth="5"
                opacity="0.12"
              />

              <path
                d={connection}
                fill="none"
                stroke="#cffafe"
                strokeWidth="1.5"
                opacity="0.8"
              />

              {!reduceMotion && (
                <circle
                  r="3.5"
                  fill="#ffffff"
                  filter="url(#sovereign-map-glow)"
                >
                  <animateMotion
                    path={connection}
                    dur={`${3 + index * 0.4}s`}
                    begin={`${index * 0.5}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Pulsing location marker */}
              <motion.circle
                cx={point.x}
                cy={point.y}
                r="8"
                fill="none"
                stroke="#a5f3fc"
                strokeWidth="1.5"
                animate={
                  reduceMotion
                    ? { opacity: 0.5 }
                    : {
                        r: [6, 20],
                        opacity: [0.9, 0],
                      }
                }
                transition={{
                  duration: 3,
                  repeat: reduceMotion ? 0 : Infinity,
                  delay: reduceMotion ? 0 : index * 0.3,
                }}
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="6"
                fill="#67e8f9"
                opacity="0.6"
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="3.5"
                fill="#ffffff"
              />

            </g>
          );
        })}

        {/* Central security shield */}
        <g transform={`translate(${centre.x},${centre.y})`}>

          <motion.circle
            r="70"
            fill="none"
            stroke="#a5f3fc"
            strokeWidth="1.5"
            animate={
              reduceMotion
                ? { opacity: 0.5 }
                : {
                    r: [60, 95],
                    opacity: [0.7, 0],
                  }
            }
            transition={{
              duration: 4,
              repeat: reduceMotion ? 0 : Infinity,
            }}
          />

          <motion.g
            animate={{
              rotate: reduceMotion ? 0 : 360,
            }}
            transition={{
              duration: 35,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
          >

            <circle
              r="65"
              fill="none"
              stroke="#cffafe"
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />

            <circle
              cx="0"
              cy="-65"
              r="4.5"
              fill="#ffffff"
              filter="url(#sovereign-map-glow)"
            />

          </motion.g>

          <circle
            r="53"
            fill="#ffffff"
            stroke="#bae6fd"
            strokeWidth="3"
          />

          <path
            d="M 0 -34 L 28 -23 V 3 Q 28 26 0 39 Q -28 26 -28 3 V -23 Z"
            fill="#e0f2fe"
            stroke="#0057b8"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          <path
            d="M -13 1 L -4 11 L 15 -10"
            fill="none"
            stroke="#0057b8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

        </g>

        {/* Gold Coast location label */}
        <g>

          <line
            x1={project(153.4, -28).x}
            y1={project(153.4, -28).y}
            x2="650"
            y2="370"
            stroke="#0075bf"
            strokeWidth="1.5"
          />

          <rect
            x="550"
            y="370"
            width="190"
            height="60"
            rx="12"
            fill="#ffffff"
            stroke="#bae6fd"
          />

          <text
            x="565"
            y="393"
            fill="#0057b8"
            fontSize="15"
            fontWeight="700"
          >
            QSi
          </text>

          <text
            x="565"
            y="413"
            fill="#64748b"
            fontSize="12"
          >
            Queensland, Australia
          </text>

        </g>

        <text
          x="380"
          y="595"
          textAnchor="middle"
          fill="#0057b8"
          fontSize="15"
          fontWeight="700"
          letterSpacing="4"
        >
          AUSTRALIAN SECURITY CAPABILITY
        </text>

      </svg>

      <p className="mx-auto max-w-xl text-center text-xs leading-relaxed text-slate-500">

        Conceptual illustration of a connected Australian
        security ecosystem, not an existing QSi operational
        network.

      </p>

    </div>
  );
}

/* ==========================================
   SOVEREIGN CAPABILITY SECTION
========================================== */

export default function SovereignCapability() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="sovereign-capability"
      className="relative isolate overflow-hidden bg-white text-[#0b1f3a]"
    >

      {/* Corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#edf7fd_40%,#f4faff_75%,#ffffff_100%)]"
      />

      {/* Subtle technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] bg-[linear-gradient(to_right,#0057b8_1px,transparent_1px),linear-gradient(to_bottom,#0057b8_1px,transparent_1px)] bg-[size:48px_48px]"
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

            AUSTRALIAN SOVEREIGN CAPABILITY

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Australia&apos;s Security.

            <br />

            <span className="text-[#0075bf]">

              Australia&apos;s Future.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Building sovereign technology capability
            in an increasingly uncertain digital world.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* ANIMATED AUSTRALIAN SECURITY MAP */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.96 }
          }
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
          }}
          className="mt-12"
        >

          <AustralianSecurityNetwork />

        </motion.div>

        {/* SOVEREIGN CAPABILITY MESSAGE */}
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
          className="mx-auto mt-16 max-w-5xl text-center"
        >

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            More Than Cybersecurity.

            <br />

            <span className="text-[#0075bf]">

              A National Technology Opportunity.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Australia&apos;s increasing dependence on
            digital infrastructure, connected systems
            and internationally sourced technologies
            presents both a challenge and an opportunity.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Protecting our national interests requires
            more than responding to cyber threats.
            It requires developing the knowledge,
            expertise and technology capabilities
            necessary to strengthen Australia&apos;s
            long-term digital resilience.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            QSi&apos;s vision extends beyond semiconductor
            manufacturing. By connecting advanced
            semiconductor technologies, hardware-based
            security and post-quantum cryptography,
            QSi aims to contribute to a stronger and
            more secure Australian technology ecosystem.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Through international technology relationships
            and Australian commercial development,
            QSi seeks to accelerate access to advanced
            security solutions while supporting the
            development of domestic capability.

          </p>

        </motion.div>

        {/* FOUR FOUNDATIONS HEADING */}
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

            BUILDING AUSTRALIAN CAPABILITY

          </p>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Four Foundations.

            <br />

            <span className="text-[#0075bf]">

              One Sovereign Ambition.

            </span>

          </h3>

        </motion.div>

        {/* FOUR STRATEGIC FOUNDATIONS */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {foundations.map((foundation, index) => {
            const Icon = foundation.icon;

            return (
              <motion.article
                key={foundation.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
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
                    : { y: -6 }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-200 bg-white p-7 text-center shadow-[0_8px_30px_rgba(0,87,184,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(0,87,184,0.13)]"
              >

                {/* Animated circular foundation icon */}
                <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">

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

                  <div className="absolute inset-2 rounded-full border border-sky-200" />

                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] transition-colors duration-300 group-hover:bg-[#0057b8] group-hover:text-white">

                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <h4 className="text-xl font-bold leading-tight text-[#0b1f3a]">

                  {foundation.title}

                </h4>

                <p className="mt-5 flex-1 leading-relaxed text-slate-600">

                  {foundation.description}

                </p>

                <div className="my-6 h-px bg-sky-100" />

                <p className="text-sm font-semibold leading-relaxed text-[#0057b8]">

                  {foundation.objective}

                </p>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#0057b8] to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                />

              </motion.article>
            );
          })}

        </div>

        {/* GLOBAL COLLABORATION AND SOVEREIGN AMBITION */}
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

          {/* Connected international and sovereign icons */}
          <div className="mx-auto mb-12 flex items-center justify-center gap-3 sm:gap-6">

            {[Globe2, Network, ShieldCheck].map(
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

          <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">

            Global Collaboration.

            <br />

            <span className="text-cyan-100">

              Sovereign Ambition.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-sky-50 md:text-xl">

            Australia does not need to develop every
            technology independently.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-sky-50 md:text-xl">

            However, it must develop the capability
            to understand, evaluate, integrate and
            securely deploy the technologies upon
            which its future depends.

          </p>

          <div className="mx-auto my-10 h-px max-w-3xl bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />

          <p className="mx-auto max-w-4xl text-xl font-semibold leading-relaxed text-cyan-100 md:text-2xl">

            International Innovation.

            <br />

            Australian Expertise.

            <br />

            A More Secure National Future.

          </p>

        </motion.div>

        {/* Strategic capability clarification */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">

          The capabilities described represent QSi&apos;s
          strategic objectives and development ambitions.
          Semiconductor manufacturing infrastructure
          and commercial security technology arrangements
          remain subject to development, evaluation,
          investment and agreement.

        </p>

        {/* TRANSITION TO WHY QSI */}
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

            Technology Is Only Part

            <br />

            <span className="text-[#0075bf]">

              of the Solution.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            Experience, technical understanding and
            the ability to connect innovation with
            industry are equally important.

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
