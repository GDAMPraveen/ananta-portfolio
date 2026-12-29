import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Award, Check, Copy } from "lucide-react";

const EMAIL = "p2452293@gmail.com";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function IntroText() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  }

  return (
    <div className="flex flex-col items-start text-left">
      <motion.div
        {...fadeUp(0)}
        className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface-elevated px-3.5 py-1.5 text-[11px] font-mono tracking-wide text-ink-soft"
      >
        <span
          className="w-2 h-2 rounded-full bg-accent animate-pulse"
          aria-hidden="true"
        />
        <span>Open to 2027 AI/ML, Research &amp; Full-Stack Internships</span>
      </motion.div>

      <motion.h1
        {...fadeUp(0.08)}
        className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-serif leading-[0.98] tracking-tight text-ink"
      >
        Praveen S
      </motion.h1>

      <motion.p
        {...fadeUp(0.14)}
        className="mt-3 font-mono text-xs sm:text-[13px] tracking-[0.16em] uppercase text-accent"
      >
        Mathematics × Intelligence × Creation
      </motion.p>

      <motion.p
        {...fadeUp(0.2)}
        className="mt-5 font-serif text-xl sm:text-2xl leading-snug text-ink max-w-xl"
      >
        Mathematically grounded AI systems &amp; full-stack software.
      </motion.p>

      <motion.p
        {...fadeUp(0.26)}
        className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft max-w-xl"
      >
        B.Tech. Mathematics &amp; Computing student at MSRUAS, Bengaluru (Class
        of 2027 · 9.42 CGPA). Building physics-informed digital twins,
        explainable ML, scientific vision pipelines, and full-stack software
        designed to run beyond notebooks.
      </motion.p>

      <motion.div
        {...fadeUp(0.32)}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full bg-accent text-white dark:text-[#06140f] px-5 py-2.5 text-sm font-medium hover:bg-accent-strong transition-colors"
        >
          <span>Explore Work</span>
          <ArrowDownRight className="w-4 h-4" />
        </a>

        <a
          href="#research"
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-elevated px-5 py-2.5 text-sm font-medium text-ink hover:border-accent transition-colors"
        >
          Research &amp; Open Source
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2.5 text-xs font-mono text-ink-soft hover:border-accent hover:text-ink transition-colors"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-accent" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copied ? "Email Copied" : "Copy Email"}</span>
        </button>
      </motion.div>

      <motion.div
        {...fadeUp(0.38)}
        className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted"
      >
        <a
          href="https://github.com/GDAMPraveen"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
        >
          <GithubIcon />
          <span>@GDAMPraveen</span>
        </a>
        <a
          href="https://www.linkedin.com/in/praveen-s-325b42378"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
        >
          <LinkedinIcon />
          <span>LinkedIn</span>
        </a>
        <a
          href="https://www.credly.com/users/praveen-s.839d004b"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
        >
          <Award className="w-4 h-4" />
          <span>7 Credly Badges</span>
        </a>
      </motion.div>
    </div>
  );
}
