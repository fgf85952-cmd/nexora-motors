import type { Vehicle } from "@/types";
import { expandHondaRecord, firstHondaModelPhoto, getHondaPrimaryImage, HONDA_CSV_RECORDS } from "./hondaCatalogData";
import { expandIsuzuRecord, firstIsuzuModelPhoto, getIsuzuPrimaryImage, ISUZU_CSV_RECORDS } from "./isuzuCatalogData";
import { expandJaguarRecord, firstJaguarModelPhoto, getJaguarPrimaryImage, JAGUAR_CSV_RECORDS } from "./jaguarCatalogData";
import { expandJeepRecord, firstJeepModelPhoto, getJeepPrimaryImage, JEEP_CSV_RECORDS } from "./jeepCatalogData";
import { expandLexusRecord, firstLexusModelPhoto, getLexusPrimaryImage, LEXUS_CSV_RECORDS } from "./lexusCatalogData";
import { expandToyotaRecord, firstToyotaModelPhoto, getToyotaPrimaryImage, TOYOTA_CSV_RECORDS } from "./toyotaCatalogData";

export type BodyStyleTag =
  | "SUV / 4x4"
  | "Sedan"
  | "Hatchback"
  | "Hybrid"
  | "Sports / Coupe"
  | "MPV / Van"
  | "Truck / Commercial"
  | "Kei Car";

export interface MakerModelEntry {
  name: string;
  lotsCount: string;
  bodyType: "JDM SPORTS" | "LUXURY SEDANS" | "SUV & 4X4";
  bodyStyle: BodyStyleTag;
  chassisPrefix: string;
  engineSample: string;
  transmissionSample: string;
  driveSample: string;
  baseFobUsd: number;
  image: string;
}

export const MAKER_MODELS: Record<string, MakerModelEntry[]> = {
  Toyota: [
    { name: "4RUNNER", lotsCount: "18", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GRN285", engineSample: "4.0L V6 DOHC", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 16700, image: firstToyotaModelPhoto("4RUNNER") },
    { name: "86", lotsCount: "696", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZN6", engineSample: "2.0L Boxer FA20", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 4220, image: firstToyotaModelPhoto("86") },
    { name: "ALLION", lotsCount: "940", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT260 / NZT260", engineSample: "1.5L / 1.8L Valvematic", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 8900, image: "" },
    { name: "ALPHARD", lotsCount: "3,883", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "AGH30W / ANH20W", engineSample: "2.4L / 2.5L / 3.5L V6", transmissionSample: "AT / CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 2000, image: firstToyotaModelPhoto("ALPHARD") },
    { name: "ALPHARD HYBRID", lotsCount: "1,682", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AYH30W / ATH20W", engineSample: "2.5L E-Four Hybrid", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 3560, image: firstToyotaModelPhoto("ALPHARD HYBRID") },
    { name: "ALTEZZA", lotsCount: "77", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "SXE10 / GXE10", engineSample: "2.0L 3S-GE BEAMS / 1G-FE", transmissionSample: "6-Speed Manual / AT", driveSample: "RWD / 2WD", baseFobUsd: 3556, image: firstToyotaModelPhoto("ALTEZZA") },
    { name: "AQUA", lotsCount: "3,910", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "NHP10 / MXPK11", engineSample: "1.5L THS-II Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 7800, image: "" },
    { name: "ARISTO", lotsCount: "104", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZS161 / JZS160", engineSample: "3.0L 2JZ-GTE / 2JZ-GE", transmissionSample: "AT / MT", driveSample: "RWD / 2WD", baseFobUsd: 4139, image: firstToyotaModelPhoto("ARISTO") },
    { name: "AURIS", lotsCount: "132", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NRE185H / ZWE186H", engineSample: "1.2L Turbo / 1.8L Hybrid", transmissionSample: "CVT / e-CVT", driveSample: "FWD / 4WD", baseFobUsd: 3649, image: "" },
    { name: "AVENSIS", lotsCount: "190", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT272W", engineSample: "2.0L 3ZR-FAE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9200, image: "" },
    { name: "BB", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "QNC20 / QNC21", engineSample: "1.3L / 1.5L DOHC", transmissionSample: "4-Speed Auto", driveSample: "FWD", baseFobUsd: 5400, image: "" },
    { name: "BELTA", lotsCount: "340", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "KSP92 / SCP92", engineSample: "1.0L / 1.3L VVT-i", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5200, image: "" },
    { name: "BLADE", lotsCount: "110", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "AZE156H / GRE156H", engineSample: "2.4L / 3.5L V6", transmissionSample: "6-Speed Auto", driveSample: "FWD", baseFobUsd: 6900, image: "" },
    { name: "C-HR", lotsCount: "947", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ZYX10 / NGX50", engineSample: "1.8L Hybrid / 1.2L Turbo", transmissionSample: "AT / 6MT", driveSample: "2WD / 4WD", baseFobUsd: 7404, image: "" },
    { name: "CALDINA", lotsCount: "175", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ST246W", engineSample: "2.0L 3S-GTE GT-Four", transmissionSample: "4AT / Super ECT", driveSample: "4WD", baseFobUsd: 11200, image: "" },
    { name: "CAMRY", lotsCount: "832", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AXVH70 / ACV40", engineSample: "2.5L Dynamic Force Hybrid / 2.4L", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 3550, image: firstToyotaModelPhoto("CAMRY") },
    { name: "CELICA", lotsCount: "138", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZZT231", engineSample: "1.8L VVTL-i 2ZZ-GE", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 12400, image: "" },
    { name: "CENTURY", lotsCount: "74", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GZG50 / UWG60", engineSample: "5.0L V12 / V8 Hybrid", transmissionSample: "e-CVT / 6AT", driveSample: "RWD", baseFobUsd: 39800, image: "" },
    { name: "CHASER", lotsCount: "125", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZX100", engineSample: "2.5L 1JZ-GTE VVT-i Turbo", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 24900, image: "" },
    { name: "COASTER BUS", lotsCount: "310", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZB70 / HZB50", engineSample: "4.0L N04C / 4.2L 1HZ", transmissionSample: "5MT / 6AT", driveSample: "2WD", baseFobUsd: 34500, image: "" },
    { name: "COROLLA", lotsCount: "558", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZWE211 / ZRE212 / NZE121", engineSample: "1.5L / 1.8L / Hybrid THS-II", transmissionSample: "AT / MT", driveSample: "2WD / 4WD", baseFobUsd: 2384, image: firstToyotaModelPhoto("COROLLA") },
    { name: "COROLLA AXIO", lotsCount: "1,480", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "NKE165 / NRE161", engineSample: "1.5L Hybrid / 1.5L VVT-i", transmissionSample: "e-CVT / CVT", driveSample: "FWD / 4WD", baseFobUsd: 7900, image: "" },
    { name: "COROLLA CROSS", lotsCount: "394", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ZVG11", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 19800, image: "" },
    { name: "COROLLA FIELDER", lotsCount: "543", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "NKE165G / NZE161G", engineSample: "1.5L Hybrid / 1.8L Wagon", transmissionSample: "AT / MT", driveSample: "2WD / 4WD", baseFobUsd: 1854, image: "" },
    { name: "COROLLA RUMION", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NZE151N / ZRE152N", engineSample: "1.5L / 1.8L Valvematic", transmissionSample: "Super CVT-i", driveSample: "FWD", baseFobUsd: 6800, image: "" },
    { name: "COROLLA SPORT", lotsCount: "640", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ZWE211H / NRE210H", engineSample: "1.8L Hybrid / 1.2L Turbo", transmissionSample: "e-CVT / 6iMT", driveSample: "FWD", baseFobUsd: 16200, image: "" },
    { name: "COROLLA TOURING", lotsCount: "720", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZWE211W", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 15800, image: "" },
    { name: "CROWN", lotsCount: "1,290", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AZSH20", engineSample: "2.5L Dynamic Force Hybrid", transmissionSample: "e-CVT", driveSample: "RWD", baseFobUsd: 26900, image: "/images/car-crown.jpg" },
    { name: "CROWN ATHLETE", lotsCount: "1,420", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "GRS214 / AWS210", engineSample: "3.5L V6 / 2.5L Hybrid", transmissionSample: "8-Speed Auto / e-CVT", driveSample: "RWD", baseFobUsd: 17400, image: "" },
    { name: "CROWN CROSSOVER", lotsCount: "436", bodyType: "LUXURY SEDANS", bodyStyle: "SUV / 4x4", chassisPrefix: "TZSH35", engineSample: "2.4L Dual Boost Hybrid", transmissionSample: "Direct-Shift 6AT", driveSample: "E-Four Advanced", baseFobUsd: 38200, image: "" },
    { name: "CROWN MAJESTA", lotsCount: "380", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GWS214 / URS206", engineSample: "3.5L V6 Hybrid / 4.6L V8", transmissionSample: "e-CVT / 8AT", driveSample: "RWD", baseFobUsd: 21500, image: "" },
    { name: "CROWN ROYAL", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GRS210 / AWS210", engineSample: "2.5L V6 / Hybrid", transmissionSample: "6AT / e-CVT", driveSample: "RWD", baseFobUsd: 15200, image: "" },
    { name: "CROWN SPORT", lotsCount: "185", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "AZSH36W", engineSample: "2.5L Hybrid / PHEV", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 42500, image: "" },
    { name: "DYNA TRUCK", lotsCount: "1,190", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU600 / KDY231", engineSample: "4.0L N04C / 3.0L 1KD", transmissionSample: "5MT / 6AMT", driveSample: "2WD / 4WD", baseFobUsd: 18400, image: "" },
    { name: "ESQUIRE", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZWR80G / ZRR80G", engineSample: "1.8L Hybrid / 2.0L Gi", transmissionSample: "e-CVT / CVT", driveSample: "FWD", baseFobUsd: 17900, image: "" },
    { name: "ESTIMA", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ACR50W / AHR20W", engineSample: "2.4L 2AZ-FE / E-Four Hybrid", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 13200, image: "" },
    { name: "FJ CRUISER", lotsCount: "388", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GSJ15W", engineSample: "4.0L V6 Dual VVT-i", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 25600, image: "" },
    { name: "FORTUNER", lotsCount: "2,107", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GUN156", engineSample: "2.8L D-4D Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 31500, image: "" },
    { name: "GR 86", lotsCount: "433", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZN8", engineSample: "2.4L Boxer FA24", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 15548, image: firstToyotaModelPhoto("GR 86") },
    { name: "GR COROLLA", lotsCount: "48", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GZEA14H", engineSample: "1.6L G16E-GTS 304PS", transmissionSample: "6-Speed iMT", driveSample: "GR-FOUR AWD", baseFobUsd: 39800, image: "" },
    { name: "GR YARIS", lotsCount: "130", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GXPA16", engineSample: "1.6L G16E-GTS Turbo", transmissionSample: "6-Speed iMT", driveSample: "GR-FOUR AWD", baseFobUsd: 31800, image: "" },
    { name: "GRANACE", lotsCount: "140", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "GDH303W", engineSample: "2.8L 1GD-FTV Premium", transmissionSample: "6-Speed Auto", driveSample: "RWD", baseFobUsd: 36900, image: "" },
    { name: "HARRIER", lotsCount: "2,156", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXUA80 / ZSU60W", engineSample: "2.0L Dynamic Force", transmissionSample: "Direct-Shift CVT", driveSample: "2WD / AWD", baseFobUsd: 24700, image: "" },
    { name: "HARRIER HYBRID", lotsCount: "1,153", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "AXUH80", engineSample: "2.5L Hybrid E-Four", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 28900, image: "" },
    { name: "HIACE COMMUTER", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "TRH223B / GDH223B", engineSample: "2.7L Petrol / 2.8L Diesel", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 22800, image: "" },
    { name: "HIACE TRUCK", lotsCount: "420", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "TRY230 / KDY231", engineSample: "2.0L Petrol / 3.0L Diesel", transmissionSample: "5MT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 11800, image: "" },
    { name: "HIACE VAN", lotsCount: "4,019", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "GDH201V / KDH201V", engineSample: "2.8L / 3.0L Clean Diesel", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 19200, image: "" },
    { name: "HIACE WAGON", lotsCount: "1,180", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "TRH214W", engineSample: "2.7L GL 10-Seater", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 21400, image: "" },
    { name: "HILUX REVO", lotsCount: "2,910", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "GUN125", engineSample: "2.4L / 2.8L Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 29800, image: "" },
    { name: "HILUX SURF", lotsCount: "209", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "TRN215W", engineSample: "2.7L 2TR-FE", transmissionSample: "4-Speed Auto", driveSample: "4WD", baseFobUsd: 16200, image: "" },
    { name: "IQ", lotsCount: "210", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "KGJ10 / NGJ10", engineSample: "1.0L / 1.3L 4-Seater", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5900, image: "" },
    { name: "ISIS", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZGM10W", engineSample: "1.8L / 2.0L Platana", transmissionSample: "Super CVT-i", driveSample: "FWD", baseFobUsd: 6800, image: "" },
    { name: "IST", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NCP110 / NCP60", engineSample: "1.3L / 1.5L VVT-i", transmissionSample: "CVT / 4AT", driveSample: "FWD", baseFobUsd: 5800, image: "" },
    { name: "LAND CRUISER 100", lotsCount: "340", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UZJ100W / HDJ101K", engineSample: "4.7L 2UZ-FE / 4.2L 1HD-FTE", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 24500, image: "" },
    { name: "LAND CRUISER 200", lotsCount: "615", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "URJ202W", engineSample: "4.6L 1UR-FE V8 ZX", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 42800, image: "" },
    { name: "LAND CRUISER 250", lotsCount: "720", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ250W", engineSample: "2.8L 1GD-FTV Diesel", transmissionSample: "8-Speed Auto", driveSample: "4WD", baseFobUsd: 56400, image: "" },
    { name: "LAND CRUISER 300 ZX", lotsCount: "1,275", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "FJA300W", engineSample: "3.3L V6 Twin-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD Full-Time", baseFobUsd: 78900, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER 70", lotsCount: "390", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ76W / GRJ76K", engineSample: "2.8L Diesel / 4.0L V6", transmissionSample: "6AT / 5MT", driveSample: "4WD", baseFobUsd: 49200, image: "" },
    { name: "LAND CRUISER 80", lotsCount: "180", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "HDJ81V / FZJ80G", engineSample: "4.2L Turbo Diesel / 4.5L", transmissionSample: "4AT / 5MT", driveSample: "4WD", baseFobUsd: 23900, image: "" },
    { name: "LAND CRUISER PRADO", lotsCount: "1,837", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ150W / TRJ150W", engineSample: "2.8L Diesel / 2.7L TX-L", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 38400, image: "" },
    { name: "LITEACE VAN / TRUCK", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S403M / S402U", engineSample: "1.5L 2NR-VE", transmissionSample: "4AT / 5MT", driveSample: "2WD / 4WD", baseFobUsd: 9800, image: "" },
    { name: "MARK II", lotsCount: "160", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZX110 / JZX100", engineSample: "2.5L 1JZ-GTE iR-V", transmissionSample: "5MT / 4AT", driveSample: "RWD", baseFobUsd: 16500, image: "" },
    { name: "MARK X", lotsCount: "709", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GRX130", engineSample: "2.5L V6 4GR-FSE", transmissionSample: "6-Speed Super ECT", driveSample: "RWD", baseFobUsd: 11800, image: "" },
    { name: "MR-S", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZZW30", engineSample: "1.8L 1ZZ-FE Mid-Engine", transmissionSample: "5MT / 6SMT", driveSample: "MR", baseFobUsd: 11400, image: "" },
    { name: "NOAH", lotsCount: "2,766", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZWR90W / ZRR80W", engineSample: "1.8L Hybrid / 2.0L", transmissionSample: "e-CVT / CVT", driveSample: "FWD / E-Four", baseFobUsd: 21400, image: "" },
    { name: "PASSO", lotsCount: "1,084", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M700A", engineSample: "1.0L 1KR-FE Moda", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6900, image: "" },
    { name: "PIXIS EPOCH", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA350A", engineSample: "660cc Smart Assist III", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6200, image: "" },
    { name: "PORTE", lotsCount: "710", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NSP141", engineSample: "1.5L Sliding Door", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7100, image: "" },
    { name: "PREMIO", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT260 / NZT260", engineSample: "1.5L / 1.8L EX", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 9400, image: "" },
    { name: "PRIUS", lotsCount: "5,061", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZVW51 / MXWH60", engineSample: "1.8L / 2.0L Hybrid Synergy", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 14900, image: "" },
    { name: "PRIUS ALPHA", lotsCount: "1,490", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZVW41W", engineSample: "1.8L Hybrid 5/7-Seater", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 10800, image: "" },
    { name: "PROBOX", lotsCount: "2,210", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "NCP160V / NHP160V", engineSample: "1.5L VVT-i / Hybrid", transmissionSample: "CVT / e-CVT", driveSample: "FWD / 4WD", baseFobUsd: 7600, image: "" },
    { name: "RACTIS", lotsCount: "780", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NCP120", engineSample: "1.3L / 1.5L Lepic", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5900, image: "" },
    { name: "RAIZE", lotsCount: "2,414", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A200A", engineSample: "1.0L Turbo / 1.2L e-SMART", transmissionSample: "D-CVT", driveSample: "2WD / 4WD", baseFobUsd: 13800, image: "" },
    { name: "RAV4", lotsCount: "2,192", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXAA54 / AXAH54", engineSample: "2.0L Adventure / 2.5L Hybrid", transmissionSample: "Direct-Shift CVT", driveSample: "AWD", baseFobUsd: 24900, image: "" },
    { name: "ROOMY", lotsCount: "2,591", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "M900A", engineSample: "1.0L Custom G Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9600, image: "" },
    { name: "RUSH", lotsCount: "480", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J210E", engineSample: "1.5L 3SZ-VE", transmissionSample: "4AT", driveSample: "4WD", baseFobUsd: 8900, image: "" },
    { name: "SAI", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AZK10", engineSample: "2.4L 2AZ-FXE Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 9200, image: "" },
    { name: "SIENTA", lotsCount: "4,000", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MXPL10G / NHP170G", engineSample: "1.5L Hybrid 7-Seater", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 16200, image: "" },
    { name: "SUCCEED", lotsCount: "910", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "NCP160V / NHP160V", engineSample: "1.5L Wagon / Hybrid", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 7800, image: "" },
    { name: "SUPRA", lotsCount: "167", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "DB02 • A90", engineSample: "3.0L Inline-6 Turbo (B58)", transmissionSample: "8-Speed Auto / 6MT", driveSample: "RWD", baseFobUsd: 48500, image: "/images/hero-supra.jpg" },
    { name: "TANK", lotsCount: "1,740", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M900A", engineSample: "1.0L Custom G-T", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9400, image: "" },
    { name: "VANGUARD", lotsCount: "390", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ACA33W", engineSample: "2.4L / 3.5L V6 7-Seater", transmissionSample: "CVT", driveSample: "4WD", baseFobUsd: 10400, image: "" },
    { name: "VELLFIRE", lotsCount: "2,114", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "AGH30W", engineSample: "2.5L ZG Edition", transmissionSample: "Super CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 30400, image: "" },
    { name: "VITZ", lotsCount: "843", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NSP130 / KSP130", engineSample: "1.0L / 1.3L Jewela / RS", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7400, image: "" },
    { name: "VOXY", lotsCount: "4,486", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZRR80W / ZWR90W", engineSample: "2.0L ZS Kirameki / Hybrid", transmissionSample: "Super CVT-i", driveSample: "FWD / E-Four", baseFobUsd: 18500, image: "" },
    { name: "WISH", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZGE20W", engineSample: "1.8L 2ZR-FAE 7-Seater", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7600, image: "" },
    { name: "YARIS", lotsCount: "1,519", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "MXPH10", engineSample: "1.5L Hybrid Z", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 13200, image: "" },
    { name: "YARIS CROSS", lotsCount: "1,926", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXPJ10", engineSample: "1.5L Hybrid Z-Adventure", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 18400, image: "" }
  ],
  Honda: [
    { name: "ACCORD", lotsCount: "271", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CV3 / CL7 / CR6", engineSample: "1.5L / 2.0L / 2.4L VTEC & Hybrid", transmissionSample: "AT / 6-Speed MT", driveSample: "2WD / 4WD", baseFobUsd: 2730, image: firstHondaModelPhoto("ACCORD") },
    { name: "ACCORD HYBRID", lotsCount: "76", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "CR6 / CR7 / CV3", engineSample: "2.0L i-MMD e:HEV Hybrid", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 2750, image: "" },
    { name: "ACCORD TOURER", lotsCount: "33", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CW2 / CW1", engineSample: "2.0L / 2.4L DOHC i-VTEC", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 2620, image: "" },
    { name: "ACCORD WAGON", lotsCount: "16", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CM2 / CH9 / CF6", engineSample: "2.3L / 2.4L DOHC VTEC", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 3290, image: "" },
    { name: "ACTY TRUCK", lotsCount: "538", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "HA7 / HA9 / HH3", engineSample: "660cc Mid-Engine E07Z", transmissionSample: "5MT / AT", driveSample: "4WD / 2WD", baseFobUsd: 1180, image: firstHondaModelPhoto("ACTY TRUCK") },
    { name: "ACTY VAN", lotsCount: "202", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "HH5 / HH6 / HH4", engineSample: "660cc Mid-Engine E07Z", transmissionSample: "5MT / AT", driveSample: "2WD / 4WD", baseFobUsd: 1100, image: "" },
    { name: "AIRWAVE", lotsCount: "14", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GJ1 / GJ2", engineSample: "1.5L i-DSI VTEC", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 2470, image: "" },
    { name: "ASCOT", lotsCount: "4", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CB3 / CE4 / CE5", engineSample: "2.0L / 2.5L SOHC PGM-FI", transmissionSample: "MT / AT", driveSample: "2WD", baseFobUsd: 4870, image: "" },
    { name: "AVANCIER", lotsCount: "5", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "AVANCIER / TA3", engineSample: "1.5L / 2.0L Turbo & 3.0L V6", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 7330, image: "" },
    { name: "CITY", lotsCount: "38", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "CITY / GA2 / GA1", engineSample: "1.2L / 1.3L / 1.5L i-VTEC", transmissionSample: "AT / MT", driveSample: "2WD", baseFobUsd: 2700, image: "" },
    { name: "CIVIC", lotsCount: "1,259", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "FL1 / FK7 / FL5 / FK8 / FD2", engineSample: "1.5L VTEC / 2.0L e:HEV & Type R", transmissionSample: "6MT / CVT", driveSample: "2WD", baseFobUsd: 19400, image: "" },
    { name: "CIVIC FERIO / SEDAN", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "FC1 / ES3", engineSample: "1.5L VTEC Turbo / 1.7L", transmissionSample: "CVT / 5MT", driveSample: "FWD", baseFobUsd: 14200, image: "" },
    { name: "CIVIC TYPE R", lotsCount: "218", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "FL5 / FK8 / FD2", engineSample: "2.0L K20C1 VTEC Turbo", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 44800, image: "/images/car-typer.jpg" },
    { name: "CLARITY PHEV", lotsCount: "5", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZC5", engineSample: "1.5L i-MMD Plug-In Hybrid", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 9080, image: "" },
    { name: "CR-V", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "RT5 / RW1", engineSample: "2.0L e:HEV / 1.5L Turbo", transmissionSample: "e-CVT / CVT", driveSample: "FWD / AWD", baseFobUsd: 21900, image: "" },
    { name: "CR-Z", lotsCount: "290", bodyType: "JDM SPORTS", bodyStyle: "Hybrid", chassisPrefix: "ZF1 / ZF2", engineSample: "1.5L IMA Sport Hybrid", transmissionSample: "6-Speed Manual / CVT", driveSample: "FWD", baseFobUsd: 8900, image: "" },
    { name: "CRIDER", lotsCount: "8", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CRIDER", engineSample: "1.0L Turbo / 1.5L / 1.8L", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 5800, image: "" },
    { name: "CROSS ROAD", lotsCount: "66", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "RT1 / RT2 / RT3 / RT4", engineSample: "1.8L / 2.0L i-VTEC", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 0, image: "" },
    { name: "CROSSTOUR", lotsCount: "1", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "TF1 / CROSSTOUR", engineSample: "2.4L DOHC i-VTEC", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 9990, image: firstHondaModelPhoto("CROSSTOUR") },
    { name: "ELYSION", lotsCount: "215", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "RR1 / RR5", engineSample: "2.4L / 3.5L V6 Prestige", transmissionSample: "5-Speed Auto", driveSample: "FWD / 4WD", baseFobUsd: 8200, image: "" },
    { name: "FIT", lotsCount: "2,180", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GK3 / GR1", engineSample: "1.3L i-VTEC", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7800, image: "" },
    { name: "FIT HYBRID", lotsCount: "3,410", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "GP5 / GR3", engineSample: "1.5L e:HEV Home", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 11200, image: "" },
    { name: "FREED", lotsCount: "2,240", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "GB7 / GB5", engineSample: "1.5L i-DCD Hybrid", transmissionSample: "7-Speed DCT", driveSample: "FWD", baseFobUsd: 13500, image: "" },
    { name: "GRACE HYBRID", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "GM4", engineSample: "1.5L i-DCD Sedan", transmissionSample: "7-Speed DCT", driveSample: "FWD", baseFobUsd: 9800, image: "" },
    { name: "INSIGHT", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZE4 / ZE2", engineSample: "1.5L e:HEV", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 14900, image: "" },
    { name: "INTEGRA TYPE R", lotsCount: "64", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "DC5 / DC2", engineSample: "2.0L K20A VTEC", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 26400, image: "" },
    { name: "JADE", lotsCount: "390", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "FR4 / FR5", engineSample: "1.5L Hybrid / VTEC Turbo", transmissionSample: "7DCT / CVT", driveSample: "FWD", baseFobUsd: 11800, image: "" },
    { name: "N-BOX CUSTOM", lotsCount: "5,120", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "JF3 / JF5", engineSample: "660cc DOHC Turbo", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8400, image: "" },
    { name: "N-WGN", lotsCount: "2,110", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "JH3", engineSample: "660cc Custom Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7900, image: "" },
    { name: "NSX", lotsCount: "34", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "NC1 / NA1", engineSample: "3.5L Twin-Turbo V6 Hybrid", transmissionSample: "9-Speed DCT", driveSample: "SH-AWD", baseFobUsd: 142000, image: "" },
    { name: "ODYSSEY", lotsCount: "1,420", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "RC4 / RC1", engineSample: "2.0L e:HEV Absolute", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 19800, image: "" },
    { name: "S2000", lotsCount: "72", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "AP1 / AP2", engineSample: "2.0L F20C / 2.2L VTEC", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 32500, image: "" },
    { name: "S660", lotsCount: "194", bodyType: "JDM SPORTS", bodyStyle: "Kei Car", chassisPrefix: "JW5", engineSample: "660cc Mid-Engine Turbo", transmissionSample: "6-Speed Manual", driveSample: "MR", baseFobUsd: 15900, image: "" },
    { name: "SHUTTLE HYBRID", lotsCount: "1,490", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "GP7", engineSample: "1.5L i-DCD Wagon", transmissionSample: "7-Speed DCT", driveSample: "FWD / 4WD", baseFobUsd: 10900, image: "" },
    { name: "STEPWGN SPADA", lotsCount: "1,740", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "RP8 / RP5", engineSample: "2.0L e:HEV Spada", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 22600, image: "" },
    { name: "VEZEL", lotsCount: "2,390", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "RV5 / RU3", engineSample: "1.5L e:HEV Z-Play", transmissionSample: "e-CVT", driveSample: "FWD / AWD", baseFobUsd: 21500, image: "" },
    { name: "ZR-V", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "RZ4", engineSample: "2.0L e:HEV AWD", transmissionSample: "e-CVT", driveSample: "AWD", baseFobUsd: 28900, image: "" }
  ],
  Nissan: [
    { name: "350Z / FAIRLADY", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "Z33", engineSample: "3.5L VQ35DE / VQ35HR", transmissionSample: "6MT / 5AT", driveSample: "RWD", baseFobUsd: 14500, image: "" },
    { name: "370Z NISMO", lotsCount: "118", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "Z34", engineSample: "3.7L V6 VQ37VHR", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 29500, image: "" },
    { name: "AD VAN", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "VY12", engineSample: "1.5L HR15DE", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 5400, image: "" },
    { name: "CARAVAN / NV350", lotsCount: "2,180", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "VR2E26 / VW2E26", engineSample: "2.5L YD25 Turbo Diesel", transmissionSample: "5AT / 7AT", driveSample: "2WD / 4WD", baseFobUsd: 16200, image: "" },
    { name: "CLIPPER VAN / TRUCK", lotsCount: "1,640", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DR17V / DR16T", engineSample: "660cc R06A", transmissionSample: "5MT / 5AGS", driveSample: "2WD / 4WD", baseFobUsd: 6200, image: "" },
    { name: "CUBE", lotsCount: "790", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "Z12", engineSample: "1.5L HR15DE 15X", transmissionSample: "Xtronic CVT", driveSample: "FWD", baseFobUsd: 5600, image: "" },
    { name: "DAYZ HIGHWAY STAR", lotsCount: "3,140", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B44W", engineSample: "660cc Smart Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7900, image: "" },
    { name: "DUALIS", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J10 / NJ10", engineSample: "2.0L MR20DE", transmissionSample: "Xtronic CVT", driveSample: "FWD / 4WD", baseFobUsd: 6900, image: "" },
    { name: "ELGRAND", lotsCount: "760", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "PE52", engineSample: "3.5L VQ35DE Highway Star", transmissionSample: "Xtronic CVT", driveSample: "2WD / 4WD", baseFobUsd: 17400, image: "" },
    { name: "FAIRLADY Z", lotsCount: "86", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "RZ34", engineSample: "3.0L Twin-Turbo VR30DDTT", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 42900, image: "" },
    { name: "FUGA HYBRID", lotsCount: "420", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "HY51 / KY51", engineSample: "3.5L V6 Hybrid / 3.7L", transmissionSample: "7-Speed Auto", driveSample: "RWD", baseFobUsd: 14800, image: "" },
    { name: "GT-R R35", lotsCount: "94", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "R35", engineSample: "3.8L VR38DETT Twin-Turbo", transmissionSample: "6-Speed Dual-Clutch", driveSample: "ATTESA AWD", baseFobUsd: 86000, image: "/images/editorial-cockpit.jpg" },
    { name: "JUKE", lotsCount: "710", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "YF15 / NF15", engineSample: "1.5L / 1.6L NISMO RS", transmissionSample: "CVT", driveSample: "FWD / AWD", baseFobUsd: 8900, image: "" },
    { name: "KICKS e-POWER", lotsCount: "840", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "P15", engineSample: "1.2L e-POWER", transmissionSample: "Electric Drive", driveSample: "FWD / 4WD", baseFobUsd: 17600, image: "" },
    { name: "LEAF", lotsCount: "1,190", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "ZE1", engineSample: "40kWh / 62kWh e+ EV", transmissionSample: "Single-Speed", driveSample: "FWD", baseFobUsd: 11200, image: "" },
    { name: "MARCH", lotsCount: "680", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "K13", engineSample: "1.2L HR12DE / NISMO S", transmissionSample: "CVT / 5MT", driveSample: "FWD", baseFobUsd: 5400, image: "" },
    { name: "NOTE e-POWER / NISMO", lotsCount: "2,850", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "HE12 / E13 / FE13", engineSample: "1.2L e-POWER Hybrid", transmissionSample: "Single-Speed EV", driveSample: "FWD / AWD", baseFobUsd: 12900, image: "" },
    { name: "NV200 VANETTE", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "VM20 / M20", engineSample: "1.6L HR16DE", transmissionSample: "4AT / CVT", driveSample: "FWD", baseFobUsd: 8900, image: "" },
    { name: "PATROL / SAFARI", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "Y61 / Y62", engineSample: "5.6L V8 / 4.8L TB48", transmissionSample: "7-Speed Auto", driveSample: "4WD", baseFobUsd: 38900, image: "" },
    { name: "ROOX HIGHWAY STAR", lotsCount: "2,490", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B44A", engineSample: "660cc ProPILOT Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10800, image: "" },
    { name: "SERENA e-POWER", lotsCount: "2,980", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "HC27 / C28", engineSample: "1.2L / 1.4L e-POWER", transmissionSample: "Electric Drive", driveSample: "FWD / 4WD", baseFobUsd: 18800, image: "" },
    { name: "SILVIA SPEC-R", lotsCount: "64", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "S15", engineSample: "2.0L SR20DET Turbo", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 34500, image: "" },
    { name: "SKYLINE 400R / GT-R", lotsCount: "412", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "RV37 / BNR34", engineSample: "3.0L V6 Twin-Turbo", transmissionSample: "7-Speed Auto", driveSample: "RWD", baseFobUsd: 28400, image: "" },
    { name: "SYLPHY", lotsCount: "480", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "TB17", engineSample: "1.8L MRA8DE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7200, image: "" },
    { name: "TEANA", lotsCount: "390", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "L33 / J32", engineSample: "2.5L QR25DE XV", transmissionSample: "Xtronic CVT", driveSample: "FWD", baseFobUsd: 8600, image: "" },
    { name: "X-TRAIL", lotsCount: "2,110", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "T32 / SNT33", engineSample: "1.5L VC-Turbo e-POWER", transmissionSample: "e-4ORCE", driveSample: "AWD", baseFobUsd: 24500, image: "" }
  ],
  Lexus: [
    { name: "CT", lotsCount: "164", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZWA10", engineSample: "1.8L Hybrid", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 1750, image: firstLexusModelPhoto("CT") },
    { name: "ES", lotsCount: "463", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "AXZH10 / GSV", engineSample: "2.5L Hybrid / V6", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 5690, image: firstLexusModelPhoto("ES") },
    { name: "GS", lotsCount: "137", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "AWL10 / GRL", engineSample: "2.5L / 3.5L / 4.6L", transmissionSample: "Automatic", driveSample: "2WD / AWD", baseFobUsd: 1880, image: firstLexusModelPhoto("GS") },
    { name: "GS-F", lotsCount: "5", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "URL10", engineSample: "5,000cc 2UR-GSE V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 27510, image: firstLexusModelPhoto("GS-F") },
    { name: "GX", lotsCount: "23", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "URJ150 / VJA", engineSample: "4.6L V8 / 3.5L Turbo", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 28250, image: firstLexusModelPhoto("GX") },
    { name: "HS", lotsCount: "50", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ANF10", engineSample: "2,400cc Hybrid", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 2430, image: firstLexusModelPhoto("HS") },
    { name: "IS", lotsCount: "177", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "AVE30 / GSE30", engineSample: "2.0L / 2.5L / 3.5L", transmissionSample: "Automatic", driveSample: "2WD / AWD", baseFobUsd: 2440, image: firstLexusModelPhoto("IS") },
    { name: "IS-F", lotsCount: "8", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "USE20", engineSample: "5,000cc V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 10990, image: firstLexusModelPhoto("IS-F") },
    { name: "IS250", lotsCount: "23", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GSE20 / GSE30", engineSample: "2,500cc V6", transmissionSample: "Automatic", driveSample: "RWD / AWD", baseFobUsd: 2210, image: firstLexusModelPhoto("IS250") },
    { name: "LBX", lotsCount: "39", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MAYH10", engineSample: "1,500cc Hybrid", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 22360, image: firstLexusModelPhoto("LBX") },
    { name: "LC500", lotsCount: "34", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "URZ100 / GWZ100", engineSample: "5.0L V8 / 3.5L Hybrid", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 43530, image: firstLexusModelPhoto("LC500") },
    { name: "LM", lotsCount: "12", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "TAWH15W", engineSample: "2.4L–2.5L Hybrid", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 74860, image: firstLexusModelPhoto("LM") },
    { name: "LS", lotsCount: "300", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "UVF45 / GVF50", engineSample: "3.5L / 4.6L / 5.0L Hybrid", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 3080, image: firstLexusModelPhoto("LS") },
    { name: "LX", lotsCount: "118", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "VJA310W", engineSample: "3.5L V6 Twin-Turbo", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 34970, image: firstLexusModelPhoto("LX") },
    { name: "LX570", lotsCount: "45", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "URJ201W", engineSample: "5,700cc V8", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 13170, image: firstLexusModelPhoto("LX570") },
    { name: "NX", lotsCount: "849", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "AZ20 / AGZ10", engineSample: "2.0L / 2.5L Hybrid", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 4700, image: firstLexusModelPhoto("NX") },
    { name: "RC", lotsCount: "75", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "AVC10 / USC10", engineSample: "2.0L / 2.5L Hybrid / 5.0L V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 9220, image: firstLexusModelPhoto("RC") },
    { name: "RX", lotsCount: "550", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "AGL20 / GYL25 / ALH10", engineSample: "2.0L / 2.5L / 3.5L Hybrid", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 5300, image: firstLexusModelPhoto("RX") },
    { name: "UX", lotsCount: "300", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MZAH10 / MZAA10", engineSample: "2,000cc / Hybrid / EV", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 12500, image: firstLexusModelPhoto("UX") }
  ],
  Suzuki: [
    { name: "ALTO", lotsCount: "3,410", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "HA36S / HA37S", engineSample: "660cc R06A / Mild Hybrid", transmissionSample: "CVT / 5AGS", driveSample: "FWD", baseFobUsd: 5400, image: "" },
    { name: "ALTO WORKS", lotsCount: "840", bodyType: "JDM SPORTS", bodyStyle: "Kei Car", chassisPrefix: "HA36S", engineSample: "660cc R06A Turbo", transmissionSample: "5-Speed Manual", driveSample: "FWD / 4WD", baseFobUsd: 9800, image: "" },
    { name: "BALENO", lotsCount: "190", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "WB32S / WB42S", engineSample: "1.0L Boosterjet / 1.2L", transmissionSample: "6AT / CVT", driveSample: "FWD", baseFobUsd: 7800, image: "" },
    { name: "CARRY TRUCK", lotsCount: "2,980", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DA16T", engineSample: "660cc KX / KC Special", transmissionSample: "5MT / 4AT", driveSample: "4WD", baseFobUsd: 6200, image: "" },
    { name: "ESCUDO / VITARA", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "YE21S / YEA1S", engineSample: "1.4L Boosterjet / 1.5L Hybrid", transmissionSample: "6AT / 6AGS", driveSample: "ALLGRIP AWD", baseFobUsd: 16400, image: "" },
    { name: "EVERY VAN / WAGON", lotsCount: "3,410", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "DA17V / DA17W", engineSample: "660cc PZ Turbo Special", transmissionSample: "4AT / 5AGS", driveSample: "2WD / 4WD", baseFobUsd: 8600, image: "" },
    { name: "FRONX", lotsCount: "145", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "WDB3S", engineSample: "1.5L K15C Mild Hybrid", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 16900, image: "" },
    { name: "HUSTLER HYBRID", lotsCount: "3,120", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "MR92S", engineSample: "660cc Mild Hybrid", transmissionSample: "CVT", driveSample: "2WD / 4WD", baseFobUsd: 10400, image: "" },
    { name: "IGNIS HYBRID", lotsCount: "640", bodyType: "SUV & 4X4", bodyStyle: "Hatchback", chassisPrefix: "FF21S", engineSample: "1.2L SHVS Mild Hybrid", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8200, image: "" },
    { name: "JIMNY", lotsCount: "1,410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "JB64W / JB23W", engineSample: "660cc R06A Turbo 4x4", transmissionSample: "5MT / 4AT", driveSample: "Part-Time 4WD", baseFobUsd: 14900, image: "" },
    { name: "JIMNY SIERRA", lotsCount: "1,650", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "JB74W", engineSample: "1.5L K15B 4x4", transmissionSample: "5MT / 4AT", driveSample: "Part-Time 4WD", baseFobUsd: 16900, image: "" },
    { name: "LAPIN LC", lotsCount: "1,290", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "HE33S", engineSample: "660cc Retro Edition", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8900, image: "" },
    { name: "SOLIO BANDIT", lotsCount: "1,940", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MA37S", engineSample: "1.2L Hybrid MV", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 11800, image: "" },
    { name: "SPACIA CUSTOM", lotsCount: "3,210", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MK53S / MK94S", engineSample: "660cc Hybrid XS Turbo", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 10600, image: "" },
    { name: "SWIFT SPORT", lotsCount: "1,180", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ZC33S", engineSample: "1.4L Boosterjet K14C", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 14600, image: "" },
    { name: "WAGON R STINGRAY", lotsCount: "2,420", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MH55S / MH95S", engineSample: "660cc Hybrid T", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7800, image: "" }
  ],
  Mazda: [
    { name: "ATENZA / MAZDA6", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GJ2FP / GJEFW", engineSample: "2.2L Skyactiv-D / 2.5L", transmissionSample: "6AT / 6MT", driveSample: "FWD / AWD", baseFobUsd: 12900, image: "" },
    { name: "AXELA", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "BM5FS / BYEFP", engineSample: "1.5L / 2.0L Hybrid", transmissionSample: "6AT / e-CVT", driveSample: "FWD", baseFobUsd: 9400, image: "" },
    { name: "BONGO VAN / TRUCK", lotsCount: "840", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "SLP2V / SKP2T", engineSample: "1.8L L8 / 1.5L 2NR", transmissionSample: "5MT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 8800, image: "" },
    { name: "CX-3", lotsCount: "980", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DK5FW / DK8AW", engineSample: "1.5L / 1.8L Skyactiv-D", transmissionSample: "6-Speed Auto", driveSample: "FWD / AWD", baseFobUsd: 12400, image: "" },
    { name: "CX-30", lotsCount: "760", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DM8P / DMEP", engineSample: "1.8L Diesel / 2.0L e-Skyactiv", transmissionSample: "6AT / 6MT", driveSample: "FWD / AWD", baseFobUsd: 18400, image: "" },
    { name: "CX-5 XD BLACK TONE", lotsCount: "1,840", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KF2P", engineSample: "2.2L Skyactiv-D Turbo", transmissionSample: "6-Speed Skyactiv-Drive", driveSample: "AWD", baseFobUsd: 19400, image: "" },
    { name: "CX-60 PHEV", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KH3R3P", engineSample: "3.3L e-Skyactiv D Inline-6", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 33200, image: "" },
    { name: "CX-8 L PACKAGE", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KG2P", engineSample: "2.2L Skyactiv-D 6/7-Seater", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 21800, image: "" },
    { name: "DEMIO / MAZDA2", lotsCount: "1,490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "DJ3FS / DJ5FS", engineSample: "1.3L / 1.5L Skyactiv-D", transmissionSample: "6AT / 6MT", driveSample: "FWD", baseFobUsd: 7800, image: "" },
    { name: "FLAIR WAGON", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MM53S", engineSample: "660cc Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 8900, image: "" },
    { name: "MAZDA 3 FASTBACK", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "BPFP", engineSample: "2.0L e-Skyactiv X", transmissionSample: "6MT / 6AT", driveSample: "FWD / AWD", baseFobUsd: 17500, image: "" },
    { name: "PREMACY", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "CWFFW", engineSample: "2.0L Skyactiv-G 7-Seater", transmissionSample: "6AT", driveSample: "FWD", baseFobUsd: 6800, image: "" },
    { name: "ROADSTER RF", lotsCount: "690", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "NDERC / ND5RC", engineSample: "1.5L / 2.0L Skyactiv-G", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 21200, image: "" },
    { name: "RX-7 SPIRIT R", lotsCount: "48", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "FD3S", engineSample: "1.3L 13B Twin-Rotor", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 58500, image: "" },
    { name: "RX-8 TYPE RS", lotsCount: "130", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "SE3P", engineSample: "1.3L 13B-MSP Renesis", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 13800, image: "" }
  ],
  Mitsubishi: [
    { name: "CANTER TRUCK", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FEB50 / FBA20", engineSample: "3.0L 4P10 Clean Diesel", transmissionSample: "DUONIC AMT / 5MT", driveSample: "2WD / 4WD", baseFobUsd: 18400, image: "" },
    { name: "COLT RALLIART", lotsCount: "110", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "Z27AG", engineSample: "1.5L 4G15T Version-R", transmissionSample: "5-Speed Manual", driveSample: "FWD", baseFobUsd: 8900, image: "" },
    { name: "DELICA D:2", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MB37S", engineSample: "1.2L Mild Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10900, image: "" },
    { name: "DELICA D:5", lotsCount: "1,480", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "CV1W", engineSample: "2.2L Clean Diesel", transmissionSample: "8-Speed Sports Auto", driveSample: "AWC 4WD", baseFobUsd: 25400, image: "" },
    { name: "ECLIPSE CROSS PHEV", lotsCount: "590", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GL3W / GK1W", engineSample: "2.4L PHEV / 1.5L Turbo", transmissionSample: "CVT / Direct", driveSample: "S-AWC", baseFobUsd: 19800, image: "" },
    { name: "EK WAGON / X", lotsCount: "1,840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B33W / B34W", engineSample: "660cc Hybrid MI-PILOT", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7400, image: "" },
    { name: "FTO GP VERSION R", lotsCount: "38", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "DE3A", engineSample: "2.0L V6 6A12 MIVEC", transmissionSample: "5MT / INVECS-II", driveSample: "FWD", baseFobUsd: 13400, image: "" },
    { name: "LANCER EVO IX / X", lotsCount: "92", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "CZ4A / CT9A", engineSample: "2.0L 4B11T / 4G63 Turbo", transmissionSample: "5MT / 6-SST", driveSample: "S-AWC AWD", baseFobUsd: 31800, image: "" },
    { name: "MINICAB VAN / TRUCK", lotsCount: "940", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DS17V / DS16T", engineSample: "660cc Utility", transmissionSample: "5MT / 5AGS", driveSample: "4WD", baseFobUsd: 5900, image: "" },
    { name: "OUTLANDER PHEV", lotsCount: "1,640", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "GN0W / GG3W", engineSample: "2.4L Twin-Motor PHEV", transmissionSample: "Direct Drive", driveSample: "S-AWC", baseFobUsd: 29600, image: "" },
    { name: "PAJERO FINAL EDITION", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "V98W", engineSample: "3.2L DI-D Diesel", transmissionSample: "5-Speed Auto", driveSample: "Super Select 4WD", baseFobUsd: 26800, image: "" },
    { name: "RVR BLACK EDITION", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GA4W", engineSample: "1.8L 4J10", transmissionSample: "INVECS-III CVT", driveSample: "FWD / 4WD", baseFobUsd: 11200, image: "" },
    { name: "TRITON GSR", lotsCount: "180", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "LC2T", engineSample: "2.4L Bi-Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "Super Select 4WD-II", baseFobUsd: 32900, image: "" }
  ],
  Daihatsu: [
    { name: "ATRAI WAGON / RS", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "S700V / S321G", engineSample: "660cc KF-DET Turbo", transmissionSample: "CVT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 10800, image: "" },
    { name: "BE-GO", lotsCount: "190", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J210G", engineSample: "1.5L 3SZ-VE", transmissionSample: "4AT", driveSample: "4WD", baseFobUsd: 7400, image: "" },
    { name: "BOON CILQ", lotsCount: "680", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M700S", engineSample: "1.0L 1KR-FE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6800, image: "" },
    { name: "CAST STYLE / ACTIVA", lotsCount: "1,410", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "LA250S", engineSample: "660cc Smart Assist", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 7900, image: "" },
    { name: "COPEN GR SPORT", lotsCount: "540", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "LA400K", engineSample: "660cc KF-VET Turbo", transmissionSample: "5MT / CVT", driveSample: "FWD", baseFobUsd: 13800, image: "" },
    { name: "DELTA TRUCK", lotsCount: "110", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU302N", engineSample: "4.6L S05C Diesel", transmissionSample: "5MT", driveSample: "2WD", baseFobUsd: 11200, image: "" },
    { name: "HIJET CARGO", lotsCount: "3,410", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "S321V / S700V", engineSample: "660cc Cruise Turbo", transmissionSample: "CVT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 7900, image: "" },
    { name: "HIJET TRUCK JUMBO", lotsCount: "2,490", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S510P", engineSample: "660cc EFI", transmissionSample: "5MT / CVT", driveSample: "4WD", baseFobUsd: 8200, image: "" },
    { name: "MIRA E:S", lotsCount: "2,180", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA350S", engineSample: "660cc Smart Assist III", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6400, image: "" },
    { name: "MOVE CANVAS", lotsCount: "2,640", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA850S", engineSample: "660cc Sliding Door", transmissionSample: "D-CVT", driveSample: "FWD", baseFobUsd: 11400, image: "" },
    { name: "ROCKY e-SMART", lotsCount: "1,190", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A202S", engineSample: "1.2L Series Hybrid", transmissionSample: "e-SMART", driveSample: "FWD", baseFobUsd: 14100, image: "" },
    { name: "TAFT G TURBO", lotsCount: "1,680", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "LA900S", engineSample: "660cc Sky Feel Top", transmissionSample: "D-CVT", driveSample: "FWD / 4WD", baseFobUsd: 11200, image: "" },
    { name: "TANTO CUSTOM RS", lotsCount: "3,610", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA650S", engineSample: "660cc D-CVT Turbo", transmissionSample: "D-CVT", driveSample: "FWD", baseFobUsd: 10900, image: "" },
    { name: "THOR CUSTOM", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "M900S", engineSample: "1.0L Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9600, image: "" },
    { name: "WAKE", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA700S", engineSample: "660cc High Roof Utility", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8400, image: "" }
  ],
  Subaru: [
    { name: "BRZ STI SPORT", lotsCount: "410", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZD8 / ZC6", engineSample: "2.4L Flat-4 Boxer", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 24500, image: "" },
    { name: "CHIFFON CUSTOM", lotsCount: "720", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA650F", engineSample: "660cc Smart Assist", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10200, image: "" },
    { name: "CROSSTREK", lotsCount: "490", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GUD / GUE", engineSample: "2.0L e-BOXER", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 22900, image: "" },
    { name: "FORESTER STI SPORT", lotsCount: "1,890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "SK5 / SJG", engineSample: "1.8L Direct-Turbo Boxer", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 22900, image: "" },
    { name: "IMPREZA SPORT STI", lotsCount: "1,140", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GT7 / GU6", engineSample: "2.0L Boxer e-BOXER", transmissionSample: "CVT", driveSample: "AWD", baseFobUsd: 14800, image: "" },
    { name: "LEGACY B4 / OUTBACK", lotsCount: "760", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "BT5 / BS9", engineSample: "1.8L Turbo / 2.5L Boxer", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 23400, image: "" },
    { name: "LEVORG STI SPORT R", lotsCount: "1,140", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "VNH / VM4", engineSample: "2.4L FA24 Turbo", transmissionSample: "SPT Auto", driveSample: "AWD", baseFobUsd: 26700, image: "" },
    { name: "SAMBAR VAN / TRUCK", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S331B / TT2", engineSample: "660cc 4x4 Utility", transmissionSample: "5MT / 4AT", driveSample: "4WD", baseFobUsd: 6900, image: "" },
    { name: "SOLTERRA", lotsCount: "95", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "XEAM15X", engineSample: "71.4kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 29800, image: "" },
    { name: "WRX S4 STI SPORT R", lotsCount: "210", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "VBH", engineSample: "2.4L FA24 Direct Turbo", transmissionSample: "SPT Auto", driveSample: "AWD", baseFobUsd: 33900, image: "" },
    { name: "WRX STI EJ20 FINAL", lotsCount: "260", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "VAB / GRB", engineSample: "2.0L EJ20 Twin-Scroll", transmissionSample: "6-Speed Manual", driveSample: "DCCD AWD", baseFobUsd: 35800, image: "" },
    { name: "XV HYBRID", lotsCount: "920", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GTE", engineSample: "2.0L e-BOXER Advance", transmissionSample: "Lineartronic CVT", driveSample: "AWD", baseFobUsd: 16900, image: "" }
  ],
  Hino: [
    { name: "DUTRO HYBRID 3-TON", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XKU605", engineSample: "4.0L N04C Hybrid Diesel", transmissionSample: "6-Speed AMT", driveSample: "2WD", baseFobUsd: 22400, image: "" },
    { name: "DUTRO DUMP / TIPPER", lotsCount: "340", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU600", engineSample: "4.0L N04C Diesel", transmissionSample: "5MT / 6AT", driveSample: "2WD / 4WD", baseFobUsd: 24900, image: "" },
    { name: "LIESSE II BUS", lotsCount: "115", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "XZB70M", engineSample: "4.0L N04C 29-Seater", transmissionSample: "6-Speed Auto", driveSample: "2WD", baseFobUsd: 34200, image: "" },
    { name: "PROFIA HEAVY", lotsCount: "62", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FW1EXG", engineSample: "8.9L A09C Turbo", transmissionSample: "12-Speed ProShift", driveSample: "6x4", baseFobUsd: 48200, image: "" },
    { name: "RANGER CARGO", lotsCount: "184", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FC2ABA", engineSample: "5.1L A05C Clean Diesel", transmissionSample: "6-Speed Manual", driveSample: "2WD", baseFobUsd: 31500, image: "" }
  ],
  Isuzu: [
    { name: "D-MAX", lotsCount: "1,022", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "RG10 / TFR", engineSample: "1.9L–3.0L Diesel", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 5900, image: firstIsuzuModelPhoto("D-MAX") },
    { name: "ELF", lotsCount: "497", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "NMR / NKR / NPR", engineSample: "3.0L–4.8L Turbo Diesel", transmissionSample: "Manual / AMT", driveSample: "2WD / 4WD", baseFobUsd: 3260, image: firstIsuzuModelPhoto("ELF") },
    { name: "FORWARD", lotsCount: "51", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FRR / FSR", engineSample: "5.2L–7.8L Clean Diesel", transmissionSample: "Manual / AMT", driveSample: "2WD", baseFobUsd: 6740, image: firstIsuzuModelPhoto("FORWARD") },
    { name: "MU-X", lotsCount: "50", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UCR / RJ", engineSample: "1.9L–3.0L Diesel", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 17200, image: firstIsuzuModelPhoto("MU-X") },
    { name: "GIGA", lotsCount: "30", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "CXZ / CYZ / EXD", engineSample: "9.8L–15.7L Turbo Diesel", transmissionSample: "Manual / AMT", driveSample: "6x4 / 4x2", baseFobUsd: 7900, image: firstIsuzuModelPhoto("GIGA") },
    { name: "BIGHORN", lotsCount: "25", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UBS69 / UBS73", engineSample: "3.0L–3.2L Diesel / Petrol", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 3250, image: firstIsuzuModelPhoto("BIGHORN") },
    { name: "ISUZU SERIES", lotsCount: "16", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "COMMERCIAL / JP", engineSample: "2.5L–3.0L Diesel", transmissionSample: "Manual / Auto", driveSample: "RWD / 4WD", baseFobUsd: 7700, image: firstIsuzuModelPhoto("ISUZU SERIES") },
    { name: "GEMINI", lotsCount: "15", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JT150 / MJ", engineSample: "1.5L–1.6L Petrol", transmissionSample: "Manual / Auto", driveSample: "FWD", baseFobUsd: 3650, image: firstIsuzuModelPhoto("GEMINI") },
    { name: "WIZARD", lotsCount: "11", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UES73 / UES25", engineSample: "3.0L–3.2L Diesel / V6", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 2850, image: firstIsuzuModelPhoto("WIZARD") },
    { name: "MU", lotsCount: "8", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UCS69 / UES", engineSample: "2.8L–3.1L Turbo Diesel", transmissionSample: "Automatic / Manual", driveSample: "4WD", baseFobUsd: 5310, image: firstIsuzuModelPhoto("MU") },
    { name: "VEHICROSS", lotsCount: "7", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UGS25DW", engineSample: "3.2L 6VD1 V6", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 6120, image: firstIsuzuModelPhoto("VEHICROSS") },
    { name: "PIAZZA", lotsCount: "5", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "JR120 / JT22", engineSample: "1.6L–2.0L Petrol", transmissionSample: "Manual / Auto", driveSample: "RWD / AWD", baseFobUsd: 12390, image: firstIsuzuModelPhoto("PIAZZA") },
    { name: "FARGO", lotsCount: "4", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "WFS / NFR", engineSample: "2.4L–2.7L Diesel", transmissionSample: "Manual / Auto", driveSample: "2WD / 4WD", baseFobUsd: 6190, image: firstIsuzuModelPhoto("FARGO") },
    { name: "RODEO", lotsCount: "4", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "TFS55 / TFR", engineSample: "2.5L–3.0L Diesel", transmissionSample: "Manual", driveSample: "4WD", baseFobUsd: 7800, image: firstIsuzuModelPhoto("RODEO") },
    { name: "117", lotsCount: "2", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "PA95 / PA96", engineSample: "1.8L–2.0L DOHC", transmissionSample: "Manual", driveSample: "RWD", baseFobUsd: 10550, image: firstIsuzuModelPhoto("117") },
    { name: "PA", lotsCount: "2", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JT191", engineSample: "1.6L–1.8L Petrol", transmissionSample: "Manual", driveSample: "FWD / AWD", baseFobUsd: 6480, image: firstIsuzuModelPhoto("PA") },
    { name: "GALA", lotsCount: "2", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "RU1 / LV", engineSample: "9.8L–15.2L Coach Diesel", transmissionSample: "Manual / AMT", driveSample: "RWD", baseFobUsd: 19190, image: firstIsuzuModelPhoto("GALA") },
    { name: "ASKA", lotsCount: "2", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JJ120 / CJ", engineSample: "2.0L Petrol", transmissionSample: "Automatic", driveSample: "FWD", baseFobUsd: 3740, image: firstIsuzuModelPhoto("ASKA") },
    { name: "810", lotsCount: "1", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "CXZ / EXZ", engineSample: "10.0L–15.0L Diesel", transmissionSample: "Manual", driveSample: "6x4", baseFobUsd: 9190, image: firstIsuzuModelPhoto("810") },
    { name: "JOURNEY", lotsCount: "1", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "BE4 / SDHW41", engineSample: "3.0L–4.0L Bus Diesel", transmissionSample: "Manual / Auto", driveSample: "RWD", baseFobUsd: 19120, image: firstIsuzuModelPhoto("JOURNEY") },
    { name: "COMO", lotsCount: "1", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "JVW2E26", engineSample: "2.5L Turbo Diesel", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 6720, image: firstIsuzuModelPhoto("COMO") }
  ],
  Volkswagen: [
    { name: "ARTEON R-LINE 4MOTION", lotsCount: "210", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "3HDJHF", engineSample: "2.0L TSI 280PS", transmissionSample: "7-Speed DSG", driveSample: "4MOTION AWD", baseFobUsd: 24800, image: "" },
    { name: "GOLF GTI MK8", lotsCount: "510", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "CDDNP", engineSample: "2.0L TSI", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 25400, image: "" },
    { name: "GOLF R MK8 RHD-JP", lotsCount: "640", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "CDDNFF", engineSample: "2.0L TSI 320PS", transmissionSample: "7-Speed DSG", driveSample: "4MOTION AWD", baseFobUsd: 36400, image: "" },
    { name: "PASSAT VARIANT TDI", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "3CDFG", engineSample: "2.0L TDI Clean Diesel", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 16200, image: "" },
    { name: "POLO GTI", lotsCount: "890", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "AWCZP", engineSample: "2.0L TSI", transmissionSample: "6-Speed DSG", driveSample: "FWD", baseFobUsd: 16200, image: "" },
    { name: "T-CROSS TSI R-LINE", lotsCount: "740", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "C1DKR", engineSample: "1.0L TSI 116PS", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 14900, image: "" },
    { name: "T-ROC R 4MOTION", lotsCount: "520", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A1DNFF", engineSample: "2.0L TSI 300PS", transmissionSample: "7-Speed DSG", driveSample: "AWD", baseFobUsd: 29400, image: "" },
    { name: "TIGUAN R-LINE 4MOTION", lotsCount: "720", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "5NCZE", engineSample: "2.0L TDI / TSI", transmissionSample: "7-Speed DSG", driveSample: "AWD", baseFobUsd: 21900, image: "" },
    { name: "TOURAN TSI HIGHLINE", lotsCount: "590", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "1TCZD", engineSample: "1.4L TSI 7-Seater", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 11800, image: "" }
  ],
  BMW: [
    { name: "118d / M135i xDRIVE", lotsCount: "910", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "F40", engineSample: "2.0L TwinPower Turbo", transmissionSample: "8-Speed Steptronic", driveSample: "FWD / xDrive", baseFobUsd: 21900, image: "" },
    { name: "218d ACTIVE TOURER", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "U06 / F45", engineSample: "2.0L Diesel", transmissionSample: "7-Speed DCT", driveSample: "FWD", baseFobUsd: 14800, image: "" },
    { name: "320d M SPORT RHD-JP", lotsCount: "2,150", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G20 • 5V20", engineSample: "2.0L TwinPower Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "RWD / xDrive", baseFobUsd: 25900, image: "" },
    { name: "420i GRAN COUPE M SPORT", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Sports / Coupe", chassisPrefix: "G26 / F36", engineSample: "2.0L TwinPower", transmissionSample: "8-Speed Steptronic", driveSample: "RWD", baseFobUsd: 26800, image: "" },
    { name: "523d / 530e M SPORT", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G30 / JA20P", engineSample: "2.0L Diesel / Plug-in Hybrid", transmissionSample: "8-Speed Steptronic", driveSample: "RWD", baseFobUsd: 27400, image: "" },
    { name: "740i / 745e M SPORT", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G11 / G70", engineSample: "3.0L Inline-6 Hybrid", transmissionSample: "8-Speed Steptronic", driveSample: "RWD / xDrive", baseFobUsd: 42900, image: "" },
    { name: "M2 COMPETITION", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "F87 / G87", engineSample: "3.0L S55 / S58 Twin-Turbo", transmissionSample: "7-DCT / 6MT", driveSample: "RWD", baseFobUsd: 49800, image: "" },
    { name: "M3 COMPETITION RHD", lotsCount: "185", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "G80", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M Steptronic", driveSample: "M xDrive", baseFobUsd: 64500, image: "" },
    { name: "M4 COUPE RHD", lotsCount: "210", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "G82", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M", driveSample: "RWD", baseFobUsd: 61200, image: "" },
    { name: "X1 xDrive18d M SPORT", lotsCount: "980", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "F48 / U11", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed Auto", driveSample: "xDrive AWD", baseFobUsd: 18400, image: "" },
    { name: "X3 xDrive20d M SPORT", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "G01", engineSample: "2.0L B47 Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "xDrive AWD", baseFobUsd: 28900, image: "" },
    { name: "X5 xDrive35d M SPORT", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "G05", engineSample: "3.0L Straight-6 Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "xDrive AWD", baseFobUsd: 43800, image: "" }
  ],
  Mercedes: [
    { name: "A180 / A200d AMG LINE", lotsCount: "1,140", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "W177", engineSample: "1.3L / 2.0L Clean Diesel", transmissionSample: "7G / 8G-DCT", driveSample: "FWD", baseFobUsd: 18900, image: "" },
    { name: "A45 S AMG 4MATIC+", lotsCount: "310", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "W177", engineSample: "2.0L M139 Hand-Built", transmissionSample: "8G-DCT", driveSample: "4MATIC+", baseFobUsd: 41200, image: "" },
    { name: "C200 AMG LINE RHD-JP", lotsCount: "2,480", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "W206 / W205", engineSample: "1.5L ISG Mild Hybrid", transmissionSample: "9G-TRONIC", driveSample: "RWD", baseFobUsd: 33400, image: "" },
    { name: "CLA 200d SHOOTING BRAKE", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "X118", engineSample: "2.0L Clean Diesel", transmissionSample: "8G-DCT", driveSample: "FWD", baseFobUsd: 24500, image: "" },
    { name: "E220d / E300 AMG LINE", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "W213", engineSample: "2.0L OM654 Diesel", transmissionSample: "9G-TRONIC", driveSample: "RWD", baseFobUsd: 28900, image: "" },
    { name: "G63 AMG / G400d", lotsCount: "412", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "W463A", engineSample: "4.0L V8 Biturbo / 3.0L D", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 112000, image: "" },
    { name: "GLA 200d 4MATIC", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "H247", engineSample: "2.0L Diesel AMG Line", transmissionSample: "8G-DCT", driveSample: "4MATIC", baseFobUsd: 24900, image: "" },
    { name: "GLB 200d AMG LINE", lotsCount: "720", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "X247", engineSample: "2.0L 7-Seater Diesel", transmissionSample: "8G-DCT", driveSample: "FWD / 4MATIC", baseFobUsd: 29400, image: "" },
    { name: "GLC 220d 4MATIC COUPE", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "X253 / C254", engineSample: "2.0L OM654 Diesel", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 34800, image: "" },
    { name: "GLE 400d AMG LINE", lotsCount: "490", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "W167", engineSample: "2.9L Straight-6 Diesel", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 54200, image: "" },
    { name: "S500 LONG AMG LINE", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "W223", engineSample: "3.0L Inline-6 ISG", transmissionSample: "9G-TRONIC", driveSample: "4MATIC", baseFobUsd: 71500, image: "" },
    { name: "V220d AVANTGARDE LONG", lotsCount: "520", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "W447", engineSample: "2.0L Clean Diesel 7-Seater", transmissionSample: "9G-TRONIC", driveSample: "RWD", baseFobUsd: 36900, image: "" }
  ],
  Audi: [
    { name: "A3 SPORTBACK 30 TFSI", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GYDLA", engineSample: "1.0L / 1.5L Mild Hybrid", transmissionSample: "7-Speed S tronic", driveSample: "FWD", baseFobUsd: 16900, image: "" },
    { name: "A4 AVANT S LINE", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "8WCVN", engineSample: "2.0L TFSI / TDI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 22900, image: "" },
    { name: "A5 SPORTBACK S LINE", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Sports / Coupe", chassisPrefix: "F5DEY", engineSample: "2.0L TDI quattro", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 26400, image: "" },
    { name: "A6 / S6 AVANT", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "F2DKNS", engineSample: "2.0L TDI / 3.0L TFSI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 31800, image: "" },
    { name: "Q2 35 TDI", lotsCount: "690", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GAD", engineSample: "2.0L TDI", transmissionSample: "7-Speed S tronic", driveSample: "FWD", baseFobUsd: 16400, image: "" },
    { name: "Q3 SPORTBACK 35 TDI", lotsCount: "540", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "F3DFGF", engineSample: "2.0L TDI quattro", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 25800, image: "" },
    { name: "Q5 40 TDI QUATTRO", lotsCount: "640", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "FYDETA", engineSample: "2.0L Clean Diesel", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 28900, image: "" },
    { name: "Q7 55 TFSI S LINE", lotsCount: "620", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "4MCREA", engineSample: "3.0L V6 Turbo", transmissionSample: "8-Speed tiptronic", driveSample: "quattro", baseFobUsd: 39400, image: "" },
    { name: "RS3 SPORTBACK", lotsCount: "194", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GYDNWF", engineSample: "2.5L 5-Cylinder TFSI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 49800, image: "" },
    { name: "TT COUPE S LINE", lotsCount: "290", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "FVCJS", engineSample: "2.0L TFSI quattro", transmissionSample: "6-Speed S tronic", driveSample: "quattro", baseFobUsd: 24500, image: "" }
  ],
  Volvo: [
    { name: "V40 D4 INSCRIPTION", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "MD4204T", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed Geartronic", driveSample: "FWD", baseFobUsd: 11200, image: "" },
    { name: "V60 POLESTAR RHD", lotsCount: "626", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZB420P", engineSample: "2.0L T8 Plug-in Hybrid", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 28900, image: "" },
    { name: "V90 CROSS COUNTRY", lotsCount: "210", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "PB420", engineSample: "2.0L B5 Mild Hybrid", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 31400, image: "" },
    { name: "XC40 RECHARGE / B4", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "XB420TXCM", engineSample: "2.0L Mild Hybrid", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 24200, image: "" },
    { name: "XC60 ULTRA B5", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UB420TXCM", engineSample: "2.0L B5 AWD", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 31800, image: "" },
    { name: "XC90 RECHARGE T8", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "LB420XCP", engineSample: "2.0L Plug-in Hybrid 7-Seater", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 42500, image: "" }
  ],
  "Land Rover": [
    { name: "DEFENDER 110 X-DYNAMIC", lotsCount: "1,380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LE72XAB", engineSample: "3.0L Ingenium Diesel D300", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 59800, image: "" },
    { name: "DEFENDER 90 HSE", lotsCount: "340", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LE62XAA", engineSample: "2.0L P300 / 3.0L D250", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 51200, image: "" },
    { name: "DISCOVERY SPORT HSE", lotsCount: "640", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LC2XA", engineSample: "2.0L Ingenium D200", transmissionSample: "9-Speed Auto", driveSample: "AWD", baseFobUsd: 24900, image: "" },
    { name: "RANGE ROVER EVOQUE", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LZ2XA", engineSample: "2.0L Ingenium", transmissionSample: "9-Speed Auto", driveSample: "AWD", baseFobUsd: 27400, image: "" },
    { name: "RANGE ROVER SPORT SVR", lotsCount: "590", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LW5SA / L1", engineSample: "3.0L D300 / 5.0L V8", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 56400, image: "" },
    { name: "RANGE ROVER VELAR", lotsCount: "620", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LY2NA", engineSample: "2.0L R-Dynamic D200", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 34800, image: "" },
    { name: "RANGE ROVER VOGUE", lotsCount: "940", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "LG3SB", engineSample: "3.0L MHEV / 4.4L V8", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 78500, image: "" }
  ],
  Ford: [
    { name: "BRONCO WILDTRAK", lotsCount: "110", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "1FMDE", engineSample: "2.7L EcoBoost V6", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 46800, image: "" },
    { name: "ECOSPORT TITANIUM", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MAJ", engineSample: "1.0L EcoBoost / 1.5L", transmissionSample: "6-Speed Auto", driveSample: "FWD", baseFobUsd: 9800, image: "" },
    { name: "EXPLORER TITANIUM", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "1FM5K8", engineSample: "2.3L EcoBoost", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 23400, image: "" },
    { name: "FIESTA ST-LINE", lotsCount: "190", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "WF0JXX", engineSample: "1.0L EcoBoost", transmissionSample: "6-Speed PowerShift", driveSample: "FWD", baseFobUsd: 7900, image: "" },
    { name: "MUSTANG GT V8", lotsCount: "680", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "S550", engineSample: "5.0L Coyote V8", transmissionSample: "10-Speed Auto", driveSample: "RWD", baseFobUsd: 33900, image: "" },
    { name: "RANGER WILDTRAK / RAPTOR", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "PX3", engineSample: "2.0L Bi-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 28500, image: "" }
  ],
  Peugeot: [
    { name: "2008 GT BLUEHDI", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P24YH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16200, image: "" },
    { name: "208 GT RHD-JP", lotsCount: "480", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "P21HN05", engineSample: "1.2L PureTech Turbo", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 13400, image: "" },
    { name: "3008 GT BLUEHDI", lotsCount: "520", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P84AH01", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18900, image: "" },
    { name: "308 SW GT HYBRID", lotsCount: "340", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "P52YH01", engineSample: "1.5L Diesel / PHEV", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 19400, image: "" },
    { name: "5008 GT 7-SEATER", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P87AH01", engineSample: "2.0L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 21400, image: "" },
    { name: "508 GT FASTBACK", lotsCount: "263", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "R83G06", engineSample: "1.6L Hybrid", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 22100, image: "" }
  ],
  Jeep: [
    { name: "CHEROKEE", lotsCount: "118", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KL / LHD & RHD", engineSample: "2,000cc–3,200cc Petrol & Diesel", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 4200, image: firstJeepModelPhoto("CHEROKEE") },
    { name: "COMPASS", lotsCount: "83", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MP / MK", engineSample: "1,400cc / 2,000cc / 2,360cc", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 3300, image: firstJeepModelPhoto("COMPASS") },
    { name: "GLADIATOR", lotsCount: "33", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "JT 3.6L", engineSample: "3,604cc V6 Petrol", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 25500, image: firstJeepModelPhoto("GLADIATOR") },
    { name: "GRAND CHEROKEE", lotsCount: "166", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "WK2 / WL", engineSample: "3.0L CRD / 3.6L V6 / 6.1L–6.4L SRT8", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 6880, image: firstJeepModelPhoto("GRAND CHEROKEE") }
  ],
  Citroen: [
    { name: "BERLINGO SHINE XTR", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "K9CYH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16900, image: "" },
    { name: "C3 SHINE", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "B6HN05", engineSample: "1.2L PureTech", transmissionSample: "6-Speed EAT6", driveSample: "FWD", baseFobUsd: 10400, image: "" },
    { name: "C4 SHINE BLUEHDI", lotsCount: "240", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "C41YH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16800, image: "" },
    { name: "C5 AIRCROSS SHINE", lotsCount: "294", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "C84AH01", engineSample: "2.0L Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18400, image: "" },
    { name: "GRAND C4 SPACETOURER", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "B787AH01", engineSample: "2.0L Clean Diesel 7-Seater", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 15200, image: "" }
  ],
  Jaguar: [
    { name: "E PACE", lotsCount: "69", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DF2NA", engineSample: "2,000cc Diesel / Petrol", transmissionSample: "Automatic", driveSample: "AWD", baseFobUsd: 10600, image: firstJaguarModelPhoto("E PACE") },
    { name: "F PACE", lotsCount: "129", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DC2NA / DC3VA", engineSample: "2,000cc / 3,000cc / 5,000cc", transmissionSample: "Automatic", driveSample: "AWD", baseFobUsd: 14900, image: firstJaguarModelPhoto("F PACE") },
    { name: "F TYPE", lotsCount: "44", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "J60MA", engineSample: "2,000cc / 3,000cc / 5,000cc", transmissionSample: "Automatic", driveSample: "RWD / AWD", baseFobUsd: 24500, image: firstJaguarModelPhoto("F TYPE") },
    { name: "I PACE", lotsCount: "11", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "EA", engineSample: "Dual-Motor Electric EV", transmissionSample: "Automatic", driveSample: "AWD", baseFobUsd: 17500, image: firstJaguarModelPhoto("I PACE") },
    { name: "S TYPE", lotsCount: "12", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "J01FA", engineSample: "3,000cc / 4,200cc V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 4900, image: firstJaguarModelPhoto("S TYPE") },
    { name: "SOVEREIGN", lotsCount: "10", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JLGA", engineSample: "3,200cc / 4,000cc V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 11800, image: firstJaguarModelPhoto("SOVEREIGN") },
    { name: "X TYPE", lotsCount: "20", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "J51XA", engineSample: "2,000cc / 3,000cc V6", transmissionSample: "Automatic", driveSample: "AWD / FWD", baseFobUsd: 3900, image: firstJaguarModelPhoto("X TYPE") },
    { name: "XE", lotsCount: "71", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JA2NA", engineSample: "2,000cc Diesel / Petrol", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 7800, image: firstJaguarModelPhoto("XE") },
    { name: "XF", lotsCount: "120", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "JB2NA / J05FA", engineSample: "2,000cc / 3,000cc / 5,000cc", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 7900, image: firstJaguarModelPhoto("XF") },
    { name: "XF SPORTBRAKE", lotsCount: "12", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "JB2NAW", engineSample: "2,000cc Clean Diesel", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 11200, image: firstJaguarModelPhoto("XF SPORTBRAKE") },
    { name: "XJ", lotsCount: "71", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "J12LA / J72RA", engineSample: "2,990cc / 5,000cc V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 11900, image: firstJaguarModelPhoto("XJ") },
    { name: "XJS", lotsCount: "11", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "JDW / JDS", engineSample: "4,000cc I6 / 5,300cc V12", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 9800, image: firstJaguarModelPhoto("XJS") },
    { name: "XK", lotsCount: "5", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "J435A / J412A", engineSample: "4,200cc / 5,000cc V8", transmissionSample: "Automatic", driveSample: "RWD", baseFobUsd: 16800, image: firstJaguarModelPhoto("XK") }
  ],
  Hyundai: [
    { name: "IONIQ 5 LOUNGE AWD", lotsCount: "140", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "NE", engineSample: "72.6 kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 26400, image: "" },
    { name: "IONIQ 6 FIRST EDITION", lotsCount: "68", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "CE", engineSample: "77.4 kWh Long Range EV", transmissionSample: "Single-Speed", driveSample: "RWD / AWD", baseFobUsd: 28900, image: "" },
    { name: "KONA ELECTRIC", lotsCount: "95", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "SX2", engineSample: "64.8 kWh EV", transmissionSample: "Single-Speed", driveSample: "FWD", baseFobUsd: 22900, image: "" },
    { name: "SANTA FE HYBRID", lotsCount: "130", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "MX5", engineSample: "1.6L T-GDi Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 31200, image: "" },
    { name: "STARIA LOUNGE", lotsCount: "90", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "US4", engineSample: "2.2L CRDi / 3.5L V6", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 29400, image: "" },
    { name: "TUCSON HYBRID", lotsCount: "180", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "NX4", engineSample: "1.6L T-GDi Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 23500, image: "" }
  ],
  Kia: [
    { name: "CARNIVAL HI-LIMOUSINE", lotsCount: "140", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "KA4", engineSample: "2.2L Smartstream Diesel", transmissionSample: "8-Speed Auto", driveSample: "FWD", baseFobUsd: 32500, image: "" },
    { name: "EV6 GT-LINE", lotsCount: "125", bodyType: "JDM SPORTS", bodyStyle: "SUV / 4x4", chassisPrefix: "CV", engineSample: "77.4 kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 28400, image: "" },
    { name: "EV9 EARTH AWD", lotsCount: "64", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MV", engineSample: "99.8 kWh Electric SUV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 49800, image: "" },
    { name: "NIRO HYBRID / EV", lotsCount: "190", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "SG2", engineSample: "1.6L Hybrid", transmissionSample: "6-Speed DCT", driveSample: "FWD", baseFobUsd: 20400, image: "" },
    { name: "SORENTO HYBRID", lotsCount: "160", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "MQ4", engineSample: "1.6L T-GDi HEV", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 27900, image: "" },
    { name: "SPORTAGE NQ5", lotsCount: "210", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "NQ5", engineSample: "1.6L Turbo Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 24200, image: "" }
  ]
};

const TRIMS_BY_VARIANT = [
  { grade: "5" as const, ext: "A", yrOffset: 1, km: 8400, mult: 1.12, house: "YOKOHAMA YARD", tag: "SHOWROOM 5A", status: "IN YOKOHAMA YARD" },
  { grade: "4.5" as const, ext: "A", yrOffset: 0, km: 19200, mult: 1.0, house: "TOKYO BAY YARD", tag: "VERIFIED ONE-OWNER", status: "READY TO EXPORT" },
  { grade: "4.5" as const, ext: "B", yrOffset: -1, km: 29800, mult: 0.91, house: "KOBE YARD", tag: "DEALER HISTORY", status: "READY FOR KARACHI" },
  { grade: "4" as const, ext: "B", yrOffset: -2, km: 41500, mult: 0.82, house: "NAGOYA YARD", tag: "EXPORT VALUE SPEC", status: "IN YOKOHAMA YARD" },
  { grade: "4.5" as const, ext: "A", yrOffset: -1, km: 24100, mult: 0.95, house: "OSAKA YARD", tag: "AERO / FACTORY SPEC", status: "KARACHI READY SPEC" },
  { grade: "4" as const, ext: "B", yrOffset: -3, km: 52600, mult: 0.74, house: "KANTO YARD", tag: "EXPORT SPECIAL", status: "READY TO EXPORT" }
];

const COLORS = [
  "Precious White Pearl",
  "Obsidian Black Metallic",
  "Graphite Silver",
  "Deep Slate Grey",
  "Mineral Titanium",
  "Midnight Emerald"
];

export function modelImageKey(brandName: string, modelName: string): string {
  return `${brandName.trim().toLowerCase()}::${modelName.trim().toUpperCase()}`;
}

export function stockImageKey(stockNumber: string): string {
  return `stock::${stockNumber.trim().toUpperCase()}`;
}

interface CsvCatalogAdapter {
  brandName: string;
  records: { s: string; m: string }[];
  getPrimary: (rec: never) => string;
  firstModelPhoto: (model: string) => string;
  expand: (rec: never, imageOverride?: string) => Vehicle;
}

const CSV_CATALOG_ADAPTERS: Record<string, CsvCatalogAdapter> = {
  jaguar: {
    brandName: "Jaguar",
    records: JAGUAR_CSV_RECORDS,
    getPrimary: getJaguarPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstJaguarModelPhoto,
    expand: expandJaguarRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  jeep: {
    brandName: "Jeep",
    records: JEEP_CSV_RECORDS,
    getPrimary: getJeepPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstJeepModelPhoto,
    expand: expandJeepRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  lexus: {
    brandName: "Lexus",
    records: LEXUS_CSV_RECORDS,
    getPrimary: getLexusPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstLexusModelPhoto,
    expand: expandLexusRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  isuzu: {
    brandName: "Isuzu",
    records: ISUZU_CSV_RECORDS,
    getPrimary: getIsuzuPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstIsuzuModelPhoto,
    expand: expandIsuzuRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  toyota: {
    brandName: "Toyota",
    records: TOYOTA_CSV_RECORDS,
    getPrimary: getToyotaPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstToyotaModelPhoto,
    expand: expandToyotaRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  honda: {
    brandName: "Honda",
    records: HONDA_CSV_RECORDS,
    getPrimary: getHondaPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstHondaModelPhoto,
    expand: expandHondaRecord as (rec: never, imageOverride?: string) => Vehicle
  }
};

export function getCarsForSelectedModel(
  brandName: string,
  model: MakerModelEntry,
  liveVehicles: Vehicle[],
  customModelImage?: string,
  allModelImages?: Record<string, string>
): Vehicle[] {
  const brandLower = brandName.toLowerCase();
  const modelWords = model.name
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 2 && w !== "hybrid");

  const directMatches = liveVehicles.filter((v) => {
    if (v.brand.toLowerCase() !== brandLower) return false;
    const titleLower = v.title.toLowerCase();
    return modelWords.every((w) => titleLower.includes(w));
  });

  const adapter = CSV_CATALOG_ADAPTERS[brandLower];
  if (adapter) {
    const modelUpper = model.name.trim().toUpperCase();
    const csvMatches = adapter.records
      .filter((r) => r.m === modelUpper)
      .map((rec) => {
        const perStock = allModelImages?.[stockImageKey(rec.s)];
        const csvPrimary = adapter.getPrimary(rec as never);
        const imageOverride = perStock || (csvPrimary ? undefined : customModelImage || model.image || "");
        return adapter.expand(rec as never, imageOverride);
      });
    if (csvMatches.length > 0) {
      return [...directMatches, ...csvMatches];
    }
  }

  const resolvedImage = customModelImage || model.image || "";
  const baseYear = 2023;
  const generated: Vehicle[] = TRIMS_BY_VARIANT.map((variant, idx) => {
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
      lotNumber: `STK #NX${lotNum}`,
      status: variant.status,
      fobUsd: Math.round((model.baseFobUsd * variant.mult) / 100) * 100,
      image: resolvedImage,
      description: `Hand-inspected Grade ${variant.grade}${variant.ext} Japanese domestic ${brandName} ${model.name} (${model.chassisPrefix}) ready in stock at ${variant.house}. Complete with JEVIC odometer certification and full inspection sheet.`,
      notes: [
        `Yard Inspection Report (${variant.house}) included`,
        `Verified ${variant.km.toLocaleString()} km odometer via JEVIC Yokohama`,
        `${model.engineSample} • ${model.transmissionSample}`,
        `Eligible for direct Ro-Ro sailing from Yokohama Daikoku Pier`
      ]
    };
  });

  return [...directMatches, ...generated];
}

export function getCarDetailHref(vehicle: Pick<Vehicle, "id" | "model">, modelName?: string): string {
  const m = modelName || vehicle.model;
  const query = new URLSearchParams({ id: vehicle.id });
  if (m) query.set("model", m);
  return `/car?${query.toString()}`;
}

export function findVehicleById(
  rawId: string,
  liveVehicles: Vehicle[],
  allModelImages?: Record<string, string>
): Vehicle | null {
  const target = rawId.trim().toLowerCase();
  if (!target) return null;

  // 1. Live uploaded / default showcase vehicles
  const direct = liveVehicles.find(
    (v) =>
      v.id.toLowerCase() === target ||
      v.slug?.toLowerCase() === target ||
      v.stockId?.toLowerCase() === target
  );
  if (direct) return direct;

  // 2. Imported Jaguar, Jeep, Lexus, Isuzu & Toyota CSV pools
  for (const [brandKey, adapter] of Object.entries(CSV_CATALOG_ADAPTERS)) {
    const match = adapter.records.find(
      (r) => `${brandKey}-${r.s.toLowerCase()}` === target || r.s.toLowerCase() === target
    );
    if (match) {
      const perStock = allModelImages?.[stockImageKey(match.s)];
      const csvPrimary = adapter.getPrimary(match as never);
      const modelCover =
        allModelImages?.[modelImageKey(adapter.brandName, match.m)] || adapter.firstModelPhoto(match.m);
      const imageOverride = perStock || (csvPrimary ? undefined : modelCover || "");
      return adapter.expand(match as never, imageOverride);
    }
  }

  // 3. Generated 24-brand catalog units (<brand>-<model-slug>-lot-<1..6>)
  for (const [brandName, models] of Object.entries(MAKER_MODELS)) {
    const brandLower = brandName.toLowerCase();
    for (const model of models) {
      const cleanSlug = model.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const prefix = `${brandLower}-${cleanSlug}-lot-`;
      if (target.startsWith(prefix)) {
        const customImg = allModelImages?.[modelImageKey(brandName, model.name)];
        const list = getCarsForSelectedModel(brandName, model, liveVehicles, customImg, allModelImages);
        const found = list.find((item) => item.id.toLowerCase() === target);
        if (found) return found;
      }
    }
  }

  return null;
}
