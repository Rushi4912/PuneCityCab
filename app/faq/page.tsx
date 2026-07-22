import type { Metadata } from "next";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { faqs } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions | Pune City Cab",
  description:
    "Find answers to common questions about Pune City Cab — pricing, booking, cancellation policy, GST invoices, women's safety and more.",
  alternates: { canonical: "/faq" },
};

// Static FAQ page — uses server component, no client state
// Accordion uses HTML details/summary for zero-JS accordion

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">FAQ</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Frequently Asked Questions
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Everything you need to know about booking a cab in Pune with us.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          {categories.map((cat) => (
            <div key={cat} className="mb-12">
              <h2 className="text-sm font-bold text-[#FBBF24] uppercase tracking-widest mb-6">
                {cat}
              </h2>
              <div className="flex flex-col gap-0">
                {faqs
                  .filter((f) => f.category === cat)
                  .map((faq, i) => (
                    <details
                      key={i}
                      className="group border-b border-[#F1F5F9]"
                    >
                      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-sm font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors">
                        {faq.question}
                        <span className="flex-shrink-0">
                          <Plus className="w-4 h-4 text-[#6B7280] group-open:hidden" />
                          <Minus className="w-4 h-4 text-[#FBBF24] hidden group-open:block" />
                        </span>
                      </summary>
                      <div className="pb-5">
                        <p className="text-sm text-[#6B7280] leading-relaxed">{faq.answer}</p>
                      </div>
                    </details>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
