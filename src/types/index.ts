export type CurrencyCode = "USD" | "PKR" | "JPY";
export type ThemeMode = "dark" | "light";

export interface Vehicle {
  id: string;
  brand: string;
  category: "JDM SPORTS" | "LUXURY SEDANS" | "SUV & 4X4";
  year: number;
  title: string;
  chassis: string;
  grade: "5" | "4.5" | "4";
  exteriorGrade: string;
  interiorGrade: string;
  mileageKm: number;
  engine: string;
  transmission: string;
  drive: string;
  color: string;
  auctionHouse: string;
  lotNumber: string;
  status: string;
  fobUsd: number;
  image: string;
  description: string;
  notes: string[];
}

export interface BrandInfo {
  id: string;
  slug: string;
  name: string;
  count: string;
  origin: string;
}

export interface ServiceFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "Gavel" | "ShieldCheck" | "Video" | "Ship" | "FileCheck" | "Gauge";
}

export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  feeUsd: number;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  vehicle: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OrderRecord {
  id: string;
  vehicle: string;
  port: string;
  status: string;
  date: string;
  notes: string;
  buyerName?: string;
  buyerPhone?: string;
}

export interface ShipmentInfo {
  vessel: string;
  voyage: string;
  route: string;
  stage: 1 | 2 | 3 | 4;
  jevicCode: string;
}

export interface MemberUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  port: string;
  password: string;
  garage: string[];
  orders: OrderRecord[];
}
