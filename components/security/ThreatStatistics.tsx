
"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import {
  ShieldAlert,
  Clock,
  Activity,
  DollarSign,
  Bell,
  Database,
  ArrowUpRight,
} from "lucide-react";

const statistics = [
  {
    value: 82000,
    suffix: "+",
    prefix: "",
    title: "Cybercrime Reports",
    description: "Reported across Australia during 2025–26.",
    detail: "A nationwide business and community risk",
    icon: ShieldAlert,
  },
  {
    value: 6,
    suffix: " min",
    prefix: "",
    title: "Between Reports",
    description: "Average interval between cybercrime reports.",
    detail: "One report every six minutes",
    icon: Clock,
  },
  {
    value: 1500,
    suffix: "+",
    prefix: "",
    title: "Cybersecurity Incidents",
    description: "Incidents responded to by ASD's ACSC.",
    detail: "Up 20% on the previous year",
    icon: Activity,
  },
  {
    value: 93500,
    suffix: "",
    prefix: "$",
    title: "Average Business Cost",
    description: "Self-reported cybercrime cost per business report.",
    detail: "Up 16% on the previous year",
    icon: DollarSign,
  },
  {
    value: 4400,
    suffix: "+",
    prefix: "",
    title: "Threat Notifications",
    description: "Warnings of potentially malicious cyber activity.",
    detail: "An increase of almost 80%",
    icon: Bell,
  },
  {
    value: 667,
    suffix: "",
    prefix: "",
    title: "Data Breach Notifications",
    description: "Notifications received by the OAIC.",
    detail: "January to June 2026",
    icon: Database,
  },
];

const businessCosts = [
  {
    name: "Small Business",
    cost: 55400,
    description: "Consistent with the previous year",
  },
  {
    name: "Medium Business",
    cost: 141300,
    description: "Up 45% on the previous year",
  },
  {
    name: "Large Business",
    cost: 148100,
    description: "Down 27% on the previous year",
  },
];

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let frame: number;
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime: number) {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setDisplayValue(Math.round(value * easedProgress));

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    }

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {(reduceMotion ? value : displayValue).toLocaleString("en-AU")}
      {suffix}
    </span>
  );
}

export default function ThreatStatistics() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="cyber-threat"
      className="relative isolate overflow-hidden bg-[#201a28] bg-[linear-gradient(180deg,#080f1c_0%,#201a28_18%,#201a28_72%,#242738_100%)] px-6 py-24 text-white md:py-32"
    >

      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(127,29,29,0.18),transparent_60%)]"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >

          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-red-400">
            THE AUSTRALIAN CYBER THREAT
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            The Numbers Tell
            <br className="hidden md:block" />
            {" "}the Story.
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">
            Cybercrime is no longer an isolated IT problem.
            It is a national business risk that threatens
            financial stability, operational continuity
            and customer confidence.
          </p>

          <p className="mt-5 text-sm text-slate-400">
            Australian Government reporting — 2025–26
          </p>

        </motion.div>

        {/* Animated statistic cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.article
                key={stat.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#503846] bg-[#2b2333] p-7 transition-colors duration-300 hover:border-red-500/50"
              >

                {/* Decorative corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red-500/5 blur-3xl transition-colors group-hover:bg-red-500/10"
                />

                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10">

                  <Icon
                    size={25}
                    className="text-red-400"
                    aria-hidden="true"
                  />

                </div>

                {/* Animated value */}
                <p className="text-4xl font-bold tracking-tight text-red-400 xl:text-5xl">

                  <AnimatedNumber
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />

                </p>

                <h3 className="mt-4 text-xl font-semibold text-white">
                  {stat.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {stat.description}
                </p>

                <div className="mt-6 border-t border-[#503846]/80 pt-4">

                  <p className="text-xs font-medium text-red-400">
                    {stat.detail}
                  </p>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Financial impact section */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="mt-20 rounded-3xl border border-[#503846] bg-[#2b2333] p-7 md:p-12"
        >

          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">

            {/* Financial impact introduction */}
            <div>

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">

                <DollarSign
                  size={30}
                  className="text-red-400"
                  aria-hidden="true"
                />

              </div>

              <p className="mb-4 text-xs font-bold tracking-[0.2em] text-red-400">
                THE FINANCIAL IMPACT
              </p>

              <h3 className="text-3xl font-bold leading-tight md:text-4xl">
                What Could Cybercrime
                Cost Your Business?
              </h3>

              <p className="mt-6 leading-relaxed text-slate-300">
                No organisation is too small or too large
                to be targeted. The financial consequences
                can extend beyond the immediate incident,
                affecting operations, customers and
                long-term business confidence.
              </p>

            </div>

            {/* Animated financial impact bars */}
            <div className="space-y-8">

              {businessCosts.map((business, index) => (

                <div key={business.name}>

                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                    <h4 className="font-semibold text-white">
                      {business.name}
                    </h4>

                    <p className="text-2xl font-bold text-red-400 md:text-3xl">

                      <AnimatedNumber
                        value={business.cost}
                        prefix="$"
                      />

                    </p>

                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-[#403343]">

                    <motion.div
                      initial={{
                        width: reduceMotion
                          ? `${(business.cost / 148100) * 100}%`
                          : "0%",
                      }}
                      whileInView={{
                        width: `${(business.cost / 148100) * 100}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.6,
                        delay: reduceMotion ? 0 : index * 0.2,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-red-800 via-red-600 to-red-400"
                    />

                  </div>

                  <p className="mt-2 text-xs text-slate-300">
                    {business.description}
                  </p>

                </div>

              ))}

              <p className="border-t border-[#503846]/80 pt-4 text-xs leading-relaxed text-slate-400">
                Average self-reported cost of cybercrime
                per business report in Australian dollars,
                financial year 2025–26.
              </p>

            </div>

          </div>

        </motion.div>

        {/* Closing message */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="mx-auto mt-24 max-w-4xl text-center"
        >

          <div className="mx-auto mb-8 h-px w-32 bg-gradient-to-r from-transparent via-red-500 to-transparent" />

          <h3 className="text-3xl font-bold leading-tight md:text-5xl">
            Can Your Business Afford
            to Become Another{" "}
            <span className="text-red-400">
              Statistic?
            </span>
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            The question is not simply whether your
            organisation has cybersecurity measures in
            place, but whether those measures are adequate
            for today&apos;s threats and prepared for tomorrow&apos;s.
          </p>

        </motion.div>

        {/* Government references */}
        <div className="mt-16 border-t border-[#503846] pt-8 text-center">

          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Official Australian Government Sources
          </p>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">

            <a
              href="https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26/year-in-review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-cyan-400"
            >
              ASD Annual Cyber Threat Report 2025–26

              <ArrowUpRight size={14} />

            </a>

            <a
              href="https://www.oaic.gov.au/news/media-centre/large-scale-data-breaches-on-the-rise%2C-latest-oaic-statistics-reveal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-cyan-400"
            >
              OAIC Data Breach Statistics — Jan–Jun 2026

              <ArrowUpRight size={14} />

            </a>

          </div>

          <p className="mx-auto mt-5 max-w-3xl text-[11px] leading-relaxed text-slate-400">
            Reports published 26 October 2026.
            These figures represent historical reporting
            data, not live cyberattack activity.
            Cybercrime reports, cybersecurity incidents
            and data breach notifications are distinct
            reporting categories and should not be added together.
          </p>

        </div>

      </div>

    </section>
  );
}
