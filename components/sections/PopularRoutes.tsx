"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popularRoutes } from "@/lib/data/site";

export function PopularRoutes() {
  return (
    <section
      className="py-20 md:py-28 bg-[#F8FAFC]"
      aria-labelledby="routes-heading"
    >
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <SectionHeading
            eyebrow="Popular Routes"
            title="Most Booked Cab Routes from Pune"
            subtitle="Competitive pricing and reliable service on all major routes."
          />
          <Link
            href="/routes"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors flex-shrink-0"
            aria-label="View all routes"
          >
            View All Routes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularRoutes.slice(0, 6).map((route, i) => (
            <motion.article
              key={route.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-5 hover:shadow-[var(--shadow-card-hover)] hover:border-[#FBBF24]/30 transition-all duration-300 group"
            >
              {/* Route header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#FBBF24] flex-shrink-0" />
                    <span className="text-sm font-bold text-[#0F172A]">
                      {route.from}
                    </span>
                    <span className="text-[#E2E8F0] text-xs">—</span>
                    <span className="text-sm font-bold text-[#0F172A]">
                      {route.to}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1.5">
                    <span className="text-xs text-[#6B7280] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {route.duration}
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      {route.distance}
                    </span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-[#0F172A]">
                    ₹{route.startingPrice.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-[#6B7280]">starting from</p>
                </div>
              </div>

              <p className="text-xs text-[#6B7280] leading-relaxed mb-4 border-t border-[#F1F5F9] pt-4">
                {route.description}
              </p>

              <Link
                href={`/routes/${route.slug}`}
                className="w-full flex items-center justify-center gap-2 border border-[#E2E8F0] text-[#0F172A] font-semibold text-xs py-2 rounded-lg hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-all duration-200"
                aria-label={`View details for ${route.from} to ${route.to} cab`}
              >
                View Details
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
