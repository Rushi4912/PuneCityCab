"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Airport Taxi", href: "/services/airport-taxi" },
      { label: "Outstation Cab", href: "/services/outstation-taxi" },
      { label: "Local Taxi", href: "/services/local-taxi" },
      { label: "Corporate Travel", href: "/services/corporate-travel" },
    ],
  },
  { label: "Fleet", href: "/fleet" },
  { label: "Routes", href: "/routes" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white shadow-[var(--shadow-nav)]"
          : "bg-white/95 backdrop-blur-sm border-b border-[#F1F5F9]"
      )}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F172A]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path
                  d="M5 11l1.5-4.5h11L19 11M5 11v5h1m12-5v5h-1M5 16H3v-2h18v2h-2M6 16v1a1 1 0 001 1h1a1 1 0 001-1v-1M15 16v1a1 1 0 001 1h1a1 1 0 001-1v-1"
                  stroke="#FBBF24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[#0F172A] font-bold text-[15px] tracking-tight">
                Pune City Cab
              </span>
              <span className="text-[#6B7280] text-[10px] font-medium tracking-wide hidden sm:block">
                Premium Cab Service
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative group">
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                      "text-[#374151] hover:text-[#0F172A] hover:bg-[#F8FAFC]",
                      pathname.startsWith(link.href) && "text-[#0F172A] bg-[#F8FAFC]"
                    )}
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === link.label ? null : link.label
                      )
                    }
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white rounded-xl shadow-lg border border-[#F1F5F9] py-1.5 min-w-[200px]">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-4 py-2.5 text-sm font-medium transition-colors",
                            "text-[#374151] hover:text-[#0F172A] hover:bg-[#F8FAFC]",
                            pathname === child.href && "text-[#0F172A] bg-[#F8FAFC]"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    "text-[#374151] hover:text-[#0F172A] hover:bg-[#F8FAFC]",
                    pathname === link.href && "text-[#0F172A] bg-[#F8FAFC] font-semibold"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA Phone */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#FBBF24] transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
              <span>+91 95036 20603</span>
            </a>
            <Link
              href="/contact"
              className="bg-[#FBBF24] text-[#0F172A] text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-[#F59E0B] transition-colors active:scale-[0.98]"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-white z-40 overflow-y-auto">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href}>
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === link.label ? null : link.label
                      )
                    }
                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-[#374151] hover:bg-[#F8FAFC]"
                    aria-expanded={openDropdown === link.label}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        openDropdown === link.label && "rotate-180"
                      )}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div className="ml-4 flex flex-col gap-0.5">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#6B7280] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                    "text-[#374151] hover:text-[#0F172A] hover:bg-[#F8FAFC]",
                    pathname === link.href && "text-[#0F172A] bg-[#F8FAFC] font-semibold"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}

            <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex flex-col gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-center gap-2 w-full border-2 border-[#0F172A] text-[#0F172A] font-semibold py-3 rounded-lg hover:bg-[#0F172A] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center w-full bg-[#FBBF24] text-[#0F172A] font-semibold py-3 rounded-lg hover:bg-[#F59E0B] transition-colors"
              >
                Book a Cab
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
