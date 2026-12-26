import type { Vehicle } from "@/types";
import {
  ensureHondaCatalogLoaded,
  expandHondaRecord,
  getHondaPrimaryImage,
  getHondaRecords,
  isHondaCatalogLoaded
} from "./hondaCatalogData";
import {
  ensureHyundaiCatalogLoaded,
  expandHyundaiRecord,
  getHyundaiPrimaryImage,
  getHyundaiRecords,
  isHyundaiCatalogLoaded
} from "./hyundaiCatalogData";
import { expandIsuzuRecord, firstIsuzuModelPhoto, getIsuzuPrimaryImage, ISUZU_CSV_RECORDS } from "./isuzuCatalogData";
import { expandJaguarRecord, firstJaguarModelPhoto, getJaguarPrimaryImage, JAGUAR_CSV_RECORDS } from "./jaguarCatalogData";
import { expandJeepRecord, firstJeepModelPhoto, getJeepPrimaryImage, JEEP_CSV_RECORDS } from "./jeepCatalogData";
import { expandLexusRecord, firstLexusModelPhoto, getLexusPrimaryImage, LEXUS_CSV_RECORDS } from "./lexusCatalogData";
import {
  ensureMercedesCatalogLoaded,
  expandMercedesRecord,
  getMercedesPrimaryImage,
  getMercedesRecords,
  isMercedesCatalogLoaded
} from "./mercedesCatalogData";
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
    { name: "ALLION", lotsCount: "940", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT260 / NZT260", engineSample: "1.5L / 1.8L Valvematic", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AZ7672/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ALPHARD", lotsCount: "3,883", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "AGH30W / ANH20W", engineSample: "2.4L / 2.5L / 3.5L V6", transmissionSample: "AT / CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 2000, image: firstToyotaModelPhoto("ALPHARD") },
    { name: "ALPHARD HYBRID", lotsCount: "1,682", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AYH30W / ATH20W", engineSample: "2.5L E-Four Hybrid", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 3560, image: "https://img.sbtjapan.com/dealercarphoto/DCH4359/f.jpg?v=20261227&imwidth=640" },
    { name: "ALTEZZA", lotsCount: "77", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "SXE10 / GXE10", engineSample: "2.0L 3S-GE BEAMS / 1G-FE", transmissionSample: "6-Speed Manual / AT", driveSample: "RWD / 2WD", baseFobUsd: 3556, image: firstToyotaModelPhoto("ALTEZZA") },
    { name: "AQUA", lotsCount: "3,910", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "NHP10 / MXPK11", engineSample: "1.5L THS-II Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 7800, image: "https://img.sbtjapan.com/img/carphoto/AZ7801/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ARISTO", lotsCount: "104", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZS161 / JZS160", engineSample: "3.0L 2JZ-GTE / 2JZ-GE", transmissionSample: "AT / MT", driveSample: "RWD / 2WD", baseFobUsd: 4139, image: firstToyotaModelPhoto("ARISTO") },
    { name: "AURIS", lotsCount: "132", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NRE185H / ZWE186H", engineSample: "1.2L Turbo / 1.8L Hybrid", transmissionSample: "CVT / e-CVT", driveSample: "FWD / 4WD", baseFobUsd: 3649, image: "https://img.sbtjapan.com/img/carphoto/AZ7398/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "AVENSIS", lotsCount: "190", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT272W", engineSample: "2.0L 3ZR-FAE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9200, image: "https://img.sbtjapan.com/dealercarphoto/DCB2593/f.jpg?v=20261227&imwidth=640" },
    { name: "BB", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "QNC20 / QNC21", engineSample: "1.3L / 1.5L DOHC", transmissionSample: "4-Speed Auto", driveSample: "FWD", baseFobUsd: 5400, image: "https://img.sbtjapan.com/dealercarphoto/DBZ9598/f.jpg?v=20261227&imwidth=640" },
    { name: "BELTA", lotsCount: "340", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "KSP92 / SCP92", engineSample: "1.0L / 1.3L VVT-i", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5200, image: "https://img.sbtjapan.com/img/carphoto/AZ3130/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "BLADE", lotsCount: "110", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "AZE156H / GRE156H", engineSample: "2.4L / 3.5L V6", transmissionSample: "6-Speed Auto", driveSample: "FWD", baseFobUsd: 6900, image: "https://img.sbtjapan.com/img/carphoto/AZ6814/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "C-HR", lotsCount: "947", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ZYX10 / NGX50", engineSample: "1.8L Hybrid / 1.2L Turbo", transmissionSample: "AT / 6MT", driveSample: "2WD / 4WD", baseFobUsd: 7404, image: "https://img.sbtjapan.com/img/carphoto/AZ5990/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CALDINA", lotsCount: "175", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ST246W", engineSample: "2.0L 3S-GTE GT-Four", transmissionSample: "4AT / Super ECT", driveSample: "4WD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/dealercarphoto/DBP3836/f.jpg?v=20261227&imwidth=640" },
    { name: "CAMRY", lotsCount: "832", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AXVH70 / ACV40", engineSample: "2.5L Dynamic Force Hybrid / 2.4L", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 3550, image: firstToyotaModelPhoto("CAMRY") },
    { name: "CELICA", lotsCount: "138", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZZT231", engineSample: "1.8L VVTL-i 2ZZ-GE", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 12400, image: "https://img.sbtjapan.com/dealercarphoto/DCB4794/f.jpg?v=20261227&imwidth=640" },
    { name: "CENTURY", lotsCount: "74", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GZG50 / UWG60", engineSample: "5.0L V12 / V8 Hybrid", transmissionSample: "e-CVT / 6AT", driveSample: "RWD", baseFobUsd: 39800, image: "https://img.sbtjapan.com/dealercarphoto/DCH5694/f.jpg?v=20261227&imwidth=640" },
    { name: "CHASER", lotsCount: "125", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZX100", engineSample: "2.5L 1JZ-GTE VVT-i Turbo", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 24900, image: "https://img.sbtjapan.com/dealercarphoto/DBV5678/f.jpg?v=20261227&imwidth=640" },
    { name: "COASTER BUS", lotsCount: "310", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZB70 / HZB50", engineSample: "4.0L N04C / 4.2L 1HZ", transmissionSample: "5MT / 6AT", driveSample: "2WD", baseFobUsd: 34500, image: "https://img.sbtjapan.com/img/carphoto/AY6822/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA", lotsCount: "558", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZWE211 / ZRE212 / NZE121", engineSample: "1.5L / 1.8L / Hybrid THS-II", transmissionSample: "AT / MT", driveSample: "2WD / 4WD", baseFobUsd: 2384, image: firstToyotaModelPhoto("COROLLA") },
    { name: "COROLLA AXIO", lotsCount: "1,480", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "NKE165 / NRE161", engineSample: "1.5L Hybrid / 1.5L VVT-i", transmissionSample: "e-CVT / CVT", driveSample: "FWD / 4WD", baseFobUsd: 7900, image: "https://img.sbtjapan.com/img/carphoto/AZ6853/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA CROSS", lotsCount: "394", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ZVG11", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 19800, image: "https://img.sbtjapan.com/img/carphoto/AY7625/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA FIELDER", lotsCount: "543", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "NKE165G / NZE161G", engineSample: "1.5L Hybrid / 1.8L Wagon", transmissionSample: "AT / MT", driveSample: "2WD / 4WD", baseFobUsd: 1854, image: "https://img.sbtjapan.com/img/carphoto/AY2756/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA RUMION", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NZE151N / ZRE152N", engineSample: "1.5L / 1.8L Valvematic", transmissionSample: "Super CVT-i", driveSample: "FWD", baseFobUsd: 6800, image: "https://img.sbtjapan.com/img/carphoto/AZ4122/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA SPORT", lotsCount: "640", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ZWE211H / NRE210H", engineSample: "1.8L Hybrid / 1.2L Turbo", transmissionSample: "e-CVT / 6iMT", driveSample: "FWD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/img/carphoto/AX2304/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COROLLA TOURING", lotsCount: "720", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZWE211W", engineSample: "1.8L Hybrid", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 15800, image: "https://img.sbtjapan.com/img/carphoto/AY2636/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CROWN", lotsCount: "1,290", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AZSH20", engineSample: "2.5L Dynamic Force Hybrid", transmissionSample: "e-CVT", driveSample: "RWD", baseFobUsd: 26900, image: "/images/car-crown.jpg" },
    { name: "CROWN ATHLETE", lotsCount: "1,420", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "GRS214 / AWS210", engineSample: "3.5L V6 / 2.5L Hybrid", transmissionSample: "8-Speed Auto / e-CVT", driveSample: "RWD", baseFobUsd: 17400, image: "https://img.sbtjapan.com/img/carphoto/AZ7645/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CROWN CROSSOVER", lotsCount: "436", bodyType: "LUXURY SEDANS", bodyStyle: "SUV / 4x4", chassisPrefix: "TZSH35", engineSample: "2.4L Dual Boost Hybrid", transmissionSample: "Direct-Shift 6AT", driveSample: "E-Four Advanced", baseFobUsd: 38200, image: "https://img.sbtjapan.com/dealercarphoto/DCZ3543/f.jpg?v=20261227&imwidth=640" },
    { name: "CROWN MAJESTA", lotsCount: "380", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GWS214 / URS206", engineSample: "3.5L V6 Hybrid / 4.6L V8", transmissionSample: "e-CVT / 8AT", driveSample: "RWD", baseFobUsd: 21500, image: "https://img.sbtjapan.com/dealercarphoto/DBQ6847/f.jpg?v=20261227&imwidth=640" },
    { name: "CROWN ROYAL", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GRS210 / AWS210", engineSample: "2.5L V6 / Hybrid", transmissionSample: "6AT / e-CVT", driveSample: "RWD", baseFobUsd: 15200, image: "https://img.sbtjapan.com/img/carphoto/AZ7645/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CROWN SPORT", lotsCount: "185", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "AZSH36W", engineSample: "2.5L Hybrid / PHEV", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 42500, image: "https://img.sbtjapan.com/dealercarphoto/DCT5683/f.jpg?v=20261227&imwidth=640" },
    { name: "DYNA TRUCK", lotsCount: "1,190", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU600 / KDY231", engineSample: "4.0L N04C / 3.0L 1KD", transmissionSample: "5MT / 6AMT", driveSample: "2WD / 4WD", baseFobUsd: 18400, image: "https://img.sbtjapan.com/img/carphoto/AZ4625/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ESQUIRE", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZWR80G / ZRR80G", engineSample: "1.8L Hybrid / 2.0L Gi", transmissionSample: "e-CVT / CVT", driveSample: "FWD", baseFobUsd: 17900, image: "https://img.sbtjapan.com/img/carphoto/AZ4553/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ESTIMA", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ACR50W / AHR20W", engineSample: "2.4L 2AZ-FE / E-Four Hybrid", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 13200, image: "https://img.sbtjapan.com/img/carphoto/AW0170/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "FJ CRUISER", lotsCount: "388", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GSJ15W", engineSample: "4.0L V6 Dual VVT-i", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 25600, image: "https://img.sbtjapan.com/img/carphoto/AZ1840/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "FORTUNER", lotsCount: "2,107", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GUN156", engineSample: "2.8L D-4D Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 31500, image: "https://img.sbtjapan.com/img/carphoto/AV3648/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "GR 86", lotsCount: "433", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZN8", engineSample: "2.4L Boxer FA24", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 15548, image: firstToyotaModelPhoto("GR 86") },
    { name: "GR COROLLA", lotsCount: "48", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GZEA14H", engineSample: "1.6L G16E-GTS 304PS", transmissionSample: "6-Speed iMT", driveSample: "GR-FOUR AWD", baseFobUsd: 39800, image: "https://img.sbtjapan.com/img/carphoto/AZ1701/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "GR YARIS", lotsCount: "130", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GXPA16", engineSample: "1.6L G16E-GTS Turbo", transmissionSample: "6-Speed iMT", driveSample: "GR-FOUR AWD", baseFobUsd: 31800, image: "https://img.sbtjapan.com/dealercarphoto/DDR3467/f.jpg?v=20261227&imwidth=640" },
    { name: "GRANACE", lotsCount: "140", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "GDH303W", engineSample: "2.8L 1GD-FTV Premium", transmissionSample: "6-Speed Auto", driveSample: "RWD", baseFobUsd: 36900, image: "https://img.sbtjapan.com/img/carphoto/AW6868/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HARRIER", lotsCount: "2,156", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXUA80 / ZSU60W", engineSample: "2.0L Dynamic Force", transmissionSample: "Direct-Shift CVT", driveSample: "2WD / AWD", baseFobUsd: 24700, image: "https://img.sbtjapan.com/img/carphoto/AY2399/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HARRIER HYBRID", lotsCount: "1,153", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "AXUH80", engineSample: "2.5L Hybrid E-Four", transmissionSample: "e-CVT", driveSample: "E-Four AWD", baseFobUsd: 28900, image: "https://img.sbtjapan.com/img/carphoto/AY8913/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIACE COMMUTER", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "TRH223B / GDH223B", engineSample: "2.7L Petrol / 2.8L Diesel", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 22800, image: "https://img.sbtjapan.com/img/carphoto/AY7572/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIACE TRUCK", lotsCount: "420", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "TRY230 / KDY231", engineSample: "2.0L Petrol / 3.0L Diesel", transmissionSample: "5MT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 11800, image: "https://img.sbtjapan.com/img/carphoto/AU0618/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIACE VAN", lotsCount: "4,019", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "GDH201V / KDH201V", engineSample: "2.8L / 3.0L Clean Diesel", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 19200, image: "https://img.sbtjapan.com/img/carphoto/AZ5881/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIACE WAGON", lotsCount: "1,180", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "TRH214W", engineSample: "2.7L GL 10-Seater", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 21400, image: "https://img.sbtjapan.com/img/carphoto/AZ7078/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HILUX REVO", lotsCount: "2,910", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "GUN125", engineSample: "2.4L / 2.8L Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 29800, image: "https://img.sbtjapan.com/img/carphoto/AZ1100/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HILUX SURF", lotsCount: "209", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "TRN215W", engineSample: "2.7L 2TR-FE", transmissionSample: "4-Speed Auto", driveSample: "4WD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/img/carphoto/AZ2406/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "IQ", lotsCount: "210", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "KGJ10 / NGJ10", engineSample: "1.0L / 1.3L 4-Seater", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5900, image: "https://img.sbtjapan.com/img/carphoto/AY2524/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ISIS", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZGM10W", engineSample: "1.8L / 2.0L Platana", transmissionSample: "Super CVT-i", driveSample: "FWD", baseFobUsd: 6800, image: "https://img.sbtjapan.com/img/carphoto/AZ1586/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "IST", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NCP110 / NCP60", engineSample: "1.3L / 1.5L VVT-i", transmissionSample: "CVT / 4AT", driveSample: "FWD", baseFobUsd: 5800, image: "https://img.sbtjapan.com/img/carphoto/AZ3389/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER 100", lotsCount: "340", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UZJ100W / HDJ101K", engineSample: "4.7L 2UZ-FE / 4.2L 1HD-FTE", transmissionSample: "5-Speed Auto", driveSample: "4WD", baseFobUsd: 24500, image: "https://img.sbtjapan.com/img/carphoto/AZ2550/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER 200", lotsCount: "615", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "URJ202W", engineSample: "4.6L 1UR-FE V8 ZX", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 42800, image: "https://img.sbtjapan.com/img/carphoto/AZ2550/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER 250", lotsCount: "720", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ250W", engineSample: "2.8L 1GD-FTV Diesel", transmissionSample: "8-Speed Auto", driveSample: "4WD", baseFobUsd: 56400, image: "https://img.sbtjapan.com/img/carphoto/AZ1465/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER 300 ZX", lotsCount: "1,275", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "FJA300W", engineSample: "3.3L V6 Twin-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD Full-Time", baseFobUsd: 78900, image: "/images/hero-landcruiser.jpg" },
    { name: "LAND CRUISER 70", lotsCount: "390", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ76W / GRJ76K", engineSample: "2.8L Diesel / 4.0L V6", transmissionSample: "6AT / 5MT", driveSample: "4WD", baseFobUsd: 49200, image: "https://img.sbtjapan.com/img/carphoto/AY1260/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER 80", lotsCount: "180", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "HDJ81V / FZJ80G", engineSample: "4.2L Turbo Diesel / 4.5L", transmissionSample: "4AT / 5MT", driveSample: "4WD", baseFobUsd: 23900, image: "https://img.sbtjapan.com/dealercarphoto/DCA5242/f.jpg?v=20261227&imwidth=640" },
    { name: "LAND CRUISER PRADO", lotsCount: "1,837", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GDJ150W / TRJ150W", engineSample: "2.8L Diesel / 2.7L TX-L", transmissionSample: "6-Speed Auto", driveSample: "4WD", baseFobUsd: 38400, image: "https://img.sbtjapan.com/img/carphoto/AZ3895/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LITEACE VAN / TRUCK", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S403M / S402U", engineSample: "1.5L 2NR-VE", transmissionSample: "4AT / 5MT", driveSample: "2WD / 4WD", baseFobUsd: 9800, image: "https://img.sbtjapan.com/img/carphoto/AZ6966/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "MARK II", lotsCount: "160", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "JZX110 / JZX100", engineSample: "2.5L 1JZ-GTE iR-V", transmissionSample: "5MT / 4AT", driveSample: "RWD", baseFobUsd: 16500, image: "https://img.sbtjapan.com/dealercarphoto/DCA4578/f.jpg?v=20261227&imwidth=640" },
    { name: "MARK X", lotsCount: "709", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GRX130", engineSample: "2.5L V6 4GR-FSE", transmissionSample: "6-Speed Super ECT", driveSample: "RWD", baseFobUsd: 11800, image: "https://img.sbtjapan.com/img/carphoto/AZ7228/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "MR-S", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZZW30", engineSample: "1.8L 1ZZ-FE Mid-Engine", transmissionSample: "5MT / 6SMT", driveSample: "MR", baseFobUsd: 11400, image: "https://img.sbtjapan.com/dealercarphoto/DCD4974/f.jpg?v=20261227&imwidth=640" },
    { name: "NOAH", lotsCount: "2,766", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZWR90W / ZRR80W", engineSample: "1.8L Hybrid / 2.0L", transmissionSample: "e-CVT / CVT", driveSample: "FWD / E-Four", baseFobUsd: 21400, image: "https://img.sbtjapan.com/img/carphoto/AZ4789/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PASSO", lotsCount: "1,084", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M700A", engineSample: "1.0L 1KR-FE Moda", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6900, image: "https://img.sbtjapan.com/img/carphoto/AZ3346/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PIXIS EPOCH", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA350A", engineSample: "660cc Smart Assist III", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6200, image: "https://img.sbtjapan.com/img/carphoto/AZ3872/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PORTE", lotsCount: "710", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NSP141", engineSample: "1.5L Sliding Door", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7100, image: "https://img.sbtjapan.com/img/carphoto/AY6045/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PREMIO", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "ZRT260 / NZT260", engineSample: "1.5L / 1.8L EX", transmissionSample: "Super CVT-i", driveSample: "FWD / 4WD", baseFobUsd: 9400, image: "https://img.sbtjapan.com/img/carphoto/AZ1373/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PRIUS", lotsCount: "5,061", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZVW51 / MXWH60", engineSample: "1.8L / 2.0L Hybrid Synergy", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 14900, image: "https://img.sbtjapan.com/img/carphoto/AY6612/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PRIUS ALPHA", lotsCount: "1,490", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZVW41W", engineSample: "1.8L Hybrid 5/7-Seater", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 10800, image: "https://img.sbtjapan.com/img/carphoto/AT3335/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PROBOX", lotsCount: "2,210", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "NCP160V / NHP160V", engineSample: "1.5L VVT-i / Hybrid", transmissionSample: "CVT / e-CVT", driveSample: "FWD / 4WD", baseFobUsd: 7600, image: "https://img.sbtjapan.com/img/carphoto/AY7641/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RACTIS", lotsCount: "780", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NCP120", engineSample: "1.3L / 1.5L Lepic", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 5900, image: "https://img.sbtjapan.com/img/carphoto/AZ6568/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RAIZE", lotsCount: "2,414", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A200A", engineSample: "1.0L Turbo / 1.2L e-SMART", transmissionSample: "D-CVT", driveSample: "2WD / 4WD", baseFobUsd: 13800, image: "https://img.sbtjapan.com/img/carphoto/AZ6915/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RAV4", lotsCount: "2,192", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXAA54 / AXAH54", engineSample: "2.0L Adventure / 2.5L Hybrid", transmissionSample: "Direct-Shift CVT", driveSample: "AWD", baseFobUsd: 24900, image: "https://img.sbtjapan.com/img/carphoto/AZ4509/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ROOMY", lotsCount: "2,591", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "M900A", engineSample: "1.0L Custom G Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9600, image: "https://img.sbtjapan.com/img/carphoto/AZ1509/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RUSH", lotsCount: "480", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J210E", engineSample: "1.5L 3SZ-VE", transmissionSample: "4AT", driveSample: "4WD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AZ1181/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SAI", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "AZK10", engineSample: "2.4L 2AZ-FXE Hybrid", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 9200, image: "https://img.sbtjapan.com/dealercarphoto/DBL8345/f.jpg?v=20261227&imwidth=640" },
    { name: "SIENTA", lotsCount: "4,000", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MXPL10G / NHP170G", engineSample: "1.5L Hybrid 7-Seater", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/img/carphoto/AZ6706/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SUCCEED", lotsCount: "910", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "NCP160V / NHP160V", engineSample: "1.5L Wagon / Hybrid", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 7800, image: "https://img.sbtjapan.com/img/carphoto/AZ5419/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SUPRA", lotsCount: "167", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "DB02 • A90", engineSample: "3.0L Inline-6 Turbo (B58)", transmissionSample: "8-Speed Auto / 6MT", driveSample: "RWD", baseFobUsd: 48500, image: "/images/hero-supra.jpg" },
    { name: "TANK", lotsCount: "1,740", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M900A", engineSample: "1.0L Custom G-T", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9400, image: "https://img.sbtjapan.com/img/carphoto/AZ1289/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "VANGUARD", lotsCount: "390", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "ACA33W", engineSample: "2.4L / 3.5L V6 7-Seater", transmissionSample: "CVT", driveSample: "4WD", baseFobUsd: 10400, image: "https://img.sbtjapan.com/img/carphoto/AZ5657/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "VELLFIRE", lotsCount: "2,114", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "AGH30W", engineSample: "2.5L ZG Edition", transmissionSample: "Super CVT-i", driveSample: "2WD / 4WD", baseFobUsd: 30400, image: "https://img.sbtjapan.com/img/carphoto/AZ4166/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "VITZ", lotsCount: "843", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "NSP130 / KSP130", engineSample: "1.0L / 1.3L Jewela / RS", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7400, image: "https://img.sbtjapan.com/img/carphoto/AZ4704/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "VOXY", lotsCount: "4,486", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZRR80W / ZWR90W", engineSample: "2.0L ZS Kirameki / Hybrid", transmissionSample: "Super CVT-i", driveSample: "FWD / E-Four", baseFobUsd: 18500, image: "https://img.sbtjapan.com/img/carphoto/AZ5842/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "WISH", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "ZGE20W", engineSample: "1.8L 2ZR-FAE 7-Seater", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7600, image: "https://img.sbtjapan.com/img/carphoto/AZ7689/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "YARIS", lotsCount: "1,519", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "MXPH10", engineSample: "1.5L Hybrid Z", transmissionSample: "e-CVT", driveSample: "FWD", baseFobUsd: 13200, image: "https://img.sbtjapan.com/img/carphoto/AZ5962/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "YARIS CROSS", lotsCount: "1,926", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MXPJ10", engineSample: "1.5L Hybrid Z-Adventure", transmissionSample: "e-CVT", driveSample: "FWD / E-Four", baseFobUsd: 18400, image: "https://img.sbtjapan.com/img/carphoto/AZ6051/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Honda: [
    {"name":"ACCORD","lotsCount":"299","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CL7 / CL1 / CU2","engineSample":"2,000cc / 1,500cc / 1,498cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2640,"image":"https://img.sbtjapan.com/dealercarphoto/DCY9958/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACCORD AERODECK","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CA3","engineSample":"2,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":11900,"image":"https://img.sbtjapan.com/dealercarphoto/DBL2545/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACCORD COUPE","lotsCount":"6","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"CD8 / CA6 / CD7","engineSample":"2,200cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":6040,"image":"https://img.sbtjapan.com/dealercarphoto/DDY6267/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACCORD HYBRID","lotsCount":"76","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"CR6 / CR7 / CV3","engineSample":"2,000cc / 1,990cc / 1,993cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2750,"image":"https://img.sbtjapan.com/dealercarphoto/DDF5247/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACCORD TOURER","lotsCount":"30","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CW2 / CW1","engineSample":"2,400cc / 2,000cc / 2,350cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2750,"image":"https://img.sbtjapan.com/dealercarphoto/DEE7395/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACCORD WAGON","lotsCount":"18","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CF6 / CF2 / CH9","engineSample":"2,300cc / 2,200cc / 2,400cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":3460,"image":"https://img.sbtjapan.com/dealercarphoto/DDE6525/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACTY TRUCK","lotsCount":"539","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"HA9 / HA7 / HA8","engineSample":"660cc / 656cc / 550cc","transmissionSample":"Manual / Automatic","driveSample":"4WD / 2WD","baseFobUsd":1150,"image":"https://img.sbtjapan.com/img/carphoto/AZ0534/normal/f.jpg"},
    {"name":"ACTY VAN","lotsCount":"192","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"HH5 / HH6 / HH3","engineSample":"660cc / 656cc / 650cc","transmissionSample":"Manual / Automatic","driveSample":"2WD / 4WD","baseFobUsd":1150,"image":"https://img.sbtjapan.com/img/carphoto/AW9010/normal/f.jpg"},
    {"name":"AIRWAVE","lotsCount":"12","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GJ1 / GJ2","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2600,"image":"https://img.sbtjapan.com/dealercarphoto/DCD9943/f.jpg?v=20261226&imwidth=640"},
    {"name":"ASCOT","lotsCount":"3","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CB3 / CE5","engineSample":"2,000cc / 2,500cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":5120,"image":"https://img.sbtjapan.com/dealercarphoto/DEA4249/f.jpg?v=20261226&imwidth=640"},
    {"name":"ASCOT INNOVA","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CB3 / CC5","engineSample":"2,000cc / 2,300cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":9950,"image":"https://img.sbtjapan.com/dealercarphoto/DBH9394/f.jpg?v=20261226&imwidth=640"},
    {"name":"AVANCIER","lotsCount":"7","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"TA3","engineSample":"2,000cc / 1,498cc / 1,500cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":7720,"image":"https://img.sbtjapan.com/dealercarphoto/DAA6364/f.jpg?v=20261226&imwidth=640"},
    {"name":"BEAT","lotsCount":"1","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"PP1","engineSample":"660cc","transmissionSample":"Manual","driveSample":"2WD","baseFobUsd":9250,"image":"https://img.sbtjapan.com/dealercarphoto/DCW6786/f.jpg?v=20261226&imwidth=640"},
    {"name":"CAPA","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GA4","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":5000,"image":"https://img.sbtjapan.com/dealercarphoto/DBH8778/f.jpg?v=20261226&imwidth=640"},
    {"name":"CITY","lotsCount":"41","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GA2 / GA1","engineSample":"1,497cc / 1,200cc / 1,300cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":2510,"image":"https://img.sbtjapan.com/dealercarphoto/DBL9489/f.jpg?v=20261226&imwidth=640"},
    {"name":"CIVIC","lotsCount":"1,361","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"FL5 / FK7 / FL1","engineSample":"2,000cc / 1,500cc / 1,600cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":3230,"image":"https://img.sbtjapan.com/img/carphoto/AV5172/normal/f.jpg"},
    {"name":"CIVIC COUPE","lotsCount":"1","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"EJ1","engineSample":"1,600cc","transmissionSample":"Manual","driveSample":"2WD","baseFobUsd":15380,"image":"https://img.sbtjapan.com/dealercarphoto/DAQ5865/f.jpg?v=20261226&imwidth=640"},
    {"name":"CIVIC FERIO","lotsCount":"38","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"EK3 / ES3 / EK4","engineSample":"1,500cc / 1,700cc / 1,600cc","transmissionSample":"Manual / Automatic","driveSample":"2WD / 4WD","baseFobUsd":3600,"image":"https://img.sbtjapan.com/dealercarphoto/DCA3656/f.jpg?v=20261226&imwidth=640"},
    {"name":"CIVIC HYBRID","lotsCount":"10","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"FD3","engineSample":"1,300cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2740,"image":"https://img.sbtjapan.com/dealercarphoto/DAH3986/f.jpg?v=20261226&imwidth=640"},
    {"name":"CIVIC SHUTTLE","lotsCount":"4","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"EF2 / EF3 / EF5","engineSample":"1,500cc / 1,600cc","transmissionSample":"Manual / Automatic","driveSample":"2WD / 4WD","baseFobUsd":9660,"image":"https://img.sbtjapan.com/dealercarphoto/DAX3545/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLARITY PHEV","lotsCount":"6","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"ZC5","engineSample":"1,500cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":9520,"image":"https://img.sbtjapan.com/dealercarphoto/DFF8675/f.jpg?v=20261226&imwidth=640"},
    {"name":"CONCERTO","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"MA2","engineSample":"1,600cc","transmissionSample":"Manual","driveSample":"2WD","baseFobUsd":6420,"image":"https://img.sbtjapan.com/dealercarphoto/DEE3792/f.jpg?v=20261226&imwidth=640"},
    {"name":"CR-V","lotsCount":"341","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"CRV / RM1 / RW1","engineSample":"1,500cc / 2,000cc / 1,498cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":1970,"image":"https://img.sbtjapan.com/img/carphoto/AZ6917/normal/f.jpg"},
    {"name":"CR-V HYBRID","lotsCount":"71","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"RT5 / RT6","engineSample":"2,000cc / 1,990cc / 1,993cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":11310,"image":"https://img.sbtjapan.com/img/carphoto/AZ5010/normal/f.jpg"},
    {"name":"CR-X","lotsCount":"12","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"EF6 / EF7 / EF8","engineSample":"1,600cc / 1,500cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":10680,"image":"https://img.sbtjapan.com/dealercarphoto/DBL9355/f.jpg?v=20261226&imwidth=640"},
    {"name":"CR-X DEL SOL","lotsCount":"5","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"EG2 / EG1","engineSample":"1,600cc / 1,500cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":6930,"image":"https://img.sbtjapan.com/dealercarphoto/DCJ3859/f.jpg?v=20261226&imwidth=640"},
    {"name":"CR-Z","lotsCount":"165","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"ZF1 / ZF2","engineSample":"1,500cc / 0cc / 1,496cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":1240,"image":"https://img.sbtjapan.com/img/carphoto/AW9508/normal/f.jpg"},
    {"name":"CRIDER","lotsCount":"48","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CRIDER","engineSample":"1,800cc / 1,000cc / 1,500cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":6320,"image":"https://img.sbtjapan.com/dealercarphoto/DAJ4824/f.jpg?v=20261226&imwidth=640"},
    {"name":"CROSS ROAD","lotsCount":"63","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"RT3 / RT1 / RT4","engineSample":"2,000cc / 1,800cc / 1,990cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1930,"image":"https://img.sbtjapan.com/img/carphoto/AX0795/normal/f.jpg"},
    {"name":"CROSSTOUR","lotsCount":"21","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"CROSSTOUR","engineSample":"2,000cc / 2,400cc / 2,354cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7640,"image":"https://img.sbtjapan.com/dealercarphoto/DFM9835/f.jpg?v=20261226&imwidth=640"},
    {"name":"DOMANI","lotsCount":"5","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"MB4 / MB3 / MA7","engineSample":"1,500cc / 1,600cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":4250,"image":"https://img.sbtjapan.com/dealercarphoto/DCT3742/f.jpg?v=20261226&imwidth=640"},
    {"name":"EDIX","lotsCount":"19","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"BE3 / BE8 / BE4","engineSample":"2,000cc / 2,400cc / 1,700cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2400,"image":"https://img.sbtjapan.com/dealercarphoto/DBV6465/f.jpg?v=20261226&imwidth=640"},
    {"name":"ELEMENT","lotsCount":"49","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"YH2","engineSample":"2,400cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":2620,"image":"https://img.sbtjapan.com/dealercarphoto/DBW5764/f.jpg?v=20261226&imwidth=640"},
    {"name":"ELYSION","lotsCount":"55","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RR1 / RR3 / RR2","engineSample":"2,400cc / 3,000cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1970,"image":"https://img.sbtjapan.com/dealercarphoto/DEE3476/f.jpg?v=20261226&imwidth=640"},
    {"name":"ELYSION PRESTIGE","lotsCount":"42","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RR5 / RR1 / RR2","engineSample":"3,500cc / 2,400cc / 2,350cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":3070,"image":"https://img.sbtjapan.com/dealercarphoto/DCG8692/f.jpg?v=20261226&imwidth=640"},
    {"name":"FIT","lotsCount":"1,911","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GR3 / GK3 / GE6","engineSample":"1,300cc / 1,500cc / 1,330cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":1460,"image":"https://img.sbtjapan.com/img/carphoto/AZ7323/normal/f.jpg"},
    {"name":"FIT ARIA","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"GD8","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":5300,"image":"https://img.sbtjapan.com/dealercarphoto/DCN4995/f.jpg?v=20261226&imwidth=640"},
    {"name":"FIT HYBRID","lotsCount":"853","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"GP5 / GP6 / GP1","engineSample":"1,500cc / 1,300cc / 1,490cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":1460,"image":"https://img.sbtjapan.com/img/carphoto/AZ6564/normal/f.jpg"},
    {"name":"FIT SHUTTLE","lotsCount":"53","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GG7 / GG8","engineSample":"1,500cc / 1,300cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1260,"image":"https://img.sbtjapan.com/img/carphoto/AZ5235/normal/f.jpg"},
    {"name":"FIT SHUTTLE HYBRID","lotsCount":"71","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"GP2","engineSample":"1,300cc / 1,339cc / 1,330cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":1040,"image":"https://img.sbtjapan.com/img/carphoto/AZ0923/normal/f.jpg"},
    {"name":"FREED","lotsCount":"1,695","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB5 / GB3 / GT1","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1150,"image":"https://img.sbtjapan.com/img/carphoto/AZ6904/normal/f.jpg"},
    {"name":"FREED HYBRID","lotsCount":"1,100","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB7 / GP3 / GB8","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":940,"image":"https://img.sbtjapan.com/img/carphoto/AZ7535/normal/f.jpg"},
    {"name":"FREED PLUS","lotsCount":"181","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB5 / GB6","engineSample":"1,500cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2280,"image":"https://img.sbtjapan.com/dealercarphoto/DCJ3822/f.jpg?v=20261226&imwidth=640"},
    {"name":"FREED PLUS HYBRID","lotsCount":"240","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB7 / GB8","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":3160,"image":"https://img.sbtjapan.com/dealercarphoto/DCU2578/f.jpg?v=20261226&imwidth=640"},
    {"name":"FREED SPIKE","lotsCount":"129","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB3 / GB4","engineSample":"1,500cc / 1,496cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1480,"image":"https://img.sbtjapan.com/dealercarphoto/DBZ9343/f.jpg?v=20261226&imwidth=640"},
    {"name":"FREED SPIKE HYBRID","lotsCount":"103","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GP3","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":1890,"image":"https://img.sbtjapan.com/dealercarphoto/DBV5448/f.jpg?v=20261226&imwidth=640"},
    {"name":"GRACE","lotsCount":"93","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"GM4 / GM5 / GM6","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2420,"image":"https://img.sbtjapan.com/img/carphoto/AZ5086/normal/f.jpg"},
    {"name":"HORIZON","lotsCount":"1","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"UBS25GWH","engineSample":"3,200cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":13130,"image":"https://img.sbtjapan.com/dealercarphoto/DBA7949/f.jpg?v=20261226&imwidth=640"},
    {"name":"HR-V","lotsCount":"241","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"GH3","engineSample":"1,496cc / 4cc / 1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":3600,"image":"https://img.sbtjapan.com/dealercarphoto/DFM8883/f.jpg?v=20261226&imwidth=640"},
    {"name":"INSIGHT","lotsCount":"179","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"ZE2 / ZE4 / RM7","engineSample":"1,300cc / 1,500cc / 1,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":870,"image":"https://img.sbtjapan.com/img/carphoto/AY8089/normal/f.jpg"},
    {"name":"INSIGHT EXCLUSIVE","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"ZE3","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2930,"image":"https://img.sbtjapan.com/dealercarphoto/DBV4988/f.jpg?v=20261226&imwidth=640"},
    {"name":"INSPIRE","lotsCount":"38","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CP3 / UC1 / CC2","engineSample":"1,500cc / 3,500cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2650,"image":"https://img.sbtjapan.com/dealercarphoto/DAJ7232/f.jpg?v=20261226&imwidth=640"},
    {"name":"INTEGRA","lotsCount":"150","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"DC5 / DC2 / DC1","engineSample":"2,000cc / 1,800cc / 1,600cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":1940,"image":"https://img.sbtjapan.com/dealercarphoto/DDM2337/f.jpg?v=20261226&imwidth=640"},
    {"name":"INTEGRA SJ","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"EK3","engineSample":"1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":6050,"image":"https://img.sbtjapan.com/dealercarphoto/DBR6226/f.jpg?v=20261226&imwidth=640"},
    {"name":"JADE","lotsCount":"134","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"FR4 / FR5","engineSample":"1,500cc / 1,496cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2280,"image":"https://img.sbtjapan.com/img/carphoto/AX5835/normal/f.jpg"},
    {"name":"JAZZ","lotsCount":"52","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"JAZZ","engineSample":"1,498cc / 1,318cc / 1,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2510,"image":"https://img.sbtjapan.com/dealercarphoto/DEH8824/f.jpg?v=20261226&imwidth=640"},
    {"name":"LAGREAT","lotsCount":"10","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RL1","engineSample":"3,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":3710,"image":"https://img.sbtjapan.com/dealercarphoto/DBS6528/f.jpg?v=20261226&imwidth=640"},
    {"name":"LEGEND","lotsCount":"115","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"KC2 / KB1 / KB2","engineSample":"3,500cc / 3,700cc / 3,470cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":3730,"image":"https://img.sbtjapan.com/dealercarphoto/DBQ5259/f.jpg?v=20261226&imwidth=640"},
    {"name":"LEGEND COUPE","lotsCount":"4","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"KA8","engineSample":"3,200cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":8460,"image":"https://img.sbtjapan.com/dealercarphoto/DAV3759/f.jpg?v=20261226&imwidth=640"},
    {"name":"LIFE","lotsCount":"459","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JC1 / JB5 / JC2","engineSample":"660cc / 658cc / 360cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":940,"image":"https://img.sbtjapan.com/img/carphoto/AZ6312/normal/f.jpg"},
    {"name":"LOGO","lotsCount":"6","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GA3","engineSample":"1,300cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":3640,"image":"https://img.sbtjapan.com/dealercarphoto/DBC7747/f.jpg?v=20261226&imwidth=640"},
    {"name":"MDX","lotsCount":"3","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"YD1","engineSample":"3,500cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":4910,"image":"https://img.sbtjapan.com/dealercarphoto/DAN5248/f.jpg?v=20261226&imwidth=640"},
    {"name":"MOBILIO","lotsCount":"9","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GB1","engineSample":"1,500cc / 1,497cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2170,"image":"https://img.sbtjapan.com/dealercarphoto/DAQ8949/f.jpg?v=20261226&imwidth=640"},
    {"name":"MOBILIO SPIKE","lotsCount":"30","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GK1 / GK2","engineSample":"1,500cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2140,"image":"https://img.sbtjapan.com/dealercarphoto/DEN4254/f.jpg?v=20261226&imwidth=640"},
    {"name":"N-BOX","lotsCount":"7,314","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JF3 / JF1 / JF5","engineSample":"660cc / 650cc / 658cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1260,"image":"https://img.sbtjapan.com/img/carphoto/AY8143/normal/f.jpg"},
    {"name":"N-BOX CUSTOM","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JF1 / JF3","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":2200,"image":"https://img.sbtjapan.com/img/carphoto/AX2669/normal/f.jpg"},
    {"name":"N-BOX PLUS","lotsCount":"7","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JF1 / JF2","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1640,"image":"https://img.sbtjapan.com/dealercarphoto/DCT7942/f.jpg?v=20261226&imwidth=640"},
    {"name":"N-BOX SLASH","lotsCount":"32","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JF1 / JF2","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2820,"image":"https://img.sbtjapan.com/dealercarphoto/DCT5569/f.jpg?v=20261226&imwidth=640"},
    {"name":"N-ONE","lotsCount":"91","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JG1 / JG2","engineSample":"660cc / 650cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":990,"image":"https://img.sbtjapan.com/img/carphoto/AZ3334/normal/f.jpg"},
    {"name":"N-VAN","lotsCount":"95","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"JJ1 / JJ2","engineSample":"660cc / 658cc / 650cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":2810,"image":"https://img.sbtjapan.com/img/carphoto/AV7664/normal/f.jpg"},
    {"name":"N-WGN","lotsCount":"1,694","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JH1 / JH3 / JH2","engineSample":"660cc / 650cc / 658cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1160,"image":"https://img.sbtjapan.com/img/carphoto/AZ2355/normal/f.jpg"},
    {"name":"N-WGN CUSTOM","lotsCount":"126","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JH1 / JH3 / JH2","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2700,"image":"https://img.sbtjapan.com/dealercarphoto/DBD2862/f.jpg?v=20261226&imwidth=640"},
    {"name":"NSX","lotsCount":"55","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"NA1 / NC1 / NA2","engineSample":"3,000cc / 3,500cc / 3,200cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":62870,"image":"https://img.sbtjapan.com/dealercarphoto/DEC7466/f.jpg?v=20261226&imwidth=640"},
    {"name":"ODYSSEY","lotsCount":"1,275","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RC1 / RC4 / RB3","engineSample":"2,400cc / 2,000cc / 3,471cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1620,"image":"https://img.sbtjapan.com/img/carphoto/AW7325/normal/f.jpg"},
    {"name":"ODYSSEY HYBRID","lotsCount":"17","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RC4","engineSample":"2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7720,"image":"https://img.sbtjapan.com/dealercarphoto/DDP4237/f.jpg?v=20261226&imwidth=640"},
    {"name":"OTHER","lotsCount":"40","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"OTHER","engineSample":"650cc / 1,490cc / 1,990cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1160,"image":"https://img.sbtjapan.com/dealercarphoto/DFM6243/f.jpg?v=20261226&imwidth=640"},
    {"name":"PARTNER","lotsCount":"9","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GJ4 / EY8 / GJ3","engineSample":"1,500cc / 1,600cc","transmissionSample":"Manual / Automatic","driveSample":"2WD / 4WD","baseFobUsd":3500,"image":"https://img.sbtjapan.com/dealercarphoto/DAQ3628/f.jpg?v=20261226&imwidth=640"},
    {"name":"PILOT","lotsCount":"87","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"OTHER","engineSample":"3,471cc / 2,000cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":6920,"image":"https://img.sbtjapan.com/dealercarphoto/DDD7444/f.jpg?v=20261226&imwidth=640"},
    {"name":"PRELUDE","lotsCount":"76","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"BF1 / BB6 / BB8","engineSample":"2,000cc / 2,200cc / 1,990cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":5210,"image":"https://img.sbtjapan.com/dealercarphoto/DCE6457/f.jpg?v=20261226&imwidth=640"},
    {"name":"S-MX","lotsCount":"10","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RH1","engineSample":"2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":5010,"image":"https://img.sbtjapan.com/dealercarphoto/DAN8494/f.jpg?v=20261226&imwidth=640"},
    {"name":"S2000","lotsCount":"180","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"AP1 / AP2","engineSample":"2,000cc / 2,200cc / 1,997cc","transmissionSample":"Manual","driveSample":"2WD","baseFobUsd":13840,"image":"https://img.sbtjapan.com/dealercarphoto/DCJ6932/f.jpg?v=20261226&imwidth=640"},
    {"name":"S660","lotsCount":"185","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"JW5","engineSample":"660cc / 650cc / 658cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":4830,"image":"https://img.sbtjapan.com/dealercarphoto/DBS5723/f.jpg?v=20261226&imwidth=640"},
    {"name":"SABER","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"UA4","engineSample":"2,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":4400,"image":"https://img.sbtjapan.com/dealercarphoto/DBF4987/f.jpg?v=20261226&imwidth=640"},
    {"name":"SHUTTLE","lotsCount":"569","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"GP7 / GP8 / GK8","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":2090,"image":"https://img.sbtjapan.com/img/carphoto/AZ6967/normal/f.jpg"},
    {"name":"STEPWAGON","lotsCount":"1,390","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RP8 / RP6 / RP7","engineSample":"2,000cc / 1,500cc / 2,400cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1040,"image":"https://img.sbtjapan.com/img/carphoto/AZ5296/normal/f.jpg"},
    {"name":"STEPWAGON SPADA","lotsCount":"890","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"RK5 / RP3 / RP5","engineSample":"2,000cc / 1,500cc / 1,990cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1300,"image":"https://img.sbtjapan.com/img/carphoto/AZ6537/normal/f.jpg"},
    {"name":"STREAM","lotsCount":"100","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"RN6 / RN8 / RN7","engineSample":"1,800cc / 2,000cc / 1,790cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1520,"image":"https://img.sbtjapan.com/dealercarphoto/DDG7634/f.jpg?v=20261226&imwidth=640"},
    {"name":"STREET","lotsCount":"5","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"HH3 / HH4 / VD","engineSample":"660cc / 550cc / 656cc","transmissionSample":"Manual / Automatic","driveSample":"2WD / 4WD","baseFobUsd":3230,"image":"https://img.sbtjapan.com/dealercarphoto/DBC9664/f.jpg?v=20261226&imwidth=640"},
    {"name":"THATS","lotsCount":"27","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JD1 / JD2","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1060,"image":"https://img.sbtjapan.com/dealercarphoto/DFD6523/f.jpg?v=20261226&imwidth=640"},
    {"name":"TORNEO","lotsCount":"24","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CL1 / CF4 / CF3","engineSample":"2,200cc / 2,000cc / 1,800cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":2870,"image":"https://img.sbtjapan.com/dealercarphoto/DEH4925/f.jpg?v=20261226&imwidth=640"},
    {"name":"VAMOS","lotsCount":"364","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"HM1 / HM2","engineSample":"660cc / 656cc / 650cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":1220,"image":"https://img.sbtjapan.com/dealercarphoto/DCH8237/f.jpg?v=20261226&imwidth=640"},
    {"name":"VAMOS HOBIO","lotsCount":"3","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"HM4 / HM3","engineSample":"660cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":2210,"image":"https://img.sbtjapan.com/dealercarphoto/DEV4663/f.jpg?v=20261226&imwidth=640"},
    {"name":"VEZEL","lotsCount":"2,948","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"RV5 / RU3 / RV6","engineSample":"1,500cc / 1,496cc / 1,490cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":3050,"image":"https://img.sbtjapan.com/img/carphoto/AZ7909/normal/f.jpg"},
    {"name":"VIGOR","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CC2","engineSample":"2,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":8180,"image":"https://img.sbtjapan.com/dealercarphoto/DAK3523/f.jpg?v=20261226&imwidth=640"},
    {"name":"WR-V","lotsCount":"265","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"DG5","engineSample":"1,500cc / 1,490cc / 1,496cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":12020,"image":"https://img.sbtjapan.com/img/carphoto/AU9600/normal/f.jpg"},
    {"name":"XR-V","lotsCount":"30","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"XR-V","engineSample":"1,500cc / 2,000cc / 1,800cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":8310,"image":"https://img.sbtjapan.com/dealercarphoto/DFM9276/f.jpg?v=20261226&imwidth=640"},
    {"name":"Z","lotsCount":"22","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"PA1","engineSample":"660cc / 656cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":1240,"image":"https://img.sbtjapan.com/dealercarphoto/DFL7444/f.jpg?v=20261226&imwidth=640"},
    {"name":"ZEST","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Kei Car","chassisPrefix":"JE1","engineSample":"650cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":1260,"image":"https://img.sbtjapan.com/dealercarphoto/DCF5444/f.jpg?v=20261226&imwidth=640"},
    {"name":"ZR-V","lotsCount":"402","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"RZ4 / RZ6 / RZ3","engineSample":"2,000cc / 1,500cc / 1,490cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":9900,"image":"https://img.sbtjapan.com/dealercarphoto/DCJ6792/f.jpg?v=20261226&imwidth=640"}
  ],
  Nissan: [
    { name: "350Z / FAIRLADY", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "Z33", engineSample: "3.5L VQ35DE / VQ35HR", transmissionSample: "6MT / 5AT", driveSample: "RWD", baseFobUsd: 14500, image: "https://img.sbtjapan.com/img/carphoto/AX1797/normal/f.jpg" },
    { name: "370Z NISMO", lotsCount: "118", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "Z34", engineSample: "3.7L V6 VQ37VHR", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 29500, image: "https://img.sbtjapan.com/img/carphoto/AX1797/normal/f.jpg" },
    { name: "AD VAN", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "VY12", engineSample: "1.5L HR15DE", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 5400, image: "https://img.sbtjapan.com/img/carphoto/AZ6971/normal/f.jpg" },
    { name: "CARAVAN / NV350", lotsCount: "2,180", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "VR2E26 / VW2E26", engineSample: "2.5L YD25 Turbo Diesel", transmissionSample: "5AT / 7AT", driveSample: "2WD / 4WD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/img/carphoto/AZ4005/normal/f.jpg" },
    { name: "CLIPPER VAN / TRUCK", lotsCount: "1,640", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DR17V / DR16T", engineSample: "660cc R06A", transmissionSample: "5MT / 5AGS", driveSample: "2WD / 4WD", baseFobUsd: 6200, image: "https://img.sbtjapan.com/dealercarphoto/DCH9843/f.jpg?v=20261227&imwidth=640" },
    { name: "CUBE", lotsCount: "790", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "Z12", engineSample: "1.5L HR15DE 15X", transmissionSample: "Xtronic CVT", driveSample: "FWD", baseFobUsd: 5600, image: "https://img.sbtjapan.com/img/carphoto/AX0798/normal/f.jpg" },
    { name: "DAYZ HIGHWAY STAR", lotsCount: "3,140", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B44W", engineSample: "660cc Smart Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7900, image: "https://img.sbtjapan.com/img/carphoto/AZ6929/normal/f.jpg" },
    { name: "DUALIS", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J10 / NJ10", engineSample: "2.0L MR20DE", transmissionSample: "Xtronic CVT", driveSample: "FWD / 4WD", baseFobUsd: 6900, image: "https://img.sbtjapan.com/img/carphoto/AZ3333/normal/f.jpg" },
    { name: "ELGRAND", lotsCount: "760", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "PE52", engineSample: "3.5L VQ35DE Highway Star", transmissionSample: "Xtronic CVT", driveSample: "2WD / 4WD", baseFobUsd: 17400, image: "https://img.sbtjapan.com/img/carphoto/AU8527/normal/f.jpg" },
    { name: "FAIRLADY Z", lotsCount: "86", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "RZ34", engineSample: "3.0L Twin-Turbo VR30DDTT", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 42900, image: "https://img.sbtjapan.com/img/carphoto/AX1797/normal/f.jpg" },
    { name: "FUGA HYBRID", lotsCount: "420", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "HY51 / KY51", engineSample: "3.5L V6 Hybrid / 3.7L", transmissionSample: "7-Speed Auto", driveSample: "RWD", baseFobUsd: 14800, image: "https://img.sbtjapan.com/dealercarphoto/DBZ3275/f.jpg?v=20261227&imwidth=640" },
    { name: "GT-R R35", lotsCount: "94", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "R35", engineSample: "3.8L VR38DETT Twin-Turbo", transmissionSample: "6-Speed Dual-Clutch", driveSample: "ATTESA AWD", baseFobUsd: 86000, image: "/images/editorial-cockpit.jpg" },
    { name: "JUKE", lotsCount: "710", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "YF15 / NF15", engineSample: "1.5L / 1.6L NISMO RS", transmissionSample: "CVT", driveSample: "FWD / AWD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AY6609/normal/f.jpg" },
    { name: "KICKS e-POWER", lotsCount: "840", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "P15", engineSample: "1.2L e-POWER", transmissionSample: "Electric Drive", driveSample: "FWD / 4WD", baseFobUsd: 17600, image: "https://img.sbtjapan.com/img/carphoto/AV2087/normal/f.jpg" },
    { name: "LEAF", lotsCount: "1,190", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "ZE1", engineSample: "40kWh / 62kWh e+ EV", transmissionSample: "Single-Speed", driveSample: "FWD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/img/carphoto/AX9465/normal/f.jpg" },
    { name: "MARCH", lotsCount: "680", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "K13", engineSample: "1.2L HR12DE / NISMO S", transmissionSample: "CVT / 5MT", driveSample: "FWD", baseFobUsd: 5400, image: "https://img.sbtjapan.com/img/carphoto/AZ2449/normal/f.jpg" },
    { name: "NOTE e-POWER / NISMO", lotsCount: "2,850", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "HE12 / E13 / FE13", engineSample: "1.2L e-POWER Hybrid", transmissionSample: "Single-Speed EV", driveSample: "FWD / AWD", baseFobUsd: 12900, image: "https://img.sbtjapan.com/img/carphoto/AZ7572/normal/f.jpg" },
    { name: "NV200 VANETTE", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "VM20 / M20", engineSample: "1.6L HR16DE", transmissionSample: "4AT / CVT", driveSample: "FWD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AZ3535/normal/f.jpg" },
    { name: "PATROL / SAFARI", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "Y61 / Y62", engineSample: "5.6L V8 / 4.8L TB48", transmissionSample: "7-Speed Auto", driveSample: "4WD", baseFobUsd: 38900, image: "https://img.sbtjapan.com/dealercarphoto/DAB2535/f.jpg?v=20261227&imwidth=640" },
    { name: "ROOX HIGHWAY STAR", lotsCount: "2,490", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B44A", engineSample: "660cc ProPILOT Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10800, image: "https://img.sbtjapan.com/dealercarphoto/DCT7598/f.jpg?v=20261227&imwidth=640" },
    { name: "SERENA e-POWER", lotsCount: "2,980", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "HC27 / C28", engineSample: "1.2L / 1.4L e-POWER", transmissionSample: "Electric Drive", driveSample: "FWD / 4WD", baseFobUsd: 18800, image: "https://img.sbtjapan.com/img/carphoto/AZ5526/normal/f.jpg" },
    { name: "SILVIA SPEC-R", lotsCount: "64", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "S15", engineSample: "2.0L SR20DET Turbo", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 34500, image: "https://img.sbtjapan.com/dealercarphoto/DCA9533/f.jpg?v=20261227&imwidth=640" },
    { name: "SKYLINE 400R / GT-R", lotsCount: "412", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "RV37 / BNR34", engineSample: "3.0L V6 Twin-Turbo", transmissionSample: "7-Speed Auto", driveSample: "RWD", baseFobUsd: 28400, image: "https://img.sbtjapan.com/dealercarphoto/DBQ8958/f.jpg?v=20261227&imwidth=640" },
    { name: "SYLPHY", lotsCount: "480", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "TB17", engineSample: "1.8L MRA8DE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7200, image: "https://img.sbtjapan.com/img/carphoto/AZ4662/normal/f.jpg" },
    { name: "TEANA", lotsCount: "390", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "L33 / J32", engineSample: "2.5L QR25DE XV", transmissionSample: "Xtronic CVT", driveSample: "FWD", baseFobUsd: 8600, image: "https://img.sbtjapan.com/img/carphoto/AY8377/normal/f.jpg" },
    { name: "X-TRAIL", lotsCount: "2,110", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "T32 / SNT33", engineSample: "1.5L VC-Turbo e-POWER", transmissionSample: "e-4ORCE", driveSample: "AWD", baseFobUsd: 24500, image: "https://img.sbtjapan.com/img/carphoto/AZ5566/normal/f.jpg" }
  ],
  Lexus: [
    { name: "CT", lotsCount: "164", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZWA10", engineSample: "1.8L Hybrid", transmissionSample: "Automatic", driveSample: "2WD", baseFobUsd: 1750, image: "https://img.sbtjapan.com/dealercarphoto/DBL5887/f.jpg?v=20261227&imwidth=640" },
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
    { name: "ALTO", lotsCount: "3,410", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "HA36S / HA37S", engineSample: "660cc R06A / Mild Hybrid", transmissionSample: "CVT / 5AGS", driveSample: "FWD", baseFobUsd: 5400, image: "https://img.sbtjapan.com/img/carphoto/AZ2479/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ALTO WORKS", lotsCount: "840", bodyType: "JDM SPORTS", bodyStyle: "Kei Car", chassisPrefix: "HA36S", engineSample: "660cc R06A Turbo", transmissionSample: "5-Speed Manual", driveSample: "FWD / 4WD", baseFobUsd: 9800, image: "https://img.sbtjapan.com/dealercarphoto/DDB6394/f.jpg?v=20261227&imwidth=640" },
    { name: "BALENO", lotsCount: "190", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "WB32S / WB42S", engineSample: "1.0L Boosterjet / 1.2L", transmissionSample: "6AT / CVT", driveSample: "FWD", baseFobUsd: 7800, image: "https://img.sbtjapan.com/dealercarphoto/DBH6373/f.jpg?v=20261227&imwidth=640" },
    { name: "CARRY TRUCK", lotsCount: "2,980", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DA16T", engineSample: "660cc KX / KC Special", transmissionSample: "5MT / 4AT", driveSample: "4WD", baseFobUsd: 6200, image: "https://img.sbtjapan.com/img/carphoto/AX9490/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ESCUDO / VITARA", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "YE21S / YEA1S", engineSample: "1.4L Boosterjet / 1.5L Hybrid", transmissionSample: "6AT / 6AGS", driveSample: "ALLGRIP AWD", baseFobUsd: 16400, image: "https://img.sbtjapan.com/img/carphoto/AY8331/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "EVERY VAN / WAGON", lotsCount: "3,410", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "DA17V / DA17W", engineSample: "660cc PZ Turbo Special", transmissionSample: "4AT / 5AGS", driveSample: "2WD / 4WD", baseFobUsd: 8600, image: "https://img.sbtjapan.com/dealercarphoto/DCS8625/f.jpg?v=20261227&imwidth=640" },
    { name: "FRONX", lotsCount: "145", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "WDB3S", engineSample: "1.5L K15C Mild Hybrid", transmissionSample: "6-Speed Auto", driveSample: "2WD / 4WD", baseFobUsd: 16900, image: "https://img.sbtjapan.com/dealercarphoto/DBX9549/f.jpg?v=20261227&imwidth=640" },
    { name: "HUSTLER HYBRID", lotsCount: "3,120", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "MR92S", engineSample: "660cc Mild Hybrid", transmissionSample: "CVT", driveSample: "2WD / 4WD", baseFobUsd: 10400, image: "https://img.sbtjapan.com/img/carphoto/AZ4505/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "IGNIS HYBRID", lotsCount: "640", bodyType: "SUV & 4X4", bodyStyle: "Hatchback", chassisPrefix: "FF21S", engineSample: "1.2L SHVS Mild Hybrid", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8200, image: "https://img.sbtjapan.com/img/carphoto/AZ5953/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "JIMNY", lotsCount: "1,410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "JB64W / JB23W", engineSample: "660cc R06A Turbo 4x4", transmissionSample: "5MT / 4AT", driveSample: "Part-Time 4WD", baseFobUsd: 14900, image: "https://img.sbtjapan.com/img/carphoto/AZ7680/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "JIMNY SIERRA", lotsCount: "1,650", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "JB74W", engineSample: "1.5L K15B 4x4", transmissionSample: "5MT / 4AT", driveSample: "Part-Time 4WD", baseFobUsd: 16900, image: "https://img.sbtjapan.com/img/carphoto/AV5859/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LAPIN LC", lotsCount: "1,290", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "HE33S", engineSample: "660cc Retro Edition", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AW1345/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SOLIO BANDIT", lotsCount: "1,940", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MA37S", engineSample: "1.2L Hybrid MV", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 11800, image: "https://img.sbtjapan.com/img/carphoto/AZ5505/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SPACIA CUSTOM", lotsCount: "3,210", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MK53S / MK94S", engineSample: "660cc Hybrid XS Turbo", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 10600, image: "https://img.sbtjapan.com/img/carphoto/AY2192/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SWIFT SPORT", lotsCount: "1,180", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "ZC33S", engineSample: "1.4L Boosterjet K14C", transmissionSample: "6-Speed Manual", driveSample: "FWD", baseFobUsd: 14600, image: "https://img.sbtjapan.com/img/carphoto/AZ5877/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "WAGON R STINGRAY", lotsCount: "2,420", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MH55S / MH95S", engineSample: "660cc Hybrid T", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7800, image: "https://img.sbtjapan.com/img/carphoto/AY7067/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Mazda: [
    { name: "ATENZA / MAZDA6", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "GJ2FP / GJEFW", engineSample: "2.2L Skyactiv-D / 2.5L", transmissionSample: "6AT / 6MT", driveSample: "FWD / AWD", baseFobUsd: 12900, image: "https://img.sbtjapan.com/img/carphoto/AY0721/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "AXELA", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "BM5FS / BYEFP", engineSample: "1.5L / 2.0L Hybrid", transmissionSample: "6AT / e-CVT", driveSample: "FWD", baseFobUsd: 9400, image: "https://img.sbtjapan.com/img/carphoto/AZ5048/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "BONGO VAN / TRUCK", lotsCount: "840", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "SLP2V / SKP2T", engineSample: "1.8L L8 / 1.5L 2NR", transmissionSample: "5MT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 8800, image: "https://img.sbtjapan.com/img/carphoto/AZ6410/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CX-3", lotsCount: "980", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DK5FW / DK8AW", engineSample: "1.5L / 1.8L Skyactiv-D", transmissionSample: "6-Speed Auto", driveSample: "FWD / AWD", baseFobUsd: 12400, image: "https://img.sbtjapan.com/img/carphoto/AY7892/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CX-30", lotsCount: "760", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DM8P / DMEP", engineSample: "1.8L Diesel / 2.0L e-Skyactiv", transmissionSample: "6AT / 6MT", driveSample: "FWD / AWD", baseFobUsd: 18400, image: "https://img.sbtjapan.com/img/carphoto/AV8898/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CX-5 XD BLACK TONE", lotsCount: "1,840", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KF2P", engineSample: "2.2L Skyactiv-D Turbo", transmissionSample: "6-Speed Skyactiv-Drive", driveSample: "AWD", baseFobUsd: 19400, image: "https://img.sbtjapan.com/img/carphoto/AZ5627/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "CX-60 PHEV", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KH3R3P", engineSample: "3.3L e-Skyactiv D Inline-6", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 33200, image: "https://img.sbtjapan.com/dealercarphoto/DBM7948/f.jpg?v=20261227&imwidth=640" },
    { name: "CX-8 L PACKAGE", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KG2P", engineSample: "2.2L Skyactiv-D 6/7-Seater", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 21800, image: "https://img.sbtjapan.com/img/carphoto/AX4980/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "DEMIO / MAZDA2", lotsCount: "1,490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "DJ3FS / DJ5FS", engineSample: "1.3L / 1.5L Skyactiv-D", transmissionSample: "6AT / 6MT", driveSample: "FWD", baseFobUsd: 7800, image: "https://img.sbtjapan.com/img/carphoto/AY6619/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "FLAIR WAGON", lotsCount: "910", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "MM53S", engineSample: "660cc Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/dealercarphoto/DCN7258/f.jpg?v=20261227&imwidth=640" },
    { name: "MAZDA 3 FASTBACK", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "BPFP", engineSample: "2.0L e-Skyactiv X", transmissionSample: "6MT / 6AT", driveSample: "FWD / AWD", baseFobUsd: 17500, image: "https://img.sbtjapan.com/dealercarphoto/DBF3782/f.jpg?v=20261227&imwidth=640" },
    { name: "PREMACY", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "CWFFW", engineSample: "2.0L Skyactiv-G 7-Seater", transmissionSample: "6AT", driveSample: "FWD", baseFobUsd: 6800, image: "https://img.sbtjapan.com/img/carphoto/AZ5810/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ROADSTER RF", lotsCount: "690", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "NDERC / ND5RC", engineSample: "1.5L / 2.0L Skyactiv-G", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 21200, image: "https://img.sbtjapan.com/dealercarphoto/DDV5767/f.jpg?v=20261227&imwidth=640" },
    { name: "RX-7 SPIRIT R", lotsCount: "48", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "FD3S", engineSample: "1.3L 13B Twin-Rotor", transmissionSample: "5-Speed Manual", driveSample: "RWD", baseFobUsd: 58500, image: "https://img.sbtjapan.com/dealercarphoto/DBB7278/f.jpg?v=20261227&imwidth=640" },
    { name: "RX-8 TYPE RS", lotsCount: "130", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "SE3P", engineSample: "1.3L 13B-MSP Renesis", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 13800, image: "https://img.sbtjapan.com/dealercarphoto/DBW3957/f.jpg?v=20261227&imwidth=640" }
  ],
  Mitsubishi: [
    { name: "CANTER TRUCK", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FEB50 / FBA20", engineSample: "3.0L 4P10 Clean Diesel", transmissionSample: "DUONIC AMT / 5MT", driveSample: "2WD / 4WD", baseFobUsd: 18400, image: "https://img.sbtjapan.com/img/carphoto/AZ5014/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "COLT RALLIART", lotsCount: "110", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "Z27AG", engineSample: "1.5L 4G15T Version-R", transmissionSample: "5-Speed Manual", driveSample: "FWD", baseFobUsd: 8900, image: "https://img.sbtjapan.com/img/carphoto/AU4297/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "DELICA D:2", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "MB37S", engineSample: "1.2L Mild Hybrid", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10900, image: "https://img.sbtjapan.com/img/carphoto/AW4740/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "DELICA D:5", lotsCount: "1,480", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "CV1W", engineSample: "2.2L Clean Diesel", transmissionSample: "8-Speed Sports Auto", driveSample: "AWC 4WD", baseFobUsd: 25400, image: "https://img.sbtjapan.com/img/carphoto/AZ3779/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "ECLIPSE CROSS PHEV", lotsCount: "590", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GL3W / GK1W", engineSample: "2.4L PHEV / 1.5L Turbo", transmissionSample: "CVT / Direct", driveSample: "S-AWC", baseFobUsd: 19800, image: "https://img.sbtjapan.com/img/carphoto/AZ2498/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "EK WAGON / X", lotsCount: "1,840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "B33W / B34W", engineSample: "660cc Hybrid MI-PILOT", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 7400, image: "https://img.sbtjapan.com/img/carphoto/AZ2543/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "FTO GP VERSION R", lotsCount: "38", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "DE3A", engineSample: "2.0L V6 6A12 MIVEC", transmissionSample: "5MT / INVECS-II", driveSample: "FWD", baseFobUsd: 13400, image: "https://img.sbtjapan.com/dealercarphoto/DBJ4459/f.jpg?v=20261227&imwidth=640" },
    { name: "LANCER EVO IX / X", lotsCount: "92", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "CZ4A / CT9A", engineSample: "2.0L 4B11T / 4G63 Turbo", transmissionSample: "5MT / 6-SST", driveSample: "S-AWC AWD", baseFobUsd: 31800, image: "https://img.sbtjapan.com/dealercarphoto/DBN9742/f.jpg?v=20261227&imwidth=640" },
    { name: "MINICAB VAN / TRUCK", lotsCount: "940", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "DS17V / DS16T", engineSample: "660cc Utility", transmissionSample: "5MT / 5AGS", driveSample: "4WD", baseFobUsd: 5900, image: "https://img.sbtjapan.com/img/carphoto/AZ4524/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "OUTLANDER PHEV", lotsCount: "1,640", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "GN0W / GG3W", engineSample: "2.4L Twin-Motor PHEV", transmissionSample: "Direct Drive", driveSample: "S-AWC", baseFobUsd: 29600, image: "https://img.sbtjapan.com/img/carphoto/AZ3221/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PAJERO FINAL EDITION", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "V98W", engineSample: "3.2L DI-D Diesel", transmissionSample: "5-Speed Auto", driveSample: "Super Select 4WD", baseFobUsd: 26800, image: "https://img.sbtjapan.com/img/carphoto/AZ3920/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RVR BLACK EDITION", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GA4W", engineSample: "1.8L 4J10", transmissionSample: "INVECS-III CVT", driveSample: "FWD / 4WD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/img/carphoto/AY9575/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "TRITON GSR", lotsCount: "180", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "LC2T", engineSample: "2.4L Bi-Turbo Diesel", transmissionSample: "6-Speed Auto", driveSample: "Super Select 4WD-II", baseFobUsd: 32900, image: "https://img.sbtjapan.com/dealercarphoto/DCF2742/f.jpg?v=20261227&imwidth=640" }
  ],
  Daihatsu: [
    { name: "ATRAI WAGON / RS", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "S700V / S321G", engineSample: "660cc KF-DET Turbo", transmissionSample: "CVT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 10800, image: "https://img.sbtjapan.com/dealercarphoto/DCT8299/f.jpg?v=20261227&imwidth=640" },
    { name: "BE-GO", lotsCount: "190", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "J210G", engineSample: "1.5L 3SZ-VE", transmissionSample: "4AT", driveSample: "4WD", baseFobUsd: 7400, image: "https://img.sbtjapan.com/img/carphoto/AY7640/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "BOON CILQ", lotsCount: "680", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "M700S", engineSample: "1.0L 1KR-FE", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6800, image: "https://img.sbtjapan.com/dealercarphoto/DCY7325/f.jpg?v=20261227&imwidth=640" },
    { name: "CAST STYLE / ACTIVA", lotsCount: "1,410", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "LA250S", engineSample: "660cc Smart Assist", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 7900, image: "https://img.sbtjapan.com/dealercarphoto/DCT6399/f.jpg?v=20261227&imwidth=640" },
    { name: "COPEN GR SPORT", lotsCount: "540", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "LA400K", engineSample: "660cc KF-VET Turbo", transmissionSample: "5MT / CVT", driveSample: "FWD", baseFobUsd: 13800, image: "https://img.sbtjapan.com/dealercarphoto/DBF8865/f.jpg?v=20261227&imwidth=640" },
    { name: "DELTA TRUCK", lotsCount: "110", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU302N", engineSample: "4.6L S05C Diesel", transmissionSample: "5MT", driveSample: "2WD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/img/carphoto/AT4392/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIJET CARGO", lotsCount: "3,410", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "S321V / S700V", engineSample: "660cc Cruise Turbo", transmissionSample: "CVT / 4AT", driveSample: "2WD / 4WD", baseFobUsd: 7900, image: "https://img.sbtjapan.com/img/carphoto/AZ2315/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "HIJET TRUCK JUMBO", lotsCount: "2,490", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S510P", engineSample: "660cc EFI", transmissionSample: "5MT / CVT", driveSample: "4WD", baseFobUsd: 8200, image: "https://img.sbtjapan.com/img/carphoto/AZ3414/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "MIRA E:S", lotsCount: "2,180", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA350S", engineSample: "660cc Smart Assist III", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 6400, image: "https://img.sbtjapan.com/img/carphoto/AZ8327/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "MOVE CANVAS", lotsCount: "2,640", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA850S", engineSample: "660cc Sliding Door", transmissionSample: "D-CVT", driveSample: "FWD", baseFobUsd: 11400, image: "https://img.sbtjapan.com/dealercarphoto/DCT8837/f.jpg?v=20261227&imwidth=640" },
    { name: "ROCKY e-SMART", lotsCount: "1,190", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A202S", engineSample: "1.2L Series Hybrid", transmissionSample: "e-SMART", driveSample: "FWD", baseFobUsd: 14100, image: "https://img.sbtjapan.com/dealercarphoto/DBF6395/f.jpg?v=20261227&imwidth=640" },
    { name: "TAFT G TURBO", lotsCount: "1,680", bodyType: "SUV & 4X4", bodyStyle: "Kei Car", chassisPrefix: "LA900S", engineSample: "660cc Sky Feel Top", transmissionSample: "D-CVT", driveSample: "FWD / 4WD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/img/carphoto/AU0701/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "TANTO CUSTOM RS", lotsCount: "3,610", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA650S", engineSample: "660cc D-CVT Turbo", transmissionSample: "D-CVT", driveSample: "FWD", baseFobUsd: 10900, image: "https://img.sbtjapan.com/img/carphoto/AW4857/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "THOR CUSTOM", lotsCount: "1,120", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "M900S", engineSample: "1.0L Turbo", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 9600, image: "https://img.sbtjapan.com/dealercarphoto/DCU3898/f.jpg?v=20261227&imwidth=640" },
    { name: "WAKE", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA700S", engineSample: "660cc High Roof Utility", transmissionSample: "CVT", driveSample: "FWD / 4WD", baseFobUsd: 8400, image: "https://img.sbtjapan.com/dealercarphoto/DCP5357/f.jpg?v=20261227&imwidth=640" }
  ],
  Subaru: [
    { name: "BRZ STI SPORT", lotsCount: "410", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "ZD8 / ZC6", engineSample: "2.4L Flat-4 Boxer", transmissionSample: "6-Speed Manual", driveSample: "RWD", baseFobUsd: 24500, image: "https://img.sbtjapan.com/dealercarphoto/DCT7667/f.jpg?v=20261227&imwidth=640" },
    { name: "CHIFFON CUSTOM", lotsCount: "720", bodyType: "LUXURY SEDANS", bodyStyle: "Kei Car", chassisPrefix: "LA650F", engineSample: "660cc Smart Assist", transmissionSample: "CVT", driveSample: "FWD", baseFobUsd: 10200, image: "https://img.sbtjapan.com/dealercarphoto/DBH7576/f.jpg?v=20261227&imwidth=640" },
    { name: "CROSSTREK", lotsCount: "490", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GUD / GUE", engineSample: "2.0L e-BOXER", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 22900, image: "https://img.sbtjapan.com/dealercarphoto/DCE2799/f.jpg?v=20261227&imwidth=640" },
    { name: "FORESTER STI SPORT", lotsCount: "1,890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "SK5 / SJG", engineSample: "1.8L Direct-Turbo Boxer", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 22900, image: "https://img.sbtjapan.com/img/carphoto/AZ4952/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "IMPREZA SPORT STI", lotsCount: "1,140", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GT7 / GU6", engineSample: "2.0L Boxer e-BOXER", transmissionSample: "CVT", driveSample: "AWD", baseFobUsd: 14800, image: "https://img.sbtjapan.com/img/carphoto/AZ3581/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LEGACY B4 / OUTBACK", lotsCount: "760", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "BT5 / BS9", engineSample: "1.8L Turbo / 2.5L Boxer", transmissionSample: "Lineartronic CVT", driveSample: "Symmetrical AWD", baseFobUsd: 23400, image: "https://img.sbtjapan.com/img/carphoto/AY6002/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LEVORG STI SPORT R", lotsCount: "1,140", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "VNH / VM4", engineSample: "2.4L FA24 Turbo", transmissionSample: "SPT Auto", driveSample: "AWD", baseFobUsd: 26700, image: "https://img.sbtjapan.com/img/carphoto/AZ0532/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SAMBAR VAN / TRUCK", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "S331B / TT2", engineSample: "660cc 4x4 Utility", transmissionSample: "5MT / 4AT", driveSample: "4WD", baseFobUsd: 6900, image: "https://img.sbtjapan.com/img/carphoto/AX8890/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "SOLTERRA", lotsCount: "95", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "XEAM15X", engineSample: "71.4kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 29800, image: "https://img.sbtjapan.com/dealercarphoto/DCF4884/f.jpg?v=20261227&imwidth=640" },
    { name: "WRX S4 STI SPORT R", lotsCount: "210", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "VBH", engineSample: "2.4L FA24 Direct Turbo", transmissionSample: "SPT Auto", driveSample: "AWD", baseFobUsd: 33900, image: "https://img.sbtjapan.com/dealercarphoto/DBX4532/f.jpg?v=20261227&imwidth=640" },
    { name: "WRX STI EJ20 FINAL", lotsCount: "260", bodyType: "JDM SPORTS", bodyStyle: "Sedan", chassisPrefix: "VAB / GRB", engineSample: "2.0L EJ20 Twin-Scroll", transmissionSample: "6-Speed Manual", driveSample: "DCCD AWD", baseFobUsd: 35800, image: "https://img.sbtjapan.com/dealercarphoto/DAB3967/f.jpg?v=20261227&imwidth=640" },
    { name: "XV HYBRID", lotsCount: "920", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GTE", engineSample: "2.0L e-BOXER Advance", transmissionSample: "Lineartronic CVT", driveSample: "AWD", baseFobUsd: 16900, image: "https://img.sbtjapan.com/img/carphoto/AZ0067/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Hino: [
    { name: "DUTRO HYBRID 3-TON", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XKU605", engineSample: "4.0L N04C Hybrid Diesel", transmissionSample: "6-Speed AMT", driveSample: "2WD", baseFobUsd: 22400, image: "https://img.sbtjapan.com/img/carphoto/AZ4268/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "DUTRO DUMP / TIPPER", lotsCount: "340", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "XZU600", engineSample: "4.0L N04C Diesel", transmissionSample: "5MT / 6AT", driveSample: "2WD / 4WD", baseFobUsd: 24900, image: "https://img.sbtjapan.com/img/carphoto/AZ4268/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "LIESSE II BUS", lotsCount: "115", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "XZB70M", engineSample: "4.0L N04C 29-Seater", transmissionSample: "6-Speed Auto", driveSample: "2WD", baseFobUsd: 34200, image: "https://img.sbtjapan.com/img/carphoto/AX6242/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PROFIA HEAVY", lotsCount: "62", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FW1EXG", engineSample: "8.9L A09C Turbo", transmissionSample: "12-Speed ProShift", driveSample: "6x4", baseFobUsd: 48200, image: "https://img.sbtjapan.com/dealercarphoto/DEL2424/f.jpg?v=20261227&imwidth=640" },
    { name: "RANGER CARGO", lotsCount: "184", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "FC2ABA", engineSample: "5.1L A05C Clean Diesel", transmissionSample: "6-Speed Manual", driveSample: "2WD", baseFobUsd: 31500, image: "https://img.sbtjapan.com/img/carphoto/AY8662/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Isuzu: [
    { name: "D-MAX", lotsCount: "1,022", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "RG10 / TFR", engineSample: "1.9L–3.0L Diesel", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 5900, image: "https://img.sbtjapan.com/dealercarphoto/DCS7965/f.jpg?v=1793976232&imwidth=640" },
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
    { name: "ARTEON R-LINE 4MOTION", lotsCount: "210", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "3HDJHF", engineSample: "2.0L TSI 280PS", transmissionSample: "7-Speed DSG", driveSample: "4MOTION AWD", baseFobUsd: 24800, image: "https://img.sbtjapan.com/dealercarphoto/DCT7976/f.jpg?v=20261227&imwidth=640" },
    { name: "GOLF GTI MK8", lotsCount: "510", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "CDDNP", engineSample: "2.0L TSI", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 25400, image: "https://img.sbtjapan.com/img/carphoto/AW5303/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "GOLF R MK8 RHD-JP", lotsCount: "640", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "CDDNFF", engineSample: "2.0L TSI 320PS", transmissionSample: "7-Speed DSG", driveSample: "4MOTION AWD", baseFobUsd: 36400, image: "https://img.sbtjapan.com/img/carphoto/AZ1547/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "PASSAT VARIANT TDI", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "3CDFG", engineSample: "2.0L TDI Clean Diesel", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/dealercarphoto/DDM8996/f.jpg?v=20261227&imwidth=640" },
    { name: "POLO GTI", lotsCount: "890", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "AWCZP", engineSample: "2.0L TSI", transmissionSample: "6-Speed DSG", driveSample: "FWD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/dealercarphoto/DBG6623/f.jpg?v=20261227&imwidth=640" },
    { name: "T-CROSS TSI R-LINE", lotsCount: "740", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "C1DKR", engineSample: "1.0L TSI 116PS", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 14900, image: "https://img.sbtjapan.com/dealercarphoto/DAA4844/f.jpg?v=20261227&imwidth=640" },
    { name: "T-ROC R 4MOTION", lotsCount: "520", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "A1DNFF", engineSample: "2.0L TSI 300PS", transmissionSample: "7-Speed DSG", driveSample: "AWD", baseFobUsd: 29400, image: "https://img.sbtjapan.com/dealercarphoto/DDX6229/f.jpg?v=20261227&imwidth=640" },
    { name: "TIGUAN R-LINE 4MOTION", lotsCount: "720", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "5NCZE", engineSample: "2.0L TDI / TSI", transmissionSample: "7-Speed DSG", driveSample: "AWD", baseFobUsd: 21900, image: "https://img.sbtjapan.com/img/carphoto/AZ5858/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "TOURAN TSI HIGHLINE", lotsCount: "590", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "1TCZD", engineSample: "1.4L TSI 7-Seater", transmissionSample: "7-Speed DSG", driveSample: "FWD", baseFobUsd: 11800, image: "https://img.sbtjapan.com/dealercarphoto/DBA6889/f.jpg?v=20261227&imwidth=640" }
  ],
  BMW: [
    { name: "118d / M135i xDRIVE", lotsCount: "910", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "F40", engineSample: "2.0L TwinPower Turbo", transmissionSample: "8-Speed Steptronic", driveSample: "FWD / xDrive", baseFobUsd: 21900, image: "https://img.sbtjapan.com/img/carphoto/AZ3085/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "218d ACTIVE TOURER", lotsCount: "640", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "U06 / F45", engineSample: "2.0L Diesel", transmissionSample: "7-Speed DCT", driveSample: "FWD", baseFobUsd: 14800, image: "https://img.sbtjapan.com/img/carphoto/AZ3073/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "320d M SPORT RHD-JP", lotsCount: "2,150", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G20 • 5V20", engineSample: "2.0L TwinPower Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "RWD / xDrive", baseFobUsd: 25900, image: "https://img.sbtjapan.com/img/carphoto/AZ5137/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "420i GRAN COUPE M SPORT", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Sports / Coupe", chassisPrefix: "G26 / F36", engineSample: "2.0L TwinPower", transmissionSample: "8-Speed Steptronic", driveSample: "RWD", baseFobUsd: 26800, image: "https://img.sbtjapan.com/img/carphoto/AV3786/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "523d / 530e M SPORT", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G30 / JA20P", engineSample: "2.0L Diesel / Plug-in Hybrid", transmissionSample: "8-Speed Steptronic", driveSample: "RWD", baseFobUsd: 27400, image: "https://img.sbtjapan.com/img/carphoto/AY4467/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "740i / 745e M SPORT", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "G11 / G70", engineSample: "3.0L Inline-6 Hybrid", transmissionSample: "8-Speed Steptronic", driveSample: "RWD / xDrive", baseFobUsd: 42900, image: "https://img.sbtjapan.com/dealercarphoto/DAA3364/f.jpg?v=20261227&imwidth=640" },
    { name: "M2 COMPETITION", lotsCount: "145", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "F87 / G87", engineSample: "3.0L S55 / S58 Twin-Turbo", transmissionSample: "7-DCT / 6MT", driveSample: "RWD", baseFobUsd: 49800, image: "https://img.sbtjapan.com/dealercarphoto/DCD8357/f.jpg?v=20261227&imwidth=640" },
    { name: "M3 COMPETITION RHD", lotsCount: "185", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "G80", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M Steptronic", driveSample: "M xDrive", baseFobUsd: 64500, image: "https://img.sbtjapan.com/img/carphoto/AZ5137/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "M4 COUPE RHD", lotsCount: "210", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "G82", engineSample: "3.0L S58 Twin-Turbo", transmissionSample: "8-Speed M", driveSample: "RWD", baseFobUsd: 61200, image: "https://img.sbtjapan.com/dealercarphoto/DBE9235/f.jpg?v=20261227&imwidth=640" },
    { name: "X1 xDrive18d M SPORT", lotsCount: "980", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "F48 / U11", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed Auto", driveSample: "xDrive AWD", baseFobUsd: 18400, image: "https://img.sbtjapan.com/img/carphoto/AZ3066/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "X3 xDrive20d M SPORT", lotsCount: "1,290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "G01", engineSample: "2.0L B47 Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "xDrive AWD", baseFobUsd: 28900, image: "https://img.sbtjapan.com/img/carphoto/AY7823/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "X5 xDrive35d M SPORT", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "G05", engineSample: "3.0L Straight-6 Diesel", transmissionSample: "8-Speed Steptronic", driveSample: "xDrive AWD", baseFobUsd: 43800, image: "https://img.sbtjapan.com/img/carphoto/AZ3085/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Mercedes: [
    {"name":"190 CLASS","lotsCount":"3","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"201028 / 201024","engineSample":"2,300cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":5550,"image":"https://img.sbtjapan.com/dealercarphoto/DAS6939/f.jpg?v=20261226&imwidth=640"},
    {"name":"A CLASS","lotsCount":"708","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"176042 / 169032 / 177051M","engineSample":"1,600cc / 1,700cc / 1,300cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":1040,"image":"https://img.sbtjapan.com/img/carphoto/AZ0840/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"A CLASS SEDAN","lotsCount":"32","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"177184 / 177147M / 177112","engineSample":"1,300cc / 1,990cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":10450,"image":"https://img.sbtjapan.com/dealercarphoto/DAJ9689/f.jpg?v=20261226&imwidth=640"},
    {"name":"ACTROS","lotsCount":"65","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"ACTROS","engineSample":"7,698cc / 10,677cc / 11,946cc","transmissionSample":"Automatic / Manual","driveSample":"6-2 / 4-2","baseFobUsd":11600,"image":"https://img.sbtjapan.com/dealercarphoto/DEG3253/f.jpg?v=20261226&imwidth=640"},
    {"name":"AMG","lotsCount":"36","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"290661","engineSample":"2,999cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":32340,"image":"https://img.sbtjapan.com/dealercarphoto/DFL5925/f.jpg?v=20261226&imwidth=640"},
    {"name":"AROCS","lotsCount":"24","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"AROCS","engineSample":"7,698cc / 10,677cc / 10,700cc","transmissionSample":"Automatic","driveSample":"6-2 / 4-2","baseFobUsd":17750,"image":"https://img.sbtjapan.com/dealercarphoto/DDZ8769/f.jpg?v=20261226&imwidth=640"},
    {"name":"ATEGO","lotsCount":"38","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"ATEGO","engineSample":"5,132cc / 4,249cc / 6,374cc","transmissionSample":"Automatic / Manual","driveSample":"4-2 / 6-2","baseFobUsd":10020,"image":"https://img.sbtjapan.com/dealercarphoto/DEU3989/f.jpg?v=20261226&imwidth=640"},
    {"name":"AXOR","lotsCount":"33","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"AXOR","engineSample":"6,374cc / 7,201cc / 11,967cc","transmissionSample":"Manual / Automatic","driveSample":"4-2 / 6-2","baseFobUsd":18840,"image":"https://img.sbtjapan.com/dealercarphoto/DFM4768/f.jpg?v=20261226&imwidth=640"},
    {"name":"B CLASS","lotsCount":"225","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"246242 / 245232 / 247012","engineSample":"1,600cc / 1,700cc / 2,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":1560,"image":"https://img.sbtjapan.com/img/carphoto/AZ4980/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"C CLASS","lotsCount":"1,666","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"205040C / 205004 / 204041","engineSample":"1,600cc / 2,200cc / 1,800cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":1740,"image":"https://img.sbtjapan.com/img/carphoto/AZ2561/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"C CLASS STATIONWAGON","lotsCount":"144","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"206204C / 204248 / 205240C","engineSample":"2,000cc / 1,790cc / 1,600cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2380,"image":"https://img.sbtjapan.com/dealercarphoto/DBC2733/f.jpg?v=20261226&imwidth=640"},
    {"name":"CL CLASS","lotsCount":"48","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"216373 / 216376 / 215375","engineSample":"1,500cc / 3,500cc / 1,600cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":6230,"image":"https://img.sbtjapan.com/dealercarphoto/DDX9782/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLA CLASS","lotsCount":"569","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"117342 / 118312M / 118384M","engineSample":"1,600cc / 2,000cc / 1,595cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":3920,"image":"https://img.sbtjapan.com/img/carphoto/AW3103/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLA CLASS SHOOTINGBRAKE","lotsCount":"89","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"118612M / 117942 / 118651M","engineSample":"2,000cc / 1,600cc / 1,500cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":4970,"image":"https://img.sbtjapan.com/dealercarphoto/DBC6487/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLE CLASS","lotsCount":"58","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"236350C / 236450C","engineSample":"2,000cc / 1,999cc / 2,999cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":37680,"image":"https://img.sbtjapan.com/dealercarphoto/DAM8283/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLK CLASS","lotsCount":"5","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"209377 / 208465 / 209456","engineSample":"6,300cc / 3,190cc / 3,500cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":4140,"image":"https://img.sbtjapan.com/dealercarphoto/DAH7296/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLS CLASS","lotsCount":"464","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"257314 / 257361 / 218359","engineSample":"2,000cc / 1,993cc / 2,925cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":5080,"image":"https://img.sbtjapan.com/dealercarphoto/DDG4386/f.jpg?v=20261226&imwidth=640"},
    {"name":"CLS CLASS SHOOTINGBRAKE","lotsCount":"3","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"218901","engineSample":"2,200cc / 2,140cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":9270,"image":"https://img.sbtjapan.com/dealercarphoto/DAA9935/f.jpg?v=20261226&imwidth=640"},
    {"name":"E CLASS","lotsCount":"2,511","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"212047C / 212056C / 214050C","engineSample":"1,790cc / 3,500cc / 1,991cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":1930,"image":"https://img.sbtjapan.com/img/carphoto/AX8894/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"E CLASS STATIONWAGON","lotsCount":"105","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"211222 / 213204C / 214204C","engineSample":"3,000cc / 2,000cc / 1,900cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2650,"image":"https://img.sbtjapan.com/dealercarphoto/DDY5767/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQA CLASS","lotsCount":"10","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"243701C / 243701CN / 243702C","engineSample":"80cc / 111cc / 1,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":17400,"image":"https://img.sbtjapan.com/dealercarphoto/DFA2638/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQB CLASS","lotsCount":"3","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"243601C / 243602C","engineSample":"110cc / 0cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":20700,"image":"https://img.sbtjapan.com/dealercarphoto/DEL4349/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQC CLASS","lotsCount":"11","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"293890","engineSample":"1cc / 145cc / 10cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":13120,"image":"https://img.sbtjapan.com/dealercarphoto/DAN4864/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQE CLASS","lotsCount":"35","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"295121","engineSample":"135cc / 110cc / 1cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":25300,"image":"https://img.sbtjapan.com/dealercarphoto/DDZ4989/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQE SUV CLASS","lotsCount":"1","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"294612","engineSample":"0cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":25250,"image":"https://img.sbtjapan.com/dealercarphoto/DED8757/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQS CLASS","lotsCount":"18","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"297123","engineSample":"109cc / 135cc / 0cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":35770,"image":"https://img.sbtjapan.com/dealercarphoto/DDZ2498/f.jpg?v=20261226&imwidth=640"},
    {"name":"G CLASS","lotsCount":"429","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"463348 / 465310C / 463350","engineSample":"3,000cc / 2,900cc / 4,000cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":6490,"image":"https://img.sbtjapan.com/dealercarphoto/DAT4476/f.jpg?v=20261226&imwidth=640"},
    {"name":"GELANDEWAGEN","lotsCount":"4","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"463228 / 460238","engineSample":"3,000cc / 2,300cc / 2,800cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":28550,"image":"https://img.sbtjapan.com/dealercarphoto/DBH5648/f.jpg?v=20261226&imwidth=640"},
    {"name":"GL CLASS","lotsCount":"22","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"166873 / 166824 / 166874","engineSample":"4,663cc / 4,700cc / 8cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":8350,"image":"https://img.sbtjapan.com/dealercarphoto/DFL6426/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLA CLASS","lotsCount":"426","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"247713M / 247754M / 247784M","engineSample":"2,000cc / 1,300cc / 1,600cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":4270,"image":"https://img.sbtjapan.com/img/carphoto/AW9094/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLB CLASS","lotsCount":"542","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"247647M / 247612M / 247613M","engineSample":"2,000cc / 1,900cc / 1,300cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":15140,"image":"https://img.sbtjapan.com/img/carphoto/AY5184/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLC CLASS","lotsCount":"1,129","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"253915 / 254305 / 253315","engineSample":"2,000cc / 3,000cc / 2,200cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":8170,"image":"https://img.sbtjapan.com/img/carphoto/AX8852/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLE","lotsCount":"359","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"166024","engineSample":"1,991cc / 1,950cc / 2,925cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":10730,"image":"https://img.sbtjapan.com/dealercarphoto/DCA9497/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLE CLASS","lotsCount":"181","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"167159 / 167123 / 167119C","engineSample":"3,000cc / 1,900cc / 2,000cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":14470,"image":"https://img.sbtjapan.com/img/carphoto/AW6105/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLK CLASS","lotsCount":"23","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"204988","engineSample":"3,000cc / 2,143cc / 2,000cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":6260,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7843/f.jpg?v=20261226&imwidth=640"},
    {"name":"GLS CLASS","lotsCount":"133","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"166874 / 167923 / 167989","engineSample":"3,000cc / 4,663cc / 2,987cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":15240,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7855/f.jpg?v=20261226&imwidth=640"},
    {"name":"GT CLASS","lotsCount":"34","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"192342C / 290659 / 192382C","engineSample":"2,000cc / 3,000cc / 4,000cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":35800,"image":"https://img.sbtjapan.com/dealercarphoto/DFK8827/f.jpg?v=20261226&imwidth=640"},
    {"name":"M CLASS","lotsCount":"31","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"166024 / 166074 / 164186","engineSample":"3,000cc / 3,500cc / 600cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":3540,"image":"https://img.sbtjapan.com/img/carphoto/AX1124/normal/f.jpg?v=20261226&imwidth=640"},
    {"name":"MEDIUM CLASS","lotsCount":"5","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"124090 / 124030 / 124036","engineSample":"3,000cc / 2,960cc / 2,300cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":11660,"image":"https://img.sbtjapan.com/dealercarphoto/DAR2237/f.jpg?v=20261226&imwidth=640"},
    {"name":"OTHER","lotsCount":"2","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"OTHER","engineSample":"2,140cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7150,"image":"https://img.sbtjapan.com/dealercarphoto/DFL2744/f.jpg?v=20261226&imwidth=640"},
    {"name":"R CLASS","lotsCount":"5","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"251057","engineSample":"3,000cc","transmissionSample":"Automatic","driveSample":"4WD","baseFobUsd":10120,"image":"https://img.sbtjapan.com/dealercarphoto/DAK5837/f.jpg?v=20261226&imwidth=640"},
    {"name":"S CLASS","lotsCount":"1,249","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"222057 / 223063 / 223176","engineSample":"2,996cc / 3,500cc / 2,990cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":4470,"image":"https://img.sbtjapan.com/dealercarphoto/DAA2348/f.jpg?v=20261226&imwidth=640"},
    {"name":"SL CLASS","lotsCount":"58","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"231473 / 231457 / 231466","engineSample":"4,700cc / 2,996cc / 3,490cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":8310,"image":"https://img.sbtjapan.com/dealercarphoto/DBY5968/f.jpg?v=20261226&imwidth=640"},
    {"name":"SLC CLASS","lotsCount":"16","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"172431 / 172466 / 172434","engineSample":"1,600cc / 3,000cc / 2,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":13760,"image":"https://img.sbtjapan.com/dealercarphoto/DET4894/f.jpg?v=20261226&imwidth=640"},
    {"name":"SLK CLASS","lotsCount":"32","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"171458 / 172448 / 172434","engineSample":"1,790cc / 1,800cc / 3,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":2640,"image":"https://img.sbtjapan.com/dealercarphoto/DBL7334/f.jpg?v=20261226&imwidth=640"},
    {"name":"SLS AMG","lotsCount":"5","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"197377","engineSample":"6,200cc / 6,300cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":263070,"image":"https://img.sbtjapan.com/dealercarphoto/DFM3823/f.jpg?v=20261226&imwidth=640"},
    {"name":"SPRINTER","lotsCount":"28","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"SPRINTERMERCEDES","engineSample":"2,987cc / 3,000cc / 2,100cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":14360,"image":"https://img.sbtjapan.com/dealercarphoto/DCE9982/f.jpg?v=20261226&imwidth=640"},
    {"name":"V CLASS","lotsCount":"137","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"447813N / 447811 / 447813P","engineSample":"2,000cc / 2,100cc / 2,200cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":5870,"image":"https://img.sbtjapan.com/dealercarphoto/DBC2655/f.jpg?v=20261226&imwidth=640"},
    {"name":"VANEO","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"414700","engineSample":"1,900cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7020,"image":"https://img.sbtjapan.com/dealercarphoto/DBD4578/f.jpg?v=20261226&imwidth=640"},
    {"name":"VIANO","lotsCount":"3","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"639811","engineSample":"2,500cc / 3,000cc / 3,200cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":6090,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7794/f.jpg?v=20261226&imwidth=640"},
    {"name":"VITO","lotsCount":"23","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"VITO","engineSample":"2,000cc / 3,000cc / 1,598cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":7950,"image":"https://img.sbtjapan.com/dealercarphoto/DFM3428/f.jpg?v=20261226&imwidth=640"},
    {"name":"X CLASS","lotsCount":"8","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"X CLASS","engineSample":"3,000cc / 2,300cc","transmissionSample":"Automatic / Manual","driveSample":"4WD / 2WD","baseFobUsd":19600,"image":"https://img.sbtjapan.com/dealercarphoto/DFJ4668/f.jpg?v=20261226&imwidth=640"}
  ],
  Audi: [
    { name: "A3 SPORTBACK 30 TFSI", lotsCount: "840", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "GYDLA", engineSample: "1.0L / 1.5L Mild Hybrid", transmissionSample: "7-Speed S tronic", driveSample: "FWD", baseFobUsd: 16900, image: "https://img.sbtjapan.com/dealercarphoto/DBD3495/f.jpg?v=20261227&imwidth=640" },
    { name: "A4 AVANT S LINE", lotsCount: "980", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "8WCVN", engineSample: "2.0L TFSI / TDI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 22900, image: "https://img.sbtjapan.com/img/carphoto/AT0760/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "A5 SPORTBACK S LINE", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Sports / Coupe", chassisPrefix: "F5DEY", engineSample: "2.0L TDI quattro", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 26400, image: "https://img.sbtjapan.com/img/carphoto/AZ3974/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "A6 / S6 AVANT", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "F2DKNS", engineSample: "2.0L TDI / 3.0L TFSI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 31800, image: "https://img.sbtjapan.com/img/carphoto/AU7898/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "Q2 35 TDI", lotsCount: "690", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "GAD", engineSample: "2.0L TDI", transmissionSample: "7-Speed S tronic", driveSample: "FWD", baseFobUsd: 16400, image: "https://img.sbtjapan.com/dealercarphoto/DDU8789/f.jpg?v=20261227&imwidth=640" },
    { name: "Q3 SPORTBACK 35 TDI", lotsCount: "540", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "F3DFGF", engineSample: "2.0L TDI quattro", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 25800, image: "https://img.sbtjapan.com/dealercarphoto/DFJ5335/f.jpg?v=20261227&imwidth=640" },
    { name: "Q5 40 TDI QUATTRO", lotsCount: "640", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "FYDETA", engineSample: "2.0L Clean Diesel", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 28900, image: "https://img.sbtjapan.com/img/carphoto/AZ0752/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "Q7 55 TFSI S LINE", lotsCount: "620", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "4MCREA", engineSample: "3.0L V6 Turbo", transmissionSample: "8-Speed tiptronic", driveSample: "quattro", baseFobUsd: 39400, image: "https://img.sbtjapan.com/img/carphoto/AY3598/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "RS3 SPORTBACK", lotsCount: "194", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "GYDNWF", engineSample: "2.5L 5-Cylinder TFSI", transmissionSample: "7-Speed S tronic", driveSample: "quattro", baseFobUsd: 49800, image: "https://img.sbtjapan.com/dealercarphoto/DAK5935/f.jpg?v=20261227&imwidth=640" },
    { name: "TT COUPE S LINE", lotsCount: "290", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "FVCJS", engineSample: "2.0L TFSI quattro", transmissionSample: "6-Speed S tronic", driveSample: "quattro", baseFobUsd: 24500, image: "https://img.sbtjapan.com/img/carphoto/AX9997/normal/f.jpg?v=20261227&imwidth=640" }
  ],
  Volvo: [
    { name: "V40 D4 INSCRIPTION", lotsCount: "490", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "MD4204T", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed Geartronic", driveSample: "FWD", baseFobUsd: 11200, image: "https://img.sbtjapan.com/img/carphoto/AZ1824/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "V60 POLESTAR RHD", lotsCount: "626", bodyType: "LUXURY SEDANS", bodyStyle: "Hybrid", chassisPrefix: "ZB420P", engineSample: "2.0L T8 Plug-in Hybrid", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 28900, image: "https://img.sbtjapan.com/dealercarphoto/DBD3939/f.jpg?v=20261227&imwidth=640" },
    { name: "V90 CROSS COUNTRY", lotsCount: "210", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "PB420", engineSample: "2.0L B5 Mild Hybrid", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 31400, image: "https://img.sbtjapan.com/dealercarphoto/DCU9797/f.jpg?v=20261227&imwidth=640" },
    { name: "XC40 RECHARGE / B4", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "XB420TXCM", engineSample: "2.0L Mild Hybrid", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 24200, image: "https://img.sbtjapan.com/dealercarphoto/DCU9582/f.jpg?v=20261227&imwidth=640" },
    { name: "XC60 ULTRA B5", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "UB420TXCM", engineSample: "2.0L B5 AWD", transmissionSample: "8-Speed Geartronic", driveSample: "AWD", baseFobUsd: 31800, image: "https://img.sbtjapan.com/img/carphoto/AZ2202/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "XC90 RECHARGE T8", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "LB420XCP", engineSample: "2.0L Plug-in Hybrid 7-Seater", transmissionSample: "8-Speed Auto", driveSample: "AWD", baseFobUsd: 42500, image: "https://img.sbtjapan.com/dealercarphoto/DBW4465/f.jpg?v=20261227&imwidth=640" }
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
    { name: "BRONCO WILDTRAK", lotsCount: "110", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "1FMDE", engineSample: "2.7L EcoBoost V6", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 46800, image: "https://img.sbtjapan.com/dealercarphoto/DBS5648/f.jpg?v=20261227&imwidth=640" },
    { name: "ECOSPORT TITANIUM", lotsCount: "290", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MAJ", engineSample: "1.0L EcoBoost / 1.5L", transmissionSample: "6-Speed Auto", driveSample: "FWD", baseFobUsd: 9800, image: "https://img.sbtjapan.com/dealercarphoto/DFM9435/f.jpg?v=20261227&imwidth=640" },
    { name: "EXPLORER TITANIUM", lotsCount: "1,120", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "1FM5K8", engineSample: "2.3L EcoBoost", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 23400, image: "https://img.sbtjapan.com/img/carphoto/AZ4523/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "FIESTA ST-LINE", lotsCount: "190", bodyType: "JDM SPORTS", bodyStyle: "Hatchback", chassisPrefix: "WF0JXX", engineSample: "1.0L EcoBoost", transmissionSample: "6-Speed PowerShift", driveSample: "FWD", baseFobUsd: 7900, image: "https://img.sbtjapan.com/img/carphoto/AZ4523/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "MUSTANG GT V8", lotsCount: "680", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "S550", engineSample: "5.0L Coyote V8", transmissionSample: "10-Speed Auto", driveSample: "RWD", baseFobUsd: 33900, image: "https://img.sbtjapan.com/dealercarphoto/DCZ3285/f.jpg?v=20261227&imwidth=640" },
    { name: "RANGER WILDTRAK / RAPTOR", lotsCount: "890", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "PX3", engineSample: "2.0L Bi-Turbo Diesel", transmissionSample: "10-Speed Auto", driveSample: "4WD", baseFobUsd: 28500, image: "https://img.sbtjapan.com/dealercarphoto/DDF5372/f.jpg?v=20261227&imwidth=640" }
  ],
  Peugeot: [
    { name: "2008 GT BLUEHDI", lotsCount: "410", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P24YH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16200, image: "https://img.sbtjapan.com/img/carphoto/AY0777/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "208 GT RHD-JP", lotsCount: "480", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "P21HN05", engineSample: "1.2L PureTech Turbo", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 13400, image: "https://img.sbtjapan.com/img/carphoto/AY6675/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "3008 GT BLUEHDI", lotsCount: "520", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P84AH01", engineSample: "2.0L Clean Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18900, image: "https://img.sbtjapan.com/img/carphoto/AY2426/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "308 SW GT HYBRID", lotsCount: "340", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "P52YH01", engineSample: "1.5L Diesel / PHEV", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 19400, image: "https://img.sbtjapan.com/img/carphoto/AY7225/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "5008 GT 7-SEATER", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "P87AH01", engineSample: "2.0L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 21400, image: "https://img.sbtjapan.com/img/carphoto/AY4584/normal/f.jpg?v=20261227&imwidth=640" },
    { name: "508 GT FASTBACK", lotsCount: "263", bodyType: "LUXURY SEDANS", bodyStyle: "Sedan", chassisPrefix: "R83G06", engineSample: "1.6L Hybrid", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 22100, image: "https://img.sbtjapan.com/dealercarphoto/DBF5676/f.jpg?v=20261227&imwidth=640" }
  ],
  Jeep: [
    { name: "CHEROKEE", lotsCount: "118", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "KL / LHD & RHD", engineSample: "2,000cc–3,200cc Petrol & Diesel", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 4200, image: firstJeepModelPhoto("CHEROKEE") },
    { name: "COMPASS", lotsCount: "83", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MP / MK", engineSample: "1,400cc / 2,000cc / 2,360cc", transmissionSample: "Automatic / Manual", driveSample: "2WD / 4WD", baseFobUsd: 3300, image: firstJeepModelPhoto("COMPASS") },
    { name: "GLADIATOR", lotsCount: "33", bodyType: "SUV & 4X4", bodyStyle: "Truck / Commercial", chassisPrefix: "JT 3.6L", engineSample: "3,604cc V6 Petrol", transmissionSample: "Automatic", driveSample: "4WD", baseFobUsd: 25500, image: firstJeepModelPhoto("GLADIATOR") },
    { name: "GRAND CHEROKEE", lotsCount: "166", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "WK2 / WL", engineSample: "3.0L CRD / 3.6L V6 / 6.1L–6.4L SRT8", transmissionSample: "Automatic", driveSample: "2WD / 4WD", baseFobUsd: 6880, image: firstJeepModelPhoto("GRAND CHEROKEE") }
  ],
  Citroen: [
    { name: "BERLINGO SHINE XTR", lotsCount: "380", bodyType: "SUV & 4X4", bodyStyle: "MPV / Van", chassisPrefix: "K9CYH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16900, image: "https://img.sbtjapan.com/dealercarphoto/DBG2873/f.jpg?v=20261227&imwidth=640" },
    { name: "C3 SHINE", lotsCount: "410", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "B6HN05", engineSample: "1.2L PureTech", transmissionSample: "6-Speed EAT6", driveSample: "FWD", baseFobUsd: 10400, image: "https://img.sbtjapan.com/dealercarphoto/DBS2875/f.jpg?v=20261227&imwidth=640" },
    { name: "C4 SHINE BLUEHDI", lotsCount: "240", bodyType: "LUXURY SEDANS", bodyStyle: "Hatchback", chassisPrefix: "C41YH01", engineSample: "1.5L BlueHDi Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 16800, image: "https://img.sbtjapan.com/dealercarphoto/DAL8835/f.jpg?v=20261227&imwidth=640" },
    { name: "C5 AIRCROSS SHINE", lotsCount: "294", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "C84AH01", engineSample: "2.0L Diesel", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 18400, image: "https://img.sbtjapan.com/dealercarphoto/DBD5966/f.jpg?v=20261227&imwidth=640" },
    { name: "GRAND C4 SPACETOURER", lotsCount: "310", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "B787AH01", engineSample: "2.0L Clean Diesel 7-Seater", transmissionSample: "8-Speed EAT8", driveSample: "FWD", baseFobUsd: 15200, image: "https://img.sbtjapan.com/dealercarphoto/DFA5486/f.jpg?v=20261227&imwidth=640" }
  ],
  Jaguar: [
    { name: "E PACE", lotsCount: "69", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DF2NA", engineSample: "2,000cc Diesel / Petrol", transmissionSample: "Automatic", driveSample: "AWD", baseFobUsd: 10600, image: firstJaguarModelPhoto("E PACE") },
    { name: "F PACE", lotsCount: "129", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "DC2NA / DC3VA", engineSample: "2,000cc / 3,000cc / 5,000cc", transmissionSample: "Automatic", driveSample: "AWD", baseFobUsd: 14900, image: firstJaguarModelPhoto("F PACE") },
    { name: "F TYPE", lotsCount: "44", bodyType: "JDM SPORTS", bodyStyle: "Sports / Coupe", chassisPrefix: "J60MA", engineSample: "2,000cc / 3,000cc / 5,000cc", transmissionSample: "Automatic", driveSample: "RWD / AWD", baseFobUsd: 24500, image: "https://img.sbtjapan.com/dealercarphoto/DCW4665/f.jpg?v=1794603784&imwidth=640" },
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
    {"name":"ACCENT","lotsCount":"228","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"ACCENT","engineSample":"1,396cc / 1,591cc / 1,368cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":2830,"image":"https://img.sbtjapan.com/dealercarphoto/DDA9748/f.jpg?v=20261226&imwidth=640"},
    {"name":"ASLAN","lotsCount":"85","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"ASLAN","engineSample":"3,342cc / 2,999cc / 3,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":3920,"image":"https://img.sbtjapan.com/dealercarphoto/DDR9664/f.jpg?v=20261226&imwidth=640"},
    {"name":"AVANTE","lotsCount":"4,625","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"AVANTE","engineSample":"1,591cc / 1,598cc / 1,580cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2510,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7957/f.jpg?v=20261226&imwidth=640"},
    {"name":"CASPER","lotsCount":"310","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"CASPER","engineSample":"998cc / 1,000cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7350,"image":"https://img.sbtjapan.com/dealercarphoto/DDU6279/f.jpg?v=20261226&imwidth=640"},
    {"name":"CELESTA","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"CELESTA","engineSample":"1,591cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":7300,"image":"https://img.sbtjapan.com/dealercarphoto/DDQ8745/f.jpg?v=20261226&imwidth=640"},
    {"name":"COUNTY","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"COUNTY","engineSample":"3,933cc","transmissionSample":"Manual","driveSample":"2WD","baseFobUsd":20830,"image":"https://img.sbtjapan.com/dealercarphoto/DDH9932/f.jpg?v=20261226&imwidth=640"},
    {"name":"ELANTRA","lotsCount":"94","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"ELANTRA","engineSample":"1,400cc / 1,500cc / 2,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":3920,"image":"https://img.sbtjapan.com/dealercarphoto/DAE6473/f.jpg?v=20261226&imwidth=640"},
    {"name":"EQUUS","lotsCount":"175","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"EQUUS","engineSample":"3,778cc / 5,000cc / 5,038cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":3160,"image":"https://img.sbtjapan.com/dealercarphoto/DDS2248/f.jpg?v=20261226&imwidth=640"},
    {"name":"GENESIS","lotsCount":"715","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"GENESIS","engineSample":"2,000cc / 3,342cc / 3,778cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2520,"image":"https://img.sbtjapan.com/dealercarphoto/DAL7959/f.jpg?v=20261226&imwidth=640"},
    {"name":"GRAND STAREX","lotsCount":"1,515","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"GRAND STAREX","engineSample":"2,497cc / 12cc / 2,700cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2830,"image":"https://img.sbtjapan.com/dealercarphoto/DDM9899/f.jpg?v=20261226&imwidth=640"},
    {"name":"GRANDEUR","lotsCount":"6,152","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"GRANDEUR","engineSample":"2,999cc / 3,470cc / 1,598cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2620,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7955/f.jpg?v=20261226&imwidth=640"},
    {"name":"I10","lotsCount":"1","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"I10","engineSample":"1,200cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":12700,"image":"https://img.sbtjapan.com/dealercarphoto/DCE2665/f.jpg?v=20261226&imwidth=640"},
    {"name":"I30","lotsCount":"170","bodyType":"LUXURY SEDANS","bodyStyle":"Hatchback","chassisPrefix":"I30","engineSample":"1,591cc / 1,582cc / 1,353cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":3490,"image":"https://img.sbtjapan.com/dealercarphoto/DCE8669/f.jpg?v=20261226&imwidth=640"},
    {"name":"I40","lotsCount":"120","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"I40","engineSample":"1,685cc / 1,999cc / 1,700cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":2400,"image":"https://img.sbtjapan.com/dealercarphoto/DEC5887/f.jpg?v=20261226&imwidth=640"},
    {"name":"IONIQ","lotsCount":"70","bodyType":"LUXURY SEDANS","bodyStyle":"Hybrid","chassisPrefix":"IONIQ","engineSample":"1,580cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":4250,"image":"https://img.sbtjapan.com/dealercarphoto/DDJ7639/f.jpg?v=20261226&imwidth=640"},
    {"name":"IX25","lotsCount":"1","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"IX25","engineSample":"1,400cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":10740,"image":"https://img.sbtjapan.com/dealercarphoto/DEF4379/f.jpg?v=20261226&imwidth=640"},
    {"name":"IX35","lotsCount":"7","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"IX35","engineSample":"1,000cc / 2,000cc / 1,400cc","transmissionSample":"Automatic","driveSample":"2WD","baseFobUsd":5300,"image":"https://img.sbtjapan.com/dealercarphoto/DAY8594/f.jpg?v=20261226&imwidth=640"},
    {"name":"KONA","lotsCount":"1,046","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"KONA","engineSample":"1,580cc / 1,582cc / 1,598cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":5830,"image":"https://img.sbtjapan.com/dealercarphoto/DDY9463/f.jpg?v=20261227&imwidth=640"},
    {"name":"MAXCRUZ","lotsCount":"232","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"MAXCRUZ","engineSample":"2,199cc / 3,342cc / 2,200cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":4360,"image":"https://img.sbtjapan.com/dealercarphoto/DEE4769/f.jpg?v=20261226&imwidth=640"},
    {"name":"MIGHTY","lotsCount":"11","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"MIGHTY","engineSample":"3,933cc / 2,469cc / 2,497cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":7190,"image":"https://img.sbtjapan.com/dealercarphoto/DDG4272/f.jpg?v=20261226&imwidth=640"},
    {"name":"OTHER","lotsCount":"4","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"OTHER","engineSample":"1,800cc / 2,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":6150,"image":"https://img.sbtjapan.com/dealercarphoto/DEF4365/f.jpg?v=20261226&imwidth=640"},
    {"name":"PALISADE","lotsCount":"1,828","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"PALISADE","engineSample":"2,199cc / 3,778cc / 2,497cc","transmissionSample":"Automatic","driveSample":"4WD / 2WD","baseFobUsd":9750,"image":"https://img.sbtjapan.com/dealercarphoto/DAD5479/f.jpg?v=20261226&imwidth=640"},
    {"name":"PORTER","lotsCount":"106","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"PORTER","engineSample":"2,497cc / 2,469cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":4830,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7978/f.jpg?v=20261226&imwidth=640"},
    {"name":"PORTER II","lotsCount":"3,551","bodyType":"SUV & 4X4","bodyStyle":"Truck / Commercial","chassisPrefix":"PORTER II","engineSample":"2,497cc / 2,469cc / 2,500cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":3160,"image":"https://img.sbtjapan.com/dealercarphoto/DDU6224/f.jpg?v=20261226&imwidth=640"},
    {"name":"SANTA FE","lotsCount":"3,479","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"SANTA FE","engineSample":"2,400cc / 2,200cc / 2,000cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2620,"image":"https://img.sbtjapan.com/dealercarphoto/DAQ2977/f.jpg?v=20261226&imwidth=640"},
    {"name":"SOLATI","lotsCount":"41","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"SOLATI","engineSample":"2,497cc / 15cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":14160,"image":"https://img.sbtjapan.com/dealercarphoto/DDT8474/f.jpg?v=20261226&imwidth=640"},
    {"name":"SONATA","lotsCount":"2,916","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"SONATA","engineSample":"2,400cc / 1,999cc / 1,598cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2620,"image":"https://img.sbtjapan.com/dealercarphoto/DAB2832/f.jpg?v=20261226&imwidth=640"},
    {"name":"STAREX","lotsCount":"93","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"STAREX","engineSample":"2,497cc / 2,359cc / 2,467cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":3680,"image":"https://img.sbtjapan.com/dealercarphoto/DFM3645/f.jpg?v=20261226&imwidth=640"},
    {"name":"STARIA","lotsCount":"469","bodyType":"LUXURY SEDANS","bodyStyle":"MPV / Van","chassisPrefix":"STARIA","engineSample":"2,199cc / 3,470cc / 1,598cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":13940,"image":"https://img.sbtjapan.com/dealercarphoto/DDG7873/f.jpg?v=20261226&imwidth=640"},
    {"name":"TUCSON","lotsCount":"2,348","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"TUCSON","engineSample":"1,998cc / 1,995cc / 1,685cc","transmissionSample":"Automatic / Manual","driveSample":"2WD / 4WD","baseFobUsd":2830,"image":"https://img.sbtjapan.com/dealercarphoto/DFM7965/f.jpg?v=20261226&imwidth=640"},
    {"name":"VELOSTER","lotsCount":"154","bodyType":"JDM SPORTS","bodyStyle":"Sports / Coupe","chassisPrefix":"VELOSTER","engineSample":"1,998cc / 1,591cc / 1,353cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":2750,"image":"https://img.sbtjapan.com/dealercarphoto/DDU6468/f.jpg?v=20261226&imwidth=640"},
    {"name":"VENUE","lotsCount":"187","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"VENUE","engineSample":"1,598cc / 1,600cc","transmissionSample":"Automatic / Manual","driveSample":"2WD","baseFobUsd":7500,"image":"https://img.sbtjapan.com/dealercarphoto/DDU3728/f.jpg?v=20261226&imwidth=640"},
    {"name":"VERACRUZ","lotsCount":"57","bodyType":"SUV & 4X4","bodyStyle":"SUV / 4x4","chassisPrefix":"VERACRUZ","engineSample":"2,959cc / 3,778cc / 2,999cc","transmissionSample":"Automatic","driveSample":"2WD / 4WD","baseFobUsd":3290,"image":"https://img.sbtjapan.com/dealercarphoto/DEE5969/f.jpg?v=20261226&imwidth=640"},
    {"name":"VERNA","lotsCount":"6","bodyType":"LUXURY SEDANS","bodyStyle":"Sedan","chassisPrefix":"VERNA","engineSample":"1,400cc / 1,000cc / 1,368cc","transmissionSample":"Manual / Automatic","driveSample":"2WD","baseFobUsd":5120,"image":"https://img.sbtjapan.com/dealercarphoto/DAB2842/f.jpg?v=20261226&imwidth=640"}
  ],
  Kia: [
    { name: "CARNIVAL HI-LIMOUSINE", lotsCount: "140", bodyType: "LUXURY SEDANS", bodyStyle: "MPV / Van", chassisPrefix: "KA4", engineSample: "2.2L Smartstream Diesel", transmissionSample: "8-Speed Auto", driveSample: "FWD", baseFobUsd: 32500, image: "https://img.sbtjapan.com/dealercarphoto/DCM9273/f.jpg?v=20261227&imwidth=640" },
    { name: "EV6 GT-LINE", lotsCount: "125", bodyType: "JDM SPORTS", bodyStyle: "SUV / 4x4", chassisPrefix: "CV", engineSample: "77.4 kWh Dual-Motor EV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 28400, image: "https://img.sbtjapan.com/dealercarphoto/DCB9725/f.jpg?v=20261227&imwidth=640" },
    { name: "EV9 EARTH AWD", lotsCount: "64", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "MV", engineSample: "99.8 kWh Electric SUV", transmissionSample: "Single-Speed", driveSample: "AWD", baseFobUsd: 49800, image: "https://img.sbtjapan.com/dealercarphoto/DBT6988/f.jpg?v=20261227&imwidth=640" },
    { name: "NIRO HYBRID / EV", lotsCount: "190", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "SG2", engineSample: "1.6L Hybrid", transmissionSample: "6-Speed DCT", driveSample: "FWD", baseFobUsd: 20400, image: "https://img.sbtjapan.com/dealercarphoto/DCB9725/f.jpg?v=20261227&imwidth=640" },
    { name: "SORENTO HYBRID", lotsCount: "160", bodyType: "SUV & 4X4", bodyStyle: "Hybrid", chassisPrefix: "MQ4", engineSample: "1.6L T-GDi HEV", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 27900, image: "https://img.sbtjapan.com/dealercarphoto/DBT6988/f.jpg?v=20261227&imwidth=640" },
    { name: "SPORTAGE NQ5", lotsCount: "210", bodyType: "SUV & 4X4", bodyStyle: "SUV / 4x4", chassisPrefix: "NQ5", engineSample: "1.6L Turbo Hybrid", transmissionSample: "6-Speed Auto", driveSample: "AWD", baseFobUsd: 24200, image: "https://img.sbtjapan.com/dealercarphoto/DDG2938/f.jpg?v=20261227&imwidth=640" }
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
  getRecords: () => { s: string; m: string }[];
  isLoaded?: () => boolean;
  ensureLoaded?: () => Promise<boolean>;
  getPrimary: (rec: never) => string;
  firstModelPhoto: (model: string) => string;
  expand: (rec: never, imageOverride?: string) => Vehicle;
}

const CSV_CATALOG_ADAPTERS: Record<string, CsvCatalogAdapter> = {
  jaguar: {
    brandName: "Jaguar",
    getRecords: () => JAGUAR_CSV_RECORDS,
    getPrimary: getJaguarPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstJaguarModelPhoto,
    expand: expandJaguarRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  jeep: {
    brandName: "Jeep",
    getRecords: () => JEEP_CSV_RECORDS,
    getPrimary: getJeepPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstJeepModelPhoto,
    expand: expandJeepRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  lexus: {
    brandName: "Lexus",
    getRecords: () => LEXUS_CSV_RECORDS,
    getPrimary: getLexusPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstLexusModelPhoto,
    expand: expandLexusRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  isuzu: {
    brandName: "Isuzu",
    getRecords: () => ISUZU_CSV_RECORDS,
    getPrimary: getIsuzuPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstIsuzuModelPhoto,
    expand: expandIsuzuRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  toyota: {
    brandName: "Toyota",
    getRecords: () => TOYOTA_CSV_RECORDS,
    getPrimary: getToyotaPrimaryImage as (rec: never) => string,
    firstModelPhoto: firstToyotaModelPhoto,
    expand: expandToyotaRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  honda: {
    brandName: "Honda",
    getRecords: getHondaRecords,
    isLoaded: isHondaCatalogLoaded,
    ensureLoaded: ensureHondaCatalogLoaded,
    getPrimary: getHondaPrimaryImage as (rec: never) => string,
    firstModelPhoto: (model) =>
      MAKER_MODELS.Honda?.find((e) => e.name === model.trim().toUpperCase())?.image || "",
    expand: expandHondaRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  hyundai: {
    brandName: "Hyundai",
    getRecords: getHyundaiRecords,
    isLoaded: isHyundaiCatalogLoaded,
    ensureLoaded: ensureHyundaiCatalogLoaded,
    getPrimary: getHyundaiPrimaryImage as (rec: never) => string,
    firstModelPhoto: (model) =>
      MAKER_MODELS.Hyundai?.find((e) => e.name === model.trim().toUpperCase())?.image || "",
    expand: expandHyundaiRecord as (rec: never, imageOverride?: string) => Vehicle
  },
  mercedes: {
    brandName: "Mercedes",
    getRecords: getMercedesRecords,
    isLoaded: isMercedesCatalogLoaded,
    ensureLoaded: ensureMercedesCatalogLoaded,
    getPrimary: getMercedesPrimaryImage as (rec: never) => string,
    firstModelPhoto: (model) =>
      MAKER_MODELS.Mercedes?.find((e) => e.name === model.trim().toUpperCase())?.image || "",
    expand: expandMercedesRecord as (rec: never, imageOverride?: string) => Vehicle
  }
};

export function isCsvCatalogAsyncBrand(brandNameOrSlug: string): boolean {
  const k = brandNameOrSlug.trim().toLowerCase();
  return Boolean(CSV_CATALOG_ADAPTERS[k]?.ensureLoaded);
}

export function isCsvCatalogLoaded(brandNameOrSlug: string): boolean {
  const k = brandNameOrSlug.trim().toLowerCase();
  const adapter = CSV_CATALOG_ADAPTERS[k];
  if (!adapter) return true;
  return adapter.isLoaded ? adapter.isLoaded() : true;
}

export async function ensureCsvCatalogLoaded(brandNameOrSlug: string): Promise<boolean> {
  const k = brandNameOrSlug.trim().toLowerCase();
  const adapter = CSV_CATALOG_ADAPTERS[k];
  if (!adapter?.ensureLoaded) return true;
  return adapter.ensureLoaded();
}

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
    if (adapter.isLoaded && !adapter.isLoaded()) {
      return directMatches;
    }
    const modelUpper = model.name.trim().toUpperCase();
    const csvMatches = adapter.getRecords()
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

  // 2. Imported Jaguar, Jeep, Lexus, Isuzu, Toyota, Honda, Hyundai & Mercedes CSV pools
  for (const [brandKey, adapter] of Object.entries(CSV_CATALOG_ADAPTERS)) {
    const match = adapter.getRecords().find(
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
