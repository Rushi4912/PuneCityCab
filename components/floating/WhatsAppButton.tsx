"use client";

import { siteConfig } from "@/lib/data/site";
import { getWhatsAppUrl } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const url = getWhatsAppUrl(
    siteConfig.whatsapp,
    "Hello, I would like to book a cab from Pune City Cab."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl px-4 py-3 transition-all duration-300 hover:scale-105 active:scale-100 group"
    >
      <MessageCircle className="w-5 h-5 flex-shrink-0" />
      <span className="text-sm font-semibold hidden sm:block">WhatsApp</span>
    </a>
  );
}
