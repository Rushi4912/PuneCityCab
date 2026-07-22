import type { Metadata } from "next";
import Link from "next/link";
import {
  Plane,
  MapPin,
  Car,
  Briefcase,
  Clock,
  Heart,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/site";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Cab Services in Pune — Airport, Outstation, Local & Corporate",
  description:
    "Explore all cab services offered by Pune City Cab — airport transfers, outstation trips, local taxi, corporate travel, hourly rental and wedding car service.",
  alternates: { canonical: "/services" },
};

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Plane,
  MapPin,
  Car,
  Briefcase,
  Clock,
  Heart,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
              Services
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Every Ride, Every Need — Covered
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              From daily airport runs to outstation family trips — our full
              range of cab services keeps Pune moving.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Car;
              return (
                <article
                  key={service.slug}
                  className="border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-[var(--shadow-card-hover)] hover:border-[#FBBF24]/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mb-5 group-hover:bg-[#FBBF24]/10 group-hover:border-[#FBBF24]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#0F172A]" />
                  </div>
                  <h2 className="text-lg font-bold text-[#0F172A] mb-2">
                    {service.title}
                  </h2>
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
