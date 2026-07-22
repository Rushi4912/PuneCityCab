import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { popularRoutes, siteConfig } from "@/lib/data/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return popularRoutes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const route = popularRoutes.find((r) => r.slug === slug);
  if (!route) return {};
  return {
    title: `${route.from} to ${route.to} Cab — Book Taxi | Pune City Cab`,
    description: `Book a cab from ${route.from} to ${route.to}. ${route.distance}, ${route.duration}. Starting ₹${route.startingPrice}. Fixed fare, experienced driver. Call +91 9307759306.`,
    alternates: { canonical: `/routes/${slug}` },
  };
}

export default async function RouteDetailPage({ params }: Props) {
  const { slug } = await params;
  const route = popularRoutes.find((r) => r.slug === slug);
  if (!route) notFound();

  const waUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello, I would like to book a cab from ${route.from} to ${route.to}.`
  )}`;

  const routeSchema = {
    "@context": "https://schema.org",
    "@type": "Trip",
    name: `${route.from} to ${route.to} Cab`,
    description: route.description,
    itinerary: [
      { "@type": "Place", name: route.from },
      { "@type": "Place", name: route.to },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routeSchema) }}
      />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4 bg-[#F8FAFC]">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6B7280]">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <Link href="/routes" className="hover:text-[#0F172A]">Routes</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">{route.from} to {route.to}</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="py-12 md:py-16 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <MapPin className="w-5 h-5 text-[#FBBF24]" />
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
                {route.from} to {route.to} Cab Service
              </h1>
            </div>
            <div className="flex flex-wrap gap-5 mb-6">
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <Clock className="w-4 h-4" />
                <span>Duration: <strong className="text-[#0F172A]">{route.duration}</strong></span>
              </div>
              <div className="text-sm text-[#6B7280]">
                Distance: <strong className="text-[#0F172A]">{route.distance}</strong>
              </div>
              <div className="text-sm text-[#6B7280]">
                Starting: <strong className="text-[#0F172A]">₹{route.startingPrice.toLocaleString("en-IN")}</strong>
              </div>
            </div>
            <p className="text-[#6B7280] text-base leading-relaxed mb-8 max-w-xl">
              {route.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FBBF24] text-[#0F172A] font-bold text-sm px-6 py-3 rounded-lg hover:bg-[#F59E0B] transition-colors"
              >
                Book This Route
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 border-2 border-[#0F172A] text-[#0F172A] font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#0F172A] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call to Book
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14 bg-white">
        <div className="container max-w-2xl">
          <h2 className="text-xl font-bold text-[#0F172A] mb-6">
            What&apos;s Included in Your {route.from} — {route.to} Cab
          </h2>
          <ul className="flex flex-col gap-3">
            {route.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#374151]">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      
      {/* Comprehensive SEO Content Section */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="container max-w-4xl">
          <div className="prose prose-slate max-w-none prose-headings:text-[#0F172A] prose-a:text-[#FBBF24]">
            <h2 className="text-3xl font-bold mb-6">Comprehensive Guide to Traveling from {route.from} to {route.to}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10 mt-8">
              <div>
                <p className="text-slate-600 leading-relaxed">
                  Are you planning a trip from <strong className="text-[#0F172A]">{route.from} to {route.to}</strong>? Whether you are traveling for business, a weekend getaway, or a family vacation, finding the right mode of transportation is essential. Pune City Cab offers a premium, reliable, and comfortable taxi service that ensures you reach your destination safely and on time. Our outstation cab service is designed to provide you with a hassle-free experience from start to finish.
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  The journey from {route.from} to {route.to} is a popular route, and we have years of experience navigating it. With our professional drivers at the helm, you can sit back, relax, and enjoy the scenic views along the way. We take pride in our transparent pricing, ensuring that the fare of <strong className="text-[#0F172A]">₹{route.startingPrice.toLocaleString("en-IN")}</strong> is highly competitive without any hidden charges.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card-hover)] h-72 relative">
                <Image src="/carimages/city1.jpeg" alt={`${route.from} to ${route.to} cab service`} fill className="object-cover" />
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">Distance, Time, and Route Details</h3>
            <p className="text-slate-600 leading-relaxed">
              Understanding the logistics of your journey helps in planning your itinerary perfectly. The total distance from {route.from} to {route.to} is approximately <strong className="text-[#0F172A]">{route.distance}</strong>. Depending on the traffic conditions and the specific route taken, the travel time is usually around <strong className="text-[#0F172A]">{route.duration}</strong>. 
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Our drivers are well-versed with the best and fastest routes, avoiding congested areas whenever possible. We recommend starting your journey early in the morning or during non-peak hours to experience the smoothest ride. Along the highway, there are plenty of excellent dhabas and rest stops where you can take a quick break, grab a meal, and freshen up.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">Why Choose Pune City Cab for this Journey?</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              When booking a cab from {route.from} to {route.to}, safety, comfort, and reliability are paramount. Here is why thousands of customers trust Pune City Cab for their intercity travel:
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4 mb-10 text-slate-600">
              <li><strong className="text-[#0F172A]">Well-Maintained Fleet:</strong> Choose from a wide variety of vehicles including comfortable Sedans, spacious SUVs, and premium Innovas. All our cars are regularly serviced, sanitized, and equipped with air conditioning.</li>
              <li><strong className="text-[#0F172A]">Experienced Chauffeurs:</strong> Our drivers are polite, highly experienced, and familiar with the local languages and routes. They prioritize your safety and comfort above all else.</li>
              <li><strong className="text-[#0F172A]">Door-to-Door Service:</strong> We offer convenient doorstep pickup from anywhere in {route.from} and drop-off at your exact destination in {route.to}. No need to worry about dragging luggage to a bus stand or train station.</li>
              <li><strong className="text-[#0F172A]">24/7 Customer Support:</strong> Our dedicated support team is available around the clock to assist you with bookings, modifications, or any queries you might have during your journey.</li>
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10 mt-12">
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card-hover)] h-72 relative order-2 md:order-1">
                <Image src="/carimages/city6.jpeg" alt={`Travel to ${route.to} by taxi`} fill className="object-cover" />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-2xl font-bold mb-4">Exploring {route.to}: What You Need to Know</h3>
                <p className="text-slate-600 leading-relaxed">
                  Once you arrive in {route.to}, there is plenty to see and do. As a prominent destination, {route.to} attracts travelers from all walks of life. Whether you are visiting for its historical landmarks, bustling business districts, or serene landscapes, having a dedicated cab makes local exploration infinitely easier. 
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  If you need transportation within the city, our cabs can be retained for local sightseeing at highly affordable hourly packages. This gives you the ultimate flexibility to explore {route.to} at your own pace without the stress of navigating public transport.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-12 mb-4">How to Book Your Outstation Taxi</h3>
            <p className="text-slate-600 leading-relaxed">
              Booking your taxi from {route.from} to {route.to} with Pune City Cab is incredibly straightforward. You can give us a call directly at <strong className="text-[#0F172A]">{siteConfig.phone}</strong>, send us a message on WhatsApp, or fill out our online inquiry form. Our team will instantly confirm your booking and share the driver and vehicle details well in advance of your departure.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Experience the gold standard in outstation travel. Book your ride today and enjoy a seamless, comfortable, and memorable journey from {route.from} to {route.to}.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
