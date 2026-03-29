import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function CTA() {
  return (
    <section className="section-spacious section-bg-dark-stone grain-overlay">
      <div className="relative z-[2] mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span
          className="badge-label inline-block mb-6"
          style={{
            background: "color-mix(in oklch, var(--clr-accent) 20%, transparent)",
            color: "var(--clr-accent-muted)",
          }}
        >
          Free Estimates — No Obligation
        </span>

        <h2 className="type-section mb-6">
          Ready to Transform Your Property?
        </h2>

        <p className="type-body-lg mb-10 mx-auto max-w-2xl">
          15 years of Brampton hardscaping. We visit your property, measure, plan, and give you a written quote — at no cost and no pressure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-10">
          <Link
            href="/contact"
            className="btn-profile inline-block"
            style={{ color: "var(--clr-surface-1)" }}
          >
            Get Your Free Estimate
          </Link>
          <a
            href={`tel:${siteConfig.phone}`}
            className="btn-profile-ghost inline-flex items-center gap-2"
            style={{
              borderColor: "color-mix(in oklch, var(--clr-surface-1) 35%, transparent)",
              color: "var(--clr-surface-1)",
            }}
          >
            <Phone size={16} />
            {siteConfig.phone}
          </a>
        </div>

        {/* Phone as large display element */}
        <a
          href={`tel:${siteConfig.phone}`}
          className="type-hero block"
          style={{
            color: "var(--clr-accent)",
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            textDecoration: "none",
            transition: "color 0.3s ease",
          }}
        >
          {siteConfig.phone}
        </a>
        <p
          className="type-small mt-2"
          style={{ color: "var(--clr-text-muted)" }}
        >
          Call or text anytime — we&apos;re a local crew, not a call centre
        </p>
      </div>
    </section>
  );
}
