import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";

const EMAIL = "p2452293@gmail.com";
const GITHUB_URL = "https://github.com/GDAMPraveen";
const LINKEDIN_URL = "https://www.linkedin.com/in/praveen-s-325b42378";
const CREDLY_URL = "https://www.credly.com/users/praveen-s.839d004b";

const FOOTER_LINKS = [
  { name: "Journey", href: "#journey" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Experience", href: "#experience" },
  { name: "Notes", href: "#notes" },
];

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

function AnantaMark({ className = "w-6 h-6" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.28"
      />
      <path
        d="M15 32c0-5.8 4-10 8.5-10 5.6 0 9.4 20 17 20 4.5 0 8.5-4.2 8.5-10s-4-10-8.5-10c-7.6 0-11.4 20-17 20-4.5 0-8.5-4.2-8.5-10Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="10" r="2.6" fill="var(--peach)" />
      <circle cx="32" cy="54" r="2.6" fill="var(--sky)" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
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
    <>
      <section
        id="contact"
        className="py-20 sm:py-28 border-t border-hairline bg-surface"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ boxShadow: "var(--shadow)" }}
            className="relative overflow-hidden rounded-3xl border border-hairline bg-surface-elevated p-8 sm:p-12 lg:p-16 text-center"
          >
            {/* Soft ambient washes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 dark:opacity-15"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-25 dark:opacity-15"
              style={{ backgroundColor: "var(--sky)" }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                <span className="opacity-70">06</span>
                <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
                <span>Next Conversation</span>
              </div>

              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-serif leading-[1.06] tracking-tight text-ink">
                Let’s build something mathematically honest.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft">
                Open to 2027 internships, new-grad roles, and research
                collaborations across AI/ML, data science, computer vision &amp;
                spatial intelligence, quantitative modeling, full-stack, and
                forward deployed engineering.
              </p>

              <p className="mt-4 inline-flex items-center justify-center gap-1.5 font-mono text-xs text-ink-muted leading-none">
                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Bengaluru, Karnataka · On-site · Hybrid · Remote</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent text-white dark:text-[#06140f] px-6 py-3 text-xs sm:text-sm font-medium hover:bg-accent-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas px-5 py-3 text-xs sm:text-sm font-medium text-ink hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-accent" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? "Email Copied" : "Copy Email"}</span>
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-ink-muted">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <GithubIcon />
                  <span>@GDAMPraveen</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <LinkedinIcon />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={CREDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Award className="w-4 h-4" />
                  <span>Credly Badges</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <a href="#home" className="group inline-flex items-center gap-3 text-ink">
              <AnantaMark className="w-6 h-6 text-accent transition-transform duration-300 motion-safe:group-hover:scale-105" />
              <div className="leading-none">
                <span className="block font-serif text-lg tracking-[0.2em] text-ink group-hover:text-accent transition-colors">
                  ANANTA
                </span>
                <span className="block font-mono text-[10px] text-ink-muted mt-1">
                  Praveen S · Bengaluru, India
                </span>
              </div>
            </a>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-soft"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-elevated px-3.5 py-1.5 font-mono text-[11px] text-ink-soft hover:border-accent hover:text-ink transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-accent" />
              <span>Back to top</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-muted">
            <p className="leading-none">© {year} Praveen S. All rights reserved.</p>
            <p className="font-mono text-[11px] leading-none">
              Built with React, Tailwind CSS &amp; Three.js
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
