import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Outstation Cab Pune — One Way & Round Trip | Pune City Cab",
  description:
    "Book outstation cab from Pune for one-way and round trips to Mumbai, Nashik, Shirdi, Mahabaleshwar and more. Experienced drivers, transparent pricing.",
  alternates: { canonical: "/services/outstation-taxi" },
};

const features = [
  "One-way and round-trip outstation journeys",
  "Coverage to Mumbai, Nashik, Shirdi, Lonavala, Mahabaleshwar and 50+ cities",
  "Experienced drivers with outstation route expertise",
  "Fixed pricing with no mid-journey fare revisions",
  "Multiple vehicle options from Sedan to Tempo Traveller",
  "Driver allowance included in quoted fare",
  "Convenient WhatsApp and phone booking",
  "Night departures and early morning pickups available",
];

export default function OutstationTaxiPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
              Outstation
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Outstation Cab from Pune
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Comfortable long-distance journeys from Pune to any destination
              across Maharashtra and beyond. One-way or round-trip — we are with
              you all the way.
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0F172A] font-bold text-base px-7 py-3.5 rounded-lg hover:bg-[#F59E0B] transition-colors active:scale-[0.98]"
            >
              <Phone className="w-4.5 h-4.5" />
              Book Outstation Cab
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="The Most Reliable Outstation Cab Service from Pune"
                className="mb-6"
              />
              <ul className="flex flex-col gap-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#374151]">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-72 lg:h-[440px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80&auto=format&fit=crop"
                alt="Outstation cab journey from Pune on highway"
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
