export type CurrencyCode = "USD" | "PKR" | "JPY";
export type ThemeMode = "dark" | "light";

export type MediaSlotType =
  | "Thumbnail"
  | "Front View"
  | "Rear View"
  | "Side View"
  | "Interior"
  | "Dashboard"
  | "Engine"
  | "Gallery";

export interface CarMediaItem {
  id: string;
  url: string;
  slot: MediaSlotType;
  alt?: string;
}

export type PublishStatus = "published" | "draft" | "sold" | "reserved";

export interface Vehicle {
  id: string;
  brand: string;
  category: "JDM SPORTS" | "LUXURY SEDANS" | "SUV & 4X4";
  year: number;
  title: string;
  chassis: string;
  grade: "5" | "4.5" | "4" | "N/A";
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

  // Extended Professional Admin Car Upload Fields
  model?: string;
  variant?: string;
  registrationYear?: number;
  condition?: "New" | "Used";
  stockId?: string;
  sellingPrice?: number;
  originalPrice?: number;
  negotiable?: boolean;
  priceCurrency?: "USD" | "PKR";
  featured?: boolean;
  engineCc?: string;
  fuelType?: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  fuelAverage?: string;
  interiorColor?: string;
  seatingCapacity?: number;
  bodyType?: "SUV" | "Sedan" | "Hatchback" | "Coupe" | "Convertible";
  mediaGallery?: CarMediaItem[];
  videoUrl?: string;
  auctionSheetUrl?: string;
  shortDescription?: string;
  additionalNotes?: string;
  features?: string[];
  tags?: string[];
  city?: string;
  showroomLocation?: string;
  importStatus?: string;
  seoTitle?: string;
  metaDescription?: string;
  slug?: string;
  imageAlt?: string;
  publishStatus?: PublishStatus;
  createdAt?: string;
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

export interface NewsDispatchItem {
  id: string;
  tag: string;
  date: string;
  headline: string;
  summary: string;
  plateKicker: string;
  platePrimary: string;
  plateAccent: string;
  image: string;
  fullText: string[];
  inquiryModel: string;
}

export interface GreatestHitItem {
  id: string;
  brand: string;
  title: string;
  subtitle: string;
  image: string;
  vehicleId?: string;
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
  role?: string;
}
