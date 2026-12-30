import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  GitPullRequest,
} from "lucide-react";

const SPRINGER_PAPER = {
  status: "Submitted · Nov 2026",
  venue: "Springer — Journal of Mathematical Biology",
  role: "First Author",
  title:
    "A Fractional-Order Mathematical Model for Vitiligo Dynamics Incorporating Immune Response, Oxidative Stress, Regeneration, and Therapeutic Intervention",
  authors: ["Praveen S (First Author)", "Dr. Sindhu J Achar"],
  summary:
    "Formulates a five-compartment fractional-order system using the Caputo derivative—capturing healthy and damaged melanocytes, healthy and autoreactive immune cells, and regenerative support cells—to study memory-dependent disease progression, equilibria, stability properties, and therapeutic interventions via predictor-corrector numerical simulations in MATLAB.",
  tags: [
    "Caputo Fractional Calculus",
    "Mathematical Biology",
    "5-Compartment FDE",
    "Stability Analysis",
    "MATLAB",
  ],
  compartments: [
    { id: "M_h", sym: "M", sub: "h", label: "Healthy Melanocytes" },
    { id: "M_d", sym: "M", sub: "d", label: "Damaged Melanocytes" },
    { id: "I_h", sym: "I", sub: "h", label: "Healthy Immune Cells" },
    { id: "I_a", sym: "I", sub: "a", label: "Autoreactive Immune Cells" },
    { id: "R", sym: "R", sub: null, label: "Regenerative Support Cells" },
  ],
  bibtex: `@unpublished{praveen2026vitiligo,
  author  = {Praveen S and Achar, Sindhu J},
  title   = {A Fractional-Order Mathematical Model for Vitiligo Dynamics Incorporating Immune Response, Oxidative Stress, Regeneration, and Therapeutic Intervention},
  note    = {Submitted to Journal of Mathematical Biology (Springer), November 2026},
  year    = {2026}
}`,
};

const TWINFRAME_PAPER = {
  status: "Drafting in LaTeX",
  venue: "Companion Technical Paper · TwinFrame",
  title:
    "TwinFrame: A 5-Layer Uncertainty-Aware Explainable Digital Twin Architecture for Resilient PEM Electrolysis",
  summary:
    "Documents the Faraday physics + residual ML forecasting stack, 12-fold Leave-One-Experiment-Out (LOEO) validation on NLR PEM electrolyzer data, Isolation Forest anomaly detection, Split Conformal & Adaptive CQR uncertainty intervals, and SHAP explainability powering HydrogenDigitalTwin.",
};

const OPEN_SOURCE_PRS = [
  {
    repo: "sympy/sympy",
    number: "PR #30632",
    url: "https://github.com/sympy/sympy/pull/30632",
    area: "Risch Differential Equation (RDE) Integration",
    status: "Submitted PR",
    files: ["rde.py", "test_rde.py"],
    summary:
      "Added targeted unit and regression tests for weak_normalizer inside SymPy's symbolic Risch differential equation integrator.",
  },
  {
    repo: "sympy/sympy",
    number: "PR #30633",
    url: "https://github.com/sympy/sympy/pull/30633",
    area: "Algebraic Number Fields · HNF Reduction",
    status: "Submitted PR",
    files: ["modules.py", "basis.py", "test_basis.py"],
    summary:
      "Resolved a fractional denominator coercion bug during submodule Hermite Normal Form (HNF) reduction in SymPy's algebraic number fields package.",
  },
];

export default function Research() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopyBibtex() {
    try {
      await navigator.clipboard.writeText(SPRINGER_PAPER.bibtex);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SPRINGER_PAPER.bibtex;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section
      id="research"
      className="py-20 sm:py-28 border-t border-hairline bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
            <span className="opacity-70">03</span>
            <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
            <span>Research &amp; Open Source</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif leading-[1.08] tracking-tight text-ink">
            Scientific modeling &amp; upstream symbolic math.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            First-author mathematical biology research, ongoing digital twin
            writing, and upstream SymPy pull requests—each labeled honestly with
            its current status.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Springer Manuscript */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: "var(--shadow)" }}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-accent/45"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {SPRINGER_PAPER.role}
                </span>
                <span className="rounded-full border border-accent/35 bg-accent-soft px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                  {SPRINGER_PAPER.status}
                </span>
              </div>

              <h3 className="mt-4 text-2xl sm:text-3xl font-serif leading-snug text-ink">
                {SPRINGER_PAPER.title}
              </h3>

              <p className="mt-3 text-sm font-medium text-ink-soft">
                {SPRINGER_PAPER.authors.join(" · ")}
              </p>
              <p className="font-mono text-xs text-ink-muted mt-1">
                {SPRINGER_PAPER.venue}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                {SPRINGER_PAPER.summary}
              </p>

              {/* 5-Compartment Strip */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-2.5">
                  5-Compartment Caputo System
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {SPRINGER_PAPER.compartments.map((c, idx) => (
                    <div
                      key={c.id}
                      className={`rounded-xl border border-hairline bg-surface px-3 py-2.5 text-center ${
                        idx === SPRINGER_PAPER.compartments.length - 1
                          ? "col-span-2 sm:col-span-1"
                          : ""
                      }`}
                    >
                      <div className="font-mono text-xs font-medium text-accent">
                        {c.sym}
                        {c.sub && (
                          <sub className="text-[0.72em]">{c.sub}</sub>
                        )}
                      </div>
                      <div className="text-[10px] text-ink-muted mt-1 leading-tight">
                        {c.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer: Tags + Copy BibTeX */}
            <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {SPRINGER_PAPER.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted border border-hairline"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyBibtex}
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-[11px] text-ink hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? "BibTeX Copied" : "Copy BibTeX"}</span>
              </button>
            </div>
          </motion.article>

          {/* Right Column: TwinFrame Paper + SymPy PRs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={{ boxShadow: "var(--shadow)" }}
              className="rounded-2xl border border-hairline bg-surface-elevated p-6 transition-colors hover:border-accent/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {TWINFRAME_PAPER.venue}
                </span>
                <span className="rounded-full bg-surface border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  {TWINFRAME_PAPER.status}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-serif leading-snug text-ink">
                {TWINFRAME_PAPER.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                {TWINFRAME_PAPER.summary}
              </p>
              <a
                href="#projects"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
              >
                View HydrogenDigitalTwin
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.article>

            {OPEN_SOURCE_PRS.map((pr, idx) => (
              <motion.article
                key={pr.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ boxShadow: "var(--shadow)" }}
                className="rounded-2xl border border-hairline bg-surface-elevated p-6 transition-colors hover:border-accent/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink">
                    <GitPullRequest
                      className="w-3.5 h-3.5 text-accent"
                      aria-hidden="true"
                    />
                    {pr.repo} · <span className="text-accent">{pr.number}</span>
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {pr.status}
                  </span>
                </div>
                <h4 className="font-sans text-sm font-semibold text-ink mt-2">
                  {pr.area}
                </h4>
                <p className="text-xs leading-relaxed text-ink-soft mt-1.5">
                  {pr.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pr.files.map((file) => (
                    <code
                      key={file}
                      className="rounded bg-surface px-2 py-0.5 text-[10px] text-ink-muted border border-hairline"
                    >
                      {file}
                    </code>
                  ))}
                </div>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors"
                >
                  Inspect on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
