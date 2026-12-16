"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  FileText,
  Film,
  ImagePlus,
  RefreshCw,
  Save,
  Send,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
  X
} from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { MAKER_MODELS } from "@/data/makerModelsData";
import { uploadCarMediaFile } from "@/lib/supabaseCars";
import type { CarMediaItem, MediaSlotType, PublishStatus, Vehicle } from "@/types";

export const CAR_FEATURES_CHECKLIST = [
  "Sunroof",
  "Panoramic Roof",
  "Leather Seats",
  "Navigation",
  "Reverse Camera",
  "360 Camera",
  "Parking Sensors",
  "Adaptive Cruise Control",
  "Lane Assist",
  "ABS",
  "Airbags",
  "Keyless Entry",
  "Push Start",
  "Climate Control",
  "Alloy Wheels"
] as const;

const MEDIA_SLOTS: MediaSlotType[] = [
  "Thumbnail",
  "Front View",
  "Rear View",
  "Side View",
  "Interior",
  "Dashboard",
  "Engine",
  "Gallery"
];

const STUDIO_PRESETS = [
  { label: "GR Supra Studio", value: "/images/hero-supra.jpg" },
  { label: "Land Cruiser 300 ZX", value: "/images/hero-landcruiser.jpg" },
  { label: "Lexus LC 500 Studio", value: "/images/car-lexus.jpg" },
  { label: "Civic Type R FL5", value: "/images/car-typer.jpg" },
  { label: "Toyota Crown RS", value: "/images/car-crown.jpg" },
  { label: "Yokohama Pier Yard", value: "/images/editorial-auction.jpg" },
  { label: "JDM Cockpit Detail", value: "/images/editorial-cockpit.jpg" }
];

const FORM_SECTIONS = [
  { id: "sec-basic", num: 1, title: "Basic Info" },
  { id: "sec-pricing", num: 2, title: "Pricing" },
  { id: "sec-specs", num: 3, title: "Specs" },
  { id: "sec-media", num: 4, title: "Images & Video" },
  { id: "sec-desc", num: 5, title: "Description" },
  { id: "sec-features", num: 6, title: "Features" },
  { id: "sec-location", num: 7, title: "Location" },
  { id: "sec-seo", num: 8, title: "SEO" }
];

function slugify(val: string): string {
  return val
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapBodyToCategory(bodyType: Vehicle["bodyType"]): Vehicle["category"] {
  if (bodyType === "SUV") return "SUV & 4X4";
  if (bodyType === "Coupe" || bodyType === "Convertible") return "JDM SPORTS";
  return "LUXURY SEDANS";
}

interface CarUploadWizardProps {
  initialVehicle?: Vehicle | null;
  onSaveCar: (vehicle: Vehicle) => Promise<void>;
  onPreviewCar: (vehicle: Vehicle) => void;
  onClose: () => void;
}

export function CarUploadWizard({
  initialVehicle,
  onSaveCar,
  onPreviewCar,
  onClose
}: CarUploadWizardProps) {
  const isEditing = Boolean(initialVehicle);
  const initialModel = initialVehicle?.model || "";
  const initialModelOption = (MAKER_MODELS[initialVehicle?.brand || BRANDS[0]?.id] || []).find(
    (entry) =>
      entry.name.toLowerCase() === initialModel.toLowerCase() &&
      (!initialVehicle?.category || entry.bodyType === initialVehicle.category)
  );

  // 1. Basic Information
  const [carName, setCarName] = useState(initialVehicle?.title || "");
  const [brand, setBrand] = useState(initialVehicle?.brand || BRANDS[0]?.id || "Toyota");
  const [model, setModel] = useState(initialModel);
  const [modelSelection, setModelSelection] = useState(
    initialModel ? initialModelOption?.name || "__custom__" : ""
  );
  const [year, setYear] = useState(String(initialVehicle?.year || 2023));
  const [variant, setVariant] = useState(initialVehicle?.variant || "");
  const [registrationYear, setRegistrationYear] = useState(
    initialVehicle?.registrationYear ? String(initialVehicle.registrationYear) : ""
  );
  const [condition, setCondition] = useState<"New" | "Used">(initialVehicle?.condition || "Used");
  const [stockId, setStockId] = useState(
    initialVehicle?.stockId || initialVehicle?.lotNumber || `NX-${Math.floor(10000 + Math.random() * 89999)}`
  );

  // 2. Pricing
  const [sellingPrice, setSellingPrice] = useState(
    String(initialVehicle?.sellingPrice ?? initialVehicle?.fobUsd ?? 45000)
  );
  const [originalPrice, setOriginalPrice] = useState(
    initialVehicle?.originalPrice ? String(initialVehicle.originalPrice) : ""
  );
  const [negotiable, setNegotiable] = useState<boolean>(Boolean(initialVehicle?.negotiable));
  const [priceCurrency, setPriceCurrency] = useState<"USD" | "PKR">(initialVehicle?.priceCurrency || "USD");
  const [featured, setFeatured] = useState<boolean>(Boolean(initialVehicle?.featured));

  // 3. Specifications
  const [engineCc, setEngineCc] = useState(initialVehicle?.engineCc || "3000 cc");
  const [transmission, setTransmission] = useState(
    initialVehicle?.transmission?.toLowerCase().includes("manual") ? "Manual" : "Automatic"
  );
  const [fuelType, setFuelType] = useState<"Petrol" | "Diesel" | "Hybrid" | "Electric">(
    initialVehicle?.fuelType || "Petrol"
  );
  const [fuelAverage, setFuelAverage] = useState(initialVehicle?.fuelAverage || "12 km/L");
  const [mileageKm, setMileageKm] = useState(String(initialVehicle?.mileageKm ?? 15000));
  const [exteriorColor, setExteriorColor] = useState(initialVehicle?.color || "Pearl White");
  const [interiorColor, setInteriorColor] = useState(initialVehicle?.interiorColor || "Obsidian Black Leather");
  const [seatingCapacity, setSeatingCapacity] = useState(String(initialVehicle?.seatingCapacity ?? 5));
  const [bodyType, setBodyType] = useState<NonNullable<Vehicle["bodyType"]>>(initialVehicle?.bodyType || "Sedan");
  const [drivetrain, setDrivetrain] = useState(initialVehicle?.drive || "RWD");
  const [categoryOverride, setCategoryOverride] = useState<Vehicle["category"]>(
    initialVehicle?.category || "JDM SPORTS"
  );
  const modelsInSelectedCategory = (MAKER_MODELS[brand] || []).filter(
    (entry) => entry.bodyType === categoryOverride
  );

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setModel("");
    setModelSelection("");
  };

  const handleCategoryChange = (nextCategory: Vehicle["category"]) => {
    setCategoryOverride(nextCategory);
    const selectedModel = (MAKER_MODELS[brand] || []).find((entry) => entry.name === modelSelection);
    if (selectedModel && selectedModel.bodyType !== nextCategory) {
      setModel("");
      setModelSelection("");
    }
  };

  const handleModelSelection = (nextModel: string) => {
    setModelSelection(nextModel);
    const selectedModel = modelsInSelectedCategory.find((entry) => entry.name === nextModel);
    if (selectedModel) {
      setModel(selectedModel.name);
      setCategoryOverride(selectedModel.bodyType);
    } else {
      setModel("");
    }
  };

  // 4. Media
  const initialGallery: CarMediaItem[] = useMemo(() => {
    if (initialVehicle?.mediaGallery && initialVehicle.mediaGallery.length > 0) {
      return initialVehicle.mediaGallery;
    }
    if (initialVehicle?.image) {
      return [{ id: "thumb-init", url: initialVehicle.image, slot: "Thumbnail", alt: initialVehicle.title }];
    }
    return [{ id: "thumb-preset", url: STUDIO_PRESETS[0].value, slot: "Thumbnail", alt: "Nexora Studio Car" }];
  }, [initialVehicle]);

  const [mediaGallery, setMediaGallery] = useState<CarMediaItem[]>(initialGallery);
  const [mainThumbnailUrl, setMainThumbnailUrl] = useState(
    initialVehicle?.image || initialGallery[0]?.url || STUDIO_PRESETS[0].value
  );
  const [videoUrl, setVideoUrl] = useState(initialVehicle?.videoUrl || "");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadStatusText, setUploadStatusText] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  // 5. Descriptions
  const [shortDescription, setShortDescription] = useState(initialVehicle?.shortDescription || "");
  const [description, setDescription] = useState(initialVehicle?.description || "");
  const [highlightsText, setHighlightsText] = useState((initialVehicle?.notes || []).join("\n"));
  const [additionalNotes, setAdditionalNotes] = useState(initialVehicle?.additionalNotes || "");

  // 6. Features Checklist
  const [features, setFeatures] = useState<string[]>(initialVehicle?.features || ["ABS", "Airbags", "Push Start"]);
  const [tagsText, setTagsText] = useState((initialVehicle?.tags || []).join(", "));

  // 7. Location & Availability
  const [city, setCity] = useState(initialVehicle?.city || "Yokohama / Karachi");
  const [showroomLocation, setShowroomLocation] = useState(
    initialVehicle?.showroomLocation || "Daikoku Pier Yard, Yokohama"
  );
  const [availabilityStatus, setAvailabilityStatus] = useState<"Available" | "Sold" | "Reserved">(
    initialVehicle?.status?.toUpperCase() === "SOLD"
      ? "Sold"
      : initialVehicle?.status?.toUpperCase() === "RESERVED"
        ? "Reserved"
        : "Available"
  );
  const [importStatus, setImportStatus] = useState(initialVehicle?.importStatus || "Ready for Export");
  const [grade, setGrade] = useState<Vehicle["grade"]>(initialVehicle?.grade || "4.5");
  const [chassis, setChassis] = useState(initialVehicle?.chassis || "JP-EXPORT");
  const [auctionHouse, setAuctionHouse] = useState(initialVehicle?.auctionHouse || "USS TOKYO");
  const [auctionSheetUrl, setAuctionSheetUrl] = useState(initialVehicle?.auctionSheetUrl || "");

  // 8. SEO Settings
  const [seoTitle, setSeoTitle] = useState(initialVehicle?.seoTitle || "");
  const [metaDescription, setMetaDescription] = useState(initialVehicle?.metaDescription || "");
  const [slug, setSlug] = useState(initialVehicle?.slug || "");
  const [imageAlt, setImageAlt] = useState(initialVehicle?.imageAlt || "");

  // Form state
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const multiInputRef = useRef<HTMLInputElement | null>(null);

  // Live Completion Tracker
  const completionPct = useMemo(() => {
    const checks = [
      Boolean(carName.trim()),
      Boolean(brand),
      Boolean(model.trim()),
      Number(sellingPrice) > 0,
      Boolean(engineCc.trim()),
      mediaGallery.length > 0 && Boolean(mainThumbnailUrl),
      Boolean(shortDescription.trim() || description.trim()),
      features.length > 0,
      Boolean(city.trim()),
      Boolean(seoTitle.trim() || slug.trim())
    ];
    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }, [carName, brand, model, sellingPrice, engineCc, mediaGallery.length, mainThumbnailUrl, shortDescription, description, features.length, city, seoTitle, slug]);

  const handleUploadFiles = async (files: FileList | File[], slot: MediaSlotType) => {
    const arr = Array.from(files);
    if (arr.length === 0) return;

    setStorageWarning(null);
    setUploadProgress(8);
    setUploadStatusText(`Uploading ${arr.length} file(s) for ${slot}...`);

    const added: CarMediaItem[] = [];
    for (let i = 0; i < arr.length; i++) {
      const f = arr[i];
      const res = await uploadCarMediaFile(f, "images");
      if (!res.storedInSupabase && res.note) {
        setStorageWarning(res.note);
      }
      const item: CarMediaItem = {
        id: `img-${Date.now()}-${i}`,
        url: res.url,
        slot,
        alt: imageAlt || `${year} ${brand} ${carName || model} - ${slot}`
      };
      added.push(item);
      setUploadProgress(Math.round(((i + 1) / arr.length) * 100));
    }

    setMediaGallery((prev) => {
      const next = [...prev, ...added];
      if (slot === "Thumbnail" || !mainThumbnailUrl || prev.every((p) => p.id.startsWith("thumb-preset"))) {
        setMainThumbnailUrl(added[0].url);
      }
      return next;
    });

    window.setTimeout(() => {
      setUploadProgress(null);
      setUploadStatusText("");
    }, 900);
  };

  const handleReplaceMedia = async (itemId: string, file: File) => {
    setUploadProgress(20);
    setUploadStatusText("Replacing image...");
    const res = await uploadCarMediaFile(file, "images");
    if (!res.storedInSupabase && res.note) setStorageWarning(res.note);

    setMediaGallery((prev) =>
      prev.map((m) => {
        if (m.id !== itemId) return m;
        if (m.url === mainThumbnailUrl) setMainThumbnailUrl(res.url);
        return { ...m, url: res.url };
      })
    );
    setUploadProgress(100);
    window.setTimeout(() => {
      setUploadProgress(null);
      setUploadStatusText("");
    }, 700);
  };

  const handleMoveMedia = (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= mediaGallery.length) return;
    const copy = [...mediaGallery];
    const temp = copy[idx];
    copy[idx] = copy[targetIdx];
    copy[targetIdx] = temp;
    setMediaGallery(copy);
  };

  const handleRemoveMedia = (id: string) => {
    setMediaGallery((prev) => {
      const next = prev.filter((m) => m.id !== id);
      const removed = prev.find((m) => m.id === id);
      if (removed && removed.url === mainThumbnailUrl) {
        setMainThumbnailUrl(next[0]?.url || STUDIO_PRESETS[0].value);
      }
      return next;
    });
  };

  const handleUploadVideo = async (file: File) => {
    setUploadProgress(15);
    setUploadStatusText(`Uploading video (${file.name})...`);
    const res = await uploadCarMediaFile(file, "videos");
    if (!res.storedInSupabase && res.note) setStorageWarning(res.note);
    setVideoUrl(res.url);
    setUploadProgress(100);
    window.setTimeout(() => {
      setUploadProgress(null);
      setUploadStatusText("");
    }, 800);
  };

  const handleUploadAuctionSheet = async (file: File) => {
    setUploadProgress(25);
    setUploadStatusText("Uploading auction sheet...");
    const res = await uploadCarMediaFile(file, "auction-sheets");
    if (!res.storedInSupabase && res.note) setStorageWarning(res.note);
    setAuctionSheetUrl(res.url);
    setUploadProgress(100);
    window.setTimeout(() => {
      setUploadProgress(null);
      setUploadStatusText("");
    }, 800);
  };

  const toggleFeature = (feat: string) => {
    setFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const buildVehiclePayload = (mode: "draft" | "published"): Vehicle => {
    const numericSelling = Number(sellingPrice) || 0;
    const fobUsd = priceCurrency === "PKR" ? Math.round(numericSelling / 278.5) : numericSelling;
    const finalPublishStatus: PublishStatus =
      mode === "draft"
        ? "draft"
        : availabilityStatus === "Sold"
          ? "sold"
          : availabilityStatus === "Reserved"
            ? "reserved"
            : "published";

    const parsedHighlights = highlightsText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const computedTitle = carName.trim() || `${brand} ${model}`.trim();
    const computedSlug = slug.trim() || slugify(`${year}-${brand}-${computedTitle}-${variant}`);

    return {
      id: initialVehicle?.id || `veh-${Date.now()}`,
      brand,
      category: categoryOverride || mapBodyToCategory(bodyType),
      year: Number(year) || 2023,
      title: computedTitle.toUpperCase(),
      chassis: chassis.trim().toUpperCase() || stockId,
      grade,
      exteriorGrade: initialVehicle?.exteriorGrade || "A",
      interiorGrade: initialVehicle?.interiorGrade || "A",
      mileageKm: Number(mileageKm) || 0,
      engine: `${engineCc.trim() || "OEM"} • ${fuelType}`,
      transmission,
      drive: drivetrain,
      color: exteriorColor.trim() || "Pearl White",
      auctionHouse: auctionHouse.trim().toUpperCase() || "USS TOKYO",
      lotNumber: stockId.trim().toUpperCase(),
      status: mode === "draft" ? "DRAFT" : availabilityStatus.toUpperCase(),
      fobUsd,
      image: mainThumbnailUrl || mediaGallery[0]?.url || STUDIO_PRESETS[0].value,
      description:
        description.trim() ||
        shortDescription.trim() ||
        `${year} ${brand} ${computedTitle} verified by Nexora Motors.`,
      notes:
        parsedHighlights.length > 0
          ? parsedHighlights
          : features.slice(0, 4).map((f) => `Equipped with ${f}`),
      model: model.trim(),
      variant: variant.trim(),
      registrationYear: registrationYear ? Number(registrationYear) : undefined,
      condition,
      stockId: stockId.trim(),
      sellingPrice: numericSelling,
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      negotiable,
      priceCurrency,
      featured,
      engineCc: engineCc.trim(),
      fuelType,
      fuelAverage: fuelAverage.trim(),
      interiorColor: interiorColor.trim(),
      seatingCapacity: Number(seatingCapacity) || 5,
      bodyType,
      mediaGallery,
      videoUrl,
      auctionSheetUrl,
      shortDescription: shortDescription.trim(),
      additionalNotes: additionalNotes.trim(),
      features,
      tags: Array.from(
        new Set(
          tagsText
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
            .map((tag) => tag.toLowerCase())
        )
      ),
      city: city.trim(),
      showroomLocation: showroomLocation.trim(),
      importStatus: importStatus.trim(),
      seoTitle: seoTitle.trim() || `${year} ${brand} ${computedTitle} | Nexora Motors`,
      metaDescription: metaDescription.trim() || shortDescription.trim(),
      slug: computedSlug,
      imageAlt: imageAlt.trim() || `${year} ${brand} ${computedTitle}`,
      publishStatus: finalPublishStatus,
      createdAt: initialVehicle?.createdAt || new Date().toISOString()
    };
  };

  const validateBeforeSave = (mode: "draft" | "published"): string[] => {
    const errs: string[] = [];
    if (!carName.trim() && !model.trim()) errs.push("Car Name or Model is required.");
    if (mode === "published") {
      if (!sellingPrice || Number(sellingPrice) <= 0) errs.push("Selling Price must be greater than 0.");
      if (!year || Number(year) < 1980) errs.push("Valid Manufacturing Year is required.");
      if (!mainThumbnailUrl) errs.push("Main Thumbnail Image is required.");
    }
    return errs;
  };

  const handleSubmitMode = async (mode: "draft" | "published") => {
    const errs = validateBeforeSave(mode);
    setValidationErrors(errs);
    if (errs.length > 0) return;

    setSubmitting(true);
    try {
      const payload = buildVehiclePayload(mode);
      await onSaveCar(payload);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-[#DA291C]/50 bg-white dark:bg-[#0B0B0D] shadow-2xl">
      {/* Sticky Header + Section Progress Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/15 p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
              {isEditing ? "EDITING VEHICLE LISTING" : "PROFESSIONAL CAR UPLOAD SYSTEM"}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide">
              {isEditing ? `EDIT: ${initialVehicle?.title}` : "ADD / UPLOAD NEW CAR TO INVENTORY"}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase block">
                LISTING COMPLETENESS
              </span>
              <strong className="font-display text-xl text-[#DA291C]">{completionPct}% READY</strong>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close car upload form"
              className="p-2 border border-zinc-300 dark:border-white/20 hover:border-[#DA291C] hover:text-[#DA291C] transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visual Progress Meter */}
        <div className="w-full h-1.5 bg-zinc-200 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#DA291C] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        {/* 8 Section Jump Pills */}
        <div className="flex flex-wrap gap-1.5">
          {FORM_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/50 hover:border-[#DA291C] hover:text-[#DA291C] transition"
            >
              0{s.num}. {s.title}
            </a>
          ))}
        </div>

        {/* Upload Progress Bar when files are uploading */}
        {uploadProgress !== null && (
          <div className="p-3 bg-[#DA291C]/10 border border-[#DA291C]/40 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#DA291C]">
              <span>{uploadStatusText}</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-black/20 overflow-hidden">
              <div
                className="h-full bg-[#DA291C] transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {validationErrors.length > 0 && (
          <div className="p-3 bg-red-500/10 border border-red-500/40 text-xs text-red-500 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Please fix before publishing:
            </div>
            <ul className="list-disc pl-5">
              {validationErrors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {storageWarning && (
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-600 dark:text-amber-300">
            Note: {storageWarning}
          </div>
        )}
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-8 space-y-10">
        {/* 1. BASIC CAR INFORMATION */}
        <section id="sec-basic" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 01</span>
            <h4 className="font-display text-xl font-semibold uppercase tracking-wide">
              BASIC CAR INFORMATION
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                CAR NAME / LISTING TITLE *
              </label>
              <input
                type="text"
                placeholder="e.g. TOYOTA LAND CRUISER 300 ZX"
                value={carName}
                onChange={(e) => setCarName(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">BRAND *</label>
              <select
                value={brand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                {BRANDS.map((b) => (
                  <option key={b.slug} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">MODEL</label>
              <input
                type="text"
                placeholder="e.g. Land Cruiser / Supra"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                VEHICLE CATEGORY *
              </label>
              <select
                value={categoryOverride}
                onChange={(e) => handleCategoryChange(e.target.value as Vehicle["category"])}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="JDM SPORTS">JDM SPORTS</option>
                <option value="LUXURY SEDANS">LUXURY SEDANS</option>
                <option value="SUV & 4X4">SUV &amp; 4X4</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                MODEL / SUBCATEGORY
              </label>
              <select
                value={modelSelection}
                onChange={(e) => handleModelSelection(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="">SELECT A MODEL</option>
                {modelsInSelectedCategory.map((entry) => (
                  <option key={entry.name} value={entry.name}>
                    {entry.name}
                  </option>
                ))}
                <option value="__custom__">OTHER / CUSTOM MODEL</option>
              </select>
              {modelSelection === "__custom__" && (
                <input
                  type="text"
                  placeholder="Type a model not listed"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="mt-2 w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                />
              )}
              <p className="mt-1 text-[10px] text-zinc-500">
                Models are filtered by the selected category and brand. Choose custom to enter another model.
              </p>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                MANUFACTURING YEAR *
              </label>
              <input
                type="number"
                min={1980}
                max={2028}
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">VARIANT / TRIM</label>
              <input
                type="text"
                placeholder="e.g. ZX Modellista / RS Advance"
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                REGISTRATION YEAR
              </label>
              <input
                type="number"
                min={1985}
                max={2028}
                placeholder="Unregistered / Year"
                value={registrationYear}
                onChange={(e) => setRegistrationYear(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">CONDITION</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as "New" | "Used")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="Used">Used (Japan Import / Verified)</option>
                <option value="New">New / Zero-Meter</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                STOCK ID / INVENTORY ID
              </label>
              <input
                type="text"
                value={stockId}
                onChange={(e) => setStockId(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-mono bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>
        </section>

        {/* 2. PRICING INFORMATION */}
        <section id="sec-pricing" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 02</span>
            <h4 className="font-display text-xl font-semibold uppercase tracking-wide">PRICING INFORMATION</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">CURRENCY</label>
              <select
                value={priceCurrency}
                onChange={(e) => setPriceCurrency(e.target.value as "USD" | "PKR")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="USD">USD ($)</option>
                <option value="PKR">PKR (Rs.)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                SELLING PRICE ({priceCurrency}) *
              </label>
              <input
                type="number"
                min={1}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-semibold bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                ORIGINAL PRICE (OPTIONAL)
              </label>
              <input
                type="number"
                min={0}
                placeholder="Compare-at price"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">NEGOTIABLE</label>
              <select
                value={negotiable ? "Yes" : "No"}
                onChange={(e) => setNegotiable(e.target.value === "Yes")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="No">No (Fixed Price)</option>
                <option value="Yes">Yes (Negotiable)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">FEATURED CAR</label>
              <select
                value={featured ? "Yes" : "No"}
                onChange={(e) => setFeatured(e.target.value === "Yes")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="No">No (Standard Listing)</option>
                <option value="Yes">Yes (Featured Highlight)</option>
              </select>
            </div>
          </div>
        </section>

        {/* 3. CAR SPECIFICATIONS */}
        <section id="sec-specs" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 03</span>
            <h4 className="font-display text-xl font-semibold uppercase tracking-wide">CAR SPECIFICATIONS</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                ENGINE CAPACITY (CC)
              </label>
              <input
                type="text"
                placeholder="e.g. 2998 cc"
                value={engineCc}
                onChange={(e) => setEngineCc(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">TRANSMISSION</label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">FUEL TYPE</label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value as "Petrol" | "Diesel" | "Hybrid" | "Electric")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                MILEAGE / FUEL AVG
              </label>
              <input
                type="text"
                placeholder="e.g. 18 km/L"
                value={fuelAverage}
                onChange={(e) => setFuelAverage(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                DRIVEN KILOMETERS
              </label>
              <input
                type="number"
                min={0}
                value={mileageKm}
                onChange={(e) => setMileageKm(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">EXTERIOR COLOR</label>
              <input
                type="text"
                value={exteriorColor}
                onChange={(e) => setExteriorColor(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">INTERIOR COLOR</label>
              <input
                type="text"
                value={interiorColor}
                onChange={(e) => setInteriorColor(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                SEATING CAPACITY
              </label>
              <input
                type="number"
                min={2}
                max={14}
                value={seatingCapacity}
                onChange={(e) => setSeatingCapacity(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">BODY TYPE</label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value as NonNullable<Vehicle["bodyType"]>)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Coupe">Coupe</option>
                <option value="Convertible">Convertible</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">DRIVETRAIN</label>
              <select
                value={drivetrain}
                onChange={(e) => setDrivetrain(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="FWD">FWD</option>
                <option value="RWD">RWD</option>
                <option value="AWD">AWD</option>
                <option value="4WD">4WD</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">CHASSIS CODE</label>
              <input
                type="text"
                placeholder="e.g. FJA300W / DB02"
                value={chassis}
                onChange={(e) => setChassis(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>
        </section>

        {/* 4. IMAGE AND VIDEO UPLOAD */}
        <section id="sec-media" className="scroll-mt-48 space-y-5">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 04</span>
              <h4 className="font-display text-xl font-semibold uppercase tracking-wide">
                IMAGE &amp; VIDEO UPLOAD (SUPABASE STORAGE)
              </h4>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">{mediaGallery.length} IMAGES ATTACHED</span>
          </div>

          {/* Drag & Drop Multi-Image Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files?.length) {
                handleUploadFiles(e.dataTransfer.files, "Gallery");
              }
            }}
            onClick={() => multiInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") multiInputRef.current?.click();
            }}
            className={`cursor-pointer p-6 sm:p-8 border-2 border-dashed text-center transition space-y-2 ${
              isDragging
                ? "border-[#DA291C] bg-[#DA291C]/10"
                : "border-zinc-300 dark:border-white/20 bg-zinc-50 dark:bg-black/40 hover:border-[#DA291C]"
            }`}
          >
            <UploadCloud className="w-8 h-8 mx-auto text-[#DA291C]" />
            <p className="font-display text-lg uppercase tracking-wide">
              DRAG &amp; DROP MULTIPLE CAR IMAGES HERE OR CLICK TO BROWSE
            </p>
            <p className="text-xs text-zinc-500">
              Supports JPG, PNG, WebP. Uploaded securely to Supabase Storage bucket <code className="text-[#DA291C]">car-media</code>.
            </p>
            <input
              ref={multiInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) handleUploadFiles(e.target.files, "Gallery");
                e.target.value = "";
              }}
            />
          </div>

          {/* Specific Angle Upload Buttons */}
          <div className="space-y-2">
            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-zinc-500 block">
              UPLOAD BY SPECIFIC ANGLE SLOT:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {MEDIA_SLOTS.map((slot) => (
                <label
                  key={slot}
                  className="cursor-pointer px-2.5 py-2 border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/50 hover:border-[#DA291C] text-center text-[10px] font-bold tracking-wider uppercase flex flex-col items-center gap-1 transition"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#DA291C]" />
                  <span>{slot}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.length) handleUploadFiles(e.target.files, slot);
                      e.target.value = "";
                    }}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Quick Studio Preset Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-zinc-500">
              QUICK STUDIO PRESET:
            </span>
            {STUDIO_PRESETS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => {
                  const item: CarMediaItem = {
                    id: `preset-${Date.now()}`,
                    url: p.value,
                    slot: "Thumbnail",
                    alt: p.label
                  };
                  setMediaGallery((prev) => [item, ...prev]);
                  setMainThumbnailUrl(p.value);
                }}
                className="px-2.5 py-1 text-[10px] border border-zinc-300 dark:border-white/15 hover:border-[#DA291C]"
              >
                + {p.label}
              </button>
            ))}
          </div>

          {/* Gallery Preview, Reorder, Replace & Set Main Thumbnail */}
          {mediaGallery.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {mediaGallery.map((item, idx) => {
                const isMain = item.url === mainThumbnailUrl;
                return (
                  <div
                    key={item.id}
                    className={`border bg-zinc-50 dark:bg-black/60 overflow-hidden flex flex-col ${
                      isMain ? "border-[#DA291C] ring-2 ring-[#DA291C]/30" : "border-zinc-200 dark:border-white/15"
                    }`}
                  >
                    <div className="relative h-32 bg-zinc-900">
                      <img src={item.url} alt={item.alt || item.slot} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 text-white text-[9px] font-bold uppercase">
                        {item.slot}
                      </span>
                      {isMain && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#DA291C] text-white text-[9px] font-bold uppercase">
                          MAIN THUMBNAIL
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveMedia(idx, -1)}
                          aria-label="Move image earlier"
                          className="p-1 border border-zinc-300 dark:border-white/15 disabled:opacity-30"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === mediaGallery.length - 1}
                          onClick={() => handleMoveMedia(idx, 1)}
                          aria-label="Move image later"
                          className="p-1 border border-zinc-300 dark:border-white/15 disabled:opacity-30"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        {!isMain && (
                          <button
                            type="button"
                            onClick={() => setMainThumbnailUrl(item.url)}
                            title="Set as Main Thumbnail"
                            className="p-1 border border-zinc-300 dark:border-white/15 hover:border-[#DA291C] text-[9px] font-bold px-1.5"
                          >
                            SET MAIN
                          </button>
                        )}
                        <label
                          title="Replace image"
                          className="p-1 border border-zinc-300 dark:border-white/15 hover:border-[#DA291C] cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleReplaceMedia(item.id, file);
                              e.target.value = "";
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleRemoveMedia(item.id)}
                          aria-label="Remove image"
                          className="p-1 border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-500 hover:border-red-500"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Car Video Upload + Preview */}
          <div className="p-4 border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-black/40 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-[#DA291C]" />
                <span className="text-xs font-bold uppercase tracking-wider">UPLOAD CAR WALKAROUND VIDEO</span>
              </div>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold tracking-[0.14em] uppercase hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white transition">
                  {videoUrl ? "REPLACE VIDEO" : "SELECT VIDEO FILE"}
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUploadVideo(file);
                      e.target.value = "";
                    }}
                  />
                </label>
                {videoUrl && (
                  <button
                    type="button"
                    onClick={() => setVideoUrl("")}
                    className="px-3 py-2 border border-red-500/40 text-red-500 text-[10px] font-bold uppercase"
                  >
                    REMOVE VIDEO
                  </button>
                )}
              </div>
            </div>
            {videoUrl && (
              <video
                src={videoUrl}
                controls
                playsInline
                className="w-full max-w-md max-h-56 bg-black border border-white/10"
              />
            )}
          </div>
        </section>

        {/* 5. DESCRIPTION */}
        <section id="sec-desc" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 05</span>
            <h4 className="font-display text-xl font-semibold uppercase tracking-wide">DESCRIPTION &amp; NOTES</h4>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                SHORT DESCRIPTION
              </label>
              <textarea
                rows={2}
                placeholder="One-line executive summary shown on preview cards..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                ADDITIONAL NOTES
              </label>
              <textarea
                rows={2}
                placeholder="Clearing info, key count, spare key or warranty notes..."
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                DETAILED CAR DESCRIPTION
              </label>
              <textarea
                rows={4}
                placeholder="Complete inspection overview, service history, bodywork & interior condition..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                FEATURES &amp; HIGHLIGHTS (ONE PER LINE)
              </label>
              <textarea
                rows={4}
                placeholder={"Original factory paint across all panels\nFull Japan dealership maintenance book\nJEVIC odometer verified"}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>
        </section>

        {/* 6. FEATURES CHECKLIST */}
        <section id="sec-features" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 06</span>
              <h4 className="font-display text-xl font-semibold uppercase tracking-wide">FEATURES CHECKLIST</h4>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">{features.length} / 15 SELECTED</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {CAR_FEATURES_CHECKLIST.map((feat) => {
              const checked = features.includes(feat);
              return (
                <button
                  key={feat}
                  type="button"
                  onClick={() => toggleFeature(feat)}
                  className={`p-3 border text-left text-xs font-semibold flex items-center gap-2 transition ${
                    checked
                      ? "bg-[#DA291C]/15 border-[#DA291C] text-[#DA291C] dark:text-white"
                      : "bg-zinc-50 dark:bg-black/40 border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-[#DA291C]"
                  }`}
                >
                  <span
                    className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                      checked ? "bg-[#DA291C] border-[#DA291C] text-white" : "border-zinc-400"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <span className="truncate">{feat}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 7. LOCATION AND AVAILABILITY */}
        <section id="sec-location" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 07</span>
            <h4 className="font-display text-xl font-semibold uppercase tracking-wide">
              LOCATION, AVAILABILITY &amp; AUCTION GRADE
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">CITY</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                SHOWROOM LOCATION
              </label>
              <input
                type="text"
                value={showroomLocation}
                onChange={(e) => setShowroomLocation(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                AVAILABILITY STATUS
              </label>
              <select
                value={availabilityStatus}
                onChange={(e) => setAvailabilityStatus(e.target.value as "Available" | "Sold" | "Reserved")}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold">Sold</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">IMPORT STATUS</label>
              <input
                type="text"
                placeholder="e.g. Ready in Yokohama / Customs Cleared"
                value={importStatus}
                onChange={(e) => setImportStatus(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                AUCTION GRADE (OPTIONAL)
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value as Vehicle["grade"])}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              >
                <option value="5">Grade 5A</option>
                <option value="4.5">Grade 4.5</option>
                <option value="4">Grade 4.0</option>
                <option value="N/A">Not provided</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                STOCK YARD / ORIGIN
              </label>
              <input
                type="text"
                value={auctionHouse}
                onChange={(e) => setAuctionHouse(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>

          <div className="p-4 border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-black/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <FileText className="w-4 h-4 text-[#DA291C]" />
              <span className="font-bold uppercase tracking-wider">AUCTION SHEET UPLOAD (OPTIONAL)</span>
              {auctionSheetUrl && (
                <span className="text-emerald-500 inline-flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Attached
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-4 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold uppercase tracking-wider hover:border-[#DA291C]">
                {auctionSheetUrl ? "REPLACE SHEET" : "UPLOAD IMAGE / PDF"}
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadAuctionSheet(file);
                    e.target.value = "";
                  }}
                />
              </label>
              {auctionSheetUrl && (
                <button
                  type="button"
                  onClick={() => setAuctionSheetUrl("")}
                  className="px-3 py-2 text-[10px] font-bold uppercase text-red-500"
                >
                  REMOVE
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 8. SEO SETTINGS */}
        <section id="sec-seo" className="scroll-mt-48 space-y-4">
          <div className="border-b border-zinc-200 dark:border-white/10 pb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">SECTION 08</span>
              <h4 className="font-display text-xl font-semibold uppercase tracking-wide">SEO SETTINGS</h4>
            </div>
            <button
              type="button"
              onClick={() => {
                const base = `${year} ${brand} ${carName || model} ${variant}`.trim();
                setSeoTitle(`${base} | Verified Japan Import - Nexora Motors`);
                setSlug(slugify(base));
                setImageAlt(`${base} exterior front view`);
                if (!metaDescription) {
                  setMetaDescription(
                    shortDescription ||
                      `Buy ${base} direct from Japan with Grade ${grade} inspection verification and insured Ro-Ro shipping.`
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#DA291C]/50 text-[#DA291C] text-[10px] font-bold uppercase tracking-wider hover:bg-[#DA291C] hover:text-white transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AUTO-GENERATE SEO
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                PRODUCT TAGS
              </label>
              <input
                type="text"
                placeholder="e.g. JDM, low mileage, hybrid, 4WD"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
              <p className="mt-1 text-[10px] text-zinc-500">Separate tags with commas. Tags are saved with the listing.</p>
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">SEO TITLE</label>
              <input
                type="text"
                placeholder="e.g. 2023 Toyota Land Cruiser 300 ZX | Nexora Motors"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">URL SLUG</label>
              <input
                type="text"
                placeholder="e.g. 2023-toyota-land-cruiser-300-zx"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-3 py-2.5 text-xs font-mono bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                META DESCRIPTION
              </label>
              <input
                type="text"
                placeholder="Search snippet summary..."
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">IMAGE ALT TEXT</label>
              <input
                type="text"
                placeholder="Descriptive alt text for search accessibility"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>
        </section>

        {/* 9. PUBLISHING OPTIONS ACTION FOOTER */}
        <section className="pt-6 border-t border-zinc-200 dark:border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Star className={`w-4 h-4 ${featured ? "text-[#DA291C] fill-[#DA291C]" : "text-zinc-400"}`} />
            <span>{featured ? "Marked as Featured Listing" : "Standard Listing"}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onPreviewCar(buildVehiclePayload("published"))}
              className="inline-flex items-center gap-2 px-4 py-3 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] transition"
            >
              <Eye className="w-4 h-4" />
              PREVIEW LISTING
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSubmitMode("draft")}
              className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-200 dark:bg-white/10 text-zinc-900 dark:text-white text-[10px] font-bold tracking-[0.16em] uppercase hover:bg-zinc-300 dark:hover:bg-white/20 disabled:opacity-50 transition"
            >
              <Save className="w-4 h-4" />
              SAVE AS DRAFT
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSubmitMode("published")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase disabled:opacity-50 transition"
            >
              <Send className="w-4 h-4" />
              {submitting ? "SAVING..." : isEditing ? "UPDATE & PUBLISH CAR" : "PUBLISH CAR"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
