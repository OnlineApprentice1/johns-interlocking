import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionZigzag from "@/components/layouts/SectionZigzag";
import { Car, Flame, Footprints, Layers, DoorOpen, CheckCircle2 } from "lucide-react";
import FAQSection from "./FAQSection";

export const metadata = {
  title: "Interlocking Stone Services | Johns Interlocking",
  description:
    "Professional interlocking stone driveways, patios, walkways, retaining walls, and steps in Brampton and GTA West. Free on-site estimates.",
};

const services = [
  {
    id: "driveways",
    icon: Car,
    badge: "Driveways",
    heading: "Interlocking Driveways",
    image: {
      src: "https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=800&h=600&fit=crop&q=80",
      alt: "Interlocking stone driveway",
    },
    body: [
      "A driveway takes more punishment than any other hard surface on your property. Brampton's clay-heavy soil shifts with every freeze-thaw cycle, and a poorly installed driveway will crack and heave within a few seasons. We install every driveway on a compacted, properly graded granular base — typically 8 to 12 inches deep — so the pavers have somewhere stable to sit.",
      "We work exclusively with Unilock and Techo-Bloc products, which carry manufacturer warranties and come in hundreds of colours and profiles. Popular patterns for driveways include herringbone (the strongest under vehicle load) and basketweave. If you want something with cleaner lines, large-format rectangular pavers in a stacked bond look sharp against modern homes.",
      "Permeable interlocking is available for properties where stormwater management is a priority. Permeable driveways use open-jointed pavers over a reservoir base that lets water drain directly into the ground rather than running into municipal storm drains. Several Brampton neighbourhoods now require it for new construction.",
    ],
    included: [
      "Full tearout and disposal of existing driveway",
      "Deep granular base installation (8–12 inches)",
      "Precision grading and drainage slope",
      "Unilock or Techo-Bloc pavers — your choice of profile",
      "Polymeric sand jointing and compaction",
      "Edge restraint installation",
      "Post-install inspection and five-year workmanship warranty",
    ],
  },
  {
    id: "patios",
    icon: Flame,
    badge: "Outdoor Living",
    heading: "Patios & Outdoor Living",
    image: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
      alt: "Custom stone patio with outdoor living space",
    },
    body: [
      "A stone patio adds usable square footage to your home. We've installed patios from 200 sq ft (a simple back patio off a sliding door) to 1,500+ sq ft multi-level outdoor rooms complete with fire pit, kitchen foundation, and built-in seating walls.",
      "Design starts with how you use the space. Multi-level designs solve drainage problems — water flows away from the house naturally. We can step the two areas down by 6 to 8 inches and use a seating wall to define the split.",
      "Built-in fire pit surrounds, outdoor kitchen foundations (gas-line coordination included), pillar caps, and step-downs are all part of what we do. A patio without the finishing details just looks like a parking lot with better stone.",
    ],
    included: [
      "Custom design consultation and layout sketch",
      "Excavation and granular base preparation",
      "Natural stone or manufactured pavers",
      "Built-in seating walls and step-down levels",
      "Fire pit surround (optional)",
      "Outdoor kitchen foundation rough-in (optional)",
      "Polymeric sand, edge restraints, post-install seal (optional)",
    ],
  },
  {
    id: "walkways",
    icon: Footprints,
    badge: "Walkways",
    heading: "Walkways & Garden Paths",
    image: {
      src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop&q=80",
      alt: "Stone garden walkway with border accents",
    },
    body: [
      "A front entry walkway is the first thing visitors walk across. Most builders pour a four-foot concrete slab and call it done. We design the walkway to frame the front of the house, not just point at the door.",
      "Garden paths through a yard or between planting beds can be permeable — we use open-jointed pavers or stepping stones over pea gravel so rain drains where it falls. We integrate low-voltage LED landscape lighting conduit during installation if you plan to add path lights later.",
      "Proper base depth matters even on a garden path that only gets foot traffic. Without it, pavers settle unevenly and create trip hazards. We install a minimum 4-inch granular base on all walkways.",
    ],
    included: [
      "Design layout and stone selection",
      "Excavation to proper frost depth",
      "Granular base and bedding sand",
      "Accent border in contrasting stone",
      "Permeable or standard configuration",
      "Conduit rough-in for future landscape lighting",
      "Edge restraints and polymeric sand",
    ],
  },
  {
    id: "retaining-walls",
    icon: Layers,
    badge: "Retaining Walls",
    heading: "Retaining Walls",
    image: {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop&q=80",
      alt: "Stone retaining wall in garden",
    },
    body: [
      "Retaining walls hold back soil. When they fail, they fail suddenly — sometimes taking a driveway or a fence line with them. We build walls to last, using proper drainage, geogrid reinforcement where required, and either natural stone or manufactured block.",
      "Walls under 1 metre are decorative and functional without a permit. Anything over 1 metre in Brampton requires a building permit — we handle the application on your behalf. Drainage is the part most contractors skip, and the reason most walls eventually fail.",
      "For decorative garden walls — the kind that border a planting bed or define a transition in grade — we work in natural limestone and fieldstone as well as manufactured block.",
    ],
    included: [
      "Engineering assessment for walls over 0.8m",
      "Building permit application (walls over 1m)",
      "Excavation and levelled footing course",
      "Drainage stone column and perforated drain pipe",
      "Geogrid reinforcement layers where required",
      "Natural stone or manufactured block installation",
      "Cap course and topsoil reinstatement",
    ],
  },
  {
    id: "steps",
    icon: DoorOpen,
    badge: "Steps & Porches",
    heading: "Steps & Porches",
    image: {
      src: "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=800&h=600&fit=crop&q=80",
      alt: "Natural stone front entry steps",
    },
    body: [
      "Front entry steps are where your home makes its first impression. A sagging concrete stoop with a peel-painted railing is the most common eyesore we replace. Natural stone treads, properly dimensioned risers, and pillar caps at the entry transform the whole face of the house.",
      "We build steps with full concrete or compacted granular foundations — not dry-stacked blocks sitting on soil. In Ontario, frost heave is real.",
      "Porch surfaces, pillar caps, and front landings tie together the whole entry sequence. We match the stone choice across all elements so it reads as one cohesive design.",
    ],
    included: [
      "Full demolition and disposal of existing steps",
      "Concrete or granular foundation",
      "Natural stone or manufactured tread installation",
      "Correct riser height (Ontario Building Code)",
      "Bullnose or non-slip textured treads",
      "Pillar caps and porch surface (optional)",
      "Matching stone across landing, steps, and pillars",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="section-spacious section-bg-quarry grain-overlay"
        style={{ borderBottom: "1px solid var(--clr-surface-3)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal animation="fade-up">
            <span className="badge-label mb-6 block w-fit">Our Services</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h1
              className="type-hero chisel-cut mb-6"
              style={{ color: "var(--clr-text-primary)" }}
            >
              Stone Work That Holds
            </h1>
          </Reveal>
          <Reveal animation="fade-up" delay={0.2}>
            <p
              className="type-body-lg"
              style={{ maxWidth: "54ch", color: "var(--clr-text-secondary)" }}
            >
              Five services. One standard. Every project is scoped properly, built on a solid base,
              and finished with the detail that makes it last. Serving Brampton, Mississauga,
              Caledon, Bolton, and Georgetown.
            </p>
          </Reveal>
          <Reveal animation="fade-up" delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="card-compact flex items-center gap-2 transition-colors duration-200"
                    style={{ color: "var(--clr-primary)" }}
                  >
                    <Icon size={16} />
                    <span className="type-small">{s.heading}</span>
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services — Zigzag */}
      <SectionZigzag
        gap="loose"
        items={services.map((service, i) => {
          const isEven = i % 2 === 0;
          return {
            visual: (
              <Reveal animation={isEven ? "slide-left" : "slide-right"}>
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={800}
                    height={600}
                    className="h-72 w-full object-cover lg:h-96"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute left-4 top-4">
                    <span className="badge-label">{service.badge}</span>
                  </div>
                </div>
              </Reveal>
            ),
            content: (
              <div id={service.id} className="scroll-mt-24">
                <Reveal animation="fade-up">
                  <h2
                    className="type-section chisel-cut mb-6"
                    style={{ color: "var(--clr-text-primary)" }}
                  >
                    {service.heading}
                  </h2>
                </Reveal>
                <div className="space-y-4 mb-6">
                  {service.body.map((para, pi) => (
                    <Reveal key={pi} animation="fade-up" delay={pi * 0.08}>
                      <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                        {para}
                      </p>
                    </Reveal>
                  ))}
                </div>
                <Reveal animation="fade-up" delay={0.2}>
                  <ul className="mb-8 space-y-2">
                    {service.included.map((item, ii) => (
                      <li key={ii} className="flex items-start gap-2">
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--clr-primary)" }}
                        />
                        <span className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal animation="fade-up" delay={0.3}>
                  <Link
                    href="/contact"
                    className="btn-profile-ghost inline-flex items-center gap-2"
                  >
                    Get a free estimate for your {service.badge.toLowerCase()}
                  </Link>
                </Reveal>
              </div>
            ),
          };
        })}
      />

      {/* FAQ Section — Client component for accordion state */}
      <FAQSection />

      {/* Bottom CTA Bar */}
      <section className="section-compact section-bg-dark-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p
              className="type-body-lg"
              style={{ color: "var(--clr-surface-1)", fontWeight: 600 }}
            >
              Ready to get started? Every project begins with a free on-site estimate.
            </p>
          </div>
          <Link href="/contact" className="btn-profile shrink-0">
            Book your estimate
          </Link>
        </div>
      </section>
    </>
  );
}
