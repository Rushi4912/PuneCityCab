"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const images = [
  "/carimages/city1.jpeg",
  "/carimages/city2.jpg",
  "/carimages/city3.jpeg",
  "/carimages/city4.jpeg",
  "/carimages/city5.jpeg",
  "/carimages/city6.jpeg",
];

export function GallerySection() {
  return (
    <section className="py-20 md:py-28 bg-white" aria-labelledby="gallery-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Our Gallery"
          title="Explore Our Premium Fleet"
          subtitle="Take a look at our well-maintained vehicles ensuring comfort and safety on every journey."
          centered
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={src}
                alt={`Pune City Cab Fleet Vehicle ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
