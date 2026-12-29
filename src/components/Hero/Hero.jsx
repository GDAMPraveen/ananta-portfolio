import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import IntroText from "./IntroText";

const PhyllotaxisScene = lazy(() => import("./PhyllotaxisScene"));

export default function Hero() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-x-clip bg-canvas"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Soft pastel ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full blur-3xl opacity-35 dark:opacity-20"
          style={{ backgroundColor: "var(--sky)" }}
        />
        <div
          className="absolute -bottom-32 -left-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-30 dark:opacity-15"
          style={{ backgroundColor: "var(--peach)" }}
        />
      </div>

      {/* Split hero layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-7">
          <IntroText />
        </div>

        {/* Interactive 3D lattice */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="lg:col-span-5 relative h-[320px] sm:h-[400px] lg:h-[480px] flex items-center justify-center"
        >
          <div className="w-full h-full">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full border border-dashed border-hairline animate-pulse" />
                </div>
              }
            >
              <PhyllotaxisScene
                inView={inView}
                reducedMotion={Boolean(prefersReduced)}
              />
            </Suspense>
          </div>

          <span className="pointer-events-none absolute bottom-1 right-2 rounded-full border border-hairline bg-surface-elevated/80 px-3 py-1 font-mono text-[10px] tracking-wider text-ink-muted">
            φ = 137.508° · N = 380 · Interactive 3D
          </span>
        </motion.div>
      </div>
    </section>
  );
}
