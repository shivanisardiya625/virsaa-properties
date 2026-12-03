import React from "react";
import { Link } from "react-router-dom";
import { Clock3, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import {
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";

const navigateLinks = [
  { label: "HOME", to: "/" },
  { label: "SERVICES", to: "/#experts" },
  { label: "ABOUT US", to: "/about" },
  { label: "OUR TEAM", to: "/#team" },
  { label: "CONTACT US", to: "/contact" },
  { label: "BLOGS", to: "/blogs" },
];

const propertyFocus = [
  "Residential Plots & Villas",
  "Commercial Investments",
  "Site Visit Assistance",
  "Legal & RERA Guidance",
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-gradient-to-b from-[#FFF7ED] via-[#FAF8F4] to-[#F5F2EC] font-sans text-[#1C1917]">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 lg:py-20">
        {/* BALANCED PROPORTIONAL GRID */}
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.25fr] lg:gap-10">
          {/* COLUMN 1: BRAND + SOCIAL */}
          <div className="flex flex-col">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/virsaa-logo.png"
                alt="Virsaa Properties"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-stone-600">
              Your trusted real estate partner, specializing in residential and
              commercial properties, smart investments, and portfolio guidance.
              Transparent service with dedicated support at every step.
            </p>

            <p className="mt-6 text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
              Follow Us On Social Media
            </p>

            <div className="mt-4 flex items-center gap-3">
              {[
                { Icon: FaInstagram, label: "Instagram", href: "#instagram" },
                { Icon: FaYoutube, label: "YouTube", href: "#youtube" },
                { Icon: FaLinkedinIn, label: "LinkedIn", href: "#linkedin" },
                { Icon: FaFacebookF, label: "Facebook", href: "#facebook" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: NAVIGATE */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#1C1917]">
              Navigate
            </h3>
            <span className="mt-3 block h-[2px] w-8 bg-[#EA580C]" />

            <ul className="mt-7 space-y-4 text-xs font-semibold uppercase tracking-[1.4px] text-stone-700">
              {navigateLinks.map((item) => (
                <li key={item.label} className="leading-6">
                  <Link
                    to={item.to}
                    className="transition hover:text-[#EA580C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: PROPERTY FOCUS (NO BULLETS) */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#1C1917]">
              Property Focus
            </h3>
            <span className="mt-3 block h-[2px] w-8 bg-[#EA580C]" />

            <ul className="mt-7 space-y-4 text-sm text-stone-700">
              {propertyFocus.map((item) => (
                <li key={item} className="leading-6">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT US */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#1C1917]">
              Contact Us
            </h3>
            <span className="mt-3 block h-[2px] w-8 bg-[#EA580C]" />

            <div className="mt-7 space-y-4 text-sm text-stone-700">
              <div className="flex items-start gap-3">
                <Clock3
                  size={17}
                  className="mt-1 shrink-0 text-[#EA580C]"
                />
                <p className="leading-6">
                  Monday - Saturday, 10:00 AM - 6:00 PM
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-[#EA580C]" />
                <a
                  href="tel:+910000000000"
                  className="leading-6 transition hover:text-[#EA580C]"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-[#EA580C]" />
                <a
                  href="mailto:info@virsaaproperties.com"
                  className="break-all leading-6 transition hover:text-[#EA580C]"
                >
                  info@virsaaproperties.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-1 shrink-0 text-[#EA580C]"
                />
                <p className="leading-6">
                  Your Office Address, City, State, India
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="mt-14 border-t border-stone-200 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Virsaa Properties. All rights reserved.
        </div>
      </div>
    </footer>
  );
}