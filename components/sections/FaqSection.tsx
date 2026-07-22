"use client";

import { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data/site";
import Link from "next/link";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const displayed = faqs.slice(0, 10);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <section
      className="py-20 md:py-28 bg-[#F8FAFC]"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about booking a cab in Pune."
          centered
          className="mb-12"
        />

        <div className="max-w-3xl mx-auto">
          {displayed.map((faq, i) => (
            <div
              key={i}
              className="border-b border-[#E2E8F0] last:border-0"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left hover:text-[#FBBF24] transition-colors group"
                aria-expanded={open === i}
                id={`faq-question-${i}`}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="text-sm font-semibold text-[#0F172A] group-hover:text-[#92400E] transition-colors">
                  {faq.question}
                </span>
                {open === i ? (
                  <Minus className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-[#6B7280] flex-shrink-0" />
                )}
              </button>
              {open === i && (
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className="pb-5"
                >
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 border border-[#E2E8F0] bg-white text-[#0F172A] font-semibold text-sm px-5 py-3 rounded-lg hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-all duration-200"
            >
              View All 20 Questions
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
