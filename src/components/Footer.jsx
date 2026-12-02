import React from "react";
import { Link } from "react-router-dom";
import {
  Clock3,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#102D50] text-white">
      {/* MAIN FOOTER CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* COLUMN 1: BRAND & SOCIAL */}
          <div className="lg:col-span-5">
            {/* <a href="#" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D9A441]/50 bg-[#D9A441]/15 font-serif text-xl font-bold text-[#D9A441]">
                V
              </span>
              <div className="leading-tight">
                <span className="block font-serif text-2xl font-bold tracking-wide text-white">
                  VIRSAA
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[3px] text-[#D9A441]">
                  Properties
                </span>
              </div>
            </a> */}

<Link to="/" className="inline-flex items-center">
  <img
    src="/virsaa-logo.png"
    alt="Virsaa Properties"
    className="h-11 w-auto object-contain brightness-0 invert"
  />
</Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
              Your trusted real estate partner, specializing in residential and
              commercial properties, smart investments, and portfolio guidance.
              Transparent service with dedicated support at every step.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#E6B95C]">
                Follow Us on Social Media
              </p>

              <div className="mt-3.5 flex items-center gap-3">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50]"
                >
                  <FaInstagram size={16} />
                </a>

                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50]"
                >
                  <FaYoutube size={16} />
                </a>

                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50]"
                >
                  <FaLinkedinIn size={16} />
                </a>

                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50]"
                >
                  <FaFacebookF size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATE */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[2px] text-white">
              NAVIGATE
            </h3>
            <div className="mt-2 h-[2px] w-8 bg-[#D9A441]"></div>

            <ul className="mt-6 space-y-3 text-xs font-semibold uppercase tracking-[1.5px]">
              <li>
                <a
                  href="#"
                  className="text-[#D9A441] transition hover:text-white"
                >
                  HOME
                </a>
              </li>
              <li>
                <a
                  href="#expertise"
                  className="text-white/80 transition hover:text-[#D9A441]"
                >
                  SERVICES
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-white/80 transition hover:text-[#D9A441]"
                >
                  ABOUT US
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="text-white/80 transition hover:text-[#D9A441]"
                >
                  OUR TEAM
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-white/80 transition hover:text-[#D9A441]"
                >
                  CONTACT US
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-white/80 transition hover:text-[#D9A441]"
                >
                  REVIEWS
                </a>
              </li>
            </ul>

            <div className="mt-7 space-y-2 border-t border-white/10 pt-4 text-xs text-white/65">
              <div>
                <a
                  href="#privacy-policy"
                  className="underline underline-offset-4 transition hover:text-[#D9A441]"
                >
                  Privacy Policy
                </a>
              </div>
              <div>
                <a
                  href="#accessibility-statement"
                  className="underline underline-offset-4 transition hover:text-[#D9A441]"
                >
                  Accessibility Statement
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 3: CONTACT US */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-[2px] text-white">
              CONTACT US
            </h3>
            <div className="mt-2 h-[2px] w-8 bg-[#D9A441]"></div>

            <div className="mt-6 space-y-5 text-sm text-white/80">
              <div className="flex items-start gap-3.5">
                <Clock3
                  className="mt-0.5 shrink-0 text-[#D9A441]"
                  size={19}
                />
                <p className="leading-relaxed">
                  Monday - Saturday,
                  <br />
                  10:00 AM - 6:00 PM
                </p>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="shrink-0 text-[#D9A441]" size={19} />
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="transition hover:text-[#D9A441]"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="shrink-0 text-[#D9A441]" size={19} />
                <a
                  href="mailto:info@virsaaproperties.com"
                  className="transition hover:text-[#D9A441]"
                >
                  info@virsaaproperties.com
                </a>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 shrink-0 text-[#D9A441]"
                  size={19}
                />
                <p className="leading-relaxed">
                  Your Office Address,
                  <br />
                  City, State,
                  <br />
                  India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="border-t border-white/10 bg-[#0B203A] px-6 py-4 text-center text-xs text-white/70">
        © 2026 by Virsaa Properties. All Rights Reserved.
      </div>
    </footer>
  );
}