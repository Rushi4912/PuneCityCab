import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/lib/data/site";

const blogImages = [
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80&auto=format&fit=crop",
];

export function BlogSection() {
  return (
    <section
      className="py-20 md:py-28 bg-white"
      aria-labelledby="blog-heading"
    >
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <SectionHeading
            eyebrow="Travel Insights"
            title="Tips, Guides & Pune Travel Stories"
          />
          <Link
            href="/blog"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors flex-shrink-0"
          >
            View All Posts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <article
              key={post.slug}
              className="group border border-[#E2E8F0] rounded-2xl overflow-hidden hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
            >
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
                    <span className="bg-white/90 backdrop-blur-sm text-[#0F172A] text-xs font-semibold px-2.5 py-1 rounded-full border border-white/50">
                      {post.category}
                    </span>
                  </div>
                </div>
              </Link>

              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-[#6B7280] mb-3">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#0F172A] leading-snug mb-2 group-hover:text-[#92400E] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-xs text-[#6B7280] leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#92400E] transition-colors"
                  aria-label={`Read more: ${post.title}`}
                >
                  Read More
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
