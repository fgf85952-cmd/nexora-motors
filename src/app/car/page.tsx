import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CarDetailClient } from "@/components/CarDetailClient";

export const metadata: Metadata = {
  title: "Vehicle Details",
  description:
    "Inspect complete multi-angle photos, verified yard specifications, FOB & landed CIF pricing, and instant WhatsApp inquiry for Nexora Motors ready export stock."
};

export default function CarDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black text-white flex items-center justify-center text-xs tracking-[0.2em] uppercase">
          LOADING VEHICLE DETAILS...
        </div>
      }
    >
      <CarDetailClient />
    </Suspense>
  );
}
