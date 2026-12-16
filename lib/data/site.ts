import type {
  SiteConfig,
  Service,
  FleetVehicle,
  Route,
  Testimonial,
  Stat,
  FaqItem,
  BlogPost,
} from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "Pravaah Cabs",
  tagline: "Premium Cab Service in Pune",
  description:
    "Reliable, comfortable and affordable cab service in Pune. Airport transfers, outstation trips, local taxi and corporate travel — available 24/7.",
  phone: "+919307759306",
  whatsapp: "+919307759306",
  email: "info@pravaahcabs.com",
  address: {
    street: "Shop No. 1, Sairaj Apartment, Sr. No. 45, Hinjewadi–Marunji Road",
    city: "Marunji, Pune",
    state: "Maharashtra",
    zip: "411057",
    full: "Shop No. 1, Sairaj Apartment, Sr. No. 45, Hinjewadi–Marunji Road, Near Alard College, Marunji, Pune, Maharashtra 411057.",
  },
  hours: "24 Hours, 7 Days a Week",
  social: {
    facebook: "https://facebook.com/pravaahcabs",
    instagram: "https://instagram.com/pravaahcabs",
    twitter: "https://twitter.com/pravaahcabs",
  },
  url: "https://www.pravaahcabs.com",
};

export const services: Service[] = [
  {
    slug: "airport-taxi",
    title: "Airport Transfers",
    description:
      "Punctual, stress-free airport pickups and drops. Flight tracking included so we are always on time.",
    icon: "Plane",
    href: "/services/airport-taxi",
    features: [
      "Flight tracking",
      "Meet & greet service",
      "Fixed pricing",
      "24/7 availability",
    ],
  },
  {
    slug: "outstation-taxi",
    title: "Outstation Cab",
    description:
      "Comfortable one-way and round-trip outstation journeys across Maharashtra and beyond.",
    icon: "MapPin",
    href: "/services/outstation-taxi",
    features: [
      "One-way & round trips",
      "Experienced drivers",
      "Clean vehicles",
      "Transparent billing",
    ],
  },
  {
    slug: "local-taxi",
    title: "Local City Taxi",
    description:
      "Reliable point-to-point and hourly local cab service across Pune for all your daily needs.",
    icon: "Car",
    href: "/services/local-taxi",
    features: [
      "Hourly packages",
      "Point-to-point",
      "Multiple cab types",
      "Instant booking",
    ],
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    description:
      "Dedicated corporate cab solutions for employee commutes, client transfers and business events.",
    icon: "Briefcase",
    href: "/services/corporate-travel",
    features: [
      "Monthly billing",
      "Dedicated fleet",
      "GST invoices",
      "Priority support",
    ],
  },
  {
    slug: "hourly-rental",
    title: "Hourly Rental",
    description:
      "Rent a cab by the hour for shopping, hospital visits, city tours or back-to-back meetings.",
    icon: "Clock",
    href: "/services/local-taxi",
    features: [
      "Flexible hours",
      "Multiple stops",
      "Driver on standby",
      "No hidden charges",
    ],
  },
  {
    slug: "wedding-car",
    title: "Wedding Car Rental",
    description:
      "Make your special day extraordinary with our premium decorated wedding cab service.",
    icon: "Heart",
    href: "/services/local-taxi",
    features: [
      "Luxury fleet",
      "Decoration available",
      "Punctual service",
      "Professional chauffeur",
    ],
  },
];

export const fleet: FleetVehicle[] = [
  {
    name: "Sedan",
    slug: "sedan",
    passengers: 4,
    luggage: 2,
    ac: true,
    fuelType: "CNG / Petrol",
    startingPrice: 12,
    image: "/images/fleet/sedan.jpg",
    category: "Economy",
  },
  {
    name: "SUV",
    slug: "suv",
    passengers: 6,
    luggage: 3,
    ac: true,
    fuelType: "Diesel",
    startingPrice: 16,
    image: "/images/fleet/suv.jpg",
    category: "Premium",
  },
  {
    name: "Innova",
    slug: "innova",
    passengers: 7,
    luggage: 4,
    ac: true,
    fuelType: "Diesel",
    startingPrice: 18,
    image: "/images/fleet/innova.jpg",
    category: "Premium",
  },
  {
    name: "Ertiga",
    slug: "ertiga",
    passengers: 6,
    luggage: 3,
    ac: true,
    fuelType: "CNG / Petrol",
    startingPrice: 14,
    image: "/images/fleet/ertiga.jpg",
    category: "Comfort",
  },
  {
    name: "Tempo Traveller",
    slug: "tempo-traveller",
    passengers: 12,
    luggage: 6,
    ac: true,
    fuelType: "Diesel",
    startingPrice: 25,
    image: "/images/fleet/tempo.jpg",
    category: "Group",
  },
  {
    name: "Luxury Sedan",
    slug: "luxury-sedan",
    passengers: 4,
    luggage: 2,
    ac: true,
    fuelType: "Petrol",
    startingPrice: 22,
    image: "/images/fleet/luxury.jpg",
    category: "Luxury",
  },
];

export const popularRoutes: Route[] = [
  {
    slug: "pune-to-mumbai",
    from: "Pune",
    to: "Mumbai",
    distance: "150 km",
    duration: "3–4 hrs",
    startingPrice: 1800,
    popular: true,
    description: "The most popular route — comfortable, professional cab service between Pune and Mumbai via Expressway.",
    highlights: ["Expressway route","Multiple pickup points","Sedan & SUV options","Fixed pricing"]
  },
  {
    slug: "pune-to-nashik",
    from: "Pune",
    to: "Nashik",
    distance: "210 km",
    duration: "3.5–4.5 hrs",
    startingPrice: 2200,
    popular: true,
    description: "Explore the wine capital of India. Comfortable outstation cab from Pune to Nashik at best prices.",
    highlights: ["Scenic route","Experienced drivers","Clean vehicles","One-way available"]
  },
  {
    slug: "pune-to-shirdi",
    from: "Pune",
    to: "Shirdi",
    distance: "185 km",
    duration: "3.5–4 hrs",
    startingPrice: 2000,
    popular: true,
    description: "Comfortable and devotional cab service from Pune to Shirdi. Safe, timely and affordable.",
    highlights: ["Devotional trips","Night travel","Safe drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-lonavala",
    from: "Pune",
    to: "Lonavala",
    distance: "65 km",
    duration: "1–1.5 hrs",
    startingPrice: 900,
    popular: true,
    description: "Weekend getaway from Pune to Lonavala. Enjoy the hill station with a comfortable cab ride.",
    highlights: ["Weekend packages","Hourly rentals","Hill station route","Group booking"]
  },
  {
    slug: "pune-to-mahabaleshwar",
    from: "Pune",
    to: "Mahabaleshwar",
    distance: "120 km",
    duration: "2.5–3 hrs",
    startingPrice: 1500,
    popular: true,
    description: "Refreshing hill station cab service from Pune to Mahabaleshwar. Ideal for family and friends.",
    highlights: ["Hill station trips","Family packages","Scenic ghats","Multiple stops"]
  },
  {
    slug: "pune-airport-transfer",
    from: "Pune",
    to: "Pune Airport",
    distance: "Varies",
    duration: "20–60 mins",
    startingPrice: 500,
    popular: true,
    description: "Reliable Pune airport pickup and drop service. Flight tracking ensures we are always on time.",
    highlights: ["Flight tracking","Fixed price","24/7 service","Meet & greet"]
  },
  {
    slug: "pune-to-aurangabad",
    from: "Pune",
    to: "Aurangabad",
    distance: "235 km",
    duration: "4.5–5.5 hrs",
    startingPrice: 2500,
    popular: true,
    description: "Visit the historical city of gates. Premium outstation cab service from Pune to Aurangabad.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-kolhapur",
    from: "Pune",
    to: "Kolhapur",
    distance: "230 km",
    duration: "4.5–5 hrs",
    startingPrice: 2400,
    popular: true,
    description: "Travel to the historic city of Kolhapur safely and comfortably with our reliable cab service.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-solapur",
    from: "Pune",
    to: "Solapur",
    distance: "250 km",
    duration: "5–6 hrs",
    startingPrice: 2600,
    popular: true,
    description: "Affordable and timely cab service from Pune to Solapur. Ideal for business and personal travel.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-goa",
    from: "Pune",
    to: "Goa",
    distance: "450 km",
    duration: "8–10 hrs",
    startingPrice: 5500,
    popular: true,
    description: "Exciting road trips from Pune to Goa. Enjoy the scenic journey with our comfortable outstation cabs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-alibaug",
    from: "Pune",
    to: "Alibaug",
    distance: "140 km",
    duration: "3–4 hrs",
    startingPrice: 1800,
    popular: true,
    description: "Weekend beach getaway from Pune to Alibaug. Relaxing and safe cab rides for you and your family.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-khandala",
    from: "Pune",
    to: "Khandala",
    distance: "70 km",
    duration: "1.5–2 hrs",
    startingPrice: 1000,
    popular: true,
    description: "Quick and refreshing trip from Pune to Khandala. Best outstation cabs for short getaways.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-matheran",
    from: "Pune",
    to: "Matheran",
    distance: "120 km",
    duration: "2.5–3 hrs",
    startingPrice: 1500,
    popular: true,
    description: "Eco-friendly hill station trip to Matheran. Drop-off at Dasturi Naka with our comfortable cabs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-igatpuri",
    from: "Pune",
    to: "Igatpuri",
    distance: "250 km",
    duration: "4.5–5.5 hrs",
    startingPrice: 2600,
    popular: true,
    description: "Enjoy the misty mountains of Igatpuri with our outstation taxi service from Pune.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-trimbakeshwar",
    from: "Pune",
    to: "Trimbakeshwar",
    distance: "240 km",
    duration: "4.5–5.5 hrs",
    startingPrice: 2500,
    popular: true,
    description: "Devotional trip from Pune to Trimbakeshwar Jyotirlinga. Safe and reliable outstation travel.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-bhimashankar",
    from: "Pune",
    to: "Bhimashankar",
    distance: "110 km",
    duration: "2.5–3.5 hrs",
    startingPrice: 1400,
    popular: true,
    description: "Pilgrimage to Bhimashankar Jyotirlinga. Comfortable cabs with experienced drivers from Pune.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-lavasa",
    from: "Pune",
    to: "Lavasa",
    distance: "60 km",
    duration: "1.5–2 hrs",
    startingPrice: 1200,
    popular: true,
    description: "Explore the planned hill city of Lavasa. Scenic and safe cab travel from Pune.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-panchgani",
    from: "Pune",
    to: "Panchgani",
    distance: "100 km",
    duration: "2–2.5 hrs",
    startingPrice: 1300,
    popular: true,
    description: "Travel to the table land of Panchgani. Affordable and clean outstation taxis from Pune.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-surat",
    from: "Pune",
    to: "Surat",
    distance: "420 km",
    duration: "7–8 hrs",
    startingPrice: 4800,
    popular: true,
    description: "Long-distance cab service from Pune to Surat. Premium sedans and SUVs available for comfort.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-ahmedabad",
    from: "Pune",
    to: "Ahmedabad",
    distance: "660 km",
    duration: "11–13 hrs",
    startingPrice: 7500,
    popular: true,
    description: "Safe inter-state travel from Pune to Ahmedabad. Experienced drivers for long journeys.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-vadodara",
    from: "Pune",
    to: "Vadodara",
    distance: "550 km",
    duration: "9–11 hrs",
    startingPrice: 6200,
    popular: true,
    description: "Comfortable and transparent outstation cab rides from Pune to Vadodara.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-vapi",
    from: "Pune",
    to: "Vapi",
    distance: "310 km",
    duration: "5.5–7 hrs",
    startingPrice: 3400,
    popular: true,
    description: "Business or leisure trips from Pune to Vapi. Reliable and timely cab service.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-nagpur",
    from: "Pune",
    to: "Nagpur",
    distance: "710 km",
    duration: "12–14 hrs",
    startingPrice: 8000,
    popular: true,
    description: "Direct cab service from Pune to Nagpur. Comfortable travel for your long-distance needs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-amravati",
    from: "Pune",
    to: "Amravati",
    distance: "560 km",
    duration: "10–11 hrs",
    startingPrice: 6300,
    popular: true,
    description: "Outstation taxi from Pune to Amravati. Enjoy a smooth ride with our professional drivers.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-akola",
    from: "Pune",
    to: "Akola",
    distance: "480 km",
    duration: "8.5–10 hrs",
    startingPrice: 5400,
    popular: true,
    description: "Safe and secure travel from Pune to Akola. Transparent billing with no hidden charges.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-nanded",
    from: "Pune",
    to: "Nanded",
    distance: "430 km",
    duration: "8–9 hrs",
    startingPrice: 4800,
    popular: true,
    description: "Pilgrimage and business travel from Pune to Nanded. Reliable outstation cabs at best prices.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-latur",
    from: "Pune",
    to: "Latur",
    distance: "330 km",
    duration: "6–7.5 hrs",
    startingPrice: 3600,
    popular: true,
    description: "Comfortable cab service from Pune to Latur. Book one-way or round-trip outstation taxis.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-satara",
    from: "Pune",
    to: "Satara",
    distance: "115 km",
    duration: "2–2.5 hrs",
    startingPrice: 1300,
    popular: true,
    description: "Quick and easy travel from Pune to Satara. Punctual outstation cabs for all your needs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-sangli",
    from: "Pune",
    to: "Sangli",
    distance: "235 km",
    duration: "4.5–5.5 hrs",
    startingPrice: 2500,
    popular: true,
    description: "Affordable cab rides from Pune to Sangli. Choose from our wide range of clean vehicles.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-ratnagiri",
    from: "Pune",
    to: "Ratnagiri",
    distance: "300 km",
    duration: "6–7 hrs",
    startingPrice: 3300,
    popular: true,
    description: "Scenic coastal trip from Pune to Ratnagiri. Enjoy the Konkan route with our premium cabs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-panvel",
    from: "Pune",
    to: "Panvel",
    distance: "115 km",
    duration: "2–2.5 hrs",
    startingPrice: 1300,
    popular: true,
    description: "Drop service from Pune to Panvel. Fast and reliable cab service for your daily travel.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-thane",
    from: "Pune",
    to: "Thane",
    distance: "155 km",
    duration: "3–4 hrs",
    startingPrice: 1850,
    popular: true,
    description: "Direct cabs from Pune to Thane. Avoid train crowds and travel in comfort with our outstation taxis.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-kalyan",
    from: "Pune",
    to: "Kalyan",
    distance: "170 km",
    duration: "3.5–4.5 hrs",
    startingPrice: 2000,
    popular: true,
    description: "Outstation travel from Pune to Kalyan. Safe and secure rides with experienced chauffeurs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-navi-mumbai",
    from: "Pune",
    to: "Navi Mumbai",
    distance: "135 km",
    duration: "2.5–3.5 hrs",
    startingPrice: 1600,
    popular: true,
    description: "Corporate and personal cab service from Pune to Navi Mumbai. Transparent pricing guaranteed.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-belgaum",
    from: "Pune",
    to: "Belgaum",
    distance: "340 km",
    duration: "6–7 hrs",
    startingPrice: 3800,
    popular: true,
    description: "Inter-state outstation cab from Pune to Belgaum. Safe travel on the NH4 highway.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-hubli",
    from: "Pune",
    to: "Hubli",
    distance: "430 km",
    duration: "7.5–9 hrs",
    startingPrice: 4800,
    popular: true,
    description: "Comfortable long-distance travel from Pune to Hubli. Book our sedans or SUVs today.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-bangalore",
    from: "Pune",
    to: "Bangalore",
    distance: "840 km",
    duration: "14–16 hrs",
    startingPrice: 9500,
    popular: true,
    description: "Relocating or traveling for work? Direct outstation cabs from Pune to Bangalore.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-hyderabad",
    from: "Pune",
    to: "Hyderabad",
    distance: "560 km",
    duration: "10–12 hrs",
    startingPrice: 6300,
    popular: true,
    description: "Smooth travel from Pune to Hyderabad. Premium outstation taxi service with expert drivers.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-ahmednagar",
    from: "Pune",
    to: "Ahmednagar",
    distance: "120 km",
    duration: "2.5–3 hrs",
    startingPrice: 1400,
    popular: true,
    description: "Quick cab service from Pune to Ahmednagar. Punctual, safe, and comfortable rides.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-jalgaon",
    from: "Pune",
    to: "Jalgaon",
    distance: "400 km",
    duration: "7–8.5 hrs",
    startingPrice: 4500,
    popular: true,
    description: "Reliable outstation cab from Pune to Jalgaon. Clean cabs and professional chauffeurs.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-dhule",
    from: "Pune",
    to: "Dhule",
    distance: "340 km",
    duration: "6–7.5 hrs",
    startingPrice: 3800,
    popular: true,
    description: "Travel from Pune to Dhule with our top-rated outstation cab service. Book one-way or round-trip.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-ujjain",
    from: "Pune",
    to: "Ujjain",
    distance: "650 km",
    duration: "12–14 hrs",
    startingPrice: 7400,
    popular: true,
    description: "Devotional trip from Pune to Ujjain. Safe and comfortable long-distance travel.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
  {
    slug: "pune-to-indore",
    from: "Pune",
    to: "Indore",
    distance: "600 km",
    duration: "11–13 hrs",
    startingPrice: 6800,
    popular: true,
    description: "Business or leisure trips from Pune to Indore. Reliable inter-state cab service.",
    highlights: ["Doorstep pickup","Clean & sanitized cabs","Expert drivers","Transparent pricing"]
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Rajesh Kulkarni",
    location: "Baner, Pune",
    rating: 5,
    review:
      "Booked for an early morning airport transfer at 4 AM. The driver was on time, vehicle was spotless and the fare matched exactly what was quoted. Will use again without hesitation.",
    date: "January 2025",
    tripType: "Airport Transfer",
  },
  {
    name: "Priya Sharma",
    location: "Kothrud, Pune",
    rating: 5,
    review:
      "We hired the Innova for our Mahabaleshwar trip. Excellent condition, very cooperative driver and no surprises on the bill. Highly recommend for outstation travel.",
    date: "February 2025",
    tripType: "Outstation — Mahabaleshwar",
  },
  {
    name: "Amit Desai",
    location: "Wakad, Pune",
    rating: 5,
    review:
      "We have been using Pravaah Cabs for corporate employee transport for over a year. Reliable, professional and billing is always clean. Our team trusts them completely.",
    date: "March 2025",
    tripType: "Corporate Travel",
  },
  {
    name: "Sunita Patil",
    location: "Hadapsar, Pune",
    rating: 4,
    review:
      "Good experience for a Shirdi pilgrimage trip. The driver was experienced, knew the route well and was respectful throughout. Comfortable ride for my elderly parents.",
    date: "December 2024",
    tripType: "Outstation — Shirdi",
  },
  {
    name: "Vikram Joshi",
    location: "Aundh, Pune",
    rating: 5,
    review:
      "Used the hourly rental for a day of hospital visits and pharmacy runs. Very convenient. The driver waited patiently at every stop. Great service at a fair price.",
    date: "April 2025",
    tripType: "Hourly Rental",
  },
  {
    name: "Meera Nair",
    location: "Hinjewadi, Pune",
    rating: 5,
    review:
      "Booked the decorated sedan for our wedding. The car was beautifully arranged, arrived on time and made the day even more special. Absolutely wonderful service.",
    date: "November 2024",
    tripType: "Wedding Car",
  },
];

export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 100, suffix: "+", label: "Corporate Clients" },
  { value: 50, suffix: "+", label: "Professional Drivers" },
];

export const faqs: FaqItem[] = [
  {
    question: "Which is the best cab service in Pune?",
    answer:
      "Pravaah Cabs is widely recognized as one of Pune's most reliable cab services. With 15+ years of experience, 50+ professional drivers and 5000+ happy customers, we offer unmatched comfort, transparency and punctuality for airport transfers, outstation trips and local rides.",
    category: "General",
  },
  {
    question: "What is the fare for a cab from Pune to Mumbai airport?",
    answer:
      "Cab fares from Pune to Mumbai Airport start from ₹2,500 for a Sedan and ₹3,200 for an SUV. Fares depend on vehicle type and pickup location. All prices are inclusive of tolls and there are no hidden charges.",
    category: "Pricing",
  },
  {
    question: "How do I book an outstation cab from Pune?",
    answer:
      "Booking an outstation cab is simple. Use the booking form on our website, call us at +91 9307759306 or WhatsApp us. Share your pickup point, destination, date and cab preference and we will confirm your booking instantly.",
    category: "Booking",
  },
  {
    question: "Are there any night charges?",
    answer:
      "Yes, a nominal night surcharge of 10–15% applies for trips starting between 11 PM and 6 AM. This covers driver allowance for overnight travel. The exact amount is communicated upfront at the time of booking.",
    category: "Pricing",
  },
  {
    question: "Is Pravaah Cabs pet-friendly?",
    answer:
      "Yes, we accommodate pets in select vehicles. Please inform us at the time of booking so we can arrange a suitable cab. A small cleaning charge may apply.",
    category: "General",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations made 6+ hours before pickup are fully refunded. Cancellations between 2–6 hours attract a 25% charge. Cancellations within 2 hours or no-shows are charged at 50%. Prepaid trip refunds are processed within 3–5 business days.",
    category: "Policy",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major payment methods including UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking and cash. Payment can be made in advance or after the trip.",
    category: "Payment",
  },
  {
    question: "Do you provide GST invoices for corporate travel?",
    answer:
      "Yes, we provide detailed GST invoices for all corporate bookings. Our GSTIN is registered and billing can be arranged on a monthly consolidated basis for corporate accounts.",
    category: "Corporate",
  },
  {
    question: "Can I book a cab for corporate employees?",
    answer:
      "Yes, we have a dedicated corporate travel division. We offer monthly contracts, dedicated vehicle allocation, employee pick-up and drop services and 24/7 support for corporate clients.",
    category: "Corporate",
  },
  {
    question: "How is women's safety ensured?",
    answer:
      "Women's safety is our highest priority. All drivers undergo police verification, regular training and background checks. Our vehicles are GPS tracked at all times. We also offer the option of a female-preferred booking for women traveling alone.",
    category: "Safety",
  },
  {
    question: "Are the vehicles GPS tracked?",
    answer:
      "Yes, every vehicle in our fleet is equipped with real-time GPS tracking. Your family or office can track the trip live. This ensures accountability and safety throughout the journey.",
    category: "Safety",
  },
  {
    question: "Are the cabs sanitized?",
    answer:
      "Yes, all vehicles are sanitized and cleaned thoroughly before every trip. We maintain high hygiene standards including seat covers, clean upholstery and fresh air fresheners.",
    category: "Safety",
  },
  {
    question: "What types of cabs are available?",
    answer:
      "We offer Sedan (4 seater), Ertiga (6 seater), SUV (6 seater), Toyota Innova (7 seater), Tempo Traveller (12 seater) and Luxury Sedan for premium travel. Each is air-conditioned and well-maintained.",
    category: "Fleet",
  },
  {
    question: "Is there a waiting charge after reaching the destination?",
    answer:
      "For airport pickups, we include a 30-minute free waiting period. Beyond that, a waiting charge of ₹50–100 per 30 minutes applies depending on the vehicle type.",
    category: "Pricing",
  },
  {
    question: "What areas in Pune do you cover?",
    answer:
      "We cover all areas in Pune and Pimpri-Chinchwad including Wakad, Hinjewadi, Baner, Aundh, Kothrud, Hadapsar, Viman Nagar, Koregaon Park, Shivajinagar, Kharadi, Wagholi and all other localities.",
    category: "General",
  },
  {
    question: "Can I book a one-way outstation cab?",
    answer:
      "Yes, we offer one-way outstation cabs to all major destinations including Mumbai, Nashik, Shirdi, Lonavala, Mahabaleshwar, Aurangabad, Kolhapur and more. One-way prices are competitive and transparent.",
    category: "Booking",
  },
  {
    question: "How far in advance should I book for an airport transfer?",
    answer:
      "We recommend booking at least 2–4 hours in advance for domestic airport transfers and 4–6 hours for international flights. For peak hours and early morning flights, booking a day in advance is ideal.",
    category: "Booking",
  },
  {
    question: "Do drivers speak English?",
    answer:
      "Most of our drivers can communicate in basic English and are fluent in Marathi and Hindi. For specific language requirements, please mention it at the time of booking.",
    category: "General",
  },
  {
    question: "Can I make multiple stops during a local trip?",
    answer:
      "Yes, our hourly rental package is ideal for multiple stops. You can book by the hour and the driver will accompany you to all destinations within the rental period.",
    category: "Booking",
  },
  {
    question: "What if my flight is delayed?",
    answer:
      "We track your flight in real time. If your flight is delayed, we adjust the pickup time accordingly at no extra charge. Your driver will be waiting when you land.",
    category: "Policy",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "best-places-near-pune",
    title: "8 Best Weekend Destinations Near Pune",
    excerpt:
      "Explore stunning hill stations, historical forts and serene beaches within a 3-hour drive from Pune. Plan your next weekend escape.",
    category: "Travel Guide",
    readTime: "5 min read",
    date: "July 10, 2025",
    image: "/images/blog/pune-weekends.jpg",
  },
  {
    slug: "airport-travel-tips",
    title: "Airport Travel Tips: How to Never Miss a Flight",
    excerpt:
      "From booking your cab in advance to understanding check-in timelines — essential tips to ensure a stress-free airport experience.",
    category: "Travel Tips",
    readTime: "4 min read",
    date: "June 25, 2025",
    image: "/images/blog/airport-tips.jpg",
  },
  {
    slug: "pune-to-mumbai-travel",
    title: "Pune to Mumbai: Cab vs Train vs Bus — Full Comparison",
    excerpt:
      "Which is the best way to travel from Pune to Mumbai? We compare cost, time, comfort and convenience across all options.",
    category: "Comparison",
    readTime: "6 min read",
    date: "June 12, 2025",
    image: "/images/blog/pune-mumbai.jpg",
  },
  {
    slug: "taxi-booking-guide",
    title: "How to Book a Reliable Taxi in Pune: Complete Guide",
    excerpt:
      "Everything you need to know about booking a cab in Pune — from choosing the right vehicle to understanding pricing and safety features.",
    category: "Booking Guide",
    readTime: "5 min read",
    date: "May 30, 2025",
    image: "/images/blog/booking-guide.jpg",
  },
  {
    slug: "benefits-of-prebooking",
    title: "5 Reasons to Pre-book Your Taxi Instead of Hailing One",
    excerpt:
      "Pre-booking a cab offers significant advantages over last-minute hailing — especially for airport transfers and long-distance travel.",
    category: "Travel Tips",
    readTime: "3 min read",
    date: "May 15, 2025",
    image: "/images/blog/prebooking.jpg",
  },
  {
    slug: "corporate-travel-benefits",
    title: "Why Companies in Pune are Switching to Managed Cab Services",
    excerpt:
      "Corporate taxi solutions are transforming employee commutes across Pune's IT corridors. Here is why your company should make the switch.",
    category: "Corporate",
    readTime: "4 min read",
    date: "April 28, 2025",
    image: "/images/blog/corporate.jpg",
  },
];
