import React from "react";
import { Link } from "react-router-dom";
import { Clock, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "SERVICES", to: "/#experts" },
  { label: "ABOUT US", to: "/#about" },
  { label: "OUR TEAM", to: "/#team" },
  { label: "CONTACT US", to: "/#contact" },
  { label: "BLOGS", to: "/blogs" },
];

const propertyHighlights = [
  "Residential Plots & Villas",
  "Commercial Investments",
  "Site Visit Assistance",
  "Legal & RERA Guidance",
];

const socialLinks = [
  { name: "Instagram", href: "#instagram", Icon: FaInstagram },
  { name: "YouTube", href: "#youtube", Icon: FaYoutube },
  { name: "LinkedIn", href: "#linkedin", Icon: FaLinkedinIn },
  { name: "Facebook", href: "#facebook", Icon: FaFacebookF },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#0B1F38] via-[#102D50] to-[#09182B] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* COLUMN 1: LOGO, DESCRIPTION & SOCIAL ICONS */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/virsaa-logo.png"
                alt="Virsaa Properties"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Your trusted real estate partner, specializing in residential and
              commercial properties, smart investments, and portfolio guidance.
              Transparent service with dedicated support at every step.
            </p>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#D9A441]">
                Follow Us On Social Media
              </p>
              <div className="mt-3 flex items-center gap-3">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm text-white transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50]"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATE */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-white">
              Navigate
            </h3>
            <div className="mt-2 h-[2px] w-7 bg-[#D9A441]" />

            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-xs font-semibold uppercase tracking-[1.2px] text-white/85 transition hover:text-[#D9A441]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/65">
              <Link to="/privacy-policy" className="block underline hover:text-[#D9A441]">
                Privacy Policy
              </Link>
              <Link to="/accessibility" className="block underline hover:text-[#D9A441]">
                Accessibility Statement
              </Link>
            </div>
          </div>

          {/* COLUMN 3: WHAT WE OFFER (Middle green space cover karne ke liye) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-white">
              Property Focus
            </h3>
            <div className="mt-2 h-[2px] w-7 bg-[#D9A441]" />

            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {propertyHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT US + QUICK ENQUIRY CARD (Right green space cover karne ke liye) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-white">
              Contact Us
            </h3>
            <div className="mt-2 h-[2px] w-7 bg-[#D9A441]" />

            <ul className="mt-5 space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]" />
                <span>Monday - Saturday, 10:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D9A441]" />
                <a href="tel:+910000000000" className="hover:text-[#D9A441]">
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D9A441]" />
                <a
                  href="mailto:info@virsaaproperties.com"
                  className="hover:text-[#D9A441]"
                >
                  info@virsaaproperties.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]" />
                <span>Your Office Address, City, State, India</span>
              </li>
            </ul>

            <div className="mt-5 rounded-sm border border-[#D9A441]/30 bg-white/5 p-3.5">
              <p className="text-xs font-semibold text-white">
                Planning a property visit?
              </p>
              <a
                href="/#contact"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[1.2px] text-[#D9A441] hover:underline"
              >
                <span>Request Callback</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}