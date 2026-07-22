import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { popularRoutes } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Cab Routes from Pune — Outstation Taxi Routes & Fares",
  description:
    "All popular cab routes from Pune — Mumbai, Nashik, Shirdi, Lonavala, Mahabaleshwar and more. Fixed fares, experienced drivers and comfortable cabs.",
  alternates: { canonical: "/routes" },
};

export default function RoutesPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">Routes</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Popular Cab Routes from Pune
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Competitive fixed fares on all major routes from Pune. Book your
              outstation cab now — no surge pricing, no surprises.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularRoutes.map((route) => (
              <article
                key={route.slug}
                className="border border-[#E2E8F0] rounded-2xl p-5 hover:shadow-[var(--shadow-card-hover)] hover:border-[#FBBF24]/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#FBBF24] flex-shrink-0" />
                      <span className="text-sm font-bold text-[#0F172A]">{route.from}</span>
                      <span className="text-[#E2E8F0] text-xs">—</span>
                      <span className="text-sm font-bold text-[#0F172A]">{route.to}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1.5">
                      <span className="text-xs text-[#6B7280] flex items-center gap-1">
                        <Clock className="w-3 h-3" />{route.duration}
                      </span>
                      <span className="text-xs text-[#6B7280]">{route.distance}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-lg font-bold text-[#0F172A]">₹{route.startingPrice.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-[#6B7280]">starting from</p>
                  </div>
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-4 border-t border-[#F1F5F9] pt-4">
                  {route.description}
                </p>
                <Link
                  href={`/routes/${route.slug}`}
                  className="w-full flex items-center justify-center gap-2 border border-[#E2E8F0] text-[#0F172A] font-semibold text-xs py-2 rounded-lg hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-all duration-200"
                >
                  View Details
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
