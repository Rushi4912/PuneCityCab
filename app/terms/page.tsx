import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Terms of Service | Pune City Cab",
  description: "Terms of service for Pune City Cab cab booking. Read our terms and conditions before booking.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="pt-28 pb-20 bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Terms of Service</h1>
        <p className="text-sm text-[#6B7280] mb-10">Last updated: July 2025</p>
        <div className="text-[#374151] text-sm leading-relaxed space-y-8">
          {[
            ["1. Acceptance of Terms", "By booking a cab through Pune City Cab, you agree to these Terms of Service. If you do not agree, please do not use our services."],
            ["2. Booking & Confirmation", "A booking is confirmed only upon receiving a confirmation message or call from our team. Bookings are subject to vehicle availability."],
            ["3. Passenger Conduct", "Passengers must behave respectfully with drivers. Pune City Cab reserves the right to cancel a trip and charge the full fare if a passenger is abusive or causes damage to the vehicle."],
            ["4. Luggage & Pets", "Standard luggage allowance applies per vehicle type. Pets must be declared at the time of booking. Excess luggage or undeclared pets may be refused."],
            ["5. Liability", "Pune City Cab is not liable for delays caused by traffic, weather, road closures or circumstances beyond our control. We are not liable for items left in vehicles."],
            ["6. Governing Law", "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Pune, Maharashtra."],
          ].map(([title, content]) => (
            <section key={title as string}>
              <h2 className="text-lg font-bold text-[#0F172A] mb-3">{title}</h2>
              <p>{content}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
