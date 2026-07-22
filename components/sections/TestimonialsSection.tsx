"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/site";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(
    current * perPage,
    current * perPage + perPage
  );

  return (
    <section
      className="py-20 md:py-28 bg-[#0F172A]"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="What Our Passengers Say"
            subtitle="Real reviews from real customers across Pune."
            light
          />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              disabled={current === 0}
              aria-label="Previous reviews"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrent((c) => Math.min(pages - 1, c + 1))}
              disabled={current === pages - 1}
              aria-label="Next reviews"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((t) => (
            <article
              key={t.name}
              className="bg-white/5 border border-white/8 rounded-2xl p-6 hover:bg-white/8 transition-colors"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating
                        ? "text-[#FBBF24] fill-[#FBBF24]"
                        : "text-white/20"
                    }`}
                  />
                ))}
              </div>

              <blockquote>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  &ldquo;{t.review}&rdquo;
                </p>
              </blockquote>

              <div className="flex items-center justify-between pt-4 border-t border-white/8">
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-[#FBBF24]">
                    {t.tripType}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to page ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-all ${
                i === current ? "bg-[#FBBF24] w-6" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
