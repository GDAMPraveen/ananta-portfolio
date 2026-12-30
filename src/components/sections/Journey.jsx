
import { useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const JOURNEY_TABS = [
  {
    id: "did",
    index: "01",
    label: "What I Did",
    subtitle: "Foundations, shipped projects, research & open source",
    intro:
      "I started from curiosity in data analytics and algorithmic problem-solving, then steadily moved toward explainable ML, orbital computer vision, full-stack web apps, mathematical biology, and symbolic computation.",
    milestones: [
      {
        period: "2023 – 2026",
        title: "Mathematical & Algorithmic Core at MSRUAS",
        tag: "Foundation",
        body: "Maintained a 9.42 CGPA with zero backlogs in B.Tech. Mathematics & Computing while practicing C++ and Python problem-solving across dynamic programming, graphs, sliding windows, and optimization.",
      },
      {
        period: "Early Builds",
        title: "Data Analytics & Applied ML Foundations",
        tag: "Analytics",
        body: "Built exploratory and predictive projects including Netflix content analysis, movie analytics, and employee salary prediction—sharpening data cleaning, visualization, and baseline modeling discipline.",
      },
      {
        period: "Aug – Sep 2026",
        title: "Edunet Foundation × IBM (AICTE) Internship",
        tag: "Experience",
        body: "Completed applied training in AI, prompt engineering, and cloud analytics. Shipped MaternaLens AI with Streamlit and IBM watsonx.ai (Meta Llama 3.3 70B / Granite), earning 3 IBM SkillsBuild Credly badges.",
      },
      {
        period: "Sep 2026",
        title: "SymPy Open Source, Lunar_mapper & U2E",
        tag: "Shipped",
        body: "Submitted SymPy PR #30632 (weak_normalizer tests in rde.py) and PR #30633 (HNF denominator coercion fix in modules.py). Pushed Lunar_mapper (Chandrayaan-2 TMC-2/OHRC registration) and the U2E dual-portal MERN job platform.",
      },
      {
        period: "Nov 2026",
        title: "Springer Manuscript & Explainable AI Systems",
        tag: "Research & ML",
        body: "Submitted my first-author fractional-order vitiligo modeling paper with Dr. Sindhu J Achar to Springer's Journal of Mathematical Biology. Built and deployed Explainable Credit Risk (TreeSHAP, ECOA, PDF memos) and Forest Fire Detection (CNNs, Transformers, MobileNetV2, Grad-CAM, NASA VIIRS), alongside AI Fashion Studio.",
      },
    ],
  },
  {
    id: "now",
    index: "02",
    label: "What I'm Doing Now",
    subtitle: "Active engineering, writing & leadership · Late 2026",
    intro:
      "Right now I'm focused on closing the gap between working research prototypes and resilient, well-tested engineering systems—while wrapping up my 7th semester and representing my university.",
    milestones: [
      {
        period: "Active Build",
        title: "HydrogenDigitalTwin & TwinFrame Paper",
        tag: "Flagship",
        body: "Refining the 5-layer TwinFrame pipeline for PEM electrolysis—Faraday physics, HistGradientBoosting & Ridge residual forecasts (1–10 steps), Isolation Forest anomaly detection, Split Conformal & Adaptive CQR intervals, and SHAP explainability—validated via 12-fold LOEO on NLR data, backed by 105 passing pytest tests, FastAPI WebSockets, and a React/Three.js 3D SCADA UI, alongside the companion LaTeX manuscript.",
      },
      {
        period: "Under Review",
        title: "Journal of Mathematical Biology Submission",
        tag: "Research",
        body: "Supporting review readiness for the 5-compartment Caputo fractional-order vitiligo dynamics paper, covering equilibrium analysis, stability properties, and MATLAB predictor-corrector simulations.",
      },
      {
        period: "Dec 2026 – Present",
        title: "Internshala Student Partner (MSRUAS)",
        tag: "Leadership",
        body: "Representing M. S. Ramaiah University of Applied Sciences in Bengaluru—connecting students with practical internships and skill-building programs across campus.",
      },
      {
        period: "Ongoing",
        title: "Open Source, Systems Depth & Competitive Coding",
        tag: "Craft",
        body: "Continuing contributions in scientific Python, tightening production reliability across deployed apps, and competing in coding assessments including TCS CodeVita S14, TVS Credit E.P.I.C. 8.0, and DS Group TrenDSetter 5.0.",
      },
    ],
  },
  {
    id: "forward",
    index: "03",
    label: "Looking Forward",
    subtitle: "Where I'm headed in 2027 & beyond",
    intro:
      "I want to join teams where correctness, interpretability, and real-world impact actually matter—growing from a strong student builder into a dependable AI systems engineer and researcher.",
    milestones: [
      {
        period: "2027 Goal",
        title: "AI/ML, Vision, Spatial AI & Full-Stack Internships",
        tag: "Career",
        body: "Seeking 2027 engineering or research internships (Bengaluru, Hybrid, or Remote) across applied ML, computer vision & OCR, spatial intelligence, quantitative modeling, and AI full-stack product engineering.",
      },
      {
        period: "Roadmap",
        title: "Piloting SAYUKTA in Real Campus Operations",
        tag: "Concept → Pilot",
        body: "Moving SAYUKTA (AI-based water demand forecasting and pump scheduling) from concept into real campus data collection, multi-campus scaling, and eventual smart-city integration.",
      },
      {
        period: "Research",
        title: "Peer-Reviewed Publications & Calibrated AI",
        tag: "Science",
        body: "Publishing both the fractional-order biological modeling study and the TwinFrame digital twin manuscript, pushing deeper into physics-informed ML and uncertainty quantification.",
      },
      {
        period: "Long Horizon",
        title: "Production Rigor & Deeper Open-Source Impact",
        tag: "Engineering",
        body: "Turning flagship projects into battle-tested, observable software with automated CI, drift monitoring, and reproducible benchmarks, alongside larger contributions to SymPy and scientific Python.",
      },
    ],
  },
];

export default function Journey() {
  const [activeId, setActiveId] = useState("now");
  const tabRefs = useRef([]);
  const idPrefix = useId();
  const shouldReduceMotion = useReducedMotion();

  const current =
    JOURNEY_TABS.find((tab) => tab.id === activeId) ?? JOURNEY_TABS[0];

  const getTabId = (id) => `journey-${idPrefix}-tab-${id}`;
  const getPanelId = (id) => `journey-${idPrefix}-panel-${id}`;

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % JOURNEY_TABS.length;
        break;
      case "ArrowLeft":
        nextIndex =
          (currentIndex - 1 + JOURNEY_TABS.length) % JOURNEY_TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = JOURNEY_TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();

    const nextTab = JOURNEY_TABS[nextIndex];
    setActiveId(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="journey"
      aria-labelledby={`journey-${idPrefix}-heading`}
      className="bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            <span className="opacity-70">01</span>
            <span
              className="h-px w-8 bg-accent/40"
              aria-hidden="true"
            />
            <span>Past · Present · Horizon</span>
          </div>

          <h2
            id={`journey-${idPrefix}-heading`}
            className="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl"
          >
            What I did, what I’m doing now, and what’s next.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            A clear look at my arc from foundational math and analytics to
            deployed AI systems, open-source contributions, and 2027 goals.
          </p>
        </motion.div>

        {/* Accessible tab switcher */}
        <div
          role="tablist"
          aria-label="Journey phases"
          className="mt-10 flex w-full gap-1.5 overflow-x-auto rounded-2xl border border-hairline bg-surface p-1.5 sm:inline-flex sm:w-auto"
        >
          {JOURNEY_TABS.map((tab, index) => {
            const isActive = tab.id === activeId;

            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={getTabId(tab.id)}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={getPanelId(tab.id)}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-5 ${
                  isActive
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`journey-${idPrefix}-tab-pill`}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-hairline bg-surface-elevated shadow-sm"
                    aria-hidden="true"
                  />
                )}

                <span className="relative z-10 flex items-center gap-2">
                  <span className="font-mono text-[11px] text-accent">
                    {tab.index}
                  </span>
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active phase panel */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            id={getPanelId(current.id)}
            role="tabpanel"
            aria-labelledby={getTabId(current.id)}
            tabIndex={0}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -8 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
            className="mt-10 grid grid-cols-1 items-start gap-8 focus-visible:outline-none lg:grid-cols-12 lg:gap-10"
          >
            {/* Phase introduction */}
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {current.subtitle}
              </p>

              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                {current.intro}
              </p>
            </div>

            {/* Timeline */}
            <div className="relative space-y-5 border-l border-hairline pl-6 sm:pl-8 lg:col-span-8">
              {current.milestones.map((item) => (
                <article
                  key={item.title}
                  className="relative rounded-2xl border border-hairline bg-surface-elevated p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent/40 sm:p-6"
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  {/* Timeline marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-accent bg-surface-elevated sm:-left-[39px]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-wide text-accent">
                      {item.period}
                    </span>

                    <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl leading-snug text-ink sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
