import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";

const NAV_LINKS = [
  { name: "Journey", href: "#journey" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Experience", href: "#experience" },
  { name: "Notes", href: "#notes" },
];

function getInitialTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function AnantaMark({ className = "w-7 h-7" }) {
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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.getElementById("theme-color-meta");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#06140f" : "#f7f8f5");
    }
    try {
      localStorage.setItem("ananta-theme", theme);
    } catch {
      // Ignore storage access issues
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [/* run once */]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{ backgroundColor: "var(--nav-bg)" }}
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-hairline transition-all duration-300 ${
        scrolled ? "py-3 shadow-sm" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-3 text-ink"
        >
          <AnantaMark className="w-7 h-7 text-accent transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <span className="block font-serif text-xl sm:text-2xl tracking-[0.22em] text-ink group-hover:text-accent transition-colors">
              ANANTA
            </span>
            <span className="block font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-ink-muted uppercase mt-1">
              Infinite Intelligence
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-ink-soft">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-accent transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark emerald theme"
                : "Switch to light daylight theme"
            }
            className="p-2 rounded-full border border-hairline bg-surface-elevated text-ink-soft hover:text-accent hover:border-accent transition-colors"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-full text-xs sm:text-sm font-medium bg-ink text-canvas hover:bg-accent hover:text-white transition-colors duration-200 active:scale-95"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-full border border-hairline bg-surface-elevated text-ink hover:border-accent transition-colors"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ backgroundColor: "var(--bg)" }}
            className="md:hidden border-b border-hairline overflow-hidden shadow-xl"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-ink hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-1 text-center py-2.5 rounded-full text-sm font-medium bg-ink text-canvas hover:bg-accent hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
