import Image from "next/image";
import Link from "next/link";
import {
  Hammer,
  Users,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import StaggerGroup from "@/components/StaggerGroup";
import SectionAsymmetricSplit from "@/components/layouts/SectionAsymmetricSplit";

export const metadata = {
  title: "About Johns Interlocking | 15 Years of Craftsmanship",
  description:
    "Family-operated interlocking stone specialists serving Brampton and GTA West since 2011. Meet John Caruso and the team behind every project.",
};

const values = [
  {
    icon: Hammer,
    heading: "Craftsmanship First",
    body: "Every stone is placed with intention. We don't rush and we don't cut corners — because the work is out there for everyone to see for decades.",
  },
  {
    icon: Users,
    heading: "In-House Crews Only",
    body: "We never subcontract. The team you meet at the estimate is the team that shows up to build. That accountability matters.",
  },
  {
    icon: MapPin,
    heading: "Local Roots",
    body: "John was born and raised in Brampton. His crew lives in these neighbourhoods. We have skin in the game — the way this city looks matters to us personally.",
  },
  {
    icon: ShieldCheck,
    heading: "Lifetime Guarantee",
    body: "We stand behind every project we build. If something shifts, settles, or fails because of our workmanship, we fix it — no questions asked.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="section-spacious section-bg-quarry grain-overlay">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal animation="fade-up">
            <span className="badge-label mb-6 block w-fit">Our Story</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h1
              className="type-hero chisel-cut mb-6"
              style={{ maxWidth: "18ch", color: "var(--clr-text-primary)" }}
            >
              15 Years of Stone. One Standard of Quality.
            </h1>
          </Reveal>
          <Reveal animation="fade-up" delay={0.2}>
            <p
              className="type-body-lg"
              style={{ maxWidth: "54ch", color: "var(--clr-text-secondary)" }}
            >
              Johns Interlocking has been building driveways, patios, walkways, and walls across
              Brampton and GTA West since 2011. Family-operated, fully in-house, and backed by a
              lifetime craftsmanship guarantee.
            </p>
          </Reveal>
        </div>
      </section>

      <hr className="divider-stone-slab" />

      {/* Owner Story — Asymmetric Split */}
      <SectionAsymmetricSplit
        ratio="7-5"
        left={
          <div>
            <Reveal animation="slide-left">
              <h2
                className="type-section chisel-cut mb-6"
                style={{ color: "var(--clr-text-primary)" }}
              >
                Built from the Ground Up
              </h2>
            </Reveal>
            <div className="space-y-5">
              <Reveal animation="fade-up" delay={0.1}>
                <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                  John Caruso picked up a tamper for the first time at 16, working summers with his
                  father who ran a small landscaping operation in northwest Brampton. He learned the
                  hard way that there's no substitute for a proper base — every shortcut shows up
                  three winters later.
                </p>
              </Reveal>
              <Reveal animation="fade-up" delay={0.15}>
                <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                  In 2011, John started Johns Interlocking out of a single pickup truck and a used
                  plate compactor. The first three seasons were almost entirely referrals from that
                  original Brampton neighbourhood. Word travels fast when the driveways don't heave.
                </p>
              </Reveal>
              <Reveal animation="fade-up" delay={0.2}>
                <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                  Today the company runs a full crew of eight installers and two project leads, but
                  the operating principle hasn't changed: John personally inspects every job before
                  the final walkthrough. Not a project manager. Not a foreman. John himself, because
                  his name is on it.
                </p>
              </Reveal>
              <Reveal animation="fade-up" delay={0.25}>
                <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                  The business has never taken on more work than the in-house crew can handle well.
                  That means occasionally turning down projects to protect quality. It's a decision
                  that still isn't easy, but it's why the phone keeps ringing.
                </p>
              </Reveal>
            </div>
            <Reveal animation="fade-up" delay={0.35}>
              <div className="mt-8 flex items-center gap-4">
                <div>
                  <p
                    className="type-card"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--clr-text-primary)" }}
                  >
                    John Caruso
                  </p>
                  <p className="type-small" style={{ color: "var(--clr-text-secondary)" }}>
                    Founder & Lead Installer — Johns Interlocking
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        }
        right={
          <Reveal animation="slide-right">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&q=80"
                alt="Brampton home with interlocking stone driveway"
                width={800}
                height={600}
                className="h-96 w-full object-cover lg:h-[480px]"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                className="absolute bottom-4 left-4 rounded-xl px-4 py-3"
                style={{ backgroundColor: "var(--clr-surface-2)" }}
              >
                <p className="type-small" style={{ color: "var(--clr-text-secondary)" }}>
                  Est. 2011 — Brampton, Ontario
                </p>
              </div>
            </div>
          </Reveal>
        }
      />

      {/* Values Grid */}
      <section className="section-standard" style={{ backgroundColor: "var(--clr-surface-2)" }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal animation="fade-up">
            <div className="mb-4">
              <span className="badge-label">What We Stand For</span>
            </div>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h2
              className="type-section chisel-cut mb-12"
              style={{ color: "var(--clr-text-primary)" }}
            >
              Four Things We Don't Compromise On
            </h2>
          </Reveal>

          <StaggerGroup mode="fan" staggerDelay={0.12} className="grid gap-6 sm:grid-cols-2">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.heading} className="card-standard">
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "color-mix(in oklch, var(--clr-primary) 10%, transparent)",
                    }}
                  >
                    <Icon size={22} style={{ color: "var(--clr-primary)" }} />
                  </div>
                  <h3 className="type-card mb-2" style={{ color: "var(--clr-text-primary)" }}>
                    {v.heading}
                  </h3>
                  <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                    {v.body}
                  </p>
                </div>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-standard">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal animation="slide-left">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop&q=80"
                  alt="Stone installation in progress"
                  width={800}
                  height={600}
                  className="h-80 w-full object-cover lg:h-96"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
            <div>
              <Reveal animation="fade-up">
                <span className="badge-label mb-6 block w-fit">The Crew</span>
              </Reveal>
              <Reveal animation="fade-up" delay={0.1}>
                <h2
                  className="type-section chisel-cut mb-6"
                  style={{ color: "var(--clr-text-primary)" }}
                >
                  Eight Installers. One Standard.
                </h2>
              </Reveal>
              <div className="space-y-4">
                <Reveal animation="fade-up" delay={0.15}>
                  <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                    The full-time crew is eight installers, each with a minimum of five years of
                    hands-on experience. Several have been with Johns Interlocking for over a decade
                    — long enough to know exactly how John wants every base graded and every border
                    stone set.
                  </p>
                </Reveal>
                <Reveal animation="fade-up" delay={0.2}>
                  <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                    Everyone on the crew holds current WSIB coverage and completes annual safety
                    certification through the Landscape Ontario Horticultural Trades Association.
                    When workers are covered and trained properly, projects run smoother and nobody
                    gets hurt.
                  </p>
                </Reveal>
                <Reveal animation="fade-up" delay={0.25}>
                  <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                    We don't assign crews to multiple jobs simultaneously. When we schedule your
                    project, that crew is on your property until the job is done. No half-days, no
                    mid-project disappearing acts.
                  </p>
                </Reveal>
              </div>
              <Reveal animation="fade-up" delay={0.35}>
                <Link
                  href="/contact"
                  className="btn-profile mt-8 inline-flex items-center gap-2"
                >
                  Talk to us about your project
                  <ArrowRight size={18} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar */}
      <section className="section-compact section-bg-dark-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="type-body-lg" style={{ color: "var(--clr-surface-1)", fontWeight: 600 }}>
            Free on-site estimates. No pressure. Just honest advice.
          </p>
          <Link href="/contact" className="btn-profile shrink-0">
            Book your estimate
          </Link>
        </div>
      </section>
    </>
  );
}
