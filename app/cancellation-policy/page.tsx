
import { siteConfig } from "@/lib/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation Policy | Pravaah Cabs",
  description: "Understand Pravaah Cabs's cancellation and refund policy before booking your cab.",
  alternates: { canonical: "/cancellation-policy" },
};

const policy = [
  { condition: "6+ hours before pickup", charge: "No charge — Full refund" },
  { condition: "2–6 hours before pickup", charge: "25% of trip fare" },
  { condition: "Less than 2 hours before pickup", charge: "50% of trip fare" },
  { condition: "No-show", charge: "100% of trip fare" },
  { condition: "Driver no-show (our fault)", charge: "Full refund + priority rebooking" },
];

export default function CancellationPolicyPage() {
  return (
    <section className="pt-28 pb-20 bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Cancellation Policy</h1>
        <p className="text-sm text-[#6B7280] mb-10">Last updated: July 2025</p>

        <div className="text-[#374151] text-sm leading-relaxed space-y-8">
          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-4">Cancellation Charges</h2>
            <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <div className="grid grid-cols-2 bg-[#0F172A] text-white text-xs font-semibold px-5 py-3">
                <span>Cancellation Timing</span>
                <span>Charge</span>
              </div>
              {policy.map((row, i) => (
                <div
                  key={row.condition}
                  className={`grid grid-cols-2 px-5 py-3.5 text-sm border-t border-[#F1F5F9] ${i % 2 === 1 ? "bg-white" : ""}`}
                >
                  <span className="text-[#374151]">{row.condition}</span>
                  <span className="font-medium text-[#0F172A]">{row.charge}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">Refund Process</h2>
            <p>
              Prepaid trip refunds are processed within 3–5 business days to the original payment method.
              For cash bookings, no advance is taken, so cancellation charges are invoiced separately.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">How to Cancel</h2>
            <p>
              To cancel a booking, call us at{" "}
              <a href={`tel:${siteConfig.phone}`} className="text-[#FBBF24] hover:underline">+91 9307759306</a>{" "}
              or WhatsApp us with your booking details. Cancellations are accepted only via direct communication with our team.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
