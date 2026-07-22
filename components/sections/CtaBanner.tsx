import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

export function CtaBanner() {
  return (
    <section
      className="py-16 md:py-20 bg-[#0F172A]"
      aria-label="Call to action"
    >
      <div className="container text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">
          Ready to travel?
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
          Book a Cab in Less Than One Minute
        </h2>
        <p className="text-slate-400 text-base mb-10 max-w-lg mx-auto">
          Professional drivers, clean vehicles and fixed pricing. No waiting,
          no surprises — just a comfortable ride.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${siteConfig.phone}`}
            id="cta-call-btn"
            className="inline-flex items-center gap-2.5 bg-[#FBBF24] text-[#0F172A] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#F59E0B] transition-all duration-200 active:scale-[0.98] shadow-lg"
          >
            <Phone className="w-5 h-5" />
            Call +91 95036 20603
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I would like to book a cab.")}`}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp-btn"
            className="inline-flex items-center gap-2 border-2 border-white/20 text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-white/5 transition-all duration-200 active:scale-[0.98]"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
