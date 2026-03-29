"use client";

import { motion, useReducedMotion } from "framer-motion";

const testimonials = [
  {
    quote:
      "They re-did our entire driveway — tear-out, new base, the works. The crew showed up when they said they would, finished in three days, and left the property cleaner than they found it. It&apos;s been two winters and not a single stone has shifted.",
    name: "Marcus T.",
    neighbourhood: "Sandringham-Wellington, Brampton",
  },
  {
    quote:
      "We wanted a patio with a fire pit and seating wall. They came out, understood what we were going for right away, and the design they sketched on site was exactly what we needed. The finished patio is the best part of our backyard.",
    name: "Priya K.",
    neighbourhood: "Credit Valley, Brampton",
  },
  {
    quote:
      "The retaining wall on our slope was failing — previous company's work. Johns Interlocking rebuilt it properly with drainage behind it. Explained every step. No upselling. Just honest work.",
    name: "Dave W.",
    neighbourhood: "Fletcher&apos;s Meadow, Brampton",
  },
  {
    quote:
      "Our front walkway and steps were cracked and uneven. The new interlock steps and path made the whole front of the house look like a different property. Neighbours keep asking who did it.",
    name: "Sandra M.",
    neighbourhood: "Springdale, Brampton",
  },
  {
    quote:
      "We got four quotes. Johns Interlocking was mid-range on price but the only one who actually explained why we needed a thicker base for our driveway. That detail sold us. Worth every dollar.",
    name: "Raj P.",
    neighbourhood: "Gore Industrial, Brampton",
  },
  {
    quote:
      "Garden paths through the backyard — curved, with accent border stones. Looks like it&apos;s been there for decades. They matched the pattern to our existing patio perfectly. Incredibly detail-oriented.",
    name: "Lisa H.",
    neighbourhood: "Bramalea, Brampton",
  },
];

const cardVariants = {
  hidden: { opacity: 0, rotate: -3 },
  visible: { opacity: 1, rotate: 0 },
};

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-standard">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 lg:mb-14">
          <span className="badge-label mb-4 block w-fit">Reviews</span>
          <h2 className="type-section chisel-cut">
            What Our Neighbours Say
          </h2>
        </div>

        {/* 3-column offset grid with alternating vertical offset */}
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.10 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => {
            // Alternate vertical offset on desktop: middle column shifts down
            const isMiddleCol = i % 3 === 1;

            return (
              <motion.div
                key={i}
                variants={prefersReducedMotion ? undefined : cardVariants}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`card-standard flex flex-col gap-4 ${
                  isMiddleCol ? "lg:mt-8" : ""
                }`}
              >
                {/* Quote mark */}
                <div
                  style={{
                    color: "var(--clr-accent)",
                    fontFamily: "var(--font-heading)",
                    fontSize: "3rem",
                    lineHeight: 1,
                    opacity: 0.5,
                  }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <p
                  className="type-body flex-1"
                  style={{
                    color: "var(--clr-text-secondary)",
                    fontStyle: "italic",
                  }}
                  dangerouslySetInnerHTML={{ __html: t.quote }}
                />

                <div
                  className="pt-3"
                  style={{ borderTop: "1px solid var(--clr-surface-3)" }}
                >
                  <p
                    className="type-small"
                    style={{
                      color: "var(--clr-text-primary)",
                      fontWeight: 600,
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="type-small"
                    style={{ color: "var(--clr-text-muted)" }}
                  >
                    {t.neighbourhood}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
