// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import {
//   Building2,
//   Home,
//   Compass,
//   ShieldCheck,
//   MapPin,
//   TrendingUp,
//   ArrowUpRight,
//   Check,
//   Sparkles,
// } from "lucide-react";

// const HERO_IMG =
//   "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85";

// const categories = ["All", "Residential", "Commercial", "Advisory"];

// const servicesList = [
//   {
//     id: "01",
//     category: "Residential",
//     title: "Residential Plots & Villas",
//     subtitle: "Planned land parcels & independent family residences.",
//     desc: "We assist you in identifying well-connected residential plots, gated community villas, and independent homes matched to your budget, locality preference, and long-term family goals.",
//     points: [
//       "Curated plot & villa options in high-growth corridors",
//       "Transparent price comparison & neighbourhood insights",
//       "Complete coordination from shortlist to final booking",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
//     Icon: Home,
//   },
//   {
//     id: "02",
//     category: "Residential",
//     title: "Apartments & Builder Floors",
//     subtitle: "Modern living spaces with practical layouts & clarity.",
//     desc: "Whether you prefer a ready-to-move builder floor or a modern residential apartment, we shortlist verified options with clear specifications and zero hidden surprises.",
//     points: [
//       "Options filtered by carpet area, floor & commute access",
//       "Clear breakdown of base cost, amenities & possession",
//       "Dedicated support during price negotiation & paperwork",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
//     Icon: Building2,
//   },
//   {
//     id: "03",
//     category: "Commercial",
//     title: "Commercial & Retail Spaces",
//     subtitle: "High-visibility showrooms, offices & investment assets.",
//     desc: "Invest in commercial properties backed by realistic rental potential, strong road frontage, and long-term business viability across emerging commercial hubs.",
//     points: [
//       "Retail shops, office floors & commercial plot options",
//       "Footfall, parking & connectivity feasibility review",
//       "Objective investment guidance with clear numbers",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
//     Icon: TrendingUp,
//   },
//   {
//     id: "04",
//     category: "Advisory",
//     title: "Guided Site Visits & Shortlisting",
//     subtitle: "Structured property tours without wasted weekends.",
//     desc: "Instead of showing dozens of mismatched listings, we pre-screen properties and organize focused site visits so you can evaluate the best options side by side.",
//     points: [
//       "Pre-verified shortlist aligned with your exact brief",
//       "Scheduled on-ground visits with honest pros & cons",
//       "Clear follow-up notes after every property inspection",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
//     Icon: MapPin,
//   },
//   {
//     id: "05",
//     category: "Advisory",
//     title: "Legal & RERA Documentation Support",
//     subtitle: "Clear verification checklists for confident decisions.",
//     desc: "Property paperwork should never feel confusing. We guide you through essential RERA details, title checks, and agreement milestones so every step stays transparent.",
//     points: [
//       "Step-by-step document & approval checklist",
//       "RERA registration & developer track-record clarity",
//       "Smooth coordination through registry & handover",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
//     Icon: ShieldCheck,
//   },
//   {
//     id: "06",
//     category: "Commercial",
//     title: "Portfolio & Locality Advisory",
//     subtitle: "Strategic real estate planning for long-term value.",
//     desc: "Make informed buying or holding decisions with ground-level insights into upcoming infrastructure, micro-market demand, and realistic appreciation timelines.",
//     points: [
//       "1-on-1 portfolio review & budget allocation guidance",
//       "Insights on upcoming roads, corridors & civic plans",
//       "Balanced advice for both end-use and capital growth",
//     ],
//     image:
//       "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
//     Icon: Compass,
//   },
// ];

// const pillars = [
//   {
//     number: "01",
//     title: "Curated Shortlists",
//     desc: "Only relevant, pre-screened residential and commercial properties that genuinely match your criteria.",
//   },
//   {
//     number: "02",
//     title: "Transparent Guidance",
//     desc: "Honest pricing clarity, realistic market insights, and zero high-pressure sales tactics.",
//   },
//   {
//     number: "03",
//     title: "End-to-End Support",
//     desc: "Dedicated assistance from your first discovery call and site visit through documentation and closure.",
//   },
// ];

// const processSteps = [
//   {
//     step: "01",
//     title: "Requirement Brief",
//     text: "Discuss your property goal, preferred locations, budget range, and timeline with our advisor.",
//   },
//   {
//     step: "02",
//     title: "Verified Shortlist",
//     text: "Receive a focused selection of suitable plots, homes, or commercial spaces with clear details.",
//   },
//   {
//     step: "03",
//     title: "On-Site Walkthrough",
//     text: "Visit shortlisted properties at your convenience with transparent pros, cons, and pricing clarity.",
//   },
//   {
//     step: "04",
//     title: "Smooth Closure",
//     text: "Complete documentation, RERA/legal checks, and final booking with step-by-step coordination.",
//   },
// ];

// export default function Services() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const visibleServices =
//     activeCategory === "All"
//       ? servicesList
//       : servicesList.filter((item) => item.category === activeCategory);

//   return (
//     <>
//       <Navbar />

//       <main className="mt-[68px] overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
//         {/* ================= HERO SECTION ================= */}
//         <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
//           <img
//             src={HERO_IMG}
//             alt="Virsaa Properties Services"
//             className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
//           />

//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 "linear-gradient(90deg, rgba(28, 25, 23, 0.82) 0%, rgba(28, 25, 23, 0.56) 55%, rgba(234, 88, 12, 0.22) 100%)",
//             }}
//           />

//           <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
//               <Sparkles size={14} className="shrink-0 text-[#F97316]" />
//               <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
//                 Our Services
//               </span>
//             </div>

//             <div className="mt-6 grid grid-cols-1 items-end gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
//               <div className="lg:col-span-7">
//                 <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
//                   Thoughtful Real Estate{" "}
//                   <span className="italic text-[#F97316]">Advisory</span> &amp;
//                   Services.
//                 </h1>
//               </div>

//               <div className="w-full rounded-2xl border border-white/15 bg-[#1C1917]/65 p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
//                 <p className="text-sm leading-7 text-stone-200 sm:text-base sm:leading-8">
//                   From residential plots and family homes to commercial
//                   investments and legal guidance, every service is built around
//                   clarity, trust, and long-term value.
//                 </p>

//                 <Link
//                   to="/contact"
//                   className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
//                 >
//                   <span>Book A Free Consultation</span>
//                   <ArrowUpRight size={17} className="text-[#F97316]" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ================= 3 ALIGNED VALUE PILLARS ================= */}
//         <section className="border-b border-stone-200/80 bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-10">
//           <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-3">
//             {pillars.map((pillar) => (
//               <div
//                 key={pillar.number}
//                 className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-5 transition hover:border-[#EA580C] sm:p-6"
//               >
//                 <div>
//                   <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-bold tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                     {pillar.number}
//                   </span>
//                   <h2 className="mt-4 text-lg font-bold text-[#1C1917] sm:text-xl">
//                     {pillar.title}
//                   </h2>
//                   <p className="mt-2 text-sm leading-7 text-stone-600">
//                     {pillar.desc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* ================= ALTERNATING EDITORIAL SERVICES SHOWCASE ================= */}
//         <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
//           <div className="mx-auto max-w-7xl">
//             {/* SECTION HEADER + FILTER TABS */}
//             <div className="flex flex-col justify-between gap-5 border-b border-stone-200 pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
//               <div>
//                 <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                   What We Do
//                 </span>
//                 <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Core Real Estate{" "}
//                   <span className="italic text-[#EA580C]">Services</span>
//                 </h2>
//               </div>

//               <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
//                 {categories.map((cat) => {
//                   const isActive = activeCategory === cat;
//                   return (
//                     <button
//                       key={cat}
//                       type="button"
//                       onClick={() => setActiveCategory(cat)}
//                       className={`rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] transition sm:px-4 sm:text-xs sm:tracking-[1.4px] ${
//                         isActive
//                           ? "bg-[#EA580C] text-white shadow-xs"
//                           : "border border-stone-300 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* BALANCED ALTERNATING ROWS */}
//             <div className="mt-10 space-y-8 sm:mt-14 sm:space-y-12 lg:space-y-16">
//               {visibleServices.map((service, index) => {
//                 const isReversed = index % 2 === 1;
//                 const { Icon } = service;

//                 return (
//                   <article
//                     key={service.id}
//                     className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_14px_40px_rgba(28,25,23,0.05)] sm:rounded-3xl lg:grid-cols-12"
//                   >
//                     {/* IMAGE COLUMN (6 COLS) */}
//                     <div
//                       className={`relative min-h-[220px] sm:min-h-[320px] lg:col-span-6 lg:min-h-[420px] ${
//                         isReversed ? "lg:order-2" : "lg:order-1"
//                       }`}
//                     >
//                       <img
//                         src={service.image}
//                         alt={service.title}
//                         className="h-full w-full object-cover object-center"
//                         loading="lazy"
//                       />

//                       <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/55 via-transparent to-transparent" />

//                       <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2 sm:left-5 sm:top-5 sm:gap-2.5">
//                         <span className="rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-bold tracking-[2px] text-[#FDBA74] backdrop-blur-xs sm:px-3.5">
//                           {service.id}
//                         </span>
//                         <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.4px] text-[#1C1917] backdrop-blur-xs sm:px-3.5 sm:tracking-[1.5px]">
//                           {service.category}
//                         </span>
//                       </div>
//                     </div>

//                     {/* CONTENT COLUMN (6 COLS) */}
//                     <div
//                       className={`flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12 ${
//                         isReversed ? "lg:order-1" : "lg:order-2"
//                       }`}
//                     >
//                       <div>
//                         <div className="flex items-start gap-3 sm:items-center sm:gap-3.5">
//                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200 sm:h-11 sm:w-11">
//                             <Icon size={20} />
//                           </div>
//                           <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#EA580C] sm:text-xs sm:tracking-[1.8px]">
//                             {service.subtitle}
//                           </p>
//                         </div>

//                         <h3 className="mt-4 text-xl font-bold leading-snug text-[#1C1917] sm:text-2xl md:text-3xl">
//                           {service.title}
//                         </h3>

//                         <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
//                           {service.desc}
//                         </p>

//                         <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
//                           {service.points.map((point) => (
//                             <li
//                               key={point}
//                               className="flex items-start gap-3 text-sm text-stone-700"
//                             >
//                               <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
//                                 <Check size={12} />
//                               </span>
//                               <span className="leading-6">{point}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>

//                       <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 sm:mt-8 sm:pt-5">
//                         <Link
//                           to="/contact"
//                           className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-white transition hover:bg-[#EA580C] sm:w-auto"
//                         >
//                           <span>Enquire Now</span>
//                           <ArrowUpRight size={15} />
//                         </Link>

//                         <span className="text-xs font-medium text-stone-400">
//                           Virsaa Advisory
//                         </span>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ================= 4-STEP ALIGNED PROCESS ================= */}
//         <section className="border-y border-stone-200/80 bg-[#FFF7ED] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="text-center">
//               <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                 How It Works
//               </span>
//               <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl">
//                 Our 4-Step{" "}
//                 <span className="italic text-[#EA580C]">Client Journey</span>
//               </h2>
//             </div>

//             <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
//               {processSteps.map((item) => (
//                 <div
//                   key={item.step}
//                   className="flex flex-col justify-between rounded-2xl border border-orange-200/80 bg-white p-5 shadow-2xs sm:p-6"
//                 >
//                   <div>
//                     <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1917] text-xs font-bold text-[#FDBA74]">
//                       {item.step}
//                     </span>
//                     <h3 className="mt-4 text-lg font-bold text-[#1C1917]">
//                       {item.title}
//                     </h3>
//                     <p className="mt-2 text-sm leading-7 text-stone-600">
//                       {item.text}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= UNIQUE BOTTOM CTA SECTION ================= */}
//         <section className="relative z-10 overflow-hidden bg-[#FAF8F4] px-4 py-14 font-sans sm:px-6 sm:py-16 md:px-10 lg:py-24">
//           <div className="mx-auto max-w-7xl">
//             <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-[#1C1917] px-5 py-10 text-white shadow-[0_24px_60px_rgba(28,25,23,0.16)] sm:rounded-3xl sm:px-10 md:py-16 lg:px-14">
//               {/* SUBTLE WARM ORANGE RADIAL ACCENT */}
//               <div
//                 className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-2xl"
//                 style={{
//                   background:
//                     "radial-gradient(circle, rgba(234, 88, 12, 0.28) 0%, rgba(28, 25, 23, 0) 70%)",
//                 }}
//               />
//               <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[36px] border-[#F97316]/10" />

//               <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
//                 {/* LEFT COPY + PRIMARY ACTION (7 COLS) */}
//                 <div className="lg:col-span-7">
//                   <span className="inline-flex items-center rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#FDBA74] sm:px-4 sm:text-xs sm:tracking-[2.5px]">
//                     Start Your Property Search
//                   </span>

//                   <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl">
//                     Looking For Reliable{" "}
//                     <span className="italic text-[#F97316]">Guidance</span> On
//                     Your Next Property?
//                   </h2>

//                   <p className="mt-3.5 max-w-xl text-sm leading-7 text-stone-300 sm:mt-4 sm:text-base">
//                     Speak directly with our advisory team to explore residential
//                     plots, homes, or commercial spaces matched to your budget and
//                     goals.
//                   </p>

//                   <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
//                     <Link
//                       to="/contact"
//                       className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-lg shadow-orange-950/50 transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto sm:px-7 sm:py-4"
//                     >
//                       <span>Contact Our Team</span>
//                       <ArrowUpRight size={17} />
//                     </Link>

//                     <Link
//                       to="/about"
//                       className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-stone-200 transition hover:border-[#F97316]/60 hover:text-white sm:w-auto sm:py-4"
//                     >
//                       <span>About Virsaa</span>
//                     </Link>
//                   </div>
//                 </div>

//                 {/* RIGHT ASSURANCE CARD (5 COLS) */}
//                 <div className="rounded-2xl border border-white/10 bg-[#292524]/90 p-5 backdrop-blur-xs sm:p-7 lg:col-span-5">
//                   <p className="text-xs font-bold uppercase tracking-[2px] text-[#F97316]">
//                     Why Connect With Us
//                   </p>

//                   <ul className="mt-4 space-y-3.5 text-sm text-stone-200 sm:mt-5 sm:space-y-4">
//                     <li className="flex items-start gap-3">
//                       <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
//                       <span className="leading-6">
//                         Tailored residential &amp; commercial options without
//                         pushy sales calls
//                       </span>
//                     </li>
//                     <li className="flex items-start gap-3">
//                       <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
//                       <span className="leading-6">
//                         Clear guidance on site visits, locations, and
//                         documentation
//                       </span>
//                     </li>
//                     <li className="flex items-start gap-3">
//                       <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
//                       <span className="leading-6">
//                         Dedicated one-on-one support from discovery to decision
//                       </span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// }

















import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteData } from "../context/SiteDataContext";
import {
  Building2,
  Home,
  Compass,
  ShieldCheck,
  MapPin,
  TrendingUp,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85";

const BASE_CATEGORIES = ["All", "Residential", "Commercial", "Advisory"];

const FALLBACK_RICH_SERVICES = [
  {
    id: "01",
    category: "Residential",
    title: "Residential Plots & Villas",
    subtitle: "Planned land parcels & independent family residences.",
    desc: "We assist you in identifying well-connected residential plots, gated community villas, and independent homes matched to your budget, locality preference, and long-term family goals.",
    points: [
      "Curated plot & villa options in high-growth corridors",
      "Transparent price comparison & neighbourhood insights",
      "Complete coordination from shortlist to final booking",
    ],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    Icon: Home,
  },
  {
    id: "02",
    category: "Residential",
    title: "Apartments & Builder Floors",
    subtitle: "Modern living spaces with practical layouts & clarity.",
    desc: "Whether you prefer a ready-to-move builder floor or a modern residential apartment, we shortlist verified options with clear specifications and zero hidden surprises.",
    points: [
      "Options filtered by carpet area, floor & commute access",
      "Clear breakdown of base cost, amenities & possession",
      "Dedicated support during price negotiation & paperwork",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    Icon: Building2,
  },
  {
    id: "03",
    category: "Commercial",
    title: "Commercial & Retail Spaces",
    subtitle: "High-visibility showrooms, offices & investment assets.",
    desc: "Invest in commercial properties backed by realistic rental potential, strong road frontage, and long-term business viability across emerging commercial hubs.",
    points: [
      "Retail shops, office floors & commercial plot options",
      "Footfall, parking & connectivity feasibility review",
      "Objective investment guidance with clear numbers",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    Icon: TrendingUp,
  },
  {
    id: "04",
    category: "Advisory",
    title: "Guided Site Visits & Shortlisting",
    subtitle: "Structured property tours without wasted weekends.",
    desc: "Instead of showing dozens of mismatched listings, we pre-screen properties and organize focused site visits so you can evaluate the best options side by side.",
    points: [
      "Pre-verified shortlist aligned with your exact brief",
      "Scheduled on-ground visits with honest pros & cons",
      "Clear follow-up notes after every property inspection",
    ],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    Icon: MapPin,
  },
  {
    id: "05",
    category: "Advisory",
    title: "Legal & RERA Documentation Support",
    subtitle: "Clear verification checklists for confident decisions.",
    desc: "Property paperwork should never feel confusing. We guide you through essential RERA details, title checks, and agreement milestones so every step stays transparent.",
    points: [
      "Step-by-step document & approval checklist",
      "RERA registration & developer track-record clarity",
      "Smooth coordination through registry & handover",
    ],
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    Icon: ShieldCheck,
  },
  {
    id: "06",
    category: "Commercial",
    title: "Portfolio & Locality Advisory",
    subtitle: "Strategic real estate planning for long-term value.",
    desc: "Make informed buying or holding decisions with ground-level insights into upcoming infrastructure, micro-market demand, and realistic appreciation timelines.",
    points: [
      "1-on-1 portfolio review & budget allocation guidance",
      "Insights on upcoming roads, corridors & civic plans",
      "Balanced advice for both end-use and capital growth",
    ],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    Icon: Compass,
  },
];

const DEFAULT_PILLARS = [
  {
    number: "01",
    title: "Curated Shortlists",
    desc: "Only relevant, pre-screened residential and commercial properties that genuinely match your criteria.",
  },
  {
    number: "02",
    title: "Transparent Guidance",
    desc: "Honest pricing clarity, realistic market insights, and zero high-pressure sales tactics.",
  },
  {
    number: "03",
    title: "End-to-End Support",
    desc: "Dedicated assistance from your first discovery call and site visit through documentation and closure.",
  },
];

const DEFAULT_PROCESS_STEPS = [
  {
    step: "01",
    title: "Requirement Brief",
    text: "Discuss your property goal, preferred locations, budget range, and timeline with our advisor.",
  },
  {
    step: "02",
    title: "Verified Shortlist",
    text: "Receive a focused selection of suitable plots, homes, or commercial spaces with clear details.",
  },
  {
    step: "03",
    title: "On-Site Walkthrough",
    text: "Visit shortlisted properties at your convenience with transparent pros, cons, and pricing clarity.",
  },
  {
    step: "04",
    title: "Smooth Closure",
    text: "Complete documentation, RERA/legal checks, and final booking with step-by-step coordination.",
  },
];

const EXTRA_IMAGES = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
];

const ICON_POOL = [Home, Building2, TrendingUp, MapPin, ShieldCheck, Compass];

const normalizeCategory = (rawCat = "") => {
  const val = String(rawCat || "").trim();
  const lower = val.toLowerCase();
  if (!lower || lower === "buying" || lower === "advisory") return "Advisory";
  if (lower.includes("res") || lower.includes("villa") || lower.includes("plot"))
    return "Residential";
  if (
    lower.includes("com") ||
    lower.includes("leas") ||
    lower.includes("rent") ||
    lower.includes("retail")
  )
    return "Commercial";
  return val;
};

export default function Services() {
  const { services: contextServices, pages } = useSiteData();
  const [activeCategory, setActiveCategory] = useState("All");

  const dynamicServices = useMemo(() => {
    const rawList = Array.isArray(contextServices) ? contextServices : [];

    // If user hasn't added/edited custom services beyond default srv-1..srv-3, show rich 6-card showcase
    const isOnlyInitialDefaults =
      rawList.length > 0 &&
      rawList.every((s) =>
        ["srv-1", "srv-2", "srv-3"].includes(String(s.id || s._id)),
      ) &&
      rawList.length === 3;

    const sourceItems =
      rawList.length === 0 || isOnlyInitialDefaults
        ? FALLBACK_RICH_SERVICES
        : rawList;

    return sourceItems.map((item, idx) => {
      const richMatch = FALLBACK_RICH_SERVICES.find(
        (f) =>
          f.title.toLowerCase() === String(item.title || "").trim().toLowerCase(),
      );

      const category = normalizeCategory(
        item.category || item.tag || richMatch?.category || "Advisory",
      );

      const desc =
        item.desc ||
        item.description ||
        item.summary ||
        richMatch?.desc ||
        "Tailored real estate guidance designed around clear options and smooth execution.";

      const points =
        Array.isArray(item.points) && item.points.length > 0
          ? item.points
          : Array.isArray(item.highlights) && item.highlights.length > 0
            ? item.highlights
            : richMatch?.points || [
                `Focused ${category.toLowerCase()} guidance matched to your brief`,
                "Transparent details & clear next steps",
                "Direct support from our advisory team",
              ];

      const image =
        item.image ||
        richMatch?.image ||
        EXTRA_IMAGES[idx % EXTRA_IMAGES.length];

      const Icon =
        item.Icon ||
        richMatch?.Icon ||
        ICON_POOL[idx % ICON_POOL.length];

      return {
        id: item._id || item.id || String(idx + 1).padStart(2, "0"),
        displayNumber: String(idx + 1).padStart(2, "0"),
        category,
        badgeLabel: item.tag || category,
        title: item.title || richMatch?.title || `Service ${idx + 1}`,
        subtitle:
          item.subtitle ||
          richMatch?.subtitle ||
          `${category} guidance with clear property options.`,
        desc,
        points,
        image,
        Icon,
      };
    });
  }, [contextServices]);

  const categories = useMemo(() => {
    const extraCats = dynamicServices
      .map((s) => s.category)
      .filter((c) => c && !BASE_CATEGORIES.includes(c));
    return [...BASE_CATEGORIES, ...Array.from(new Set(extraCats))];
  }, [dynamicServices]);

  const visibleServices = useMemo(() => {
    if (activeCategory === "All") return dynamicServices;
    return dynamicServices.filter((item) => item.category === activeCategory);
  }, [dynamicServices, activeCategory]);

  const pillars =
    Array.isArray(pages?.services?.pillars) && pages.services.pillars.length > 0
      ? pages.services.pillars
      : DEFAULT_PILLARS;

  const processSteps =
    Array.isArray(pages?.services?.processSteps) &&
    pages.services.processSteps.length > 0
      ? pages.services.processSteps
      : DEFAULT_PROCESS_STEPS;

  const heroSubtitle =
    pages?.services?.subtitle ||
    pages?.home?.heroSubtitle ||
    "From residential plots and family homes to commercial investments and legal guidance, every service is built around clarity, trust, and long-term value.";

  return (
    <>
      <Navbar />

      <main className="mt-[68px] overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
          <img
            src={pages?.services?.heroImage || HERO_IMG}
            alt="Virsaa Properties Services"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(28, 25, 23, 0.82) 0%, rgba(28, 25, 23, 0.56) 55%, rgba(234, 88, 12, 0.22) 100%)",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
              <Sparkles size={14} className="shrink-0 text-[#F97316]" />
              <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
                {pages?.services?.badge || "Our Services"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-end gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Thoughtful Real Estate{" "}
                  <span className="italic text-[#F97316]">Advisory</span> &amp;
                  Services.
                </h1>
              </div>

              <div className="w-full rounded-2xl border border-white/15 bg-[#1C1917]/65 p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
                <p className="text-sm leading-7 text-stone-200 sm:text-base sm:leading-8">
                  {heroSubtitle}
                </p>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
                >
                  <span>Book A Free Consultation</span>
                  <ArrowUpRight size={17} className="text-[#F97316]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3 ALIGNED VALUE PILLARS ================= */}
        <section className="border-b border-stone-200/80 bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number || pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-5 transition hover:border-[#EA580C] sm:p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-bold tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                    {pillar.number}
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-[#1C1917] sm:text-xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= ALTERNATING EDITORIAL SERVICES SHOWCASE ================= */}
        <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            {/* SECTION HEADER + FILTER TABS */}
            <div className="flex flex-col justify-between gap-5 border-b border-stone-200 pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-end">
              <div>
                <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                  What We Do
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Core Real Estate{" "}
                  <span className="italic text-[#EA580C]">Services</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`cursor-pointer rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] transition sm:px-4 sm:text-xs sm:tracking-[1.4px] ${
                        isActive
                          ? "bg-[#EA580C] text-white shadow-xs"
                          : "border border-stone-300 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BALANCED ALTERNATING ROWS */}
            <div className="mt-10 space-y-8 sm:mt-14 sm:space-y-12 lg:space-y-16">
              {visibleServices.map((service, index) => {
                const isReversed = index % 2 === 1;
                const { Icon } = service;

                return (
                  <article
                    key={service.id}
                    className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_14px_40px_rgba(28,25,23,0.05)] sm:rounded-3xl lg:grid-cols-12"
                  >
                    {/* IMAGE COLUMN (6 COLS) */}
                    <div
                      className={`relative min-h-[220px] sm:min-h-[320px] lg:col-span-6 lg:min-h-[420px] ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/55 via-transparent to-transparent" />

                      <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2 sm:left-5 sm:top-5 sm:gap-2.5">
                        <span className="rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-bold tracking-[2px] text-[#FDBA74] backdrop-blur-xs sm:px-3.5">
                          {service.displayNumber}
                        </span>
                        <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.4px] text-[#1C1917] backdrop-blur-xs sm:px-3.5 sm:tracking-[1.5px]">
                          {service.badgeLabel || service.category}
                        </span>
                      </div>
                    </div>

                    {/* CONTENT COLUMN (6 COLS) */}
                    <div
                      className={`flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <div className="flex items-start gap-3 sm:items-center sm:gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200 sm:h-11 sm:w-11">
                            <Icon size={20} />
                          </div>
                          <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#EA580C] sm:text-xs sm:tracking-[1.8px]">
                            {service.subtitle}
                          </p>
                        </div>

                        <h3 className="mt-4 text-xl font-bold leading-snug text-[#1C1917] sm:text-2xl md:text-3xl">
                          {service.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
                          {service.desc}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
                          {service.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm text-stone-700"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                                <Check size={12} />
                              </span>
                              <span className="leading-6">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 sm:mt-8 sm:pt-5">
                        <Link
                          to="/contact#contact-form"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-white transition hover:bg-[#EA580C] sm:w-auto"
                        >
                          <span>Enquire Now</span>
                          <ArrowUpRight size={15} />
                        </Link>

                        <span className="text-xs font-medium text-stone-400">
                          Virsaa Advisory
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4-STEP ALIGNED PROCESS ================= */}
        <section className="border-y border-stone-200/80 bg-[#FFF7ED] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                How It Works
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl">
                Our 4-Step{" "}
                <span className="italic text-[#EA580C]">Client Journey</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {processSteps.map((item) => (
                <div
                  key={item.step || item.title}
                  className="flex flex-col justify-between rounded-2xl border border-orange-200/80 bg-white p-5 shadow-2xs sm:p-6"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1917] text-xs font-bold text-[#FDBA74]">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= UNIQUE BOTTOM CTA SECTION ================= */}
        <section className="relative z-10 overflow-hidden bg-[#FAF8F4] px-4 py-14 font-sans sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-[#1C1917] px-5 py-10 text-white shadow-[0_24px_60px_rgba(28,25,23,0.16)] sm:rounded-3xl sm:px-10 md:py-16 lg:px-14">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(234, 88, 12, 0.28) 0%, rgba(28, 25, 23, 0) 70%)",
                }}
              />
              <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[36px] border-[#F97316]/10" />

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#FDBA74] sm:px-4 sm:text-xs sm:tracking-[2.5px]">
                    Start Your Property Search
                  </span>

                  <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl">
                    Looking For Reliable{" "}
                    <span className="italic text-[#F97316]">Guidance</span> On
                    Your Next Property?
                  </h2>

                  <p className="mt-3.5 max-w-xl text-sm leading-7 text-stone-300 sm:mt-4 sm:text-base">
                    Speak directly with our advisory team to explore residential
                    plots, homes, or commercial spaces matched to your budget and
                    goals.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <Link
                      to="/contact#contact-form"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-lg shadow-orange-950/50 transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto sm:px-7 sm:py-4"
                    >
                      <span>Contact Our Team</span>
                      <ArrowUpRight size={17} />
                    </Link>

                    <Link
                      to="/about"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-stone-200 transition hover:border-[#F97316]/60 hover:text-white sm:w-auto sm:py-4"
                    >
                      <span>About Virsaa</span>
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#292524]/90 p-5 backdrop-blur-xs sm:p-7 lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#F97316]">
                    Why Connect With Us
                  </p>

                  <ul className="mt-4 space-y-3.5 text-sm text-stone-200 sm:mt-5 sm:space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                      <span className="leading-6">
                        Tailored residential &amp; commercial options without
                        pushy sales calls
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                      <span className="leading-6">
                        Clear guidance on site visits, locations, and
                        documentation
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                      <span className="leading-6">
                        Dedicated one-on-one support from discovery to decision
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
