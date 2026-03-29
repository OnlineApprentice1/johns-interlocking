"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, Shovel, Hammer, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Consultation & Design",
    description:
      "We come to you — no charge, no pressure. We walk the property, take measurements, talk through your vision, and sketch a plan. You leave knowing exactly what the job involves and what it costs.",
  },
  {
    number: "02",
    icon: Shovel,
    title: "Excavation & Grading",
    description:
      "Old surfaces come out cleanly. Brampton's clay soil requires proper grading for drainage — we pitch every surface away from the house and toward street-side drainage. No shortcuts here.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Base Preparation",
    description:
      "12 inches of compacted clear stone gravel, laid and tamped in 3-inch lifts. This is the work you never see — and the reason our driveways don't heave after the first winter.",
  },
  {
    number: "04",
    icon: Hammer,
    title: "Stone Installation",
    description:
      "Hand-laid interlocking, precision-cut on site. Pattern alignment checked constantly. Edge restraints pinned at 12-inch intervals. Every cut fits — no filler pieces, no gaps.",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "Finishing & Sealing",
    description:
      "Polymeric sand swept and activated with water. Final machine compaction locks everything in place. Optional sealant application protects colour and slows staining. Cleanup is part of the job.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-standard">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 lg:mb-14">
          <span className="badge-label mb-4 block w-fit">Our Process</span>
          <h2 className="type-section chisel-cut">
            How We Build It Right
          </h2>
          <p
            className="type-body-lg mt-4 max-w-2xl"
            style={{ color: "var(--clr-text-secondary)" }}
          >
            Every job follows the same five steps. No days where the crew doesn&apos;t show up. No surprises on your bill.
          </p>
        </div>

        {/* Zigzag process steps */}
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.12 }}
          className="flex flex-col gap-0"
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={step.number}
                variants={prefersReducedMotion ? undefined : itemVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-12 py-8 lg:py-10 border-b last:border-b-0`}
                style={{ borderColor: "var(--clr-surface-3)" }}
              >
                {/* Number + icon — left on even, right on odd (desktop) */}
                <div
                  className={`flex items-center gap-4 flex-shrink-0 w-full lg:w-auto ${
                    !isEven ? "lg:order-last" : ""
                  }`}
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--clr-surface-2)",
                      border: "2px solid var(--clr-surface-3)",
                      borderRadius: "0.75rem",
                    }}
                  >
                    <Icon
                      size={24}
                      style={{ color: "var(--clr-primary)" }}
                      strokeWidth={1.5}
                    />
                  </div>
                  <span
                    className="type-hero"
                    style={{
                      color: "var(--clr-surface-3)",
                      fontFamily: "var(--font-heading)",
                      lineHeight: 1,
                      fontWeight: 700,
                      fontSize: "clamp(3rem, 6vw, 6rem)",
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className={`flex-1 ${!isEven ? "lg:text-right" : ""}`}>
                  {/* Badge */}
                  <span
                    className="badge-label inline-block mb-3"
                    style={{ fontSize: "0.7rem" }}
                  >
                    Step {i + 1} of 5
                  </span>
                  <h3
                    className="type-card mb-3"
                    style={{ color: "var(--clr-text-primary)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="type-body"
                    style={{ color: "var(--clr-text-secondary)" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Guarantee callout */}
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card-featured mt-10 flex items-center gap-4"
        >
          <CheckCircle
            size={28}
            style={{ color: "var(--clr-accent)", flexShrink: 0 }}
            strokeWidth={1.5}
          />
          <div>
            <p
              className="type-card mb-1"
              style={{ color: "var(--clr-text-primary)" }}
            >
              Lifetime Craftsmanship Guarantee
            </p>
            <p
              className="type-small"
              style={{ color: "var(--clr-text-muted)" }}
            >
              If our base work or installation causes settlement or failure, we fix it at no charge. No time limit.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
