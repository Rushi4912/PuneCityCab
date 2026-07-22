import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Corporate Cab Service Pune — Employee Transport | Pune City Cab",
  description:
    "Dedicated corporate cab service in Pune for employee commute, client transfers and business events. Monthly billing, GST invoices and priority support.",
  alternates: { canonical: "/services/corporate-travel" },
};

const features = [
  "Dedicated vehicle allocation for corporate accounts",
  "Monthly consolidated billing with GST invoices",
  "Employee pick-up and drop across Pune and PCMC",
  "Verified, uniformed professional drivers",
  "Priority 24/7 customer support for corporate clients",
  "GPS-tracked fleet for HR and admin visibility",
  "Client transfer and airport pick-up services",
  "Flexible booking through phone, WhatsApp or email",
];

export default function CorporateTravelPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
              Corporate Travel
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Corporate Cab Service in Pune
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
              Trusted by 100+ businesses in Pune. We handle employee transport,
              client transfers and executive travel with dedicated fleets and
              seamless monthly billing.
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0F172A] font-bold text-base px-7 py-3.5 rounded-lg hover:bg-[#F59E0B] transition-colors"
            >
              <Phone className="w-4.5 h-4.5" />
              Contact Corporate Team
            </a>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading
                eyebrow="Corporate Features"
                title="Enterprise-Grade Transport for Pune Businesses"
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
            <div className="relative h-72 lg:h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80&auto=format&fit=crop"
                alt="Corporate cab service for businesses in Pune"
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
