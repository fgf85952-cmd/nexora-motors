"use client";

import React from "react";
import { CarFront, ImagePlus } from "lucide-react";

interface CarPhotoFrameProps {
  src?: string | null;
  alt: string;
  label?: string;
  className?: string;
  compact?: boolean;
}

export function CarPhotoFrame({
  src,
  alt,
  label = "PHOTO PENDING • ADMIN UPLOAD",
  className = "w-full h-full object-cover",
  compact = false
}: CarPhotoFrameProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);

  if (src && src.trim().length > 0 && src !== failedSrc) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src)}
        className={className}
      />
    );
  }

  return (
    <div
      aria-label={alt}
      className="w-full h-full bg-gradient-to-br from-[#121216] via-[#0c0c0f] to-[#17171d] flex flex-col items-center justify-center text-center px-3 select-none relative overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#DA291C]/60 to-transparent" />
      <div className="flex items-center justify-center gap-1.5 text-zinc-500">
        <CarFront className={compact ? "w-5 h-5 text-[#DA291C]/80" : "w-8 h-8 text-[#DA291C]/80"} />
      </div>
      <span
        className={`mt-1.5 font-semibold tracking-[0.16em] uppercase text-zinc-400 inline-flex items-center gap-1 ${
          compact ? "text-[8px]" : "text-[9px] sm:text-[10px]"
        }`}
      >
        <ImagePlus className={compact ? "w-2.5 h-2.5 text-[#DA291C]" : "w-3 h-3 text-[#DA291C]"} />
        {compact ? "UPLOAD PIC" : label}
      </span>
    </div>
  );
}
