import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Pune City Cab",
  description: "Privacy Policy for Pune City Cab — how we collect, use and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 pb-20 bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Privacy Policy</h1>
        <p className="text-sm text-[#6B7280] mb-10">Last updated: July 2025</p>

        <div className="prose prose-slate max-w-none text-[#374151] text-sm leading-relaxed space-y-8">
          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">1. Information We Collect</h2>
            <p>
              When you book a cab or contact us, we may collect your name, phone number, email address,
              pickup and drop locations, and trip details. This information is used solely to process your
              booking and provide our cab service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">2. How We Use Your Information</h2>
            <p>
              Your information is used to confirm bookings, assign drivers, send trip updates via WhatsApp
              or SMS, respond to queries, and improve our service. We do not sell or share your personal
              data with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">3. Data Security</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your personal
              information against unauthorised access, alteration, disclosure or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">4. Cookies</h2>
            <p>
              Our website may use cookies to improve user experience and analyse traffic. You can disable
              cookies in your browser settings at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">5. Contact Us</h2>
            <p>
              For any privacy-related queries, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[#FBBF24] hover:underline">
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a href={`tel:${siteConfig.phone}`} className="text-[#FBBF24] hover:underline">
                +91 95036 20603
              </a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
