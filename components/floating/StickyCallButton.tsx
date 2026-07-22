"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { getWhatsAppUrl } from "@/lib/utils";

export function StickyCallButton() {
  const waUrl = getWhatsAppUrl(
    siteConfig.whatsapp,
    "Hello, I would like to book a cab from Pune City Cab."
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] md:hidden flex border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Pune City Cab"
        className="flex-1 bg-[#25D366] text-white flex flex-col items-center justify-center gap-0.5 py-2.5 font-semibold text-xs hover:bg-[#128C7E] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label="Call Pune City Cab"
        className="flex-1 bg-[#0F172A] text-white flex flex-col items-center justify-center gap-0.5 py-2.5 font-semibold text-xs hover:bg-[#1E293B] transition-colors"
      >
        <Phone className="w-5 h-5 text-[#FBBF24]" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
