import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  "15+ years serving Pune and surrounding regions",
  "Police-verified, trained professional drivers",
  "GPS-tracked fleet for complete transparency",
  "24/7 customer support via call and WhatsApp",
  "Corporate accounts with GST invoicing",
  "Zero tolerance for driver misconduct",
];

export function AboutSection() {
  return (
    <section
      className="py-20 md:py-28 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden h-80 lg:h-[480px] order-2 lg:order-1">
            <Image
              src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80&auto=format&fit=crop"
              alt="Professional taxi driver ready for your journey in Pune"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Floating stat card */}
            <div className="absolute top-4 left-4 bg-white rounded-xl p-4 shadow-md border border-[#F1F5F9]">
              <p className="text-2xl font-extrabold text-[#0F172A] leading-none">15+</p>
              <p className="text-xs text-[#6B7280] mt-0.5">Years of Trust</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Our Story"
              title="Pune's Trusted Cab Service Since 2010"
              subtitle="What started as a small local taxi service in Wakad has grown into Pune's most trusted cab company — built on one simple principle: treat every passenger like family."
              className="mb-8"
            />

            <p className="text-[#6B7280] text-sm leading-relaxed mb-6">
              Over 15 years, we have served more than 5,000 satisfied customers
              across airport transfers, outstation journeys, corporate travel and
              local city rides. Our mission is simple — to make every ride safe,
              comfortable and completely stress-free.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {pillars.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#374151]">{p}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#0F172A] text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#1E293B] transition-colors active:scale-[0.98]"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
