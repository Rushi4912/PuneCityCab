import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Clock, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Airport Taxi Pune — Pune Airport Cab Service | Pune City Cab",
  description:
    "Reliable airport taxi service in Pune. Fixed fare airport cab with flight tracking, meet & greet and 24/7 availability. Book your Pune airport transfer now.",
  alternates: { canonical: "/services/airport-taxi" },
};

const features = [
  "Real-time flight tracking — no waiting charges for delayed flights",
  "Fixed transparent fare quoted at the time of booking",
  "Meet & greet service at the arrival terminal",
  "Clean, sanitized and air-conditioned vehicles",
  "Available for Pune Airport and Mumbai Airport transfers",
  "Available 24/7 including early morning and late night",
  "Experienced drivers with airport route knowledge",
  "WhatsApp booking confirmation and trip updates",
];

export default function AirportTaxiPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
              Airport Transfer
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Pune Airport Taxi Service
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Never miss a flight again. Our punctual airport cab service
              includes real-time flight tracking, so we adapt to your schedule —
              not the other way around.
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0F172A] font-bold text-base px-7 py-3.5 rounded-lg hover:bg-[#F59E0B] transition-colors active:scale-[0.98]"
            >
              <Phone className="w-4.5 h-4.5" />
              Book Airport Cab Now
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative h-72 lg:h-[440px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80&auto=format&fit=crop"
                alt="Airport taxi cab ready for pickup at Pune airport"
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="What's Included"
                title="A Stress-Free Airport Transfer Experience"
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
          </div>
        </div>
      </section>

      {/* Pricing table */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="container">
          <SectionHeading
            eyebrow="Pricing"
            title="Transparent Airport Transfer Fares"
            subtitle="All fares are fixed and inclusive of fuel. Toll charges are extra and communicated upfront."
            centered
            className="mb-10"
          />
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <div className="grid grid-cols-3 bg-[#0F172A] text-white text-xs font-semibold px-5 py-3">
                <span>Vehicle</span>
                <span className="text-center">Passengers</span>
                <span className="text-right">Starting From</span>
              </div>
              {[
                { v: "Sedan", p: 4, price: "₹500" },
                { v: "Ertiga / MPV", p: 6, price: "₹650" },
                { v: "Innova", p: 7, price: "₹750" },
                { v: "SUV", p: 6, price: "₹700" },
                { v: "Luxury Sedan", p: 4, price: "₹900" },
              ].map((row, i) => (
                <div
                  key={row.v}
                  className={`grid grid-cols-3 px-5 py-3.5 text-sm border-t border-[#F1F5F9] ${
                    i % 2 === 1 ? "bg-[#F8FAFC]" : ""
                  }`}
                >
                  <span className="font-medium text-[#0F172A]">{row.v}</span>
                  <span className="text-center text-[#6B7280]">{row.p} seats</span>
                  <span className="text-right font-semibold text-[#0F172A]">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6B7280] text-center mt-4">
              * Night charges (11 PM – 6 AM) and tolls are communicated at booking.
              No hidden fees.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
