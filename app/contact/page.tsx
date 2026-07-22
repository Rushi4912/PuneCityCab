"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data/site";

// Note: metadata must be in a separate server component for client pages
// Using client here for form interactivity

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 95036 20603",
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: siteConfig.address.full,
    href: "https://maps.google.com/?q=Bhama+Centre+Wakad+Pune",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "24 Hours, 7 Days a Week",
    href: null,
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = siteConfig.whatsapp.replace(/\D/g, "");
    const msg = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/${clean}?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FBBF24] mb-4">Contact</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight mb-5">
              Get in Touch
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Ready to book a cab or have a question? Call us, WhatsApp us or
              fill out the form below — we respond within minutes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact details */}
            <div>
              <SectionHeading
                eyebrow="Reach Us"
                title="Multiple Ways to Connect"
                className="mb-8"
              />
              <div className="flex flex-col gap-4 mb-10">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4.5 h-4.5 text-[#FBBF24]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-0.5">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm font-medium text-[#0F172A] hover:text-[#FBBF24] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[#0F172A]">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map embed */}
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] h-56">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0819!2d73.7764!3d18.5972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM1JzUwLjkiTiA3M8KwNDYnMzUuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pune City Cab location on Google Maps"
                />
              </div>
            </div>

            {/* Form */}
            <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#0F172A] mb-6">Send a Message</h2>
              {sent ? (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#10B981]/10 flex items-center justify-center mb-4">
                    <Send className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <p className="text-[#0F172A] font-semibold mb-1">Message Sent!</p>
                  <p className="text-sm text-[#6B7280]">We will get back to you within a few minutes.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {[
                    { id: "name", label: "Your Name", type: "text", placeholder: "e.g. Rahul Sharma" },
                    { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX" },
                    { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id}>
                      <label htmlFor={id} className="text-xs font-semibold text-[#374151] uppercase tracking-wide block mb-1.5">
                        {label}
                      </label>
                      <input
                        id={id}
                        name={id}
                        type={type}
                        placeholder={placeholder}
                        required
                        value={form[id as keyof typeof form]}
                        onChange={handleChange}
                        className="w-full border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#FBBF24] transition-colors bg-white"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="text-xs font-semibold text-[#374151] uppercase tracking-wide block mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your trip..."
                      required
                      value={form.message}
                      onChange={handleChange}
                      className="w-full border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#FBBF24] transition-colors bg-white resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#FBBF24] text-[#0F172A] font-semibold text-sm py-3 rounded-lg hover:bg-[#F59E0B] transition-colors active:scale-[0.98]"
                  >
                    Send via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
