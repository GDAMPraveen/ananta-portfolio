import { motion, useReducedMotion } from "framer-motion";

const NOTES = [
  {
    id: "01",
    category: "Philosophy",
    tag: "Core Principle",
    accentVar: "var(--accent)",
    title: "Let Mathematics Lead the Model",
    excerpt:
      "A neural network that ignores conservation laws, domain structure, or memory effects only holds inside the narrowest slice of its training table.",
    body: "That is why my work moves between Caputo fractional equations, SymPy algebra, Lunar-Lambert optics, Faraday PEM physics, Random Matrix Theory, and machine learning. Understanding the governing structure makes models smaller, easier to debug, and far more honest under distribution shift.",
  },
  {
    id: "02",
    category: "Trustworthy AI",
    tag: "ML Systems",
    accentVar: "var(--sky)",
    title: "Intervals & Explanations Beat Bare Scores",
    excerpt:
      "In credit lending, wildfire alerting, or hydrogen production, a point prediction without uncertainty bounds or reasons is unfinished engineering.",
    body: "Whether it is 90% Split Conformal and Adaptive CQR coverage in HydrogenDigitalTwin, TreeSHAP mapped to ECOA adverse action codes in Credit Risk, or Grad-CAM overlays on satellite wildfire tiles, explainability is a product requirement—not a slide tacked on after training.",
  },
  {
    id: "03",
    category: "Engineering Bar",
    tag: "Mindset",
    accentVar: "var(--peach)",
    title: "Crossing the Gap to Industry-Level Work",
    excerpt:
      "Getting a demo live is milestone one. Real engineering starts when you ask what breaks under drift, bad inputs, latency spikes, or cold starts.",
    body: "I stay deliberate about where my current projects still need hardening—automated CI checks, drift monitoring, latency budgets, and real-world sensor validation for deployed apps like SAYUKTA. Building toward that production bar is my main priority heading into 2027.",
  },
  {
    id: "04",
    category: "Identity",
    tag: "Why ANANTA",
    accentVar: "var(--blush)",
    title: "Why This Portfolio Is Named ANANTA",
    excerpt:
      "Ananta means infinite—not as hype, but as a reminder to stay a student of fundamentals while building across domains.",
    body: "I like translating crisp mathematical reasoning into calm, tactile interfaces—which is why ANANTA opens in warm scientific daylight with interactive phyllotaxis geometry instead of a dark-neon template. Outside code and proofs, I also enjoy narrative fiction, including writing a modernized dramatic story adaptation inspired by Kannada literature.",
  },
];

export default function Notes() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.5,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="notes"
      className="py-20 sm:py-28 border-t border-hairline bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div {...reveal(0)} className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
            <span className="opacity-70">05</span>
            <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
            <span>Thoughts &amp; Philosophy</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif leading-[1.08] tracking-tight text-ink">
            How I think about models, systems, and craft.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            The ideas behind the projects—why I care about uncertainty bounds,
            what production rigor means to me, and the story behind ANANTA.
          </p>
        </motion.div>

        {/* 2×2 Editorial Notes Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {NOTES.map((note, idx) => (
            <motion.article
              key={note.id}
              {...reveal(idx * 0.06)}
              style={{ boxShadow: "var(--shadow)" }}
              className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-8 flex flex-col transition-colors duration-300 hover:border-accent/45"
            >
              {/* Subtle top pastel accent bar */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] opacity-75 transition-opacity group-hover:opacity-100"
                style={{ backgroundColor: note.accentVar }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="inline-flex items-center gap-2 text-accent">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: note.accentVar }}
                  />
                  {note.id} · {note.category}
                </span>
                <span className="text-ink-muted">{note.tag}</span>
              </div>

              <h3 className="mt-4 text-2xl sm:text-[1.75rem] font-serif leading-snug text-ink">
                {note.title}
              </h3>

              <blockquote
                className="mt-4 pl-4 border-l-2 font-serif text-base sm:text-lg leading-snug text-ink italic"
                style={{ borderColor: note.accentVar }}
              >
                “{note.excerpt}”
              </blockquote>

              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {note.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
