
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Network,
  MonitorCheck,
  LockKeyhole,
  Cpu,
  ShieldCheck,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";

const layers = [
  {
    number: "04",
    title: "Critical Infrastructure",
    subtitle: "Protecting connected organisations.",
    description:
      "Protecting the networks, communications and interconnected systems that support business operations, essential services and Australia's digital economy.",
    capabilities: [
      "Enterprise and industrial networks",
      "Critical infrastructure protection",
      "Connected systems and communications",
    ],
    icon: Network,
    colour: "#38a5d8",
    surface: "#d9f2ff",
    edge: "#8ccbea",
    textColour: "#0b1f3a",
  },
  {
    number: "03",
    title: "Software & Applications",
    subtitle: "Protecting digital operations.",
    description:
      "Strengthening the applications, platforms and digital services that organisations depend on to manage information and deliver their products and services.",
    capabilities: [
      "Secure applications and digital services",
      "Identity and access management",
      "Information and data protection",
    ],
    icon: MonitorCheck,
    colour: "#2698d4",
    surface: "#b5e3fa",
    edge: "#59b1df",
    textColour: "#0b1f3a",
  },
  {
    number: "02",
    title: "Cryptographic Security",
    subtitle: "Protecting information and trust.",
    description:
      "Using cryptographic technologies to protect sensitive information, authenticate identities and secure communications, including preparation for emerging quantum computing threats.",
    capabilities: [
      "Encryption and authentication",
      "Post-quantum cryptography",
      "Cryptographic key management",
    ],
    icon: LockKeyhole,
    colour: "#0075bf",
    surface: "#65b9e9",
    edge: "#168dce",
    textColour: "#0b1f3a",
  },
  {
    number: "01",
    title: "Semiconductor Hardware",
    subtitle: "The physical foundation of trust.",
    description:
      "Hardware-based security can establish a foundation of trust within electronic devices, supporting protected cryptographic operations, secure key storage and device authentication.",
    capabilities: [
      "Hardware roots of trust",
      "Secure cryptographic devices",
      "Semiconductor-level protection",
    ],
    icon: Cpu,
    colour: "#0057b8",
    surface: "#0057b8",
    edge: "#00438e",
    textColour: "#ffffff",
  },
];

/* ==========================================
   ANIMATED SECURITY ARCHITECTURE
========================================== */

function ArchitectureGraphic({
  activeLayer,
  onSelect,
}: {
  activeLayer: number;
  onSelect: (index: number) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[650px]">

      {/* Atmospheric blue illumination */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { opacity: 0.3 }
            : { opacity: [0.2, 0.45, 0.2] }
        }
        transition={{
          duration: 6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-[10%] rounded-full bg-sky-300/30 blur-3xl"
      />

      <svg
        viewBox="0 0 600 620"
        className="relative h-auto w-full overflow-visible"
        role="group"
        aria-label="Interactive four-layer security architecture"
      >

        <defs>

          <filter
            id="architecture-shadow"
            x="-30%"
            y="-50%"
            width="160%"
            height="220%"
          >
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="10"
              floodColor="#0057b8"
              floodOpacity="0.12"
            />
          </filter>

          <filter
            id="architecture-glow"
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

        {/* Vertical technology connections */}
        {[110, 205, 395, 490].map((x) => (

          <g key={x} aria-hidden="true">

            <line
              x1={x}
              y1="100"
              x2={x}
              y2="475"
              stroke="#0284c7"
              strokeWidth="1.5"
              strokeDasharray="5 8"
              strokeOpacity="0.3"
            />

            {!reduceMotion &&
              [0, 1, 2].map((particle) => (

                <motion.circle
                  key={particle}
                  cx={x}
                  r="4"
                  fill="#06b6d4"
                  filter="url(#architecture-glow)"
                  initial={{
                    cy: 475,
                    opacity: 0,
                  }}
                  animate={{
                    cy: [475, 100],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: particle * 1.3 + x / 600,
                    ease: "linear",
                  }}
                />

              ))}

          </g>

        ))}

        {/* Four floating technology layers */}
        {layers.map((layer, index) => {
          const y = 100 + index * 125;
          const selected = activeLayer === index;

          return (
            <motion.g
              key={layer.number}
              role="button"
              tabIndex={0}
              aria-label={layer.title}
              aria-pressed={selected}
              onMouseEnter={() => onSelect(index)}
              onFocus={() => onSelect(index)}
              onClick={() => onSelect(index)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" ||
                  event.key === " "
                ) {
                  event.preventDefault();
                  onSelect(index);
                }
              }}
              className="cursor-pointer outline-none"
            >

              <motion.g
                animate={{
                  y: reduceMotion
                    ? 0
                    : [-3, 3, -3],
                }}
                transition={{
                  duration: 5 + index * 0.5,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: reduceMotion ? 0 : index * 0.4,
                }}
              >

                {/* Layer depth */}
                <path
                  d={`
                    M60 ${y}
                    L300 ${y + 48}
                    L540 ${y}
                    L540 ${y + 22}
                    L300 ${y + 70}
                    L60 ${y + 22}
                    Z
                  `}
                  fill={layer.edge}
                  stroke={layer.colour}
                  strokeWidth="1"
                  filter="url(#architecture-shadow)"
                />

                {/* Layer surface */}
                <motion.path
                  d={`
                    M60 ${y}
                    L300 ${y - 48}
                    L540 ${y}
                    L300 ${y + 48}
                    Z
                  `}
                  fill={layer.surface}
                  stroke={
                    selected ? "#0057b8" : layer.colour
                  }
                  animate={{
                    strokeWidth: selected ? 3 : 1.2,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                />

                {/* Decorative circuit lines */}
                <path
                  d={`
                    M95 ${y}
                    L165 ${y - 14}
                    L205 ${y - 6}
                  `}
                  fill="none"
                  stroke={layer.textColour}
                  strokeWidth="1.2"
                  strokeOpacity="0.3"
                />

                <path
                  d={`
                    M505 ${y}
                    L435 ${y + 14}
                    L395 ${y + 6}
                  `}
                  fill="none"
                  stroke={layer.textColour}
                  strokeWidth="1.2"
                  strokeOpacity="0.3"
                />

                <circle
                  cx="95"
                  cy={y}
                  r="3"
                  fill={layer.textColour}
                  opacity="0.5"
                />

                <circle
                  cx="505"
                  cy={y}
                  r="3"
                  fill={layer.textColour}
                  opacity="0.5"
                />

                {/* Layer title */}
                <text
                  x="300"
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="20"
                  fontWeight="700"
                  fill={layer.textColour}
                  className="select-none"
                >
                  {layer.title}
                </text>

                {/* Layer identifier */}
                <text
                  x="300"
                  y={y + 18}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="3"
                  fill={layer.textColour}
                  opacity="0.8"
                  className="select-none"
                >
                  SECURITY LAYER {layer.number}
                </text>

                {/* Active layer illumination */}
                {selected && (

                  <motion.path
                    aria-hidden="true"
                    d={`
                      M60 ${y}
                      L300 ${y + 48}
                      L540 ${y}
                    `}
                    fill="none"
                    stroke="#67e8f9"
                    strokeWidth="3"
                    filter="url(#architecture-glow)"
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: [0.5, 1, 0.5] }
                    }
                    transition={{
                      duration: 3,
                      repeat: reduceMotion ? 0 : Infinity,
                    }}
                  />

                )}

              </motion.g>

            </motion.g>
          );
        })}

        {/* Foundation label */}
        <text
          x="300"
          y="585"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          letterSpacing="3"
          fill="#0057b8"
        >
          THE FOUNDATION OF TRUST
        </text>

      </svg>

      <p className="mt-2 text-center text-sm font-medium text-slate-500">
        Select a security layer to explore its role.
      </p>

    </div>
  );
}

/* ==========================================
   MAIN SECURITY ARCHITECTURE SECTION
========================================== */

export default function SecurityArchitecture() {
  const reduceMotion = useReducedMotion();

  const [activeLayer, setActiveLayer] = useState(3);

  return (
    <section
      id="security-architecture"
      className="relative isolate overflow-hidden bg-[#eaf5fc] text-[#0b1f3a]"
    >

      {/* Progressive light corporate background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#eaf5fc_0%,#e4f2fb_35%,#f0f8fd_75%,#f0f8fd_100%)]"
      />

      {/* Subtle technology grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(#0057b8_1px,transparent_1px),linear-gradient(90deg,#0057b8_1px,transparent_1px)] [background-size:70px_70px]"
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

            SECURITY BEYOND SOFTWARE

          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            True Security Starts

            <br />

            <span className="text-[#0075bf]">

              at the Foundation.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

            From the silicon inside a device to the
            infrastructure that connects an entire nation.

          </p>

          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">

            Effective cybersecurity requires more than
            protecting individual applications. It requires
            complementary technologies that work together
            across the hardware, cryptographic, software
            and infrastructure layers.

          </p>

          <div className="mx-auto mt-10 h-px max-w-4xl bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

        </motion.div>

        {/* INTERACTIVE SECURITY ARCHITECTURE */}
        <div className="mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* Animated architecture graphic */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
          >

            <ArchitectureGraphic
              activeLayer={activeLayer}
              onSelect={setActiveLayer}
            />

          </motion.div>

          {/* Interactive layer descriptions */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
            className="space-y-4"
          >

            {layers.map((layer, index) => {
              const Icon = layer.icon;
              const selected = activeLayer === index;

              return (
                <div
                  key={layer.number}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    selected
                      ? "border-sky-400 bg-white shadow-[0_8px_35px_rgba(0,87,184,0.12)]"
                      : "border-sky-200/80 bg-white/70 hover:border-sky-300"
                  }`}
                >

                  {/* Selectable layer heading */}
                  <button
                    type="button"
                    onClick={() => setActiveLayer(index)}
                    onMouseEnter={() => setActiveLayer(index)}
                    aria-expanded={selected}
                    aria-controls={`security-layer-${index}`}
                    className="flex w-full items-center gap-4 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sky-600 md:p-6"
                  >

                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        selected
                          ? "bg-[#0057b8] text-white"
                          : "bg-sky-100 text-[#0057b8]"
                      }`}
                    >

                      <Icon
                        size={28}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="flex-1">

                      <p className="mb-1 text-xs font-bold tracking-[0.16em] text-[#0075bf]">

                        LAYER {layer.number}

                      </p>

                      <h3 className="text-lg font-bold text-[#0b1f3a] md:text-xl">

                        {layer.title}

                      </h3>

                      <p className="mt-1 text-sm text-slate-500">

                        {layer.subtitle}

                      </p>

                    </div>

                    <motion.div
                      animate={{
                        rotate: selected ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                      }}
                    >

                      <ArrowDown
                        size={20}
                        className="text-[#0075bf]"
                        aria-hidden="true"
                      />

                    </motion.div>

                  </button>

                  {/* Expanded layer details */}
                  <motion.div
                    id={`security-layer-${index}`}
                    initial={false}
                    animate={{
                      height: selected ? "auto" : 0,
                      opacity: selected ? 1 : 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                    }}
                    aria-hidden={!selected}
                    className="overflow-hidden"
                  >

                    <div className="px-5 pb-6 md:px-6">

                      <div className="border-t border-sky-100 pt-5">

                        <p className="leading-relaxed text-slate-600">

                          {layer.description}

                        </p>

                        <div className="mt-5 space-y-3">

                          {layer.capabilities.map(
                            (capability) => (

                              <div
                                key={capability}
                                className="flex items-start gap-3"
                              >

                                <CheckCircle2
                                  size={18}
                                  className="mt-0.5 shrink-0 text-[#0075bf]"
                                  aria-hidden="true"
                                />

                                <span className="text-sm font-medium text-slate-700">

                                  {capability}

                                </span>

                              </div>

                            )
                          )}

                        </div>

                      </div>

                    </div>

                  </motion.div>

                </div>
              );
            })}

          </motion.div>

        </div>

        {/* INTEGRATED SECURITY MESSAGE */}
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
          className="relative mx-auto mt-24 max-w-6xl overflow-hidden rounded-3xl border border-sky-200 bg-white/90 p-8 text-center shadow-[0_12px_45px_rgba(0,87,184,0.06)] md:p-16"
        >

          {/* Decorative illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.12),transparent_65%)]"
          />

          <div className="relative">

            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-sky-200 bg-sky-50 shadow-[0_0_35px_rgba(0,117,191,0.12)]">

              <ShieldCheck
                size={52}
                strokeWidth={1.4}
                className="text-[#0057b8]"
                aria-hidden="true"
              />

            </div>

            <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#0b1f3a] md:text-5xl">

              Four Layers.

              <br />

              <span className="text-[#0075bf]">

                One Integrated Security Strategy.

              </span>

            </h3>

            <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-slate-600 md:text-xl">

              By considering security at every level,
              organisations can build complementary
              layers of protection that help reduce
              vulnerabilities and strengthen resilience
              against evolving cyber threats.

            </p>

            <p className="mx-auto mt-6 max-w-4xl leading-relaxed text-slate-600 md:text-lg">

              QSi's semiconductor knowledge provides
              a distinctive perspective on the relationship
              between hardware, cryptography and the
              digital systems that depend on them.

            </p>

            <p className="mt-10 text-xl font-semibold text-[#0057b8] md:text-2xl">

              From Silicon to Secure Systems.

            </p>

          </div>

        </motion.div>

        {/* Conceptual architecture note */}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-500">

          This diagram illustrates a conceptual layered
          security architecture. Specific technology
          requirements, integration and protection
          capabilities depend on the organisation,
          its systems and its security environment.

        </p>

        {/* Transition to commercial solutions */}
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

          <h3 className="text-2xl font-bold text-[#0b1f3a] md:text-4xl">

            Turning Advanced Technology

            <br />

            Into Practical Protection.

          </h3>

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
