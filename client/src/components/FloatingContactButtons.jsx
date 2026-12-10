import React from "react";
import { Phone } from "lucide-react";

export default function FloatingContactButtons({
  phoneNumber = "+919876543210",
  whatsappNumber = "919876543210",
  whatsappMessage = "Hello Virsaa Properties, I would like to inquire about a property.",
}) {
  const cleanTel = phoneNumber.replace(/\s+/g, "");
  const cleanWa = whatsappNumber.replace(/[^\d]/g, "");
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* BOTTOM-LEFT: ICON ON MOBILE/TABLET, "Message Us" PILL ON LAPTOP */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Us on WhatsApp"
        className="group fixed bottom-5 left-4 z-50 inline-flex h-12 w-12 items-center justify-center whitespace-nowrap rounded-full bg-[#24C342] p-0 font-sans text-white shadow-[0_10px_24px_rgba(36,195,66,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1FB33A] sm:bottom-6 sm:left-6 lg:h-auto lg:w-auto lg:gap-2.5 lg:px-5 lg:py-3"
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-105 lg:h-7 lg:w-7"
          aria-hidden="true"
        >
          <path
            d="M23.67 4.33A13.53 13.53 0 0 0 14.08.37C6.62.37.55 6.44.55 13.9c0 2.39.63 4.72 1.82 6.78L.43 27.63l7.15-1.88a13.5 13.5 0 0 0 6.5 1.66h.01c7.46 0 13.53-6.07 13.53-13.53 0-3.61-1.41-7.01-3.96-9.55Z"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            fill="#FFFFFF"
            d="M19.86 16.4c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.89-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.91 1.23 3.11.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z"
          />
        </svg>
        <span className="hidden text-[15px] font-normal tracking-tight text-white lg:inline">
          Message Us
        </span>
      </a>

      {/* BOTTOM-RIGHT: SOLID CENTERED CALL ICON ON MOBILE/TABLET, "Call Now" ON LAPTOP */}
      <a
        href={`tel:${cleanTel}`}
        aria-label="Call Virsaa Properties"
        className="group fixed bottom-5 right-4 z-50 inline-flex h-12 w-12 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] p-0 font-sans text-white shadow-[0_10px_24px_rgba(234,88,12,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#F97316] hover:to-[#EA580C] sm:bottom-6 sm:right-6 lg:h-auto lg:w-auto lg:gap-2.5 lg:px-5 lg:py-3"
      >
        <Phone size={20} strokeWidth={2.2} className="shrink-0 fill-white text-white" />
        <span className="hidden text-[15px] font-medium tracking-tight text-white lg:inline">
          Call Now
        </span>
      </a>
    </>
  );
}