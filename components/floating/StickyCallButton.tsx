"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

export function StickyCallButton() {
  return (
    <a
      href={`tel:${siteConfig.phone}`}
      aria-label="Call Pune City Cab"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0F172A] text-white flex items-center justify-center gap-2.5 py-4 font-semibold text-sm hover:bg-[#1E293B] transition-colors"
    >
      <Phone className="w-4 h-4" />
      Call Now — +91 95036 20603
    </a>
  );
}
