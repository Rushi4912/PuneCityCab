"use client";

import { useState } from "react";
import { MapPin, Calendar, Clock, Car, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const tripTypes = ["Local", "Outstation", "Airport", "Hourly"];
const cabTypes = ["Sedan", "Ertiga", "Innova", "SUV", "Tempo Traveller", "Luxury Sedan"];

function getBookingWhatsApp(data: Record<string, string>) {
  const clean = siteConfig.whatsapp.replace(/\D/g, "");
  const msg = `Hello! I'd like to book a cab.
Pickup: ${data.pickup || "Not specified"}
Drop: ${data.drop || "Not specified"}
Trip Type: ${data.tripType}
Date: ${data.date || "Not specified"}
Time: ${data.time || "Not specified"}
Cab: ${data.cabType}
Phone: ${data.phone || "Not specified"}`;
  return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
}

export function BookingWidget() {
  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    tripType: "Local",
    date: "",
    time: "",
    cabType: "Sedan",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      className="py-0 relative z-10"
      aria-label="Cab Booking Form"
      id="booking"
    >
      <div className="container">
        <div className="bg-[#0F172A] rounded-2xl shadow-xl p-6 md:p-8 -mt-8 md:-mt-12">
          <div className="flex items-center gap-2 mb-6">
            <Car className="w-5 h-5 text-[#FBBF24]" />
            <h2 className="text-white font-bold text-lg">Book Your Cab</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Pickup */}
            <div className="relative">
              <label
                htmlFor="pickup"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Pickup Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="pickup"
                  name="pickup"
                  type="text"
                  placeholder="e.g. Wakad, Pune"
                  value={form.pickup}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FBBF24]/50 focus:bg-white/8 transition-colors"
                />
              </div>
            </div>

            {/* Drop */}
            <div className="relative">
              <label
                htmlFor="drop"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Drop Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="drop"
                  name="drop"
                  type="text"
                  placeholder="e.g. Mumbai Airport"
                  value={form.drop}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FBBF24]/50 transition-colors"
                />
              </div>
            </div>

            {/* Trip Type */}
            <div>
              <label
                htmlFor="tripType"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Trip Type
              </label>
              <select
                id="tripType"
                name="tripType"
                value={form.tripType}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FBBF24]/50 transition-colors appearance-none cursor-pointer"
              >
                {tripTypes.map((t) => (
                  <option key={t} value={t} className="bg-[#1E293B] text-white">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Cab Type */}
            <div>
              <label
                htmlFor="cabType"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Cab Type
              </label>
              <select
                id="cabType"
                name="cabType"
                value={form.cabType}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FBBF24]/50 transition-colors appearance-none cursor-pointer"
              >
                {cabTypes.map((c) => (
                  <option key={c} value={c} className="bg-[#1E293B] text-white">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date */}
            <div>
              <label
                htmlFor="date"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Pickup Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FBBF24]/50 transition-colors"
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label
                htmlFor="time"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Pickup Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FBBF24]/50 transition-colors"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1.5"
              >
                Your Phone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FBBF24]/50 transition-colors"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-end">
              <a
                href={getBookingWhatsApp(form)}
                target="_blank"
                rel="noopener noreferrer"
                id="booking-submit-btn"
                className="w-full flex items-center justify-center gap-2 bg-[#FBBF24] text-[#0F172A] font-semibold text-sm py-2.5 rounded-lg hover:bg-[#F59E0B] transition-all duration-200 active:scale-[0.98]"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
