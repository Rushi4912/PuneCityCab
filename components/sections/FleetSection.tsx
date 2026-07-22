"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, Wind, Fuel, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fleet } from "@/lib/data/site";
import { siteConfig } from "@/lib/data/site";

const categoryColors: Record<string, string> = {
  Economy: "bg-slate-100 text-slate-600",
  Comfort: "bg-blue-50 text-blue-600",
  Premium: "bg-amber-50 text-amber-700",
  Group: "bg-green-50 text-green-700",
  Luxury: "bg-purple-50 text-purple-700",
};

function getFleetWhatsApp(name: string) {
  const clean = siteConfig.whatsapp.replace(/\D/g, "");
  const msg = encodeURIComponent(
    `Hello, I would like to book a ${name} from Pune City Cab.`
  );
  return `https://wa.me/${clean}?text=${msg}`;
}

export function FleetSection() {
  return (
    <section
      className="py-20 md:py-28 bg-white"
      aria-labelledby="fleet-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Choose the Right Vehicle for Your Journey"
          subtitle="Well-maintained, air-conditioned vehicles for every travel need — from solo airport runs to group outstation trips."
          centered
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {fleet.map((vehicle, i) => (
            <motion.article
              key={vehicle.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-[var(--shadow-card-hover)] hover:border-[#E2E8F0] transition-all duration-300 group"
            >
              {/* Category badge */}
              <div className="px-5 pt-5 flex items-center justify-between">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    categoryColors[vehicle.category] ?? "bg-slate-100 text-slate-600"
                  }`}
                >
                  {vehicle.category}
                </span>
                <span className="text-xs font-medium text-[#6B7280]">
                  AC Included
                </span>
              </div>

              {/* Vehicle name */}
              <div className="px-5 py-4 border-b border-[#E2E8F0]">
                <h3 className="text-xl font-bold text-[#0F172A] mb-0.5">
                  {vehicle.name}
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Starting from{" "}
                  <span className="text-[#0F172A] font-semibold">
                    ₹{vehicle.startingPrice}/km
                  </span>
                </p>
              </div>

              {/* Specs */}
              <div className="px-5 py-4 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Users className="w-4 h-4 text-[#FBBF24]" />
                  <span>{vehicle.passengers} Passengers</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Briefcase className="w-4 h-4 text-[#FBBF24]" />
                  <span>{vehicle.luggage} Bags</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Wind className="w-4 h-4 text-[#FBBF24]" />
                  <span>Air Conditioned</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#374151]">
                  <Fuel className="w-4 h-4 text-[#FBBF24]" />
                  <span>{vehicle.fuelType}</span>
                </div>
              </div>

              {/* Book */}
              <div className="px-5 pb-5">
                <a
                  href={getFleetWhatsApp(vehicle.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`fleet-book-${vehicle.slug}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#0F172A] text-white font-semibold text-sm py-2.5 rounded-lg hover:bg-[#1E293B] transition-colors active:scale-[0.98] group-hover:bg-[#FBBF24] group-hover:text-[#0F172A]"
                >
                  Book {vehicle.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
