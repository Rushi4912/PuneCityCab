import type { Metadata } from "next";
import { Users, Briefcase, Wind, Fuel, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { fleet } from "@/lib/data/site";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Cab Fleet in Pune — Sedan, SUV, Innova & Tempo Traveller",
  description:
    "View Pune City Cab's complete fleet — Sedan, Ertiga, Innova, SUV, Tempo Traveller and Luxury Sedan. All AC, sanitized and GPS-tracked.",
  alternates: { canonical: "/fleet" },
};

function getFleetWhatsApp(name: string) {
  const clean = siteConfig.whatsapp.replace(/\D/g, "");
  const msg = encodeURIComponent(`Hello, I would like to book a ${name} from Pune City Cab.`);
  return `https://wa.me/${clean}?text=${msg}`;
}

const categoryColors: Record<string, string> = {
  Economy: "bg-slate-100 text-slate-600",
  Comfort: "bg-blue-50 text-blue-600",
  Premium: "bg-amber-50 text-amber-700",
  Group: "bg-green-50 text-green-700",
  Luxury: "bg-purple-50 text-purple-700",
};

export default function FleetPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">Our Fleet</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Clean, Comfortable Cabs for Every Journey
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              From economy sedans to group tempo travellers — every vehicle is
              air-conditioned, GPS-tracked and thoroughly sanitized before
              each trip.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {fleet.map((vehicle) => (
              <article
                key={vehicle.slug}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 group"
              >
                <div className="px-5 pt-5 flex items-center justify-between">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[vehicle.category] ?? ""}`}>
                    {vehicle.category}
                  </span>
                  <span className="text-xs text-[#6B7280]">AC Included</span>
                </div>
                <div className="px-5 py-4 border-b border-[#E2E8F0]">
                  <h2 className="text-xl font-bold text-[#0F172A] mb-0.5">{vehicle.name}</h2>
                  <p className="text-sm text-[#6B7280]">
                    Starting from <span className="text-[#0F172A] font-semibold">₹{vehicle.startingPrice}/km</span>
                  </p>
                </div>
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
                <div className="px-5 pb-5">
                  <a
                    href={getFleetWhatsApp(vehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#0F172A] text-white font-semibold text-sm py-2.5 rounded-lg hover:bg-[#FBBF24] hover:text-[#0F172A] transition-colors"
                  >
                    Book {vehicle.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
