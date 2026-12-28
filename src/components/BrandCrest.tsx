import React from "react";

export function NexoraCrest({ className = "w-11 h-8" }: { className?: string }) {
  return (
    <img
      src="/images/nexora-logo.png"
      alt="Nexora Motors Logo"
      className={`${className} object-contain select-none drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]`}
    />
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
    case "Kia":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M12 24V12l10 12V12M28 12v12M36 24l6-12l6 12" fill="none" stroke="#111" strokeWidth="2.8" />
        </svg>
      );
    case "Porsche":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M19 6h22v15c0 7-11 11-11 11s-11-4-11-11V6z" fill="#D5001C" stroke="#B8860B" strokeWidth="1.8" />
          <line x1="19" y1="16" x2="41" y2="16" stroke="#111" strokeWidth="1.6" />
          <line x1="30" y1="6" x2="30" y2="31" stroke="#B8860B" strokeWidth="1.4" />
        </svg>
      );
    case "MINI":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M8 14h12M8 18h10M10 22h10M40 14h12M42 18h10M40 22h10" stroke="#222" strokeWidth="1.8" />
          <circle cx="30" cy="18" r="9.5" fill="#111" />
          <text x="30" y="20.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#fff" fontFamily="sans-serif">
            MINI
          </text>
        </svg>
      );
    case "Chevrolet":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <polygon points="10,15 24,15 26,11 34,11 36,15 50,15 47,21 36,21 34,25 26,25 24,21 13,21" fill="#D4AF37" stroke="#222" strokeWidth="1.6" />
        </svg>
      );
    case "Renault":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <polygon points="30,5 41,18 30,31 19,18" fill="none" stroke="#222" strokeWidth="2.4" />
          <polygon points="30,10 36,18 30,26 24,18" fill="none" stroke="#222" strokeWidth="1.8" />
        </svg>
      );
    case "Fiat":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <rect x="13" y="7" width="34" height="22" rx="4" fill="#9B1B30" stroke="#777" strokeWidth="1.8" />
          <text x="30" y="21.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff" fontFamily="sans-serif">
            FIAT
          </text>
        </svg>
      );
    case "Maserati":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="11" ry="13" fill="none" stroke="#0C2340" strokeWidth="1.8" />
          <path d="M30 8v20M25 11v8c0 2 10 2 10 0v-8M26 25h8" fill="none" stroke="#0C2340" strokeWidth="1.8" />
        </svg>
      );
    case "Alfa Romeo":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <circle cx="30" cy="18" r="13" fill="#fff" stroke="#005A2B" strokeWidth="2.4" />
          <line x1="30" y1="6" x2="30" y2="30" stroke="#999" strokeWidth="1.2" />
          <path d="M23.5 11v14M19 18h9" stroke="#DA291C" strokeWidth="2.6" />
          <path d="M35 12c3 2 3 6 0 8c-2 1-2 4 1 6" fill="none" stroke="#005A2B" strokeWidth="2" />
        </svg>
      );
    case "Cadillac":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M16 9h28l-3 14c-1 4-11 7-11 7s-10-3-11-7L16 9z" fill="#111" stroke="#B8860B" strokeWidth="1.8" />
          <path d="M20 13h20M21 19h18M30 10v18" stroke="#DA291C" strokeWidth="1.8" />
        </svg>
      );
    case "Dodge":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M10 25l8-14h5l-8 14zM20 25l8-14h5l-8 14z" fill="#DA291C" />
          <text x="41" y="21" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#111" fontFamily="sans-serif">
            DODGE
          </text>
        </svg>
      );
    case "Bentley":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M7 14h14l3 4l-3 4H7M53 14H39l-3 4l3 4h14" fill="none" stroke="#222" strokeWidth="1.8" />
          <circle cx="30" cy="18" r="8" fill="#111" />
          <text x="30" y="21" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff" fontFamily="serif">
            B
          </text>
        </svg>
      );
    case "Lamborghini":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M20 7h20l-2 15c-1 5-8 9-8 9s-7-4-8-9L20 7z" fill="#111" stroke="#D4AF37" strokeWidth="1.8" />
          <path d="M24 22l5-6l5 3l3-4" fill="none" stroke="#D4AF37" strokeWidth="2" />
        </svg>
      );
    case "Ferrari":
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <path d="M20 6h20v15c0 6-10 10-10 10s-10-4-10-10V6z" fill="#FFDF00" stroke="#111" strokeWidth="1.6" />
          <rect x="20" y="6" width="20" height="3.5" fill="#009B3A" />
          <path d="M28 24l1-6l-3-2l3-4l3 2l-1 5l2 5" fill="none" stroke="#111" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 60 36" aria-hidden="true">
          <rect x="10" y="8" width="40" height="20" rx="3" fill="none" stroke="#222" strokeWidth="2" />
          <text x="30" y="21" textAnchor="middle" fontSize="7" fontWeight="800" fill="#111" fontFamily="sans-serif">
            {id.slice(0, 6).toUpperCase()}
          </text>
        </svg>
      );
  }
}
