import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const services = [
  { label: "Driveways", href: "/services#driveways" },
  { label: "Patios", href: "/services#patios" },
  { label: "Walkways", href: "/services#walkways" },
  { label: "Retaining Walls", href: "/services#retaining-walls" },
  { label: "Steps & Porches", href: "/services#steps" },
];

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-bg-dark-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p
              className="type-card mb-2 uppercase tracking-widest"
              style={{
                color: "var(--clr-surface-1)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
              }}
            >
              {siteConfig.name}
            </p>
            <p
              className="type-small mb-3"
              style={{ color: "var(--clr-accent)", fontWeight: 500 }}
            >
              Premium Interlocking Stone
            </p>
            <p
              className="type-body"
              style={{
                color: "var(--clr-surface-4)",
                maxWidth: "22ch",
              }}
            >
              Family-operated hardscaping specialists serving Brampton and
              GTA West since day one.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3
              className="type-small mb-4 uppercase tracking-widest"
              style={{
                color: "var(--clr-surface-1)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
              }}
            >
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="type-small transition-colors"
                    style={{ color: "var(--clr-surface-4)" }}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3
              className="type-small mb-4 uppercase tracking-widest"
              style={{
                color: "var(--clr-surface-1)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
              }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="type-small transition-colors"
                    style={{ color: "var(--clr-surface-4)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3
              className="type-small mb-4 uppercase tracking-widest"
              style={{
                color: "var(--clr-surface-1)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
              }}
            >
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2 type-small transition-colors"
                  style={{ color: "var(--clr-surface-4)" }}
                >
                  <Phone size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 type-small transition-colors"
                  style={{ color: "var(--clr-surface-4)" }}
                >
                  <Mail size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span
                  className="flex items-start gap-2 type-small"
                  style={{ color: "var(--clr-surface-4)" }}
                >
                  <MapPin
                    size={14}
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: "0.15em" }}
                  />
                  <span>{siteConfig.address}</span>
                </span>
              </li>
              <li>
                <p
                  className="type-small"
                  style={{
                    color: "var(--clr-surface-4)",
                    paddingLeft: "1.375rem",
                  }}
                >
                  Service area: {siteConfig.location.serviceArea}
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{
            borderTop: "1px solid color-mix(in oklch, var(--clr-primary) 30%, transparent)",
          }}
        >
          <p
            className="type-small"
            style={{ color: "var(--clr-text-muted)" }}
          >
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="type-small transition-colors"
              style={{ color: "var(--clr-text-muted)" }}
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="type-small transition-colors"
              style={{ color: "var(--clr-text-muted)" }}
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
