import { motion, useReducedMotion } from "framer-motion";

const SIGNALS = [
  {
    value: "9.42",
    unit: "/ 10",
    label: "B.Tech. CGPA",
    detail: "Math & Computing · 0 backlogs",
  },
  {
    value: "1",
    unit: "paper",
    label: "First-Author Submission",
    detail: "Springer J. Math. Biology",
  },
  {
    value: "2",
    unit: "PRs",
    label: "SymPy Open Source",
    detail: "PR #30632 & PR #30633",
  },
  {
    value: "7",
    unit: "badges",
    label: "Verified Credentials",
    detail: "IBM SkillsBuild & Cisco",
  },
];

export default function SignalStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Key academic and engineering highlights"
      className="border-y border-hairline bg-surface"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-9 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {SIGNALS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col"
          >
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-3xl sm:text-4xl text-ink leading-none tabular-nums">
                {item.value}
              </span>
              <span className="font-mono text-xs text-accent">{item.unit}</span>
            </div>
            <p className="text-sm font-medium text-ink mt-2 leading-snug">
              {item.label}
            </p>
            <p className="text-xs text-ink-muted mt-0.5 leading-snug">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
