"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    q: "How long does an interlocking driveway last?",
    a: "A properly installed interlocking driveway will last 25 to 30 years with basic maintenance. The pavers themselves rarely fail — what causes problems is settling from an inadequate base or joints that wash out and never get refilled. Annual polymeric sand top-up every few years and resealing every five to seven years is all it takes.",
  },
  {
    q: "What's the difference between natural stone and manufactured pavers?",
    a: "Natural stone (limestone, granite, bluestone) has more variation in colour and texture. Manufactured pavers from Unilock and Techo-Bloc are engineered for consistent colour, precise dimensions, and freeze-thaw resistance. Natural stone costs more upfront and needs periodic sealing. We'll show you samples from both categories when we visit.",
  },
  {
    q: "Do you offer permeable interlocking?",
    a: "Yes. Permeable interlocking uses specially profiled pavers with wider joints filled with open-graded aggregate instead of polymeric sand. Water passes straight through into a granular reservoir base. It reduces stormwater runoff and qualifies for some municipal rebates in the GTA.",
  },
  {
    q: "How do you handle Brampton's clay soil?",
    a: "Brampton sits on heavy clay that expands when wet and contracts when dry. We excavate deeper than the minimum — typically 10 to 12 inches for a driveway base — and use 3/4-inch clear stone under the granular sub-base layer to break the capillary action that wicks moisture up.",
  },
  {
    q: "Do I need a permit for a retaining wall?",
    a: "In Brampton, walls over 1 metre in height require a building permit. We handle the permit application for walls we design and build. We build every wall to the standard that would pass inspection regardless of whether a permit is required.",
  },
  {
    q: "How long does a typical patio installation take?",
    a: "A 400 sq ft patio takes three to four days from excavation to compaction. Larger projects (800+ sq ft with walls and steps) run one to two weeks. Once we start, we don't jump to another job mid-project.",
  },
  {
    q: "What maintenance does interlocking require?",
    a: "Very little. Sweep off leaves and debris before winter. Refill any joints where sand has washed out. Reseal every five to seven years if you want to maintain the colour and protect the surface. Avoid de-icing salts — they break down the surface coating over time.",
  },
  {
    q: "Do you offer financing?",
    a: "We don't offer in-house financing, but we accept staged payments tied to project milestones — deposit on signing, progress payment at base completion, and final payment at walkthrough.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid var(--clr-surface-3)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        style={{ transition: "color 0.2s ease" }}
        aria-expanded={open}
      >
        <span
          className="type-body"
          style={{ fontWeight: 600, color: "var(--clr-text-primary)" }}
        >
          {q}
        </span>
        <ChevronDown
          size={20}
          className="shrink-0"
          style={{
            color: "var(--clr-primary)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
          }}
        />
      </button>
      {open && (
        <div className="pb-5">
          <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
            {a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  return (
    <section
      className="section-standard"
      style={{ backgroundColor: "var(--clr-surface-2)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal animation="fade-up">
          <div className="mb-4">
            <span className="badge-label">Common Questions</span>
          </div>
        </Reveal>
        <Reveal animation="fade-up" delay={0.1}>
          <h2
            className="type-section chisel-cut mb-12"
            style={{ color: "var(--clr-text-primary)" }}
          >
            Questions We Hear a Lot
          </h2>
        </Reveal>

        <div className="grid gap-0 lg:grid-cols-2 lg:gap-x-16">
          {faqs.map((faq, i) => (
            <Reveal key={i} animation="fade-up" delay={i * 0.05}>
              <FAQItem q={faq.q} a={faq.a} />
            </Reveal>
          ))}
        </div>

        <Reveal animation="fade-up" delay={0.3}>
          <div className="mt-12 text-center">
            <p
              className="type-body mb-4"
              style={{ color: "var(--clr-text-secondary)" }}
            >
              Still have questions? We&apos;re straightforward people.
            </p>
            <Link href="/contact" className="btn-profile inline-flex items-center gap-2">
              Talk to us directly
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
