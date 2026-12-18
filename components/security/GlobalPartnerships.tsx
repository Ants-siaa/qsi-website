
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  Globe2,
  Handshake,
  Rocket,
  ShieldCheck,
  Cpu,
  LockKeyhole,
  Network,
  Building2,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

const objectives = [
  {
    title: "Access Global Innovation",
    description:
      "Connect Australian organisations with internationally developed cybersecurity and post-quantum security technologies.",
    icon: Globe2,
  },
  {
    title: "Australian Commercial Supply",
    description:
      "Develop international commercial relationships that enable QSi to introduce and supply advanced security technologies locally.",
    icon: Handshake,
  },
  {
    title: "Accelerate Technology Adoption",
    description:
      "Reduce the barriers between international technology development and practical implementation within Australian industry.",
    icon: Rocket,
  },
  {
    title: "Strengthen Australian Capability",
    description:
      "Contribute to Australia's long-term digital resilience, technology expertise and sovereign security capability.",
    icon: ShieldCheck,
  },
];

const taiwanCapabilities = [
  "Post-quantum cryptography",
  "Advanced cybersecurity technologies",
  "Semiconductor hardware security",
  "International technology development",
];

const australianOpportunities = [
  "Australian industry requirements",
  "Technology evaluation and supply",
  "Commercial adoption and integration",
  "Long-term security resilience",
];

/* ==========================================
   REGIONAL TECHNOLOGY CONNECTION MAP
========================================== */

function RegionalTechnologyMap() {
  const reduceMotion = useReducedMotion();

  /*
    Simplified regional map using an
    equirectangular geographical projection.

    Longitude: 90 to 170 degrees east
    Latitude: 45 north to 50 south
  */

  const project = (longitude: number, latitude: number) => ({
    x: 60 + (longitude - 90) * 9,
    y: 40 + (45 - latitude) * 5.5,
  });

  const polygon = (coordinates: number[][]) =>
    coordinates
      .map(([longitude, latitude]) => {
        const point = project(longitude, latitude);
        return `${point.x},${point.y}`;
      })
      .join(" ");

  const land = [
    {
      name: "Australia",
      coordinates: [
        [113, -22],
        [114, -27],
        [115, -34],
        [119, -35],
        [124, -33],
        [129, -32],
        [133, -32],
        [137, -35],
        [140, -38],
        [146, -39],
        [150, -37],
        [153, -29],
        [153, -25],
        [150, -22],
        [146, -19],
        [145, -15],
        [142, -11],
        [141, -13],
        [141, -17],
        [138, -17],
        [136, -15],
        [136, -12],
        [132, -12],
        [130, -12],
        [128, -15],
        [125, -14],
        [122, -17],
        [118, -20],
        [115, -21],
      ],
    },
    {
      name: "Tasmania",
      coordinates: [
        [144.5, -40.5],
        [148.3, -40.8],
        [148, -43.5],
        [146, -43.7],
        [144.5, -42],
      ],
    },
    {
      name: "East Asia",
      coordinates: [
        [90, 45],
        [130, 45],
        [131, 42],
        [130, 39],
        [125, 39],
        [124, 36],
        [121, 38],
        [119, 35],
        [122, 31],
        [120, 27],
        [117, 24],
        [114, 22],
        [110, 21],
        [108, 20],
        [106, 21],
        [108, 16],
        [109, 12],
        [106, 9],
        [103, 10],
        [100, 13],
        [99, 17],
        [96, 16],
        [94, 21],
        [90, 22],
      ],
    },
    {
      name: "Malay Peninsula",
      coordinates: [
        [98, 15],
        [101, 13],
        [101, 8],
        [104, 2],
        [103, 1],
        [101, 3],
        [99, 8],
        [98, 10],
      ],
    },
    {
      name: "Taiwan",
      coordinates: [
        [121.9, 25.3],
        [121.1, 25.2],
        [120.1, 23.4],
        [120.7, 21.9],
        [121.5, 23.1],
      ],
    },
    {
      name: "Japan",
      coordinates: [
        [130, 31],
        [132, 33],
        [135, 34],
        [137, 35],
        [140, 36],
        [141, 40],
        [143, 42],
        [145, 44],
        [141, 44],
        [140, 41],
        [139, 37],
        [136, 36],
        [133, 34],
        [130, 33],
      ],
    },
    {
      name: "Philippines",
      coordinates: [
        [120, 19],
        [122, 18],
        [123, 15],
        [122, 12],
        [125, 10],
        [126, 7],
        [123, 6],
        [121, 10],
        [119, 12],
        [120, 15],
      ],
    },
    {
      name: "Sumatra",
      coordinates: [
        [95, 5],
        [98, 4],
        [101, 1],
        [104, -3],
        [106, -6],
        [103, -5],
        [99, -1],
        [96, 3],
      ],
    },
    {
      name: "Borneo",
      coordinates: [
        [109, 2],
        [112, 4],
        [116, 7],
        [119, 5],
        [118, 1],
        [116, -4],
        [112, -3],
        [109, -1],
      ],
    },
    {
      name: "Java",
      coordinates: [
        [105, -6],
        [110, -7],
        [114, -7.5],
        [114, -9],
        [109, -8.5],
        [105, -7.5],
      ],
    },
    {
      name: "Sulawesi",
      coordinates: [
        [119, 1],
        [122, 1.5],
        [124, 1],
        [121, -1],
        [123, -4],
        [121, -5],
        [120, -3],
        [119, -5],
        [118.5, -2],
      ],
    },
    {
      name: "New Guinea",
      coordinates: [
        [131, -1],
        [135, -3],
        [140, -2],
        [144, -4],
        [147, -6],
        [150, -10],
        [146, -9],
        [142, -8],
        [138, -7],
        [135, -4],
        [132, -3],
      ],
    },
    {
      name: "New Zealand North Island",
      coordinates: [
        [166, -34],
        [170, -36],
        [170, -40],
        [168, -41],
        [168, -38],
      ],
    },
    {
      name: "New Zealand South Island",
      coordinates: [
        [166, -43],
        [170, -41],
        [170, -44],
        [167, -47],
        [166, -46],
      ],
    },
  ];

  const taiwan = project(121, 23.7);
  const queensland = project(153.4, -28);

  const connection = `
    M ${taiwan.x} ${taiwan.y}
    C ${taiwan.x + 200} ${taiwan.y + 30},
      ${queensland.x + 110} ${queensland.y - 160},
      ${queensland.x} ${queensland.y}
  `;

  return (
    <div className="relative mx-auto w-full max-w-5xl">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10%] rounded-full bg-sky-200/30 blur-3xl"
      />

      <svg
        viewBox="0 0 840 620"
        className="relative h-auto w-full"
        role="img"
        aria-label="Illustrative regional map connecting Taiwan with Queensland, Australia"
      >

        <defs>

          <linearGradient
            id="qsi-map-land"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#b9dff3" />
          </linearGradient>

          <linearGradient
            id="qsi-map-australia"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2698d4" />
            <stop offset="100%" stopColor="#0057b8" />
          </linearGradient>

          <filter
            id="qsi-map-glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur
              stdDeviation="4"
              result="blur"
            />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

        </defs>

        {/* Geographical grid */}
        {[100, 110, 120, 130, 140, 150, 160].map(
          (longitude) => (
            <line
              key={`longitude-${longitude}`}
              x1={project(longitude, 45).x}
              y1="25"
              x2={project(longitude, 45).x}
              y2="570"
              stroke="#93c5df"
              strokeWidth="1"
              strokeDasharray="4 8"
              opacity="0.3"
            />
          )
        )}

        {[-40, -20, 0, 20, 40].map((latitude) => (
          <line
            key={`latitude-${latitude}`}
            x1="35"
            y1={project(90, latitude).y}
            x2="805"
            y2={project(90, latitude).y}
            stroke="#93c5df"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.3"
          />
        ))}

        {/* Simplified geographical land areas */}
        {land.map((country) => (
          <polygon
            key={country.name}
            points={polygon(country.coordinates)}
            fill={
              country.name === "Australia" ||
              country.name === "Tasmania"
                ? "url(#qsi-map-australia)"
                : country.name === "Taiwan"
                  ? "#0075bf"
                  : "url(#qsi-map-land)"
            }
            stroke={
              country.name === "Australia"
                ? "#0057b8"
                : "#8cc5e3"
            }
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}

        {/* Regional labels */}
        <text
          x="570"
          y="165"
          fill="#94a3b8"
          fontSize="12"
          letterSpacing="3"
          textAnchor="middle"
        >
          PACIFIC OCEAN
        </text>

        <text
          x="220"
          y="400"
          fill="#94a3b8"
          fontSize="12"
          letterSpacing="3"
          textAnchor="middle"
        >
          INDIAN OCEAN
        </text>

        {/* Technology connection glow */}
        <path
          d={connection}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="12"
          strokeOpacity="0.12"
        />

        <motion.path
          d={connection}
          fill="none"
          stroke="#0075bf"
          strokeWidth="2.5"
          strokeDasharray="8 8"
          initial={false}
          animate={{
            strokeDashoffset: reduceMotion ? 0 : -160,
          }}
          transition={{
            duration: 8,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "linear",
          }}
        />

        {/* Animated technology particles */}
        {!reduceMotion &&
          [0, 1, 2, 3].map((particle) => (
            <circle
              key={particle}
              r="4.5"
              fill="#06b6d4"
              filter="url(#qsi-map-glow)"
            >
              <animateMotion
                path={connection}
                dur="5s"
                begin={`${particle * 1.25}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}

        {/* Taiwan location marker */}
        <g transform={`translate(${taiwan.x},${taiwan.y})`}>

          <motion.circle
            r="16"
            fill="none"
            stroke="#0075bf"
            strokeWidth="1.5"
            animate={
              reduceMotion
                ? { opacity: 0.5 }
                : { r: [12, 30], opacity: [0.8, 0] }
            }
            transition={{
              duration: 3,
              repeat: reduceMotion ? 0 : Infinity,
            }}
          />

          <circle
            r="10"
            fill="#ffffff"
            stroke="#0057b8"
            strokeWidth="2"
          />

          <circle
            r="5"
            fill="#0075bf"
          />

        </g>

        {/* Queensland location marker */}
        <g transform={`translate(${queensland.x},${queensland.y})`}>

          <motion.circle
            r="16"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            animate={
              reduceMotion
                ? { opacity: 0.5 }
                : { r: [12, 32], opacity: [0.9, 0] }
            }
            transition={{
              duration: 3,
              repeat: reduceMotion ? 0 : Infinity,
              delay: reduceMotion ? 0 : 1.5,
            }}
          />

          <circle
            r="11"
            fill="#ffffff"
            stroke="#0057b8"
            strokeWidth="2"
          />

          <circle
            r="5.5"
            fill="#0075bf"
          />

        </g>

        {/* Taiwan label */}
        <g>

          <rect
            x={taiwan.x + 22}
            y={taiwan.y - 36}
            width="190"
            height="64"
            rx="12"
            fill="#ffffff"
            stroke="#bae6fd"
          />

          <text
            x={taiwan.x + 38}
            y={taiwan.y - 12}
            fontSize="18"
            fontWeight="700"
            fill="#0057b8"
          >
            TAIWAN
          </text>

          <text
            x={taiwan.x + 38}
            y={taiwan.y + 9}
            fontSize="12"
            fill="#64748b"
          >
            Technology Innovation
          </text>

        </g>

        {/* Australia label */}
        <g>

          <rect
            x={queensland.x - 220}
            y={queensland.y + 25}
            width="240"
            height="70"
            rx="12"
            fill="#ffffff"
            stroke="#bae6fd"
          />

          <text
            x={queensland.x - 202}
            y={queensland.y + 52}
            fontSize="18"
            fontWeight="700"
            fill="#0057b8"
          >
            AUSTRALIA
          </text>

          <text
            x={queensland.x - 202}
            y={queensland.y + 74}
            fontSize="12"
            fill="#64748b"
          >
            QSi Commercial Development
          </text>

        </g>

        {/* Technology pathway label */}
        <text
          x="660"
          y="300"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.5"
          fill="#0075bf"
          textAnchor="middle"
        >
          TECHNOLOGY
        </text>

        <text
          x="660"
          y="317"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.5"
          fill="#0075bf"
          textAnchor="middle"
        >
          PATHWAY
        </text>

      </svg>

      <p className="text-center text-xs text-slate-500">

        Illustrative international technology pathway.

      </p>

    </div>
  );
}

/* ==========================================
   GLOBAL PARTNERSHIPS SECTION
========================================== */

export default function GlobalPartnerships() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="global-partnerships"
      className="relative isolate overflow-hidden bg-white text-[#0b1f3a]"
    >

      {/* Light corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f4faff_45%,#ffffff_100%)]"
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

            INTERNATIONAL TECHNOLOGY RELATIONSHIPS

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            Global Innovation.

            <br />

            <span className="text-[#0075bf]">

              Australian Capability.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            Connecting international security technology
            expertise with Australia&apos;s growing need
            for advanced digital protection.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* ANIMATED INTERNATIONAL MAP */}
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
          className="mt-12 md:mt-16"
        >

          <RegionalTechnologyMap />

        </motion.div>

        {/* INTERNATIONAL ENGAGEMENT */}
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
          className="mx-auto mt-12 max-w-5xl text-center"
        >

          <h3 className="text-3xl font-bold leading-tight text-[#0b1f3a] md:text-4xl">

            Building International

            <span className="text-[#0075bf]">

              {" "}Technology Relationships.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            QSi has already initiated discussions with
            two leading Taiwanese companies specialising
            in post-quantum cryptography and advanced
            security technologies.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Through these discussions, QSi is exploring
            opportunities to introduce internationally
            developed security solutions into the
            Australian market, supporting businesses
            and critical infrastructure as they prepare
            for emerging cyber and quantum threats.

          </p>

          <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Our objective is to establish an Australian
            commercial pathway for the evaluation,
            supply, adoption and integration of
            advanced security technologies.

          </p>

        </motion.div>

        {/* TAIWAN AND AUSTRALIA CARDS */}
        <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-2">

          {[
            {
              country: "Taiwan",
              subtitle: "International Technology Expertise",
              icon: Cpu,
              capabilities: taiwanCapabilities,
            },
            {
              country: "Australia",
              subtitle: "Commercial Technology Adoption",
              icon: Building2,
              capabilities: australianOpportunities,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.country}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: index === 0 ? -25 : 25,
                      }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                }}
                className="relative overflow-hidden rounded-3xl border border-sky-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,87,184,0.07)] md:p-10"
              >

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(56,189,248,0.10),transparent_60%)]"
                />

                <div className="relative">

                  <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-sky-200 bg-[#eaf5fc] text-[#0057b8]">

                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="text-3xl font-bold text-[#0b1f3a]">

                    {item.country}

                  </h3>

                  <p className="mt-2 text-lg font-semibold text-[#0075bf]">

                    {item.subtitle}

                  </p>

                  <div className="my-7 h-px bg-sky-100" />

                  <div className="space-y-5">

                    {item.capabilities.map(
                      (capability) => (
                        <div
                          key={capability}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={21}
                            strokeWidth={1.7}
                            className="mt-0.5 shrink-0 text-[#0075bf]"
                            aria-hidden="true"
                          />

                          <span className="font-medium leading-relaxed text-slate-700">

                            {capability}

                          </span>

                        </div>
                      )
                    )}

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* STRATEGIC OBJECTIVES */}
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
          className="mx-auto mt-24 max-w-5xl text-center"
        >

          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#0057b8] md:text-sm">

            OUR STRATEGIC OBJECTIVES

          </p>

          <h3 className="text-3xl font-bold leading-tight text-[#0b1f3a] md:text-5xl">

            International Expertise.

            <br />

            <span className="text-[#0075bf]">

              Local Commercial Opportunity.

            </span>

          </h3>

        </motion.div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {objectives.map((objective, index) => {
            const Icon = objective.icon;

            return (
              <motion.article
                key={objective.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -6 }
                }
                className="group rounded-3xl border border-sky-200/80 bg-white p-7 text-center shadow-[0_8px_30px_rgba(0,87,184,0.05)] transition-shadow duration-300 hover:shadow-[0_15px_40px_rgba(0,87,184,0.12)]"
              >

                <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">

                  <motion.div
                    aria-hidden="true"
                    animate={{
                      rotate: reduceMotion ? 0 : 360,
                    }}
                    transition={{
                      duration: 35 + index * 3,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-sky-300"
                  >

                    <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0075bf]" />

                  </motion.div>

                  <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#eaf5fc] text-[#0057b8] transition-colors duration-300 group-hover:bg-[#0057b8] group-hover:text-white">

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                <h4 className="text-xl font-bold leading-tight text-[#0b1f3a]">

                  {objective.title}

                </h4>

                <p className="mt-5 leading-relaxed text-slate-600">

                  {objective.description}

                </p>

              </motion.article>
            );
          })}

        </div>

        {/* COMMERCIAL VISION BANNER */}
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
          className="relative isolate mx-auto mt-24 max-w-6xl overflow-hidden rounded-[2rem] bg-[#0057b8] px-7 py-14 text-center text-white md:px-16 md:py-20"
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
          <div className="mx-auto mb-10 flex max-w-md items-center justify-center gap-3 sm:gap-6">

            {[Globe2, LockKeyhole, Network].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 sm:gap-6"
                >

                  {index > 0 && (
                    <div className="h-px w-5 bg-cyan-200/60 sm:w-12" />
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
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 sm:h-20 sm:w-20"
                  >

                    <Icon
                      size={32}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                  </motion.div>

                </div>
              )
            )}

          </div>

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">

            Bringing Global Security Innovation

            <br />

            <span className="text-cyan-100">

              Closer to Australian Industry.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-sky-50 md:text-xl">

            QSi&apos;s ambition is to become a trusted
            Australian commercial partner for advanced
            security technologies, connecting international
            innovation with local business requirements
            and long-term national capability.

          </p>

          <p className="mt-8 text-xl font-semibold text-cyan-100">

            International Innovation. Australian Impact.

          </p>

        </motion.div>

        {/* COMMERCIAL RELATIONSHIP CLARIFICATION */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">

          International technology discussions are ongoing.
          Specific commercial partnerships, product
          availability and distribution arrangements remain
          subject to evaluation and agreement.

        </p>

        {/* TRANSITION TO IMPLEMENTATION */}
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

            From International Innovation

            <br />

            <span className="text-[#0075bf]">

              to Australian Implementation.

            </span>

          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">

            How can your organisation begin its journey
            towards advanced digital protection?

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
