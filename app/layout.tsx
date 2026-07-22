import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/floating/WhatsAppButton";
import { BackToTop } from "@/components/floating/BackToTop";
import { StickyCallButton } from "@/components/floating/StickyCallButton";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Premium Cab Service in Pune`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "cab service in Pune",
    "taxi in Pune",
    "airport transfer Pune",
    "outstation cab Pune",
    "Pune to Mumbai cab",
    "corporate cab Pune",
    "Pune city taxi",
    "best cab service Pune",
    "cab booking Pune",
    "Pune airport taxi",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Premium Cab Service in Pune`,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pune City Cab — Premium Cab Service in Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Premium Cab Service in Pune`,
    description: siteConfig.description,
    images: ["/og-image.jpg"],
    creator: "@punecitycab",
  },
  alternates: {
    canonical: siteConfig.url,
  },
  verification: {
    google: "your-google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      image: `${siteConfig.url}/og-image.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: "Wakad, Pune",
        addressRegion: "Maharashtra",
        postalCode: siteConfig.address.zip,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 18.5972,
        longitude: 73.7764,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
      sameAs: [
        siteConfig.social.facebook,
        siteConfig.social.instagram,
        siteConfig.social.twitter,
      ].filter(Boolean),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "5000",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "TaxiService",
      "@id": `${siteConfig.url}/#service`,
      name: siteConfig.name,
      description: "Premium cab and taxi service in Pune — airport transfers, outstation, local and corporate travel.",
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: {
        "@type": "City",
        name: "Pune",
        "@id": "https://www.wikidata.org/wiki/Q1538",
      },
      serviceType: [
        "Airport Transfer",
        "Outstation Cab",
        "Local Taxi",
        "Corporate Travel",
        "Hourly Rental",
        "Wedding Car",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased pb-[60px] md:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <StickyCallButton />
      </body>
    </html>
  );
}
