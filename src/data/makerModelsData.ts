import type { Vehicle } from "@/types";

export interface MakerModelEntry {
  name: string;
  lotsCount: string;
  bodyType: "JDM SPORTS" | "LUXURY SEDANS" | "SUV & 4X4";
  chassisPrefix: string;
  engineSample: string;
  transmissionSample: string;
  driveSample: string;
  baseFobUsd: number;
  image: string;
}

const IMAGE_BY_TYPE: Record<MakerModelEntry["bodyType"], string[]> = {
  "JDM SPORTS": ["/images/hero-supra.jpg", "/images/car-typer.jpg", "/images/editorial-cockpit.jpg"],
  "LUXURY SEDANS": ["/images/car-crown.jpg", "/images/car-lexus.jpg", "/images/editorial-auction.jpg"],
  "SUV & 4X4": ["/images/hero-landcruiser.jpg", "/images/editorial-auction.jpg", "/images/car-crown.jpg"]
};

export const MAKER_MODELS: Record<string, MakerModelEntry[]> = {
  Toyota: [
    { name: "4RUNNER", lotsCount: "18", bodyType: "SUV & 4X4", chassisPrefix: "GRN285", engineSample: "4.0L V6 DOHC", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 29400, image: "/images/hero-landcruiser.jpg" },
    { name: "86", lotsCount: "1,115", bodyType: "JDM SPORTS", chassisPrefix: "ZN6", engineSample: "2.0L Boxer FA20", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 16800, image: "/images/hero-supra.jpg" },
    { name: "ALPHARD", lotsCount: "3,879", bodyType: "LUXURY SEDANS", chassisPrefix: "AGH30W", engineSample: "2.5L 2AR-FE Executive", transmissionSample: "CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 31200, image: "/images/car-crown.jpg" },
    { name: "ALPHARD HYBRID", lotsCount: "1,657", bodyType: "LUXURY SEDANS", chassisPrefix: "AYH30W", engineSample: "2.5L E-Four Hybrid", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 34500, image: "/images/car-crown.jpg" },
    { name: "AQUA", lotsCount: "3,910", bodyType: "LUXURY SEDANS", chassisPrefix: "NHP10", engineSample: "1.5L THS-II Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 7800, image: "/images/car-crown.jpg" },
    { name: "C-HR", lotsCount: "913", bodyType: "SUV & 4X4", chassisPrefix: "ZYX10", engineSample: "1.8L Hybrid Dual VVT-i", transmissionSample: "e-CVT", driveSample: "FWD / AWD", baseFobUsd: 14200, image: "/images/hero-landcruiser.jpg" },
    { name: "CAMRY", lotsCount: "752", bodyType: "LUXURY SEDANS", chassisPrefix: "AXVH70", engineSample: "2.5L Dynamic Force Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 19600, image: "/images/car-crown.jpg" },
    { name: "CELICA", lotsCount: "138", bodyType: "JDM SPORTS", chassisPrefix: "ZZT231", engineSample: "1.8L VVTL-i 2ZZ-GE", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 12400, image: "/images/car-typer.jpg" },
    { name: "CHASER", lotsCount: "125", bodyType: "JDM SPORTS", chassisPrefix: "JZX100", engineSample: "2.5L 1JZ-GTE VVT-i Turbo", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 24900, image: "/images/hero-supra.jpg" },
    { name: "COROLLA", lotsCount: "381", bodyType: "LUXURY SEDANS", chassisPrefix: "ZWE211", engineSample: "1.8L Hybrid THS-II", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 12900, image: "/images/car-crown.jpg" },
    { name: "COROLLA CROSS", lotsCount: "394", bodyType: "SUV & 4X4", chassisPrefix: "ZVG11", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 19800, image: "/images/hero-landcruiser.jpg" },
    { name: "COROLLA FIELDER", lotsCount: "525", bodyType: "LUXURY SEDANS", chassisPrefix: "NKE165G", engineSample: "1.5L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 8900, image: "/images/car-crown.jpg" },
    { name: "CROWN", lotsCount: "1,290", bodyType: "LUXURY SEDANS", chassisPrefix: "AZSH20", engineSample: "2.5L Dynamic Force Hybrid", transmissionSample: "e-CVT", driveSample: "RWD", baseFobUsd: 26900, image: "/images/car-crown.jpg" },
    { name: "CROWN CROSSOVER", lotsCount: "436", bodyType: "LUXURY SEDANS", chassisPrefix: "TZSH35", engineSample: "2.4L Dual Boost Hybrid", transmissionSample: "Direct-Shift 6AT", driveSample: "E-Four Advanced", baseFobUsd: 38200, image: "/images/car-crown.jpg" },
    { name: "CROWN HYBRID", lotsCount: "1,639", bodyType: "LUXURY SEDANS", chassisPrefix: "AWS210", engineSample: "2.5L Atkinson Hybrid", transmissionSample: "e-CVT", driveSample: "RWD", baseFobUsd: 16400, image: "/images/car-crown.jpg" },
    { name: "FJ CRUISER", lotsCount: "388", bodyType: "SUV & 4X4", chassisPrefix: "GSJ15W", engineSample: "4.0L V6 Dual VVT-i", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 25600, image: "/images/hero-landcruiser.jpg" },
    { name: "FORTUNER", lotsCount: "2,107", bodyType: "SUV & 4X4", chassisPrefix: "GUN156", engineSample: "2.8L D-4D Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 31500, image: "/images/hero-landcruiser.jpg" },
    { name: "GR 86", lotsCount: "23", bodyType: "JDM SPORTS", chassisPrefix: "ZN8", engineSample: "2.4L Boxer FA24", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 26400, image: "/images/hero-supra.jpg" },
    { name: "GR YARIS", lotsCount: "30", bodyType: "JDM SPORTS", chassisPrefix: "GXPA16", engineSample: "1.6L G16E-GTS Turbo", transmissionSample: "6-Speed iMT", driveSample: "GR-FOUR AWD", baseFobUsd: 31800, image: "/images/car-typer.jpg" },
    { name: "HARRIER", lotsCount: "2,156", bodyType: "SUV & 4X4", chassisPrefix: "MXUA80", engineSample: "2.0L Dynamic Force", transmissionSample: "Direct-Shift CVT", driveSample: "2WD / AWD", baseFobUsd: 24700, image: "/images/hero-landcruiser.jpg" },
    { name: "HARRIER HYBRID", lotsCount: "1,153", bodyType: "SUV & 4X4", chassisPrefix: "AXUH80", engineSample: "2.5L Hybrid E-Four", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 28900, image: "/images/hero-landcruiser.jpg" },
    { name: "HIACE VAN", lotsCount: "4,019", bodyType: "SUV & 4X4", chassisPrefix: "GDH201V", engineSample: "2.8L Clean Diesel", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 19200, image: "/images/editorial-auction.jpg" },
    { name: "HILUX REVO", lotsCount: "2,910", bodyType: "SUV & 4X4", chassisPrefix: "GUN125", engineSample: "2.4L / 2.8L Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 29800, image: "/images/hero-landcruiser.jpg" },
    { name: "HILUX SURF", lotsCount: "209", bodyType: "SUV & 4X4", chassisPrefix: "TRN215W", engineSample: "2.7L 2TR-FE", transmissionSample: "4-Speed Auto", driveSample: "4WD", baseFobUsd: 16200, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER", lotsCount: "1,275", bodyType: "SUV & 4X4", chassisPrefix: "FJA300W", engineSample: "3.3L V6 Twin-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD Full-Time", baseFobUsd: 78900, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER 250", lotsCount: "720", bodyType: "SUV & 4X4", chassisPrefix: "GDJ250W", engineSample: "2.8L 1GD-FTV Diesel", transmissionSample: "8-Speed Auto", driveSample: "4WD", baseFobUsd: 56400, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER 70", lotsCount: "390", bodyType: "SUV & 4X4", chassisPrefix: "GDJ76W", engineSample: "2.8L Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 49200, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER PRADO", lotsCount: "1,837", bodyType: "SUV & 4X4", chassisPrefix: "GDJ150W", engineSample: "2.8L TZ-G Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 38400, image: "/images/hero-landcruiser.jpg" },
    { name: "MARK X", lotsCount: "709", bodyType: "LUXURY SEDANS", chassisPrefix: "GRX130", engineSample: "2.5L V6 4GR-FSE", transmissionSample: "6-Speed Super ECT", driveSample: "RWD", baseFobUsd: 11800, image: "/images/car-crown.jpg" },
    { name: "NOAH", lotsCount: "2,766", bodyType: "LUXURY SEDANS", chassisPrefix: "ZWR90W", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 21400, image: "/images/car-crown.jpg" },
    { name: "PASSO", lotsCount: "1,084", bodyType: "LUXURY SEDANS", chassisPrefix: "M700A", engineSample: "1.0L 1KR-FE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6900, image: "/images/car-crown.jpg" },
    { name: "PRIUS", lotsCount: "5,061", bodyType: "LUXURY SEDANS", chassisPrefix: "ZVW51", engineSample: "1.8L Hybrid Synergy", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 14900, image: "/images/car-crown.jpg" },
    { name: "RAIZE", lotsCount: "2,414", bodyType: "SUV & 4X4", chassisPrefix: "A200A", engineSample: "1.0L Turbo / 1.2L e-SMART", transmissionSample: "D-CVT", driveSample: "2WD / 4WD", baseFobUsd: 13800, image: "/images/hero-landcruiser.jpg" },
    { name: "RAV4", lotsCount: "2,192", bodyType: "SUV & 4X4", chassisPrefix: "MXAA54", engineSample: "2.0L Adventure AWD", transmissionSample: "Direct-Shift CVT", driveSample: "AWD", baseFobUsd: 24900, image: "/images/hero-landcruiser.jpg" },
    { name: "ROOMY", lotsCount: "2,591", bodyType: "LUXURY SEDANS", chassisPrefix: "M900A", engineSample: "1.0L Custom G Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9600, image: "/images/car-crown.jpg" },
    { name: "SIENTA", lotsCount: "4,000", bodyType: "LUXURY SEDANS", chassisPrefix: "MXPL10G", engineSample: "1.5L Hybrid 7-Seater", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 16200, image: "/images/car-crown.jpg" },
    { name: "SUPRA", lotsCount: "167", bodyType: "JDM SPORTS", chassisPrefix: "DB02 • A90", engineSample: "3.0L Inline-6 Turbo (B58)", transmissionSample: "8-Speed Auto / 6MT", driveSample: "RWD", baseFobUsd: 48500, image: "/images/hero-supra.jpg" },
    { name: "VELLFIRE", lotsCount: "2,114", bodyType: "LUXURY SEDANS", chassisPrefix: "AGH30W", engineSample: "2.5L ZG Edition", transmissionSample: "Super CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 30400, image: "/images/car-crown.jpg" },
    { name: "VITZ", lotsCount: "843", bodyType: "LUXURY SEDANS", chassisPrefix: "NSP130", engineSample: "1.3L Jewela / RS", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7400, image: "/images/car-crown.jpg" },
    { name: "VOXY", lotsCount: "4,486", bodyType: "LUXURY SEDANS", chassisPrefix: "ZRR80W", engineSample: "2.0L ZS Kirameki", transmissionSample: "Super CVT-i", driveSample: "FWD", baseFobUsd: 18500, image: "/images/car-crown.jpg" },
    { name: "YARIS", lotsCount: "1,519", bodyType: "LUXURY SEDANS", chassisPrefix: "MXPH10", engineSample: "1.5L Hybrid Z", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 13200, image: "/images/car-crown.jpg" },
    { name: "YARIS CROSS", lotsCount: "1,926", bodyType: "SUV & 4X4", chassisPrefix: "MXPJ10", engineSample: "1.5L Hybrid Z-Adventure", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 18400, image: "/images/hero-landcruiser.jpg" }
  ],
  Honda: [
    { name: "ACCORD", lotsCount: "412", bodyType: "LUXURY SEDANS", chassisPrefix: "CV3", engineSample: "2.0L e:HEV Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 21800, image: "/images/car-crown.jpg" },
    { name: "CIVIC", lotsCount: "984", bodyType: "JDM SPORTS", chassisPrefix: "FL1", engineSample: "1.5L VTEC Turbo", transmissionSample: "6MT / CVT", driveSample: "FWD", baseFobUsd: 19400, image: "/images/car-typer.jpg" },
    { name: "CIVIC TYPE R", lotsCount: "218", bodyType: "JDM SPORTS", chassisPrefix: "FL5", engineSample: "2.0L K20C1 VTEC Turbo", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 44800, image: "/images/car-typer.jpg" },
    { name: "FIT HYBRID", lotsCount: "3,410", bodyType: "LUXURY SEDANS", chassisPrefix: "GR3", engineSample: "1.5L e:HEV Home", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 11200, image: "/images/car-crown.jpg" },
    { name: "FREED", lotsCount: "2,240", bodyType: "LUXURY SEDANS", chassisPrefix: "GB7", engineSample: "1.5L i-DCD Hybrid", transmissionSample: "7-Speed DCT", driveSample: "FWD", baseFobUsd: 13500, image: "/images/car-crown.jpg" },
    { name: "NSX", lotsCount: "34", bodyType: "JDM SPORTS", chassisPrefix: "NC1", engineSample: "3.5L Twin-Turbo V6 Hybrid", transmissionSample: "9-Speed DCT", driveSample: "SH-AWD", baseFobUsd: 142000, image: "/images/hero-supra.jpg" },
    { name: "N-BOX CUSTOM", lotsCount: "5,120", bodyType: "LUXURY SEDANS", chassisPrefix: "JF3", engineSample: "660cc DOHC Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 8400, image: "/images/car-crown.jpg" },
    { name: "S660", lotsCount: "194", bodyType: "JDM SPORTS", chassisPrefix: "JW5", engineSample: "660cc Mid-Engine Turbo", transmissionSample: "6-Speed Manual", driveSample: "MR", baseFobUsd: 15900, image: "/images/car-typer.jpg" },
    { name: "STEPWGN SPADA", lotsCount: "1,740", bodyType: "LUXURY SEDANS", chassisPrefix: "RP8", engineSample: "2.0L e:HEV Spada", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 22600, image: "/images/car-crown.jpg" },
    { name: "VEZEL", lotsCount: "2,390", bodyType: "SUV & 4X4", chassisPrefix: "RV5", engineSample: "1.5L e:HEV Z-Play", transmissionSample: "e-CVT", driveSample: "FWD / AWD", baseFobUsd: 21500, image: "/images/hero-landcruiser.jpg" }
  ],
  Nissan: [
    { name: "370Z NISMO", lotsCount: "118", bodyType: "JDM SPORTS", chassisPrefix: "Z34", engineSample: "3.7L V6 VQ37VHR", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 29500, image: "/images/hero-supra.jpg" },
    { name: "DAYZ HIGHWAY STAR", lotsCount: "3,140", bodyType: "LUXURY SEDANS", chassisPrefix: "B44W", engineSample: "660cc Smart Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7900, image: "/images/car-crown.jpg" },
    { name: "ELGRAND", lotsCount: "760", bodyType: "LUXURY SEDANS", chassisPrefix: "PE52", engineSample: "3.5L VQ35DE Highway Star", transmissionSample: "Xtronic CVT", driveSample: "2WD / 4WD", baseFobUsd: 17400, image: "/images/car-crown.jpg" },
    { name: "FAIRLADY Z", lotsCount: "86", bodyType: "JDM SPORTS", chassisPrefix: "RZ34", engineSample: "3.0L Twin-Turbo VR30DDTT", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 42900, image: "/images/hero-supra.jpg" },
    { name: "GT-R R35", lotsCount: "94", bodyType: "JDM SPORTS", chassisPrefix: "R35", engineSample: "3.8L VR38DETT Twin-Turbo", transmissionSample: "6-Speed Dual-Clutch", driveSample: "ATTESA AWD", baseFobUsd: 86000, image: "/images/editorial-cockpit.jpg" },
    { name: "NOTE AURA NISMO", lotsCount: "2,850", bodyType: "LUXURY SEDANS", chassisPrefix: "FE13", engineSample: "1.2L e-POWER Hybrid", transmissionSample: "Single-Speed EV", driveSample: "FWD / AWD", baseFobUsd: 16200, image: "/images/car-typer.jpg" },
    { name: "PATROL / SAFARI", lotsCount: "290", bodyType: "SUV & 4X4", chassisPrefix: "Y61 / Y62", engineSample: "5.6L V8 / 4.8L TB48", transmissionSample: "7-Speed Auto", driveSample: "4WD", baseFobUsd: 38900, image: "/images/hero-landcruiser.jpg" },
    { name: "SERENA e-POWER", lotsCount: "2,980", bodyType: "LUXURY SEDANS", chassisPrefix: "HC27", engineSample: "1.2L e-POWER Highway Star", transmissionSample: "Electric Drive", driveSample: "FWD", baseFobUsd: 18800, image: "/images/car-crown.jpg" },
    { name: "SKYLINE 400R", lotsCount: "412", bodyType: "LUXURY SEDANS", chassisPrefix: "RV37", engineSample: "3.0L V6 Twin-Turbo", transmissionSample: "7-Speed Auto", driveSample: "RWD", baseFobUsd: 28400, image: "/images/car-lexus.jpg" },
    { name: "X-TRAIL", lotsCount: "2,110", bodyType: "SUV & 4X4", chassisPrefix: "SNT33", engineSample: "1.5L VC-Turbo e-POWER", transmissionSample: "e-4ORCE", driveSample: "AWD", baseFobUsd: 24500, image: "/images/hero-landcruiser.jpg" }
  ],
  Lexus: [
    { name: "CT 200h", lotsCount: "640", bodyType: "LUXURY SEDANS", chassisPrefix: "ZWA10", engineSample: "1.8L Hybrid F-Sport", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 13900, image: "/images/car-lexus.jpg" },
    { name: "IS 300h F SPORT", lotsCount: "520", bodyType: "LUXURY SEDANS", chassisPrefix: "AVE30", engineSample: "2.5L Hybrid F-Sport", transmissionSample: "e-CVT", driveSample: "RWD", baseFobUsd: 24800, image: "/images/car-lexus.jpg" },
    { name: "LC 500 S-PACKAGE", lotsCount: "78", bodyType: "JDM SPORTS", chassisPrefix: "URZ100", engineSample: "5.0L Naturally Aspirated V8", transmissionSample: "10-Speed Direct-Shift", driveSample: "RWD", baseFobUsd: 59400, image: "/images/car-lexus.jpg" },
    { name: "LS 500h EXECUTIVE", lotsCount: "295", bodyType: "LUXURY SEDANS", chassisPrefix: "GVF50", engineSample: "3.5L V6 Multi-Stage Hybrid", transmissionSample: "10-Speed Hybrid", driveSample: "RWD / AWD", baseFobUsd: 44200, image: "/images/car-crown.jpg" },
    { name: "LX 600 EXECUTIVE", lotsCount: "112", bodyType: "SUV & 4X4", chassisPrefix: "VJA310W", engineSample: "3.5L Twin-Turbo V6", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 96500, image: "/images/hero-landcruiser.jpg" },
    { name: "NX 350h F SPORT", lotsCount: "710", bodyType: "SUV & 4X4", chassisPrefix: "AAZH20", engineSample: "2.5L Hybrid", transmissionSample: "e-CVT", driveSample: "AWD", baseFobUsd: 38900, image: "/images/hero-landcruiser.jpg" },
    { name: "RC F CARBON", lotsCount: "64", bodyType: "JDM SPORTS", chassisPrefix: "USC10", engineSample: "5.0L 2UR-GSE V8", transmissionSample: "8-Speed SPDS", driveSample: "RWD", baseFobUsd: 42500, image: "/images/car-lexus.jpg" },
    { name: "RX 450h F SPORT", lotsCount: "890", bodyType: "SUV & 4X4", chassisPrefix: "GYL25W", engineSample: "3.5L V6 Hybrid", transmissionSample: "e-CVT", driveSample: "AWD", baseFobUsd: 34200, image: "/images/hero-landcruiser.jpg" }
  ],
  Suzuki: [
    { name: "ALTO WORKS", lotsCount: "840", bodyType: "JDM SPORTS", chassisPrefix: "HA36S", engineSample: "660cc R06A Turbo", transmissionSample: "5-Speed Manual", driveSample: "FWD / 4WD", baseFobUsd: 9800, image: "/images/car-typer.jpg" },
    { name: "EVERY WAGON", lotsCount: "2,910", bodyType: "SUV & 4X4", chassisPrefix: "DA17W", engineSample: "660cc PZ Turbo Special", transmissionSample: "4-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 9200, image: "/images/editorial-auction.jpg" },
    { name: "HUSTLER HYBRID", lotsCount: "3,120", bodyType: "SUV & 4X4", chassisPrefix: "MR92S", engineSample: "660cc Mild Hybrid", transmissionSample: "CVT", driveSample: "2WD / 4WD", baseFobUsd: 10400, image: "/images/hero-landcruiser.jpg" },
    { name: "JIMNY SIERRA", lotsCount: "1,650", bodyType: "SUV & 4X4", chassisPrefix: "JB74W", engineSample: "1.5L K15B 4x4", transmissionSample: "5MT / 4AT", driveSample: "Part-Time 4WD", baseFobUsd: 16900, image: "/images/hero-landcruiser.jpg" },
    { name: "SWIFT SPORT", lotsCount: "1,180", bodyType: "JDM SPORTS", chassisPrefix: "ZC33S", engineSample: "1.4L Boosterjet K14C", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 14600, image: "/images/car-typer.jpg" },
    { name: "WAGON R STINGRAY", lotsCount: "2,420", bodyType: "LUXURY SEDANS", chassisPrefix: "MH55S", engineSample: "660cc Hybrid T", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7800, image: "/images/car-crown.jpg" }
  ],
  Mazda: [
    { name: "CX-5 XD BLACK TONE", lotsCount: "1,840", bodyType: "SUV & 4X4", chassisPrefix: "KF2P", engineSample: "2.2L Skyactiv-D Turbo", transmissionSample: "6-Speed Skyactiv-Drive", driveSample: "AWD", baseFobUsd: 19400, image: "/images/hero-landcruiser.jpg" },
    { name: "CX-60 PHEV", lotsCount: "410", bodyType: "SUV & 4X4", chassisPrefix: "KH3R3P", engineSample: "3.3L e-Skyactiv D Inline-6", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 33200, image: "/images/hero-landcruiser.jpg" },
    { name: "MAZDA 3 FASTBACK", lotsCount: "1,120", bodyType: "LUXURY SEDANS", chassisPrefix: "BPFP", engineSample: "2.0L e-Skyactiv X", transmissionSample: "6MT / 6AT", driveSample: "FWD / AWD", baseFobUsd: 17500, image: "/images/car-lexus.jpg" },
    { name: "ROADSTER RF", lotsCount: "690", bodyType: "JDM SPORTS", chassisPrefix: "NDERC", engineSample: "2.0L Skyactiv-G", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 21200, image: "/images/hero-supra.jpg" },
    { name: "RX-7 SPIRIT R", lotsCount: "48", bodyType: "JDM SPORTS", chassisPrefix: "FD3S", engineSample: "1.3L 13B Twin-Rotor", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 58500, image: "/images/editorial-cockpit.jpg" }
  ],
  Mitsubishi: [
    { name: "DELICA D:5", lotsCount: "1,480", bodyType: "SUV & 4X4", chassisPrefix: "CV1W", engineSample: "2.2L Clean Diesel", transmissionSample: "8-Speed Sports Auto", driveSample: "AWC 4WD", baseFobUsd: 25400, image: "/images/hero-landcruiser.jpg" },
    { name: "LANCER EVO X", lotsCount: "92", bodyType: "JDM SPORTS", chassisPrefix: "CZ4A", engineSample: "2.0L 4B11T Turbo", transmissionSample: "5MT / 6-SST", driveSample: "S-AWC AWD", baseFobUsd: 31800, image: "/images/car-typer.jpg" },
    { name: "OUTLANDER PHEV", lotsCount: "1,640", bodyType: "SUV & 4X4", chassisPrefix: "GN0W", engineSample: "2.4L Twin-Motor PHEV", transmissionSample: "Direct Drive", driveSample: "S-AWC", baseFobUsd: 29600, image: "/images/hero-landcruiser.jpg" },
    { name: "PAJERO FINAL EDITION", lotsCount: "380", bodyType: "SUV & 4X4", chassisPrefix: "V98W", engineSample: "3.2L DI-D Diesel", transmissionSample: "5-Speed Auto", driveSample: "Super Select 4WD", baseFobUsd: 26800, image: "/images/hero-landcruiser.jpg" }
  ],
  Daihatsu: [
    { name: "COPEN GR SPORT", lotsCount: "540", bodyType: "JDM SPORTS", chassisPrefix: "LA400K", engineSample: "660cc KF-VET Turbo", transmissionSample: "5MT / CVT", driveSample: "FWD", baseFobUsd: 13800, image: "/images/hero-supra.jpg" },
    { name: "HIJET TRUCK JUMBO", lotsCount: "2,490", bodyType: "SUV & 4X4", chassisPrefix: "S510P", engineSample: "660cc EFI", transmissionSample: "5MT / CVT", driveSample: "4WD", baseFobUsd: 8200, image: "/images/editorial-auction.jpg" },
    { name: "MIRA E:S", lotsCount: "2,180", bodyType: "LUXURY SEDANS", chassisPrefix: "LA350S", engineSample: "660cc Smart Assist III", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6400, image: "/images/car-crown.jpg" },
    { name: "ROCKY e-SMART", lotsCount: "1,190", bodyType: "SUV & 4X4", chassisPrefix: "A202S", engineSample: "1.2L Series Hybrid", transmissionSample: "e-SMART", driveSample: "FWD", baseFobUsd: 14100, image: "/images/hero-landcruiser.jpg" },
    { name: "TANTO CUSTOM RS", lotsCount: "3,610", bodyType: "LUXURY SEDANS", chassisPrefix: "LA650S", engineSample: "660cc D-CVT Turbo", transmissionSample: "D-CVT", driveSample: "FWD", baseFobUsd: 10900, image: "/images/car-crown.jpg" }
  ],
  Subaru: [
    { name: "BRZ STI SPORT", lotsCount: "410", bodyType: "JDM SPORTS", chassisPrefix: "ZD8", engineSample: "2.4L Flat-4 Boxer", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 24500, image: "/images/hero-supra.jpg" },
    { name: "FORESTER STI SPORT", lotsCount: "1,890", bodyType: "SUV & 4X4", chassisPrefix: "SK5", engineSample: "1.8L Direct-Turbo Boxer", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 22900, image: "/images/hero-landcruiser.jpg" },
    { name: "LEVORG STI SPORT R", lotsCount: "1,140", bodyType: "JDM SPORTS", chassisPrefix: "VNH", engineSample: "2.4L FA24 Turbo", transmissionSample: "SPT Auto", driveSample: "AWD", baseFobUsd: 26700, image: "/images/car-typer.jpg" },
    { name: "WRX STI EJ20 FINAL", lotsCount: "260", bodyType: "JDM SPORTS", chassisPrefix: "VAB", engineSample: "2.0L EJ20 Twin-Scroll", transmissionSample: "6-Speed Manual", driveSample: "DCCD AWD", baseFobUsd: 35800, image: "/images/car-typer.jpg" }
  ],
  Hino: [
    { name: "DUTRO HYBRID 3-TON", lotsCount: "290", bodyType: "SUV & 4X4", chassisPrefix: "XKU605", engineSample: "4.0L N04C Hybrid Diesel", transmissionSample: "6-Speed AMT", driveSample: "2WD", baseFobUsd: 22400, image: "/images/editorial-auction.jpg" },
    { name: "RANGER CARGO", lotsCount: "184", bodyType: "SUV & 4X4", chassisPrefix: "FC2ABA", engineSample: "5.1L A05C Clean Diesel", transmissionSample: "6-Speed Manual", driveSample: "2WD", baseFobUsd: 31500, image: "/images/editorial-auction.jpg" },
    { name: "PROFIA HEAVY", lotsCount: "62", bodyType: "SUV & 4X4", chassisPrefix: "FW1EXG", engineSample: "8.9L A09C Turbo", transmissionSample: "12-Speed ProShift", driveSample: "6x4", baseFobUsd: 48200, image: "/images/editorial-auction.jpg" }
  ],
  Volkswagen: [
    { name: "GOLF R MK8 RHD-JP", lotsCount: "640", bodyType: "JDM SPORTS", chassisPrefix: "CDDNFF", engineSample: "2.0L TSI 320PS", transmissionSample: "7-Speed DSG", driveSample: "4MOTION AWD", baseFobUsd: 36400, image: "/images/car-typer.jpg" },
    { name: "POLO GTI", lotsCount: "890", bodyType: "JDM SPORTS", chassisPrefix: "AWCZP", engineSample: "2.0L TSI", transmissionSample: "6-Speed DSG", driveSample: "FWD", baseFobUsd: 16200, image: "/images/car-typer.jpg" },
    { name: "TIGUAN R-LINE 4MOTION", lotsCount: "720", bodyType: "SUV & 4X4", chassisPrefix: "5NCZE", engineSample: "2.0L TDI / TSI", transmissionSample: "7-Speed DSG", driveSample: "AWD", baseFobUsd: 21900, image: "/images/hero-landcruiser.jpg" }
  ],
  BMW: [
    { name: "320d M SPORT RHD-JP", lotsCount: "2,150", bodyType: "LUXURY SEDANS", chassisPrefix: "G20 • 5V20", engineSample: "2.0L TwinPower Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "RWD / xDrive", baseFobUsd: 25900, image: "/images/car-crown.jpg" },
    { name: "M3 COMPETITION RHD", lotsCount: "185", bodyType: "JDM SPORTS", chassisPrefix: "G80", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M Steptronic", driveSample: "M xDrive", baseFobUsd: 64500, image: "/images/hero-supra.jpg" },
    { name: "M4 COUPE RHD", lotsCount: "210", bodyType: "JDM SPORTS", chassisPrefix: "G82", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M", driveSample: "RWD", baseFobUsd: 61200, image: "/images/car-lexus.jpg" },
    { name: "X5 xDrive35d M SPORT", lotsCount: "1,120", bodyType: "SUV & 4X4", chassisPrefix: "G05", engineSample: "3.0L Straight-6 Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "xDrive AWD", baseFobUsd: 43800, image: "/images/hero-landcruiser.jpg" }
  ],
  Isuzu: [
    { name: "ELF FLATBED 2-TON", lotsCount: "980", bodyType: "SUV & 4X4", chassisPrefix: "NMR85AN", engineSample: "3.0L 4JJ1 Turbo Diesel", transmissionSample: "5MT / Smoother-Ex", driveSample: "2WD / 4WD", baseFobUsd: 19600, image: "/images/editorial-auction.jpg" },
    { name: "FORWARD CHILLER", lotsCount: "490", bodyType: "SUV & 4X4", chassisPrefix: "FRR90", engineSample: "5.2L 4HK1-TCS", transmissionSample: "6-Speed Manual", driveSample: "2WD", baseFobUsd: 28900, image: "/images/editorial-auction.jpg" },
    { name: "D-MAX UTILITY", lotsCount: "273", bodyType: "SUV & 4X4", chassisPrefix: "RG10", engineSample: "3.0L 4JJ3 Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 24200, image: "/images/hero-landcruiser.jpg" }
  ],
  Mercedes: [
    { name: "A45 S AMG 4MATIC+", lotsCount: "310", bodyType: "JDM SPORTS", chassisPrefix: "W177", engineSample: "2.0L M139 Hand-Built", transmissionSample: "8G-DCT", driveSample: "4MATIC+", baseFobUsd: 41200, image: "/images/car-typer.jpg" },
    { name: "C200 AMG LINE RHD-JP", lotsCount: "2,480", bodyType: "LUXURY SEDANS", chassisPrefix: "W206", engineSample: "1.5L ISG Mild Hybrid", transmissionSample: "9G-TRONIC", driveSample: "RWD", baseFobUsd: 33400, image: "/images/car-crown.jpg" },
    { name: "G63 AMG / G400d", lotsCount: "412", bodyType: "SUV & 4X4", chassisPrefix: "W463A", engineSample: "4.0L V8 Biturbo / 3.0L D", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 112000, image: "/images/hero-landcruiser.jpg" },
    { name: "S500 LONG AMG LINE", lotsCount: "640", bodyType: "LUXURY SEDANS", chassisPrefix: "W223", engineSample: "3.0L Inline-6 ISG", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 71500, image: "/images/car-lexus.jpg" }
  ],
  Audi: [
    { name: "A4 AVANT S LINE", lotsCount: "980", bodyType: "LUXURY SEDANS", chassisPrefix: "8WCVN", engineSample: "2.0L TFSI / TDI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 22900, image: "/images/car-crown.jpg" },
    { name: "Q7 55 TFSI S LINE", lotsCount: "620", bodyType: "SUV & 4X4", chassisPrefix: "4MCREA", engineSample: "3.0L V6 Turbo", transmissionSample: "8-Speed tiptronic", driveSample: "quattro", baseFobUsd: 39400, image: "/images/hero-landcruiser.jpg" },
    { name: "RS3 SPORTBACK", lotsCount: "194", bodyType: "JDM SPORTS", chassisPrefix: "GYDNWF", engineSample: "2.5L 5-Cylinder TFSI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 49800, image: "/images/car-typer.jpg" }
  ],
  Volvo: [
    { name: "XC40 RECHARGE / B4", lotsCount: "1,120", bodyType: "SUV & 4X4", chassisPrefix: "XB420TXCM", engineSample: "2.0L Mild Hybrid", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 24200, image: "/images/hero-landcruiser.jpg" },
    { name: "XC60 ULTRA B5", lotsCount: "890", bodyType: "SUV & 4X4", chassisPrefix: "UB420TXCM", engineSample: "2.0L B5 AWD", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 31800, image: "/images/hero-landcruiser.jpg" },
    { name: "V60 POLESTAR RHD", lotsCount: "626", bodyType: "LUXURY SEDANS", chassisPrefix: "ZB420P", engineSample: "2.0L T8 Plug-in Hybrid", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 28900, image: "/images/car-crown.jpg" }
  ],
  "Land Rover": [
    { name: "DEFENDER 110 X-DYNAMIC", lotsCount: "1,380", bodyType: "SUV & 4X4", chassisPrefix: "LE72XAB", engineSample: "3.0L Ingenium Diesel D300", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 59800, image: "/images/hero-landcruiser.jpg" },
    { name: "RANGE ROVER VOGUE", lotsCount: "940", bodyType: "SUV & 4X4", chassisPrefix: "LG3SB", engineSample: "3.0L MHEV / 4.4L V8", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 78500, image: "/images/hero-landcruiser.jpg" },
    { name: "RANGE ROVER EVOQUE", lotsCount: "1,290", bodyType: "SUV & 4X4", chassisPrefix: "LZ2XA", engineSample: "2.0L Ingenium", transmissionSample: "9-Speed Auto", driveSample: "AWD", baseFobUsd: 27400, image: "/images/hero-landcruiser.jpg" }
  ],
  Ford: [
    { name: "EXPLORER TITANIUM", lotsCount: "1,120", bodyType: "SUV & 4X4", chassisPrefix: "1FM5K8", engineSample: "2.3L EcoBoost", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 23400, image: "/images/hero-landcruiser.jpg" },
    { name: "MUSTANG GT V8", lotsCount: "680", bodyType: "JDM SPORTS", chassisPrefix: "S550", engineSample: "5.0L Coyote V8", transmissionSample: "10-Speed Auto", driveSample: "RWD", baseFobUsd: 33900, image: "/images/hero-supra.jpg" },
    { name: "RANGER WILDTRAK", lotsCount: "890", bodyType: "SUV & 4X4", chassisPrefix: "PX3", engineSample: "2.0L Bi-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 28500, image: "/images/hero-landcruiser.jpg" }
  ],
  Peugeot: [
    { name: "208 GT RHD-JP", lotsCount: "480", bodyType: "LUXURY SEDANS", chassisPrefix: "P21HN05", engineSample: "1.2L PureTech Turbo", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 13400, image: "/images/car-typer.jpg" },
    { name: "3008 GT BLUEHDI", lotsCount: "520", bodyType: "SUV & 4X4", chassisPrefix: "P84AH01", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18900, image: "/images/hero-landcruiser.jpg" },
    { name: "508 GT FASTBACK", lotsCount: "263", bodyType: "LUXURY SEDANS", chassisPrefix: "R83G06", engineSample: "1.6L Hybrid", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 22100, image: "/images/car-lexus.jpg" }
  ],
  Jeep: [
    { name: "GRAND CHEROKEE L", lotsCount: "290", bodyType: "SUV & 4X4", chassisPrefix: "WL75", engineSample: "3.6L Pentastar V6", transmissionSample: "8-Speed Auto", driveSample: "4WD", baseFobUsd: 41200, image: "/images/hero-landcruiser.jpg" },
    { name: "WRANGLER UNLIMITED RUBICON", lotsCount: "536", bodyType: "SUV & 4X4", chassisPrefix: "JL36L", engineSample: "3.6L V6 / 2.0L Turbo", transmissionSample: "8-Speed Auto", driveSample: "Rock-Trac 4WD", baseFobUsd: 39800, image: "/images/hero-landcruiser.jpg" }
  ],
  Citroen: [
    { name: "BERLINGO SHINE XTR", lotsCount: "380", bodyType: "SUV & 4X4", chassisPrefix: "K9CYH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16900, image: "/images/editorial-auction.jpg" },
    { name: "C5 AIRCROSS SHINE", lotsCount: "294", bodyType: "SUV & 4X4", chassisPrefix: "C84AH01", engineSample: "2.0L Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18400, image: "/images/hero-landcruiser.jpg" }
  ],
  Jaguar: [
    { name: "F-PACE R-DYNAMIC", lotsCount: "280", bodyType: "SUV & 4X4", chassisPrefix: "DC2NA", engineSample: "2.0L Ingenium", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 29500, image: "/images/hero-landcruiser.jpg" },
    { name: "F-TYPE R COUPE", lotsCount: "145", bodyType: "JDM SPORTS", chassisPrefix: "J60MA", engineSample: "5.0L Supercharged V8", transmissionSample: "8-Speed Quickshift", driveSample: "AWD", baseFobUsd: 49200, image: "/images/car-lexus.jpg" },
    { name: "XE / XF R-SPORT", lotsCount: "176", bodyType: "LUXURY SEDANS", chassisPrefix: "JA2NA", engineSample: "2.0L Ingenium", transmissionSample: "8-Speed Auto", driveSample: "RWD", baseFobUsd: 19800, image: "/images/car-crown.jpg" }
  ],
  Hyundai: [
    { name: "IONIQ 5 LOUNGE AWD", lotsCount: "140", bodyType: "SUV & 4X4", chassisPrefix: "NE", engineSample: "72.6 kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 26400, image: "/images/car-crown.jpg" },
    { name: "KONA ELECTRIC", lotsCount: "95", bodyType: "SUV & 4X4", chassisPrefix: "SX2", engineSample: "64.8 kWh EV", transmissionSample: "Single-Speed", driveSample: "FWD", baseFobUsd: 22900, image: "/images/hero-landcruiser.jpg" },
    { name: "TUCSON HYBRID", lotsCount: "180", bodyType: "SUV & 4X4", chassisPrefix: "NX4", engineSample: "1.6L T-GDi Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 23500, image: "/images/hero-landcruiser.jpg" }
  ],
  Kia: [
    { name: "EV6 GT-LINE", lotsCount: "125", bodyType: "JDM SPORTS", chassisPrefix: "CV", engineSample: "77.4 kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 28400, image: "/images/car-typer.jpg" },
    { name: "SORENTO HYBRID", lotsCount: "160", bodyType: "SUV & 4X4", chassisPrefix: "MQ4", engineSample: "1.6L T-GDi HEV", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 27900, image: "/images/hero-landcruiser.jpg" },
    { name: "SPORTAGE NQ5", lotsCount: "210", bodyType: "SUV & 4X4", chassisPrefix: "NQ5", engineSample: "1.6L Turbo Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 24200, image: "/images/hero-landcruiser.jpg" }
  ]
};

const TRIMS_BY_VARIANT = [
  { grade: "5" as const, ext: "A", yrOffset: 1, km: 8400, mult: 1.12, house: "USS TOKYO", tag: "SHOWROOM 5A", status: "IN YOKOHAMA YARD" },
  { grade: "4.5" as const, ext: "A", yrOffset: 0, km: 19200, mult: 1.0, house: "TAA YOKOHAMA", tag: "VERIFIED ONE-OWNER", status: "READY TO EXPORT" },
  { grade: "4.5" as const, ext: "B", yrOffset: -1, km: 29800, mult: 0.91, house: "HAA KOBE", tag: "DEALER HISTORY", status: "READY FOR KARACHI" },
  { grade: "4" as const, ext: "B", yrOffset: -2, km: 41500, mult: 0.82, house: "USS NAGOYA", tag: "AUCTION VALUE SPEC", status: "IN YOKOHAMA YARD" },
  { grade: "4.5" as const, ext: "A", yrOffset: -1, km: 24100, mult: 0.95, house: "JU AICHI", tag: "AERO / FACTORY SPEC", status: "KARACHI READY SPEC" },
  { grade: "4" as const, ext: "B", yrOffset: -3, km: 52600, mult: 0.74, house: "TAA KANTO", tag: "EXPORT SPECIAL", status: "READY TO EXPORT" }
];

const COLORS = [
  "Precious White Pearl",
  "Obsidian Black Metallic",
  "Graphite Silver",
  "Deep Slate Grey",
  "Mineral Titanium",
  "Midnight Emerald"
];

export function getCarsForSelectedModel(
  brandName: string,
  model: MakerModelEntry,
  liveVehicles: Vehicle[]
): Vehicle[] {
  const brandLower = brandName.toLowerCase();
  const modelWords = model.name
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 2 && w !== "hybrid");

  // Match any real vehicles from AppContext belonging to this brand & model
  const directMatches = liveVehicles.filter((v) => {
    if (v.brand.toLowerCase() !== brandLower) return false;
    const titleLower = v.title.toLowerCase();
    return modelWords.every((w) => titleLower.includes(w));
  });

  const baseYear = 2023;
  const generated: Vehicle[] = TRIMS_BY_VARIANT.map((variant, idx) => {
    const imgs = IMAGE_BY_TYPE[model.bodyType];
    const pickedImage = idx === 0 ? model.image : imgs[idx % imgs.length];
    const cleanSlug = model.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const lotNum = 10400 + ((model.name.charCodeAt(0) * 137 + idx * 913) % 79000);
    return {
      id: `${brandLower}-${cleanSlug}-lot-${idx + 1}`,
      brand: brandName,
      category: model.bodyType,
      year: baseYear + variant.yrOffset,
      title: `${brandName.toUpperCase()} ${model.name} (${variant.tag})`,
      chassis: `${model.chassisPrefix} • SPEC ${idx + 1}`,
      grade: variant.grade,
      exteriorGrade: variant.ext,
      interiorGrade: idx <= 1 ? "A" : "B",
      mileageKm: variant.km,
      engine: model.engineSample,
      transmission: model.transmissionSample,
      drive: model.driveSample,
      color: COLORS[idx % COLORS.length],
      auctionHouse: variant.house,
      lotNumber: `LOT #${lotNum}`,
      status: variant.status,
      fobUsd: Math.round((model.baseFobUsd * variant.mult) / 100) * 100,
      image: pickedImage,
      description: `Hand-inspected Grade ${variant.grade}${variant.ext} Japanese domestic ${brandName} ${model.name} (${model.chassisPrefix}) verified at ${variant.house}. Complete with JEVIC odometer certification and transparent auction sheet translation.`,
      notes: [
        `Original ${variant.house} Japanese auction inspection sheet included`,
        `Verified ${variant.km.toLocaleString()} km odometer via JEVIC Yokohama`,
        `${model.engineSample} • ${model.transmissionSample}`,
        `Eligible for direct Ro-Ro sailing from Yokohama Daikoku Pier`
      ]
    };
  });

  return [...directMatches, ...generated];
}
