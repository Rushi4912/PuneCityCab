import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { blogPosts } from "@/lib/data/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Pune City Cab Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

const blogImages = [
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85",
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=85",
  "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=85",
  "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=1200&q=85",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=85",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85",
];

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  if (postIndex === -1) notFound();
  const post = blogPosts[postIndex];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Pune City Cab" },
    publisher: { "@type": "Organization", name: "Pune City Cab" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="pt-24 pb-4 bg-[#F8FAFC]">
        <div className="container">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#0F172A] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Blog
          </Link>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold bg-[#FBBF24]/10 text-[#92400E] px-3 py-1 rounded-full">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] leading-tight mt-4 mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-[#6B7280]">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container">
          <div className="max-w-2xl">
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-10">
              <Image
                src={blogImages[postIndex % blogImages.length]}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 672px"
              />
            </div>
            <div className="prose prose-slate max-w-none text-[#374151] text-sm leading-relaxed space-y-4">
              <p className="text-base leading-relaxed font-medium text-[#111827]">
                {post.excerpt}
              </p>
              <p>
                Whether you are planning ahead or need a last-minute ride,
                understanding your options makes travel from Pune significantly
                easier. This guide covers everything you need to know to make the
                right decision for your journey.
              </p>
              <h2 className="text-lg font-bold text-[#0F172A] mt-8 mb-3">
                Why Planning Your Ride in Advance Matters
              </h2>
              <p>
                Pre-booking a cab in Pune — especially for airport transfers or
                outstation trips — eliminates last-minute stress, guarantees a
                vehicle at the right time, and locks in a transparent fare before
                you step out the door.
              </p>
              <h2 className="text-lg font-bold text-[#0F172A] mt-8 mb-3">
                What to Look for in a Reliable Cab Service
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Verified, experienced drivers with a clean track record</li>
                <li>GPS-tracked vehicles for real-time visibility</li>
                <li>Fixed, transparent pricing with no hidden charges</li>
                <li>24/7 customer support via call and WhatsApp</li>
                <li>Clean and air-conditioned vehicles</li>
              </ul>
              <p>
                Pune City Cab checks all of these boxes. With 15+ years in the
                business and 5,000+ happy customers, we are Pune&apos;s trusted
                choice for every type of journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
