export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  features: string[];
}

export interface FleetVehicle {
  name: string;
  slug: string;
  passengers: number;
  luggage: number;
  ac: boolean;
  fuelType: string;
  startingPrice: number;
  image: string;
  category: string;
}

export interface Route {
  slug: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  startingPrice: number;
  popular: boolean;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  review: string;
  date: string;
  tripType: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    full: string;
  };
  hours: string;
  social: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  url: string;
}
