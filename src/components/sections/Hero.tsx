"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const clipReveal: Variants = {
    hidden: { clipPath: "inset(0 0 100% 0)" },
    visible: {
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    }),
  };

  return (
    <>
      <section
        ref={containerRef}
        className="section-spacious relative w-full min-h-screen overflow-hidden"
        style={{ paddingBlock: 0 }}
      >
        {/* Background image with parallax */}
        <motion.div
          className="absolute inset-0 z-0"
          style={prefersReducedMotion ? {} : { y: bgY }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop&q=80"
            alt="Custom interlocking stone patio installation"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(110deg, color-mix(in oklch, var(--clr-text-primary) 78%, transparent) 0%, color-mix(in oklch, var(--clr-text-primary) 55%, transparent) 55%, color-mix(in oklch, var(--clr-text-primary) 25%, transparent) 100%)",
            }}
          />
        </motion.div>

        {/* Angular geometric blocks — desktop */}
        <div className="absolute inset-0 z-[1] hidden lg:block pointer-events-none">
          {/* Block 1 — far left strip, surface-3 tint */}
          <div
            className="absolute left-0 top-0 bottom-0 w-[8%]"
            style={{
              background: "var(--clr-surface-3)",
              opacity: 0.08,
              clipPath: "polygon(0 0, 100% 0, 80% 100%, 0 100%)",
            }}
          />
          {/* Block 2 — upper right angular accent, primary-muted tint */}
          <div
            className="absolute top-0 right-0 w-[35%] h-[40%]"
            style={{
              background: "var(--clr-primary-muted)",
              opacity: 0.06,
              clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Block 3 — bottom right, accent tint */}
          <div
            className="absolute bottom-0 right-0 w-[45%] h-[30%]"
            style={{
              background: "var(--clr-accent-muted)",
              opacity: 0.07,
              clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Block 4 — mid diagonal surface-4 */}
          <div
            className="absolute top-[40%] right-[30%] w-[25%] h-[20%]"
            style={{
              background: "var(--clr-surface-4)",
              opacity: 0.05,
              clipPath: "polygon(5% 0, 100% 10%, 95% 100%, 0 90%)",
            }}
          />
        </div>

        {/* Mobile simplified blocks */}
        <div className="absolute inset-0 z-[1] block lg:hidden pointer-events-none">
          <div
            className="absolute top-0 right-0 w-[40%] h-[30%]"
            style={{
              background: "var(--clr-primary-muted)",
              opacity: 0.05,
              clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-[60%] h-[20%]"
            style={{
              background: "var(--clr-accent-muted)",
              opacity: 0.06,
              clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex items-center min-h-screen px-6 sm:px-8 lg:px-12">
          <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:ml-12 xl:ml-24">
            <motion.div
              initial="hidden"
              animate="visible"
              className="max-w-2xl text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                variants={fadeIn}
                custom={0}
                className="inline-flex items-center gap-2 mb-6"
              >
                <span
                  className="badge-label"
                  style={{
                    background: "color-mix(in oklch, var(--clr-accent) 20%, transparent)",
                    color: "var(--clr-accent-muted)",
                  }}
                >
                  Brampton &amp; GTA West — Est. 2009
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={prefersReducedMotion ? undefined : clipReveal}
                initial="hidden"
                animate="visible"
                className="type-hero mb-6"
                style={{
                  color: "var(--clr-surface-1)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Built to Last.
                <br />
                <span style={{ color: "var(--clr-accent)" }}>Stone by Stone.</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeIn}
                custom={0.35}
                className="type-body-lg mb-8"
                style={{ color: "var(--clr-surface-2)" }}
              >
                Interlocking driveways, patios, walkways, and retaining walls — built by a Brampton team with 15 years of hands-on experience across the GTA West.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeIn}
                custom={0.5}
                className="flex flex-col sm:flex-row gap-4 items-center lg:items-start justify-center lg:justify-start"
              >
                <Link
                  href="/contact"
                  className="btn-profile inline-block text-center"
                  style={{ color: "var(--clr-surface-1)" }}
                >
                  Get Your Free Estimate
                </Link>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="btn-profile-ghost inline-flex items-center gap-2"
                  style={{
                    borderColor: "color-mix(in oklch, var(--clr-surface-2) 40%, transparent)",
                    color: "var(--clr-surface-1)",
                  }}
                >
                  <Phone size={16} />
                  {siteConfig.phone}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom anchor label */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <p
            className="type-small text-center"
            style={{ color: "var(--clr-text-muted)" }}
          >
            Brampton · Mississauga · Caledon · Bolton · Georgetown
          </p>
        </div>
      </section>

      {/* Stone-slab divider */}
      <div className="divider-stone-slab" aria-hidden="true" />
    </>
  );
}
