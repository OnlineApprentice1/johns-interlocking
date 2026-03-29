"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Children, type ReactNode } from "react";

type StaggerMode = "cascade" | "fan" | "wave" | "pop";

interface StaggerGroupProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  mode?: StaggerMode;
}

/** Cascade: each child fades-up with linear stagger delay. */
const cascadeContainer: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: { staggerChildren: staggerDelay },
  }),
};
const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

/** Fan: children scale out from centre, staggered. */
const fanContainer: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: { staggerChildren: staggerDelay },
  }),
};
const fanItem: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 120, damping: 18 } },
};

/** Wave: sinusoidal vertical offset via custom delay per-child — handled by parent stagger. */
const waveContainer: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: { staggerChildren: staggerDelay, staggerDirection: 1 },
  }),
};
const waveItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 14 } },
};

/** Pop: overshoot scale spring, staggered. */
const popContainer: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: { staggerChildren: staggerDelay },
  }),
};
const popItem: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 14 },
  },
};

const modeVariants: Record<
  StaggerMode,
  { container: Variants; item: Variants }
> = {
  cascade: { container: cascadeContainer, item: cascadeItem },
  fan: { container: fanContainer, item: fanItem },
  wave: { container: waveContainer, item: waveItem },
  pop: { container: popContainer, item: popItem },
};

export default function StaggerGroup({
  children,
  staggerDelay = 0.10,
  className,
  mode = "cascade",
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const { container, item } = modeVariants[mode];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={container}
      custom={staggerDelay}
      className={className}
    >
      {Children.map(children, (child, i) => (
        <motion.div key={i} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
