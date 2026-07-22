"use client";

import { motion } from "framer-motion";
import {
  UserCheck,
  Sparkles,
  Receipt,
  Clock,
  Navigation,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: UserCheck,
    title: "Professional Drivers",
    description:
      "All drivers are police-verified, trained and experienced with 3+ years of professional driving.",
  },
  {
    icon: Sparkles,
    title: "Sanitized Vehicles",
    description:
      "Every cab is thoroughly cleaned and sanitized before each trip. Hygiene is non-negotiable.",
  },
  {
    icon: Receipt,
    title: "Transparent Pricing",
    description:
      "What we quote is what you pay. No surge charges, no hidden fees, no surprises at the end.",
  },
  {
    icon: Clock,
    title: "24x7 Availability",
    description:
      "We operate around the clock, 365 days a year. Early morning flights or late night arrivals — we are there.",
  },
  {
    icon: Navigation,
    title: "GPS Tracking",
    description:
      "Every vehicle is GPS-tracked in real time. Your family can follow your journey for complete peace of mind.",
  },
  {
    icon: ShieldCheck,
    title: "No Hidden Charges",
    description:
      "Full fare transparency at the time of booking. Toll, parking and driver allowance are discussed upfront.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="py-20 md:py-28 bg-[#F8FAFC]"
      aria-labelledby="why-choose-heading"
    >
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          <div className="lg:w-80 flex-shrink-0">
            <SectionHeading
              eyebrow="Why Us"
              title="The Pune City Cab Difference"
              subtitle="Thousands of customers choose us month after month because we consistently deliver what we promise."
            />
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-5 hover:shadow-[var(--shadow-card)] transition-shadow duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center mb-4">
                    <Icon className="w-4.5 h-4.5 text-[#FBBF24]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-1.5">
                    {r.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {r.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
