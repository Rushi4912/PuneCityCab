"use client";

import { motion } from "framer-motion";
import { Phone, Star, Users, Headphones } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data/site";

const trustBadges = [
  { icon: Star, label: "4.9 Rating", sub: "5000+ Reviews" },
  { icon: Users, label: "5000+ Customers", sub: "Happy riders" },
  { icon: Headphones, label: "24/7 Support", sub: "Always available" },
];

function getWhatsApp(phone: string, msg?: string) {
  const clean = phone.replace(/\D/g, "");
  const m = msg
    ? encodeURIComponent(msg)
    : encodeURIComponent("Hello, I would like to book a cab.");
  return `https://wa.me/${clean}?text=${m}`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

export function HeroSection() {
  return (
    <section
      className="relative bg-white pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28 overflow-hidden"
      aria-label="Hero"
    >
      {/* Subtle background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full bg-[#F8FAFC] -z-0 hidden lg:block"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#FBBF24]/10 border border-[#FBBF24]/20 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FBBF24] animate-pulse" />
              <span className="text-xs font-semibold text-[#92400E] uppercase tracking-wider">
                Available 24/7 across Pune
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl font-extrabold text-[#0F172A] leading-tight tracking-tight mb-5 md:text-5xl lg:text-5xl xl:text-6xl"
            >
              Premium Cab Service
              <span className="block text-[#FBBF24]">in Pune</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-[#6B7280] text-lg leading-relaxed mb-8 max-w-xl"
            >
              Reliable airport transfers, comfortable outstation trips and
              dependable local city rides — available every hour of every day.
              Professional drivers. Transparent pricing. Zero surprises.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href={getWhatsApp(
                  siteConfig.whatsapp,
                  "Hello, I would like to book a cab from Pune City Cab."
                )}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-book-btn"
                className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0F172A] font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-[#F59E0B] transition-all duration-200 active:scale-[0.98] shadow-sm"
              >
                Book Your Ride
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                id="hero-call-btn"
                className="inline-flex items-center gap-2 border-2 border-[#0F172A] text-[#0F172A] font-semibold text-base px-7 py-3.5 rounded-lg hover:bg-[#0F172A] hover:text-white transition-all duration-200 active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-5"
            >
              {trustBadges.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#0F172A]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A] leading-none">
                      {label}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative lg:h-[520px] h-72 rounded-2xl overflow-hidden shadow-lg"
          >
            <Image
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=85&auto=format&fit=crop"
              alt="Professional cab service in Pune — clean and comfortable taxi"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Overlay card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-sm flex items-center gap-3 border border-white/60">
              <div className="w-10 h-10 rounded-lg bg-[#FBBF24] flex items-center justify-center flex-shrink-0">
                <Star className="w-4.5 h-4.5 text-[#0F172A]" fill="currentColor" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  Rated 4.9 / 5.0
                </p>
                <p className="text-xs text-[#6B7280]">
                  Based on 5,000+ customer reviews
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
