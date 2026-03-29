"use client";

import { motion, useReducedMotion, useInView, animate } from "framer-motion";
import { useRef, useEffect } from "react";
import SectionStatsBar from "@/components/layouts/SectionStatsBar";

const stats = [
  { value: 15, suffix: "+", label: "Years in Business" },
  { value: 800, suffix: "+", label: "Projects Completed" },
  { value: 500, suffix: "k+", label: "Sq Ft Installed" },
  { value: 100, suffix: "%", label: "Lifetime Guarantee" },
];

function AnimatedNumber({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      if (displayRef.current) displayRef.current.textContent = `${value}`;
      return;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate(v) {
        if (displayRef.current) {
          displayRef.current.textContent = Math.round(v).toString();
        }
      },
    });

    return () => controls.stop();
  }, [inView, value, prefersReducedMotion]);

  return (
    <span>
      <span ref={displayRef}>0</span>
      {suffix}
    </span>
  );
}

const blurVariants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: { opacity: 1, filter: "blur(0px)" },
};

export default function StatsBar() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <div ref={sectionRef}>
      <SectionStatsBar columns={4} className="section-compact section-bg-dark-stone">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={prefersReducedMotion ? undefined : blurVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              duration: 0.6,
              delay: i * 0.12,
              ease: "easeOut",
            }}
            className="flex flex-col items-center text-center gap-1"
          >
            <div
              className="type-hero"
              style={{
                color: "var(--clr-surface-1)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
                inView={isInView}
              />
            </div>
            <p
              className="type-small"
              style={{ color: "var(--clr-surface-3)" }}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </SectionStatsBar>
    </div>
  );
}
