import {
  BrandInfo,
  CurrencyCode,
  FaqItem,
  GreatestHitItem,
  NewsDispatchItem,
  PricingPlan,
  ServiceFeature,
  Testimonial,
  Vehicle
} from "@/types";

export const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1 },
  PKR: { symbol: "PKR ", rate: 278.5 },
  JPY: { symbol: "¥", rate: 151.0 }
};

export const PORT_FREIGHT_USD: Record<string, number> = {
  "Karachi / Port Qasim (PK)": 1850,
  "Dubai Jebel Ali (UAE)": 1450,
  "Mombasa (KE)": 1650,
  "Southampton (UK)": 2250,
  "FOB Yokohama (Japan)": 0
};

export const HERO_SLIDES = [
  {
    id: "slide-supra",
    eyebrow: "DIRECT EXPORT STOCK • GRADE 4.5 & 5A",
    title: "THE ART OF\nPRECISION IMPORTS",
    description:
      "Ready-to-ship Japanese performance legends and executive flagships staged at our Yokohama, Osaka, Kobe & global export yards.",
    image: "/images/hero-supra.jpg",
    video: "/videos/banner-1.mp4",
    durationSeconds: 5,
    ctaLabel: "DISCOVER STOCK",
    ctaTarget: "#collection",
    dotLabel: "01 • JDM PRECISION"
  },
  {
    id: "slide-exotics",
    eyebrow: "COLLECTOR & EXOTIC SHOWCASE",
    title: "BESPOKE PERFORMANCE\nEXCLUSIVES",
    description:
      "Limited-production supercars and Grade 5A collector icons sourced with certified inspection sheets and insured global Ro-Ro shipping.",
    image: "/images/hero-landcruiser.jpg",
    video: "/videos/banner-2.mp4",
    durationSeconds: 5,
    ctaLabel: "EXPLORE COLLECTION",
    ctaTarget: "#collection",
    dotLabel: "02 • COLLECTOR EXOTICS"
  },
  {
    id: "slide-lexus",
    eyebrow: "LEXUS LC 500 • JAPAN FLAGSHIP",
    title: "LEXUS LC 500\nGRAND TOURER",
    description:
      "Japanese engineering artistry featuring naturally aspirated V8 dynamics, verified Grade 5A inspection, and seamless worldwide delivery.",
    image: "/images/car-lexus.jpg",
    video: "/videos/banner-lexus-lc500.mp4",
    durationSeconds: 18,
    ctaLabel: "EXPLORE LEXUS JAPAN",
    ctaTarget: "/brands/lexus",
    dotLabel: "03 • LEXUS LC 500"
  }
];

export const BRANDS: BrandInfo[] = [
  { id: "Toyota", slug: "toyota", name: "Toyota", count: "87,425", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Honda", slug: "honda", name: "Honda", count: "27,360", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Nissan", slug: "nissan", name: "Nissan", count: "26,625", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Mazda", slug: "mazda", name: "Mazda", count: "10,211", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Suzuki", slug: "suzuki", name: "Suzuki", count: "23,243", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Mitsubishi", slug: "mitsubishi", name: "Mitsubishi", count: "7,049", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Daihatsu", slug: "daihatsu", name: "Daihatsu", count: "12,239", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Subaru", slug: "subaru", name: "Subaru", count: "10,306", origin: "JAPAN DOMESTIC MARQUE" },
  { id: "Hino", slug: "hino", name: "Hino", count: "536", origin: "JAPAN COMMERCIAL MARQUE" },
  { id: "Volkswagen", slug: "volkswagen", name: "Volkswagen", count: "3,840", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "BMW", slug: "bmw", name: "BMW", count: "9,778", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Isuzu", slug: "isuzu", name: "Isuzu", count: "1,743", origin: "JAPAN COMMERCIAL & 4X4" },
  { id: "Lexus", slug: "lexus", name: "Lexus", count: "3,372", origin: "GLOBAL READY EXPORT STOCK" },
  { id: "Mercedes", slug: "mercedes", name: "Mercedes", count: "9,820", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Audi", slug: "audi", name: "Audi", count: "4,439", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Volvo", slug: "volvo", name: "Volvo", count: "2,636", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Land Rover", slug: "land-rover", name: "Land Rover", count: "4,384", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Ford", slug: "ford", name: "Ford", count: "4,151", origin: "GLOBAL EXPORT STOCK" },
  { id: "Peugeot", slug: "peugeot", name: "Peugeot", count: "1,263", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Jeep", slug: "jeep", name: "Jeep", count: "400", origin: "GLOBAL READY EXPORT STOCK" },
  { id: "Citroen", slug: "citroen", name: "Citroen", count: "674", origin: "RHD JAPAN IMPORT SPEC" },
  { id: "Jaguar", slug: "jaguar", name: "Jaguar", count: "585", origin: "RHD GLOBAL EXPORT STOCK" },
  { id: "Hyundai", slug: "hyundai", name: "Hyundai", count: "READY STOCK", origin: "GLOBAL EXPORT STOCK" },
  { id: "Kia", slug: "kia", name: "Kia", count: "READY STOCK", origin: "GLOBAL EXPORT STOCK" }
];

export const VEHICLES: Vehicle[] = [
  {
    id: "gtr-supra-a90",
    brand: "Toyota",
    category: "JDM SPORTS",
    year: 2021,
    title: "TOYOTA GR SUPRA RZ",
    chassis: "DB02 • A90",
    grade: "4.5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 18400,
    engine: "3.0L Inline-6 Turbo (B58)",
    transmission: "8-Speed Sport Auto",
    drive: "RWD",
    color: "Matte Storm Grey",
    auctionHouse: "TOKYO BAY YARD",
    lotNumber: "STK #NX48219",
    status: "IN YOKOHAMA YARD",
    fobUsd: 48500,
    image: "/images/hero-supra.jpg",
    description:
      "One-owner Tokyo specimen with factory Brembo brakes, adaptive variable suspension, and verified 18,400 km JEVIC odometer.",
    notes: [
      "Original factory paint across all panels (verified 105–118 µm)",
      "Complete Toyota Gazoo Racing Japan service book & 2 smart keys",
      "No accident history, zero underbody rust (Kanto region car)",
      "Immediate Ro-Ro vessel allocation from Daikoku Pier, Yokohama"
    ]
  },
  {
    id: "lc300-zx",
    brand: "Toyota",
    category: "SUV & 4X4",
    year: 2023,
    title: "LAND CRUISER 300 ZX",
    chassis: "FJA300W",
    grade: "5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 11200,
    engine: "3.3L V6 Twin-Turbo Diesel",
    transmission: "10-Speed Automatic",
    drive: "4WD Full-Time",
    color: "Precious White Pearl",
    auctionHouse: "YOKOHAMA YARD",
    lotNumber: "STK #NX10942",
    status: "READY FOR KARACHI",
    fobUsd: 78900,
    image: "/images/hero-landcruiser.jpg",
    description:
      "Showroom-grade 5A flagship ZX featuring Modellista aero, rear entertainment screens, cool box, and 360° terrain monitor.",
    notes: [
      "Grade 5A — virtually indistinguishable from brand new",
      "Factory Modellista bodykit & 20-inch ZX forged alloy wheels",
      "JEVIC & Export Certificate ready for immediate DHL dispatch",
      "Eligible for Karachi Port Qasim CIF shipping within 24 days"
    ]
  },
  {
    id: "lexus-lc500",
    brand: "Lexus",
    category: "LUXURY SEDANS",
    year: 2020,
    title: "LEXUS LC 500 S-PACKAGE",
    chassis: "URZ100",
    grade: "4.5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 22900,
    engine: "5.0L Naturally Aspirated V8",
    transmission: "10-Speed Direct-Shift",
    drive: "RWD",
    color: "Graphite Black Glass",
    auctionHouse: "KOBE YARD",
    lotNumber: "STK #NX66310",
    status: "IN KOBE YARD",
    fobUsd: 59400,
    image: "/images/car-lexus.jpg",
    description:
      "Naturally aspirated 471 hp 2UR-GSE V8 grand tourer with carbon fiber roof, active rear spoiler, and Mark Levinson reference audio.",
    notes: [
      "Carbon fiber roof panel & Torsen limited-slip differential",
      "Full Lexus Kobe dealership maintenance stamps",
      "Alcantara headliner & semi-aniline leather sport seats",
      "Zero repair marks (full JEVIC & paint-depth report attached)"
    ]
  },
  {
    id: "civic-typer-fl5",
    brand: "Honda",
    category: "JDM SPORTS",
    year: 2023,
    title: "HONDA CIVIC TYPE R",
    chassis: "FL5",
    grade: "5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 6800,
    engine: "2.0L VTEC Turbo (K20C1)",
    transmission: "6-Speed Manual",
    drive: "FWD",
    color: "Championship White",
    auctionHouse: "NAGOYA YARD",
    lotNumber: "STK #NX33104",
    status: "IN TRANSIT TO YARD",
    fobUsd: 44800,
    image: "/images/car-typer.jpg",
    description:
      "Ultra-low-mileage Championship White FL5 with Honda LogR telemetry, Brembo red calipers, and unmodified factory exhaust.",
    notes: [
      "Only 6,800 km — Grade 5A showroom condition",
      "Original red Alcantara Type R bucket seats spotless",
      "19-inch matte black forged wheels with Michelin Pilot Sport 4S",
      "Both master keys and Honda Access floor mats included"
    ]
  },
  {
    id: "nissan-gtr-r35",
    brand: "Nissan",
    category: "JDM SPORTS",
    year: 2019,
    title: "NISSAN GT-R TRACK EDITION",
    chassis: "R35 • VR38",
    grade: "4.5",
    exteriorGrade: "A",
    interiorGrade: "B",
    mileageKm: 26500,
    engine: "3.8L Twin-Turbo V6 Hand-Built",
    transmission: "6-Speed Dual-Clutch",
    drive: "ATTESA E-TS AWD",
    color: "Gun Metallic / Carbon",
    auctionHouse: "YOKOHAMA YARD",
    lotNumber: "STK #NX81205",
    status: "IN YOKOHAMA YARD",
    fobUsd: 86000,
    image: "/images/editorial-cockpit.jpg",
    description:
      "Takumi hand-assembled VR38DETT with Nismo-tuned Bilstein DampTronic suspension and carbon-backed Recaro seating.",
    notes: [
      "Nissan High Performance Center Tokyo inspection stamped",
      "Dry carbon rear wing & titanium exhaust system",
      "Transmission & differential fluids serviced at 24,000 km",
      "Available for live video call cold-start from Yokohama"
    ]
  },
  {
    id: "crown-rs-advance",
    brand: "Toyota",
    category: "LUXURY SEDANS",
    year: 2021,
    title: "TOYOTA CROWN RS ADVANCE",
    chassis: "AZSH20",
    grade: "4.5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 31400,
    engine: "2.5L Dynamic Force Hybrid",
    transmission: "e-CVT",
    drive: "RWD",
    color: "Obsidian Black",
    auctionHouse: "KANTO YARD",
    lotNumber: "STK #NX20784",
    status: "KARACHI READY SPEC",
    fobUsd: 26900,
    image: "/images/car-crown.jpg",
    description:
      "Executive Japanese domestic sedan delivering 24 km/L hybrid efficiency, triple-beam LED optics, and 2026 Pakistan import eligibility.",
    notes: [
      "Clean 2.5L hybrid powertrain eligible for Pakistan import schemes",
      "Digital rearview mirror, HUD, and Toyota Safety Sense 2.0",
      "Inspection Grade 4.5 A — zero repainted panels",
      "High-res underbody & hybrid battery health scan attached"
    ]
  }
];

export const SERVICES: ServiceFeature[] = [
  {
    id: "srv-auction",
    title: "GLOBAL READY STOCK YARDS",
    subtitle: "YOKOHAMA • KOBE • OSAKA • INCHEON",
    description:
      "Immediate direct purchase from our verified 240,000+ global dealer stock inventory with published FOB pricing and instant stock reservation.",
    iconName: "Gavel"
  },
  {
    id: "srv-jevic",
    title: "180-POINT JEVIC AUDIT",
    subtitle: "ODOMETER & PAINT CHECK",
    description:
      "Digital paint-micron verification, chassis corrosion scan, and certified JEVIC odometer integrity before export.",
    iconName: "ShieldCheck"
  },
  {
    id: "srv-video",
    title: "HD YARD WALKAROUND",
    subtitle: "DAIKOKU PIER YOKOHAMA",
    description:
      "Live WhatsApp cold-start, engine bay acoustics, and 4K exterior/underbody inspection videos from our Yokohama bay.",
    iconName: "Video"
  },
  {
    id: "srv-shipping",
    title: "RO-RO & CONTAINER",
    subtitle: "INSURED MARINE FREIGHT",
    description:
      "Weekly vessel sailings from Yokohama, Nagoya, and Kobe to Karachi Port Qasim, Dubai Jebel Ali, UK, and Mombasa.",
    iconName: "Ship"
  },
  {
    id: "srv-docs",
    title: "CUSTOMS & CLEARANCE",
    subtitle: "EXPORT CERT & BL",
    description:
      "Priority DHL dispatch of Japanese Export Certificate, Bill of Lading, and dedicated Pakistan port clearing guidance.",
    iconName: "FileCheck"
  },
  {
    id: "srv-telemetry",
    title: "HYBRID & ECU SCAN",
    subtitle: "BATTERY & DIAGNOSTICS",
    description:
      "Full OBD-II hybrid battery cell voltage health report and gearbox diagnostics included on every hybrid and JDM flagship.",
    iconName: "Gauge"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan-concierge",
    name: "DIRECT STOCK PURCHASE",
    badge: "SINGLE VEHICLE",
    feeUsd: 650,
    cadence: "FLAT EXPORT HANDLING FEE",
    description: "Ideal for individual buyers reserving one personal vehicle directly from our Japan, Korea, or Singapore ready stock yards.",
    features: [
      "Direct FOB stock reservation & Proforma Invoice",
      "Full 180-point yard inspection & condition report",
      "100% transparent dealer invoice with zero middlemen",
      "Yokohama yard staging & JEVIC odometer cert",
      "Ro-Ro vessel booking & DHL export docs"
    ]
  },
  {
    id: "plan-turnkey",
    name: "TURNKEY PORT QASIM CIF",
    badge: "MOST POPULAR",
    feeUsd: 1850,
    cadence: "ALL-IN FREIGHT + EXPORT",
    highlighted: true,
    description: "Complete Yokohama-to-Karachi door-to-port package with marine insurance, radiation check, and clearing liaison.",
    features: [
      "Everything in Direct Stock Purchase",
      "Full marine transit insurance (110% CIF value)",
      "4K cold-start & underbody lift video report",
      "Karachi / Port Qasim customs duty briefing",
      "Dedicated clearing agent handoff at arrival"
    ]
  },
  {
    id: "plan-dealer",
    name: "SHOWROOM DEALER FLEET",
    badge: "3+ UNITS / MONTH",
    feeUsd: 450,
    cadence: "PER UNIT VOLUME RATE",
    description: "Built for automotive showrooms in Karachi, Lahore, Islamabad, and Dubai sourcing continuous monthly inventory.",
    features: [
      "Dedicated bilingual Yokohama buyer desk",
      "Priority container or multi-unit Ro-Ro slots",
      "Credit-line flexibility on verified dealer accounts",
      "Wholesale spare parts sourcing from Tokyo",
      "Custom pre-arrival showroom photography"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Zain-ul-Abideen",
    role: "Private Importer",
    city: "Karachi, Pakistan",
    vehicle: "2021 Toyota Crown RS (Grade 4.5A)",
    quote:
      "Nexora Motors sent me the exact USS Tokyo sheet, live video from Yokohama, and my Crown cleared Port Qasim without a single hidden rupee.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Faisal Mahmood",
    role: "Managing Director, Prestige Motors",
    city: "Lahore, Pakistan",
    vehicle: "2023 Land Cruiser 300 ZX (Grade 5A)",
    quote:
      "We import 6–8 units monthly. Their paint-depth verification and strict zero-rollback standard saved us from bad lots multiple times.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Tariq Al-Mansoor",
    role: "Collector",
    city: "Dubai, UAE",
    vehicle: "2019 Nissan GT-R Track Edition",
    quote:
      "Finding an unmodified R35 with real Takumi history in Japan is tough. Nexora handled inspection, export de-registration, and Jebel Ali shipping effortlessly.",
    rating: 5
  },
  {
    id: "test-4",
    name: "Bilal Qureshi",
    role: "Showroom Partner, Capital Wheels",
    city: "Islamabad, Pakistan",
    vehicle: "2022 Honda Civic Type R FL5 (Grade 5A)",
    quote:
      "Transparent CIF breakdown, original HAA Kobe sheet translation within 30 minutes, and live Daikoku Pier loading photos before the vessel sailed.",
    rating: 5
  },
  {
    id: "test-5",
    name: "Oliver Bennett",
    role: "JDM Specialist Dealer",
    city: "Southampton, UK",
    vehicle: "2020 Toyota GR Supra RZ (Grade 4.5A)",
    quote:
      "Every underbody photograph and JEVIC inspection report matched UK compliance requirements on arrival. Best Yokohama export desk we have worked with.",
    rating: 5
  },
  {
    id: "test-6",
    name: "Salim Mwangi",
    role: "Fleet Buyer",
    city: "Mombasa, Kenya",
    vehicle: "2021 Lexus RX 450h F-Sport (Grade 5A)",
    quote:
      "Smooth BL courier via DHL and accurate ETAs. Buying ready stock with zero broker markups made a massive difference to our landed cost.",
    rating: 5
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do I verify that the vehicle inspection grade and mileage are 100% genuine?",
    answer:
      "Every stock unit includes its unique Stock ID, verified inspector condition report, and a JEVIC odometer verification certificate. Our yard engineers also shoot live walkaround videos prior to shipping."
  },
  {
    id: "faq-2",
    question: "Which cars can be imported from Japan to Pakistan right now?",
    answer:
      "Under Pakistan's import policy (Personal Baggage, Gift Scheme, and Transfer of Residence), passenger cars up to 3 years old and SUVs/4x4s up to 5 years old are eligible. Our desk verifies chassis manufacture month/year before your reservation."
  },
  {
    id: "faq-3",
    question: "How long does shipping take from Yokohama to Karachi Port Qasim?",
    answer:
      "Once your stock order is confirmed and settled, yard inspection and export de-registration take 5–7 days. Weekly Ro-Ro vessels from Yokohama or Nagoya reach Karachi / Port Qasim in approximately 22 to 26 days."
  },
  {
    id: "faq-4",
    question: "Can I reserve a specific brand or trim not currently listed in yard stock?",
    answer:
      "Yes! Use the Browse by Make section or Custom Order form to request any of our 24 supported marques—from Toyota, Honda, Nissan, and Suzuki to Japan-spec BMW, Mercedes, Jaguar, and Land Rover."
  },
  {
    id: "faq-5",
    question: "How does payment work for direct stock export purchases?",
    answer:
      "Payments are settled transparently via Telegraphic Transfer (TT) directly to Nexora Motors Japan Co., Ltd. against an official Proforma Invoice in JPY, USD, or PKR—no hidden broker markups."
  }
];

export const DEFAULT_DISPATCHES: NewsDispatchItem[] = [
  {
    id: "supra-rz-final-allocation",
    tag: "STOCK DISPATCH • TOKYO",
    date: "DEC 2026",
    headline: "NEXORA DB02 RZ:\nFINAL 6-SPEED JDM\nSTOCK ALLOCATION",
    summary:
      "Ready-to-ship Grade 5A DB02 GR Supra RZ manual chassis staged at our Tokyo Bay facility. Zero accident panels with full Toyota Gazoo Racing service stamps verified in Yokohama.",
    plateKicker: "Nexora",
    platePrimary: "DB02",
    plateAccent: "RZ",
    image: "/images/hero-supra.jpg",
    fullText: [
      "Our Yokohama yard specialists completed physical multi-point checks on three unmodified Grade 5A DB02 GR Supra RZ stock units ready for immediate export.",
      "Every stock chassis includes verified inspection certificates, paint-depth micrometer logs across all panels, and priority Ro-Ro vessel loading at Daikoku Pier.",
      "Direct CIF clearance and bill-of-lading courier dispatch are coordinated for Port Qasim (Karachi), Jebel Ali, Southampton, and Mombasa."
    ],
    inquiryModel: "2023 Toyota GR Supra RZ (DB02 Manual)"
  },
  {
    id: "lc300-zx-yokohama-yard",
    tag: "FLAGSHIP 4X4 • YOKOHAMA",
    date: "NOV 2026",
    headline: "LAND CRUISER 300:\nGRADE 5A MODELLISTA\nBATCH READY TO SHIP",
    summary:
      "Seven Precious White Pearl ZX diesels cleared pre-export radiation & JEVIC odometer inspection this morning at our Daikoku-futo staging facility.",
    plateKicker: "Nexora",
    platePrimary: "LC300",
    plateAccent: "ZX",
    image: "/images/hero-landcruiser.jpg",
    fullText: [
      "Demand for untouched Grade 5A Land Cruiser 300 ZX Modellista units continues to accelerate across Pakistan, UAE, and East Africa.",
      "All seven units in our Yokohama staging yard carry under 15,000 verified kilometers, factory cool boxes, rear entertainment packages, and complete smart key sets.",
      "Buyers can reserve a unit outright at published FOB USD rates or schedule a live WhatsApp walkaround inspection from Yokohama port."
    ],
    inquiryModel: "2023 Toyota Land Cruiser 300 ZX Modellista"
  },
  {
    id: "lexus-lc500-kobe",
    tag: "V8 GRAND TOURER • KOBE YARD",
    date: "NOV 2026",
    headline: "LEXUS LC 500 GT:\nLAST NATURALLY\nASPIRATED V8 UNITS",
    summary:
      "Collector-grade S-Package LC 500 stock units featuring factory carbon roof panels and Mark Levinson acoustics, inspected and ready at our Kobe export bay.",
    plateKicker: "Nexora",
    platePrimary: "LC500",
    plateAccent: "V8",
    image: "/images/car-lexus.jpg",
    fullText: [
      "Featuring Yamaha-tuned 5.0-liter 2UR-GSE V8 powertrains, clean Grade 4.5+ Lexus LC 500 coupes are becoming scarce across Japan export stock.",
      "Nexora engineers conduct cold-start acoustic checks, active spoiler actuators, and carbonweave roof inspections before locking any customer stock reservation.",
      "Original Japanese dealership service booklets and export deregistration certificates travel directly via tracked DHL Express."
    ],
    inquiryModel: "2020 Lexus LC 500 S-Package"
  },
  {
    id: "yokohama-direct-roro",
    tag: "PORT LOGISTICS • DAIKOKU",
    date: "OCT 2026",
    headline: "DAIKOKU PIER EXPRESS:\n22-DAY RO-RO SAILING\nSCHEDULE EXPANDED",
    summary:
      "Additional bi-weekly dedicated car carrier sailings locked from Yokohama Daikoku Pier to Karachi Port Qasim and Dubai Jebel Ali with full marine insurance.",
    plateKicker: "Nexora",
    platePrimary: "PORT",
    plateAccent: "042W",
    image: "/images/editorial-auction.jpg",
    fullText: [
      "Through direct carrier slot allocations at Daikoku Pier, Nexora Motors reduces port dwell time to under 96 hours after Japanese customs clearance.",
      "Every shipment includes real-time milestone updates synced directly inside your verified Nexora Buyer Profile dashboard from stock reservation to destination arrival.",
      "Flat transparent freight rates eliminate hidden port storage or intermediary clearing markups."
    ],
    inquiryModel: "Custom Ready Stock & Ro-Ro Slot Booking"
  }
];

export const DEFAULT_GREATEST_HITS: GreatestHitItem[] = [
  {
    id: "gh-gtr",
    brand: "Nissan",
    title: "NISSAN GT-R TRACK EDITION",
    subtitle: "GRADE 4.5 • R35 • VR38 • $86,000 FOB",
    image: "/images/editorial-cockpit.jpg",
    vehicleId: "nissan-gtr-r35"
  },
  {
    id: "gh-supra",
    brand: "Toyota",
    title: "TOYOTA GR SUPRA RZ",
    subtitle: "GRADE 4.5 • DB02 • $48,500 FOB",
    image: "/images/hero-supra.jpg",
    vehicleId: "supra-rz"
  },
  {
    id: "gh-lc300",
    brand: "Toyota",
    title: "LAND CRUISER 300 ZX",
    subtitle: "GRADE 5A • FJA300W • $78,900 FOB",
    image: "/images/hero-landcruiser.jpg",
    vehicleId: "lc300-zx"
  },
  {
    id: "gh-lexus",
    brand: "Lexus",
    title: "LEXUS LC 500 S-PACKAGE",
    subtitle: "GRADE 4.5 • URZ100 • $59,400 FOB",
    image: "/images/car-lexus.jpg",
    vehicleId: "lexus-lc500"
  },
  {
    id: "gh-typer",
    brand: "Honda",
    title: "HONDA CIVIC TYPE R FL5",
    subtitle: "GRADE 5A • FL5 • $44,800 FOB",
    image: "/images/car-typer.jpg",
    vehicleId: "civic-typer-fl5"
  },
  {
    id: "gh-crown",
    brand: "Toyota",
    title: "TOYOTA CROWN RS ADVANCE",
    subtitle: "GRADE 4.5 • AZSH20 • HYBRID SPEC",
    image: "/images/car-crown.jpg",
    vehicleId: "crown-rs"
  },
  {
    id: "gh-yard",
    brand: "Yokohama",
    title: "YOKOHAMA DAIKOKU STAGING",
    subtitle: "GRADE 4.5 & 5A • PRE-EXPORT INSPECTION",
    image: "/images/editorial-auction.jpg"
  }
];
