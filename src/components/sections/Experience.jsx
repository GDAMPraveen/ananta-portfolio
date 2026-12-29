import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Trophy } from "lucide-react";

const CREDLY_URL = "https://www.credly.com/users/praveen-s.839d004b";

const EXPERIENCE = [
  {
    role: "Internshala Student Partner (ISP)",
    org: "Internshala · Representing MSRUAS",
    location: "Bengaluru, India",
    period: "Dec 2026 – Present",
    type: "Campus Leadership",
    points: [
      "Representing M. S. Ramaiah University of Applied Sciences inside the Internshala Student Partner network.",
      "Promoting practical internship discovery, technical skill-building, and peer career readiness across campus.",
    ],
  },
  {
    role: "AI & Cloud Analytics Intern",
    org: "Edunet Foundation × IBM (AICTE)",
    location: "Bengaluru / Remote",
    period: "Aug – Sep 2026",
    type: "Internship",
    points: [
      "Completed applied training covering Artificial Intelligence, prompt engineering, and cloud analytics workflows on IBM platforms.",
      "Built MaternaLens AI, an interactive maternal health analytics dashboard powered by Streamlit and IBM watsonx.ai (Meta Llama 3.3 70B / Granite).",
      "Earned three IBM SkillsBuild Credly badges in AI, Cloud, and Cybersecurity during the program.",
    ],
  },
];

const ADDITIONAL_PROGRAMS = [
  {
    name: "SPECTO V Internship Program",
    note: "Registered via Directorate of Training & Placements, MSRUAS (Nov 2026).",
  },
  {
    name: "Labmentix Internship Orientation",
    note: "Attended in-person orientation in Tavarekere, Bengaluru (Nov 2026).",
  },
];

const EDUCATION = {
  degree: "B.Tech. in Mathematics and Computing",
  institution: "M. S. Ramaiah University of Applied Sciences (MSRUAS)",
  location: "Bengaluru, Karnataka",
  period: "2023 – 2027 (Expected)",
  cgpa: "9.42 / 10",
};

const SKILL_GROUPS = [
  {
    group: "Languages & CS",
    span: "lg:col-span-2",
    items: [
      "Python",
      "C++",
      "SQL",
      "JavaScript",
      "MATLAB",
      "LaTeX",
      "DSA & Optimization",
    ],
  },
  {
    group: "AI, ML & Explainability",
    span: "lg:col-span-2",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "Scikit-learn",
      "XGBoost",
      "CNNs & Transformers",
      "MobileNetV2",
      "TreeSHAP & Grad-CAM",
      "Split Conformal",
      "IBM watsonx.ai",
    ],
  },
  {
    group: "Math, Scientific & CV",
    span: "lg:col-span-2",
    items: [
      "Fractional-Order Modeling",
      "SymPy",
      "OpenCV (SIFT/FLANN/RANSAC)",
      "pds4_tools",
      "NASA VIIRS",
      "NumPy & SciPy",
      "Basel WoE Scorecards",
    ],
  },
  {
    group: "Full-Stack & APIs",
    span: "lg:col-span-3",
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Three.js / R3F",
      "Framer Motion",
      "FastAPI & WebSockets",
      "Node.js & Express",
      "Flask",
      "Streamlit",
    ],
  },
  {
    group: "Data, BI & Platform",
    span: "md:col-span-2 lg:col-span-3",
    items: [
      "Pandas",
      "Matplotlib",
      "MongoDB Atlas",
      "Power BI",
      "Tableau",
      "Excel",
      "Docker",
      "Git / Git Bash",
      "Vercel & Render",
    ],
  },
];

const CREDLY_BADGES = [
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild" },
  { name: "Generative AI in Action", issuer: "IBM SkillsBuild" },
  {
    name: "Fundamentals of Sustainability & Technology",
    issuer: "IBM SkillsBuild",
  },
  {
    name: "Getting Started with Artificial Intelligence",
    issuer: "IBM SkillsBuild",
  },
  { name: "Getting Started with Cybersecurity", issuer: "IBM SkillsBuild" },
  {
    name: "Journey to Cloud: Envisioning Your Solution",
    issuer: "IBM SkillsBuild",
  },
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
];

const COURSEWORK = [
  {
    provider: "NPTEL",
    items: ["Cloud Computing", "Ethical Hacking", "Large Language Models"],
  },
  {
    provider: "Coursera",
    items: [
      "Generative Adversarial Networks",
      "Advanced Linear Models for Data Science",
    ],
  },
  {
    provider: "IBM Labs",
    items: [
      "RAG with LangChain (Jul 2025)",
      "NLP & Computer Vision (Jul 2025)",
      "Troubleshoot Code with IBM Bob (Aug 2026)",
    ],
  },
  {
    provider: "Google Cloud",
    items: ["Learn with Communities"],
  },
];

const COMPETITIONS = [
  "TCS CodeVita Season 14",
  "TVS Credit E.P.I.C. 8.0",
  "DS Group TrenDSetter 5.0",
  "HackerRank",
  "HackerEarth",
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-t border-hairline bg-surface"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div {...reveal(0)} className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
            <span className="opacity-70">04</span>
            <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
            <span>Experience, Stack &amp; Credentials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif leading-[1.08] tracking-tight text-ink">
            Grounded preparation, verified credentials.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Internships, campus leadership, education, technical capabilities
            grouped by domain without fake skill bars, and verified badges.
          </p>
        </motion.div>

        {/* Experience + Education */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.role}
                {...reveal(idx * 0.06)}
                style={{ boxShadow: "var(--shadow)" }}
                className="rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-7 transition-colors hover:border-accent/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-serif text-ink leading-snug">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-ink-soft mt-0.5 leading-snug">
                  {item.org} ·{" "}
                  <span className="text-ink-muted font-normal">
                    {item.location}
                  </span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft list-disc pl-5">
                  {item.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}

            <motion.div
              {...reveal(0.12)}
              className="rounded-2xl border border-hairline bg-canvas p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted leading-none">
                Additional Participation
              </p>
              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADDITIONAL_PROGRAMS.map((prog) => (
                  <div key={prog.name} className="text-xs leading-relaxed">
                    <span className="font-medium text-ink block">
                      {prog.name}
                    </span>
                    <span className="text-ink-muted">{prog.note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <motion.article
              {...reveal(0.06)}
              style={{ boxShadow: "var(--shadow)" }}
              className="rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Education</span>
              </div>
              <h3 className="mt-3 text-2xl font-serif leading-snug text-ink">
                {EDUCATION.degree}
              </h3>
              <p className="text-sm text-ink-soft mt-1 leading-snug">
                {EDUCATION.institution}
              </p>
              <p className="font-mono text-xs text-ink-muted mt-1.5 leading-snug">
                {EDUCATION.period} · {EDUCATION.location}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-hairline">
                <div className="rounded-xl bg-canvas p-3.5 border border-hairline">
                  <div className="font-serif text-2xl text-ink leading-none">
                    {EDUCATION.cgpa}
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1.5">
                    Aggregate CGPA
                  </div>
                </div>
                <div className="rounded-xl bg-canvas p-3.5 border border-hairline">
                  <div className="font-mono text-sm font-medium text-accent leading-none mt-1">
                    0 Backlogs
                  </div>
                  <div className="text-[11px] text-ink-muted mt-2">
                    Live &amp; closed
                  </div>
                </div>
              </div>
            </motion.article>

            <motion.article
              {...reveal(0.12)}
              style={{ boxShadow: "var(--shadow)" }}
              className="rounded-2xl border border-hairline bg-surface-elevated p-6"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>Competitive Coding &amp; Assessments</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {COMPETITIONS.map((comp) => (
                  <span
                    key={comp}
                    className="rounded-full border border-hairline bg-canvas px-3 py-1 text-xs text-ink-soft"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </motion.article>
          </div>
        </div>

        {/* Grouped Technical Stack */}
        <motion.div
          {...reveal(0.08)}
          style={{ boxShadow: "var(--shadow)" }}
          className="mt-8 rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h3 className="text-2xl font-serif text-ink">Technical Stack</h3>
            <span className="font-mono text-[11px] text-ink-muted">
              Grouped by domain — zero vanity skill bars
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {SKILL_GROUPS.map((sg) => (
              <div
                key={sg.group}
                className={`${sg.span} rounded-xl border border-hairline bg-canvas p-4`}
              >
                <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-3">
                  {sg.group}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {sg.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline bg-surface-elevated px-2.5 py-1 text-xs text-ink-soft"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Credly Badges & Coursework */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.article
            {...reveal(0.06)}
            style={{ boxShadow: "var(--shadow)" }}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>7 Verified Credly Badges</span>
              </div>
              <a
                href={CREDLY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors"
              >
                Verify on Credly
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CREDLY_BADGES.map((badge) => (
                <div
                  key={badge.name}
                  className="rounded-xl border border-hairline bg-canvas px-3.5 py-2.5"
                >
                  <p className="text-xs font-medium text-ink leading-snug">
                    {badge.name}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted mt-1 leading-none">
                    {badge.issuer}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            {...reveal(0.12)}
            style={{ boxShadow: "var(--shadow)" }}
            className="lg:col-span-5 rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-7"
          >
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Coursework &amp; Technical Labs
            </h4>
            <div className="mt-5 space-y-4">
              {COURSEWORK.map((cw) => (
                <div
                  key={cw.provider}
                  className="pb-3.5 last:pb-0 border-b last:border-b-0 border-hairline"
                >
                  <span className="text-xs font-semibold text-ink">
                    {cw.provider}
                  </span>
                  <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                    {cw.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
