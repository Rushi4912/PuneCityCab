"use client";

import { motion } from "framer-motion";
import {
  Plane,
  MapPin,
  Car,
  Briefcase,
  Clock,
  Heart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/site";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Plane,
  MapPin,
  Car,
  Briefcase,
  Clock,
  Heart,
};

export function ServicesSection() {
  return (
    <section
      className="py-20 md:py-28 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="What We Offer"
          title="Cab Services Tailored to Your Needs"
          subtitle="From early morning airport runs to corporate event transport — we cover every journey with the same professional standard."
          centered
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Car;
            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group relative bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#FBBF24]/40 hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mb-5 group-hover:bg-[#FBBF24]/10 group-hover:border-[#FBBF24]/20 transition-colors">
                  <Icon className="w-5.5 h-5.5 text-[#0F172A] group-hover:text-[#92400E] transition-colors" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-1.5 mb-6">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-[#374151]"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#FBBF24] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors group/link"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
