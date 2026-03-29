import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import Reveal from "@/components/Reveal";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact Johns Interlocking | Free Estimates in Brampton",
  description:
    "Get a free on-site estimate for your interlocking project. Serving Brampton, Mississauga, Caledon, Bolton, and Georgetown.",
};

const hours = [
  { day: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
  { day: "Saturday", time: "8:00 AM – 4:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const serviceAreas = ["Brampton", "Mississauga", "Caledon", "Bolton", "Georgetown"];

export default function ContactPage() {
  return (
    <>
      {/* Map + Form Split */}
      <section className="section-standard">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Page heading */}
          <div className="mb-10">
            <Reveal animation="fade-up">
              <span className="badge-label mb-4 block w-fit">Free Estimates</span>
            </Reveal>
            <Reveal animation="fade-up" delay={0.1}>
              <h1
                className="type-hero chisel-cut"
                style={{ color: "var(--clr-text-primary)" }}
              >
                Get Your Free Estimate
              </h1>
            </Reveal>
            <Reveal animation="fade-up" delay={0.2}>
              <p
                className="type-body-lg mt-4"
                style={{ maxWidth: "52ch", color: "var(--clr-text-secondary)" }}
              >
                Every project starts with an on-site visit. We look at the space, talk through
                your goals, and give you a written quote — no pressure, no obligation.
              </p>
            </Reveal>
          </div>

          {/* Two-column layout: Map (left) + Form+Info (right) */}
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">

            {/* Left: Google Maps */}
            <Reveal animation="slide-left">
              <div
                className="overflow-hidden rounded-2xl"
                style={{ border: "1px solid var(--clr-surface-3)" }}
              >
                <iframe
                  src={siteConfig.location.mapEmbedUrl}
                  width="100%"
                  height="420"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Johns Interlocking — Brampton, ON"
                />
                <div className="px-5 py-4" style={{ backgroundColor: "var(--clr-surface-2)" }}>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "var(--clr-primary)" }} />
                    <p className="type-small" style={{ color: "var(--clr-text-secondary)" }}>
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Form */}
            <div>
              <h2
                className="type-section chisel-cut mb-6"
                style={{ color: "var(--clr-text-primary)" }}
              >
                Request an Estimate
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info + Hours + Service Area */}
      <section className="section-standard" style={{ backgroundColor: "var(--clr-surface-2)" }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

            {/* Contact Details */}
            <Reveal animation="fade-up">
              <div>
                <h2 className="type-card mb-6" style={{ color: "var(--clr-text-primary)" }}>
                  Reach Us Directly
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0" style={{ color: "var(--clr-primary)" }} />
                    <div>
                      <p className="type-small mb-0.5" style={{ color: "var(--clr-text-muted)" }}>
                        Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                        className="type-body"
                        style={{
                          color: "var(--clr-primary)",
                          fontWeight: 600,
                          transition: "color 0.2s ease",
                        }}
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0" style={{ color: "var(--clr-primary)" }} />
                    <div>
                      <p className="type-small mb-0.5" style={{ color: "var(--clr-text-muted)" }}>
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="type-body"
                        style={{
                          color: "var(--clr-primary)",
                          fontWeight: 600,
                          transition: "color 0.2s ease",
                        }}
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "var(--clr-primary)" }} />
                    <div>
                      <p className="type-small mb-0.5" style={{ color: "var(--clr-text-muted)" }}>
                        Address
                      </p>
                      <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                        {siteConfig.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal animation="fade-up" delay={0.1}>
              <div>
                <h2 className="type-card mb-6" style={{ color: "var(--clr-text-primary)" }}>
                  Hours
                </h2>
                <div className="flex items-start gap-3 mb-4">
                  <Clock size={18} className="mt-0.5 shrink-0" style={{ color: "var(--clr-primary)" }} />
                  <p className="type-small" style={{ color: "var(--clr-text-muted)" }}>
                    We respond to messages within one business day
                  </p>
                </div>
                <ul className="space-y-3">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between gap-4"
                      style={{ borderBottom: "1px solid var(--clr-surface-3)", paddingBottom: "0.75rem" }}
                    >
                      <span className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                        {h.day}
                      </span>
                      <span
                        className="type-body"
                        style={{
                          color: h.time === "Closed" ? "var(--clr-text-muted)" : "var(--clr-text-primary)",
                          fontWeight: 600,
                        }}
                      >
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Service Area */}
            <Reveal animation="fade-up" delay={0.2}>
              <div>
                <h2 className="type-card mb-6" style={{ color: "var(--clr-text-primary)" }}>
                  Service Area
                </h2>
                <p className="type-body mb-4" style={{ color: "var(--clr-text-secondary)" }}>
                  We serve the GTA West region — typically within 60 km of Brampton. Not sure if we
                  cover your area? Call us and we'll let you know.
                </p>
                <ul className="space-y-2">
                  {serviceAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <ChevronRight size={14} style={{ color: "var(--clr-accent)" }} />
                      <span className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                        {area}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* Bottom CTA Bar — dark stone + large phone number */}
      <section className="section-standard section-bg-dark-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal animation="fade-up">
            <p className="type-body-lg mb-4" style={{ color: "var(--clr-surface-2)" }}>
              Prefer to call? We're here.
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <a
              href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
              className="type-hero chisel-cut block"
              style={{
                color: "var(--clr-surface-1)",
                transition: "color 0.2s ease",
              }}
            >
              {siteConfig.phone}
            </a>
          </Reveal>
          <Reveal animation="fade-up" delay={0.2}>
            <p className="type-small mt-3" style={{ color: "var(--clr-surface-3)" }}>
              Mon – Fri 7 AM – 6 PM &nbsp;|&nbsp; Sat 8 AM – 4 PM
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
