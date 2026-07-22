import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Award, Users, Shield, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsSection } from "@/components/sections/StatsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About Pune City Cab — 15+ Years of Trusted Cab Service in Pune",
  description:
    "Learn about Pune City Cab — Pune's most trusted cab service since 2010. Professional drivers, GPS-tracked vehicles and transparent pricing across Pune.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Award,
    title: "Excellence",
    desc: "We set high standards for every trip — from driver conduct to vehicle cleanliness.",
  },
  {
    icon: Shield,
    title: "Safety",
    desc: "GPS tracking, verified drivers and regular vehicle inspections keep passengers safe.",
  },
  {
    icon: Users,
    title: "Reliability",
    desc: "We show up on time, every time. Your schedule is our commitment.",
  },
  {
    icon: Target,
    title: "Transparency",
    desc: "Fixed fares quoted upfront. No surprises, no hidden charges, ever.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
              Our Story
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-6">
              Pune&apos;s Most Trusted Cab Service Since 2010
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Built on reliability, transparency and a genuine commitment to
              passenger safety — Pune City Cab has been serving the city for over
              15 years, one comfortable ride at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative h-80 lg:h-[460px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&auto=format&fit=crop"
                alt="Pune City Cab team and fleet"
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="How It Began"
                title="From a Single Car to Pune's Premier Cab Company"
                className="mb-6"
              />
              <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                Pune City Cab was founded in 2010 with a single vehicle and a clear
                vision: to give Pune residents a cab service they could actually
                trust. A service that showed up on time, charged what it quoted
                and treated every passenger with respect.
              </p>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                Over the years, word spread. Customers returned. They referred
                friends and family. Corporate clients signed on. And today, we
                operate a modern fleet of 50+ vehicles with a team of professional
                drivers serving thousands of trips every month.
              </p>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
                Our headquarters is in Wakad, Pune — at the heart of the city&apos;s
                fastest growing corridor. We serve all of Pune, Pimpri-Chinchwad
                and major outstation destinations across Maharashtra.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["2010", "Founded"],
                  ["50+", "Vehicles"],
                  ["5000+", "Customers"],
                  ["100+", "Corporate Clients"],
                ].map(([val, label]) => (
                  <div
                    key={label}
                    className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]"
                  >
                    <p className="text-xl font-bold text-[#0F172A]">{val}</p>
                    <p className="text-xs text-[#6B7280] mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container">
          <SectionHeading
            eyebrow="Our Values"
            title="What Guides Everything We Do"
            centered
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0F172A] flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#FBBF24]" />
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2">{title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <CtaBanner />
    </>
  );
}
