// import React from "react";
// import { Link } from "react-router-dom";
// import { Clock3, Phone, Mail, MapPin } from "lucide-react";
// import { FaInstagram, FaFacebookF } from "react-icons/fa";

// const navigateLinks = [
//   { label: "Home", to: "/" },
//   { label: "About Us", to: "/about" },
//   { label: "Services", to: "/#experts" },
//   { label: "Our Team", to: "/#team" },
//   { label: "Blogs", to: "/blogs" },
//   { label: "Contact Us", to: "/contact" },
// ];

// const propertyFocus = [
//   "Residential Plots & Villas",
//   "Commercial Investments",
//   "Site Visit Assistance",
//   "Legal & RERA Guidance",
// ];

// export default function Footer() {
//   return (
//     <footer className="relative z-10 border-t border-stone-200 bg-gradient-to-b from-[#FFF7ED] via-[#FAF8F4] to-[#F5F2EC] font-sans text-[#1C1917]">
//       <div className="mx-auto max-w-7xl px-5 pt-9 pb-3 md:px-10 lg:pt-11 lg:pb-3.5">
//         {/* BALANCED PROPORTIONAL GRID */}
//         <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.2fr] lg:gap-8">
//           {/* COLUMN 1: BRAND + SOCIAL */}
//           <div className="flex flex-col">
//             <Link to="/" className="inline-flex items-center">
//               <img
//                 src="/virsaa-logo.png"
//                 alt="Virsaa Properties"
//                 className="h-10 w-auto object-contain"
//               />
//             </Link>

//             <p className="mt-3 max-w-sm text-sm leading-6 text-stone-600">
//               Your trusted real estate partner, specializing in residential and
//               commercial properties, smart investments, and portfolio guidance.
//               Transparent service with dedicated support at every step.
//             </p>

//             <p className="mt-4 text-sm font-semibold text-[#EA580C]">
//               Follow us on social media
//             </p>

//             <div className="mt-2 flex items-center gap-3">
//               {[
//                 { Icon: FaInstagram, label: "Instagram", href: "#instagram" },
//                 { Icon: FaFacebookF, label: "Facebook", href: "#facebook" },
//               ].map(({ Icon, label, href }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   aria-label={label}
//                   className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-2xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
//                 >
//                   <Icon size={14} />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* COLUMN 2: NAVIGATE */}
//           <div className="flex flex-col">
//             <h3 className="text-sm font-bold text-[#1C1917]">
//               Navigate
//             </h3>
//             <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

//             <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
//               {navigateLinks.map((item) => (
//                 <li key={item.label} className="leading-5">
//                   <Link
//                     to={item.to}
//                     className="inline-block transition hover:text-[#EA580C]"
//                   >
//                     {item.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* COLUMN 3: PROPERTY FOCUS */}
//           <div className="flex flex-col">
//             <h3 className="text-sm font-bold text-[#1C1917]">
//               Property Focus
//             </h3>
//             <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

//             <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
//               {propertyFocus.map((item) => (
//                 <li key={item} className="leading-5">
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* COLUMN 4: CONTACT US */}
//           <div className="flex flex-col">
//             <h3 className="text-sm font-bold text-[#1C1917]">
//               Contact Us
//             </h3>
//             <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

//             <div className="mt-3.5 space-y-2 text-sm text-stone-700">
//               <div className="flex items-start gap-3 leading-5">
//                 <Clock3
//                   size={16}
//                   className="mt-0.5 shrink-0 text-[#EA580C]"
//                 />
//                 <span>Monday - Saturday, 10:00 AM - 6:00 PM</span>
//               </div>

//               <div className="flex items-center gap-3 leading-5">
//                 <Phone size={16} className="shrink-0 text-[#EA580C]" />
//                 <a
//                   href="tel:+910000000000"
//                   className="transition hover:text-[#EA580C]"
//                 >
//                   +91 XXXXX XXXXX
//                 </a>
//               </div>

//               <div className="flex items-center gap-3 leading-5">
//                 <Mail size={16} className="shrink-0 text-[#EA580C]" />
//                 <a
//                   href="mailto:info@virsaaproperties.com"
//                   className="break-all transition hover:text-[#EA580C]"
//                 >
//                   info@virsaaproperties.com
//                 </a>
//               </div>

//               <div className="flex items-start gap-3 leading-5">
//                 <MapPin
//                   size={16}
//                   className="mt-0.5 shrink-0 text-[#EA580C]"
//                 />
//                 <span>Mohali, Punjab, India</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM COPYRIGHT BAR */}
//         <div className="mt-5 flex flex-col items-center justify-center gap-0.5 border-t border-stone-200/90 pt-3 pb-3 text-center text-xs text-stone-600">
//           <p className="font-medium text-stone-700">
//              @2026 virsaa properties | Designed and developed by Vibrantick infotech solutions
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }







import React from "react";
import { Link } from "react-router-dom";
import { Clock3, Phone, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

const navigateLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/#experts" },
  { label: "Our Team", to: "/#team" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact Us", to: "/contact" },
];

const propertyLinks = [
  { label: "Villas & Kothis", to: "/gallery?category=villas-kothis" },
  { label: "Apartments", to: "/gallery?category=apartments" },
  { label: "Interiors", to: "/gallery?category=interiors" },
  { label: "Corridors & Skyline", to: "/gallery?category=corridors-skyline" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-stone-200 bg-gradient-to-b from-[#FFF7ED] via-[#FAF8F4] to-[#F5F2EC] font-sans text-[#1C1917]">
      <div className="mx-auto max-w-7xl px-5 pt-9 pb-3 md:px-10 lg:pt-11 lg:pb-3.5">
        {/* BALANCED PROPORTIONAL GRID */}
        <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.2fr] lg:gap-8">
          {/* COLUMN 1: BRAND + SOCIAL */}
          <div className="flex flex-col">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/virsaa-logo.png"
                alt="Virsaa Properties"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-stone-600">
              Your trusted real estate partner, specializing in residential and
              commercial properties, smart investments, and portfolio guidance.
              Transparent service with dedicated support at every step.
            </p>

            <p className="mt-4 text-sm font-semibold text-[#EA580C]">
              Follow us on social media
            </p>

            <div className="mt-2 flex items-center gap-3">
              {[
                { Icon: FaInstagram, label: "Instagram", href: "#instagram" },
                { Icon: FaFacebookF, label: "Facebook", href: "#facebook" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-2xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: NAVIGATE */}
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-[#1C1917]">Navigate</h3>
            <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

            <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
              {navigateLinks.map((item) => (
                <li key={item.label} className="leading-5">
                  <Link
                    to={item.to}
                    className="inline-block transition hover:text-[#EA580C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: OUR PROPERTIES */}
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-[#1C1917]">Our Properties</h3>
            <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

            <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
              {propertyLinks.map((item) => (
                <li key={item.label} className="leading-5">
                  <Link
                    to={item.to}
                    className="inline-block transition hover:text-[#EA580C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT US */}
          <div className="flex flex-col">
            <h3 className="text-sm font-bold text-[#1C1917]">Contact Us</h3>
            <span className="mt-2 block h-[2px] w-8 bg-[#EA580C]" />

            <div className="mt-3.5 space-y-2 text-sm text-stone-700">
              <div className="flex items-start gap-3 leading-5">
                <Clock3
                  size={16}
                  className="mt-0.5 shrink-0 text-[#EA580C]"
                />
                <span>Monday - Saturday, 10:00 AM - 6:00 PM</span>
              </div>

              <div className="flex items-center gap-3 leading-5">
                <Phone size={16} className="shrink-0 text-[#EA580C]" />
                <a
                  href="tel:+910000000000"
                  className="transition hover:text-[#EA580C]"
                >
                  +91 XXXXX XXXXX
                </a>
              </div>

              <div className="flex items-center gap-3 leading-5">
                <Mail size={16} className="shrink-0 text-[#EA580C]" />
                <a
                  href="mailto:info@virsaaproperties.com"
                  className="break-all transition hover:text-[#EA580C]"
                >
                  info@virsaaproperties.com
                </a>
              </div>

              <div className="flex items-start gap-3 leading-5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-[#EA580C]"
                />
                <span>Mohali, Punjab, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="mt-5 flex flex-col items-center justify-center gap-0.5 border-t border-stone-200/90 pt-3 pb-3 text-center text-xs text-stone-600">
          <p className="font-medium text-stone-700">
  @2026 virsaa properties |{" "}
  <Link
    to="/vibrantick"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#1C1917] underline-offset-4 transition hover:text-[#EA580C]  hover:underline"
  >
    Designed and developed by Vibrantick infotech solutions
  </Link>
</p>

        </div>
      </div>
    </footer>
  );
}
