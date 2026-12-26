"use client";

import { useEffect, useMemo, useState } from "react";
import type { CarMediaItem, Vehicle } from "@/types";

const galleryCache = new Map<string, string[]>();

function extractStockCode(vehicle: Vehicle): string {
  if (vehicle.stockId && /^[A-Za-z0-9]{4,12}$/.test(vehicle.stockId.trim())) {
    return vehicle.stockId.trim().toUpperCase();
  }
  const m = vehicle.lotNumber?.match(/#?([A-Za-z0-9]{5,12})$/);
  return m ? m[1].toUpperCase() : "";
}

function classifySlot(url: string, idx: number): CarMediaItem["slot"] {
  const clean = url.split("?")[0].toLowerCase();
  if (idx === 0 || clean.endsWith("/f.jpg")) return "Front View";
  if (clean.endsWith("/r.jpg") || clean.endsWith("_2.jpg") || clean.endsWith("/2.jpg")) return "Rear View";
  if (clean.includes("in")) return "Interior";
  if (idx <= 4) return "Side View";
  if (idx <= 9) return "Interior";
  return "Gallery";
}

export function useCarGallery(vehicle: Vehicle | null): CarMediaItem[] {
  const [fetchedById, setFetchedById] = useState<Record<string, string[]>>({});

  const baseGallery = useMemo<CarMediaItem[]>(() => {
    if (!vehicle) return [];
    const items = (vehicle.mediaGallery || []).filter((m) => Boolean(m.url));
    if (items.length === 0) {
      return vehicle.image
        ? [
            {
              id: `${vehicle.id}-main`,
              url: vehicle.image,
              slot: "Front View",
              alt: vehicle.imageAlt || `${vehicle.year} ${vehicle.title}`
            }
          ]
        : [];
    }
    if (!vehicle.image) return items;
    const hasMain = items.some((m) => m.url === vehicle.image);
    return hasMain
      ? items
      : [
          {
            id: `${vehicle.id}-main`,
            url: vehicle.image,
            slot: "Front View",
            alt: vehicle.imageAlt || `${vehicle.year} ${vehicle.title}`
          },
          ...items
        ];
  }, [vehicle]);

  const vehicleId = vehicle?.id || "";
  const brand = vehicle?.brand || "";
  const model = vehicle?.model || "";
  const stockCode = vehicle ? extractStockCode(vehicle) : "";
  const primaryUrl = vehicle?.image || "";

  useEffect(() => {
    if (!vehicleId || !stockCode || !brand || !model) return;
    if (!primaryUrl.includes("img.sbtjapan.com")) return;
    if (galleryCache.has(vehicleId)) {
      const cached = galleryCache.get(vehicleId) || [];
      if (cached.length > 0) {
        setFetchedById((prev) => (prev[vehicleId] ? prev : { ...prev, [vehicleId]: cached }));
      }
      return;
    }

    let cancelled = false;
    const params = new URLSearchParams({
      brand,
      model,
      stock: stockCode
    });

    fetch(`/api/car-gallery?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { images?: string[] } | null) => {
        if (cancelled || !data?.images || data.images.length === 0) return;
        galleryCache.set(vehicleId, data.images);
        setFetchedById((prev) => ({ ...prev, [vehicleId]: data.images! }));
      })
      .catch(() => {
        // Silently keep base gallery if live lookup is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [vehicleId, brand, model, stockCode, primaryUrl]);

  return useMemo<CarMediaItem[]>(() => {
    if (!vehicle) return [];
    const extraUrls = fetchedById[vehicle.id] || [];
    if (extraUrls.length === 0) {
      return baseGallery;
    }

    const baseByPath = new Map<string, CarMediaItem>();
    for (const item of baseGallery) {
      baseByPath.set(item.url.split("?")[0].toLowerCase(), item);
    }

    const seenPaths = new Set<string>();
    const merged: CarMediaItem[] = [];

    extraUrls.forEach((url, idx) => {
      const p = url.split("?")[0].toLowerCase();
      if (seenPaths.has(p)) return;
      seenPaths.add(p);
      const existing = baseByPath.get(p);
      merged.push({
        id: existing?.id || `${vehicle.id}-live-${idx}`,
        url,
        slot: existing?.slot || classifySlot(url, merged.length),
        alt: existing?.alt || `${vehicle.year} ${vehicle.title}`
      });
    });

    for (const item of baseGallery) {
      const p = item.url.split("?")[0].toLowerCase();
      if (seenPaths.has(p)) continue;
      seenPaths.add(p);
      merged.push(item);
    }

    return merged;
  }, [vehicle, baseGallery, fetchedById]);
}
