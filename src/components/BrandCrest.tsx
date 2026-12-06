import React from "react";

export function NexoraCrest({ className = "w-8 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 3H42V29C42 40.5 22 49.5 22 49.5C22 49.5 2 40.5 2 29V3Z" stroke="currentColor" strokeWidth="2" fill="#0A0A0A" />
      <rect x="4" y="5" width="36" height="4.5" fill="#DA291C" />
      <path d="M13 36V16H17.5L26.5 29.2V16H31V36H26.5L17.5 22.8V36H13Z" fill="#FFFFFF" />
      <circle cx="22" cy="42.5" r="1.6" fill="#DA291C" />
    </svg>
  );
}

export function BrandEmblem({ id, className = "w-16 h-10" }: { id: string; className?: string }) {
  switch (id) {
    case "Toyota":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="13" fill="none" stroke="#333" strokeWidth="2.2" />
          <ellipse cx="30" cy="18" rx="7" ry="13" fill="none" stroke="#333" strokeWidth="2" />
          <ellipse cx="30" cy="13" rx="15" ry="5" fill="none" stroke="#333" strokeWidth="2" />
        </svg>
      );
    case "Honda":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <rect x="14" y="5" width="32" height="26" rx="4" fill="none" stroke="#222" strokeWidth="2.2" />
          <path d="M21 9l2.5 18h4l1-8h3l1 8h4L39 9h-4.5l-1 7h-7l-1-7H21z" fill="#222" />
        </svg>
      );
    case "Nissan":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="13" fill="none" stroke="#333" strokeWidth="2.4" />
          <rect x="10" y="13.5" width="40" height="9" fill="#fff" stroke="#333" strokeWidth="1.6" />
          <text x="30" y="20" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#111" fontFamily="sans-serif">
            NISSAN
          </text>
        </svg>
      );
    case "Mazda":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="18" ry="13" fill="none" stroke="#222" strokeWidth="2.2" />
          <path d="M14 14c7 2 13 6 16 12c3-6 9-10 16-12c-5 1-12 2-16 6c-4-4-11-5-16-6z" fill="#222" />
        </svg>
      );
    case "Suzuki":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M36 6l-14 8l10 6l-10 6l14 6l-8 4l-14-8l10-6l-10-6l14-8z" fill="#DA291C" />
        </svg>
      );
    case "Mitsubishi":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <polygon points="30,4 36,15 30,22 24,15" fill="#DA291C" />
          <polygon points="24,22 30,22 23,33 14,33" fill="#DA291C" />
          <polygon points="36,22 30,22 37,33 46,33" fill="#DA291C" />
        </svg>
      );
    case "Daihatsu":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <rect x="6" y="4" width="48" height="28" fill="#DA291C" />
          <path d="M16 11h16c8 0 12 3 12 7s-4 7-12 7H16l8-7l-8-7z" fill="#fff" />
        </svg>
      );
    case "Subaru":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="13" fill="#0b3b8c" />
          <polygon points="21,18 24,15 27,18 24,21" fill="#fff" />
          <polygon points="33,12 35,10 37,12 35,14" fill="#fff" />
          <polygon points="40,16 42,14 44,16 42,18" fill="#fff" />
          <polygon points="33,22 35,20 37,22 35,24" fill="#fff" />
        </svg>
      );
    case "Hino":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="13" fill="none" stroke="#333" strokeWidth="2.2" />
          <path d="M14 12c6 6 26 6 32 0M14 24c6-6 26-6 32 0" fill="none" stroke="#333" strokeWidth="2.2" />
        </svg>
      );
    case "Volkswagen":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="14" fill="none" stroke="#003d8f" strokeWidth="2.2" />
          <path d="M21 8l9 14l9-14M19 15l11 15l11-15" fill="none" stroke="#003d8f" strokeWidth="2" />
        </svg>
      );
    case "BMW":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="14" fill="#111" />
          <circle cx="30" cy="18" r="9.5" fill="#fff" />
          <path d="M30 8.5A9.5 9.5 0 0 0 20.5 18H30z" fill="#0066B1" />
          <path d="M30 27.5A9.5 9.5 0 0 0 39.5 18H30z" fill="#0066B1" />
        </svg>
      );
    case "Isuzu":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <text x="30" y="22" textAnchor="middle" fontSize="11" fontWeight="900" letterSpacing="1.2" fill="#DA291C" fontFamily="sans-serif">
            ISUZU
          </text>
        </svg>
      );
    case "Lexus":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="20" ry="13" fill="none" stroke="#222" strokeWidth="2.2" />
          <path d="M26 9L19 23h18" fill="none" stroke="#222" strokeWidth="2.6" />
        </svg>
      );
    case "Mercedes":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="13.5" fill="none" stroke="#333" strokeWidth="2" />
          <path d="M30 5v13M30 18l-11 7.5M30 18l11 7.5" stroke="#333" strokeWidth="2.2" />
        </svg>
      );
    case "Audi":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="15" cy="14" r="6" fill="none" stroke="#444" strokeWidth="1.8" />
          <circle cx="25" cy="14" r="6" fill="none" stroke="#444" strokeWidth="1.8" />
          <circle cx="35" cy="14" r="6" fill="none" stroke="#444" strokeWidth="1.8" />
          <circle cx="45" cy="14" r="6" fill="none" stroke="#444" strokeWidth="1.8" />
          <text x="30" y="31" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#DA291C" fontFamily="sans-serif">
            Audi
          </text>
        </svg>
      );
    case "Volvo":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="12" fill="none" stroke="#003057" strokeWidth="2.4" />
          <path d="M39 9l6-5m0 0h-5m5 0v5" fill="none" stroke="#003057" strokeWidth="2" />
          <rect x="15" y="14" width="30" height="8" fill="#003057" />
          <text x="30" y="20" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="#fff" fontFamily="sans-serif">
            VOLVO
          </text>
        </svg>
      );
    case "Land Rover":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="12" fill="#005A2B" />
          <text x="30" y="17" textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff" fontFamily="sans-serif">
            LAND
          </text>
          <text x="30" y="23" textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff" fontFamily="sans-serif">
            ROVER
          </text>
        </svg>
      );
    case "Ford":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="11" fill="#003478" />
          <text x="30" y="21.5" textAnchor="middle" fontSize="10.5" fontStyle="italic" fontWeight="700" fill="#fff" fontFamily="serif">
            Ford
          </text>
        </svg>
      );
    case "Peugeot":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M22 29l4-10l-4-6l6-5l7 2l-2 6l4 5l-5 8" fill="none" stroke="#222" strokeWidth="2.2" />
          <circle cx="30" cy="12" r="2" fill="#222" />
        </svg>
      );
    case "Jeep":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <text x="30" y="23" textAnchor="middle" fontSize="14" fontWeight="900" fill="#3B5028" fontFamily="sans-serif">
            Jeep
          </text>
        </svg>
      );
    case "Citroen":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M16 20l14-9l14 9M16 28l14-9l14 9" fill="none" stroke="#222" strokeWidth="3.2" />
        </svg>
      );
    case "Jaguar":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M10 21c8-5 17-7 27-5c5 1 9-1 13-3c-2 4-7 6-12 7c-7 1-14 4-20 8" fill="none" stroke="#222" strokeWidth="2.4" />
        </svg>
      );
    case "Hyundai":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="22" ry="12" fill="none" stroke="#002C5F" strokeWidth="2.2" />
          <path d="M21 25l5-14M34 25l5-14M23 18h14" stroke="#002C5F" strokeWidth="2.4" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M12 24V12l10 12V12M28 12v12M36 24l6-12l6 12" fill="none" stroke="#111" strokeWidth="2.8" />
        </svg>
      );
  }
}
