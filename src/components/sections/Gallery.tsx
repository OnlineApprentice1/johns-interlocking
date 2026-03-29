"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import SectionBentoGrid from "@/components/layouts/SectionBentoGrid";

const images = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80",
    alt: "Custom interlocking stone patio with outdoor living space",
    colSpan: "lg:col-span-2",
    rowSpan: "lg:row-span-2",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=800&h=600&fit=crop&q=80",
    alt: "Curved interlocking stone walkway through garden",
    colSpan: "",
    rowSpan: "",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop&q=80",
    alt: "Natural stone retaining wall with decorative border",
    colSpan: "",
    rowSpan: "lg:row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=800&h=600&fit=crop&q=80",
    alt: "Close-up of precision-cut brick paver pattern",
    colSpan: "",
    rowSpan: "",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop&q=80",
    alt: "Landscaped front yard with interlocking driveway and garden beds",
    colSpan: "",
    rowSpan: "",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&q=80",
    alt: "House exterior with new interlocking stone front entry steps",
    colSpan: "",
    rowSpan: "",
    aspect: "aspect-[4/3]",
  },
];

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export default function Gallery() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-standard section-bg-quarry">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 lg:mb-14">
          <span className="badge-label mb-4 block w-fit">Portfolio</span>
          <h2 className="type-section chisel-cut">
            Our Work Speaks for Itself
          </h2>
        </div>

        {/* Masonry-style grid */}
        <motion.div
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 auto-rows-[minmax(160px,auto)]"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={prefersReducedMotion ? undefined : itemVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`${img.colSpan} ${img.rowSpan} overflow-hidden quarry-cut`}
              style={{
                borderRadius: "0.75rem",
              }}
            >
              <div className={`relative w-full ${img.aspect} lg:h-full lg:aspect-auto`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
