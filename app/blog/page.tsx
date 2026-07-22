import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { blogPosts } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Travel Blog — Pune Cab Tips, Guides & Destination Stories",
  description:
    "Read Pune City Cab's travel blog — tips for airport travel, best weekend destinations near Pune, Pune to Mumbai comparison and taxi booking guides.",
  alternates: { canonical: "/blog" },
};

const blogImages = [
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
  "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
  "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=600&q=80",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
];

export default function BlogPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">Blog</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-4">
              Travel Tips & Pune Stories
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Guides, comparisons and destination ideas for Pune travellers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <article key={post.slug} className="group border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
                <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={blogImages[i % blogImages.length]}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 text-[#0F172A] text-xs font-semibold px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-[#6B7280] mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                  <h2 className="text-sm font-bold text-[#0F172A] leading-snug mb-2 group-hover:text-[#92400E] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-xs text-[#6B7280] leading-relaxed mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors"
                  >
                    Read More <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
