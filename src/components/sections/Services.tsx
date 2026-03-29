"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Car, Flame, Footprints, Layers, DoorOpen } from "lucide-react";

const services = [
  {
    icon: Car,
    name: "Interlocking Driveways",
    description:
      "Full tear-out and new installation. We handle Brampton clay subgrades properly — deep base prep, machine compaction, permeable options available. The largest investment in your property's first impression.",
    tier: "card-featured",
    colSpan: "lg:col-span-2",
  },
  {
    icon: Flame,
    name: "Patios & Outdoor Living",
    description:
      "Custom stone patios designed around how you actually use your yard. Fire pits, outdoor kitchen pads, seating walls — built to handle Ontario winters.",
    tier: "card-standard",
    colSpan: "",
  },
  {
    icon: Footprints,
    name: "Walkways & Garden Paths",
    description:
      "Curved and linear paths with accent borders and pattern work. Front walkways that hold up to salt, shovels, and freeze-thaw cycles.",
    tier: "card-standard",
    colSpan: "",
  },
  {
    icon: Layers,
    name: "Retaining Walls",
    description:
      "Structural and decorative walls in natural stone and engineered block. Designed to handle real soil pressure, not just look good on install day.",
    tier: "card-standard",
    colSpan: "lg:col-span-2",
  },
  {
    icon: DoorOpen,
    name: "Steps & Porches",
    description:
      "Front entry transformations with stone treads, risers, and pillar caps. The handshake your house makes — built to last decades.",
    tier: "card-standard",
    colSpan: "lg:col-span-3",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

export default function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-standard section-bg-quarry">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 lg:mb-12">
          <span className="badge-label mb-4 block w-fit">What We Build</span>
          <h2 className="type-section chisel-cut">
            Every Project, Done Right
          </h2>
        </div>

        {/* Quarry-block layout: interlocking grid with col-span variation */}
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.10 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                variants={prefersReducedMotion ? undefined : itemVariants}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`${service.colSpan} ${service.tier} flex flex-col gap-4`}
                style={{ borderRadius: 0 }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "color-mix(in oklch, var(--clr-accent) 15%, transparent)",
                    borderRadius: "0.5rem",
                  }}
                >
                  <Icon
                    size={22}
                    style={{ color: "var(--clr-accent)" }}
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <h3 className="type-card mb-2" style={{ color: "var(--clr-text-primary)" }}>
                    {service.name}
                  </h3>
                  <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                    {service.description}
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
