"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mobileMenuVariants = prefersReducedMotion
    ? {
        initial: { opacity: 1, height: "auto" },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 1, height: "auto" },
      }
    : {
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
      };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: scrolled
          ? "color-mix(in oklch, var(--clr-surface-1) 92%, transparent)"
          : "color-mix(in oklch, var(--clr-surface-1) 80%, transparent)",
        borderBottom: scrolled
          ? "1px solid var(--clr-surface-3)"
          : "1px solid transparent",
        transition: "background-color 0.25s ease, border-color 0.25s ease",
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo / Business Name */}
        <Link
          href="/"
          className="type-card uppercase tracking-wide"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--clr-text-primary)",
            fontWeight: 700,
          }}
        >
          {siteConfig.name}
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="type-small font-medium transition-colors"
              style={{ color: "var(--clr-text-secondary)" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLAnchorElement).style.color =
                  "var(--clr-primary)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLAnchorElement).style.color =
                  "var(--clr-text-secondary)")
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop right: phone + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-1.5 type-small font-medium transition-colors"
            style={{ color: "var(--clr-text-secondary)" }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "var(--clr-primary)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "var(--clr-text-secondary)";
            }}
          >
            <Phone size={14} aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <Link href="/contact" className="btn-profile type-small">
            Free Estimate
          </Link>
        </div>

        {/* Tablet (640–1023px): phone hidden, CTA + hamburger */}
        <div className="hidden sm:flex md:hidden items-center gap-3">
          <Link href="/contact" className="btn-profile type-small">
            Free Estimate
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            style={{ color: "var(--clr-text-primary)" }}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile (<640px): hamburger only */}
        <button
          onClick={() => setOpen(!open)}
          className="flex sm:hidden p-2"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          style={{ color: "var(--clr-text-primary)" }}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile / Tablet slide-down panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={mobileMenuVariants.initial}
            animate={mobileMenuVariants.animate}
            exit={mobileMenuVariants.exit}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: "color-mix(in oklch, var(--clr-surface-1) 97%, transparent)",
              borderBottom: "1px solid var(--clr-surface-3)",
            }}
          >
            <div className="px-4 pb-5 pt-2 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="type-body font-medium py-3 transition-colors"
                  style={{ color: "var(--clr-text-secondary)" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLAnchorElement).style.color =
                      "var(--clr-primary)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLAnchorElement).style.color =
                      "var(--clr-text-secondary)")
                  }
                >
                  {link.label}
                </Link>
              ))}
              <div
                className="my-2"
                style={{ borderTop: "1px solid var(--clr-surface-3)" }}
              />
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 type-body font-medium py-2 transition-colors"
                style={{ color: "var(--clr-text-secondary)" }}
                onClick={() => setOpen(false)}
              >
                <Phone size={16} aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-profile type-small mt-2 text-center"
              >
                Free Estimate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
