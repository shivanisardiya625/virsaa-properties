// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import {
//   ArrowUpRight,
//   Award,
//   Handshake,
//   ShieldCheck,
//   Sparkles,
//   PhoneCall,
//   Mail,
// } from "lucide-react";

// const HERO_IMG =
//   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=85";

// const departments = ["All", "Leadership", "Sales & Advisory", "Legal & Ops"];

// const leaders = [
//   {
//     id: "01",
//     name: "Team Member 01",
//     role: "Founder / CEO",
//     department: "Leadership",
//     experience: "10+ Years in Real Estate Advisory",
//     specialty: "Residential & Commercial Strategy",
//     bio: "Focused on building a transparent, client-first property advisory experience where every buyer and investor receives honest market clarity.",
//     image:
//       "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     id: "02",
//     name: "Team Member 02",
//     role: "Founder / Managing Director",
//     department: "Leadership",
//     experience: "9+ Years in Property & Investments",
//     specialty: "Land Parcels, Villas & Growth Corridors",
//     bio: "Leads site evaluations, builder partnerships, and high-growth investment shortlists with a sharp eye on long-term location value.",
//     image:
//       "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const coreTeam = [
//   {
//     id: "01",
//     name: "Team Member 01",
//     role: "Founder / CEO",
//     department: "Leadership",
//     focus: "Client Strategy & Vision",
//     image:
//       "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: "02",
//     name: "Team Member 02",
//     role: "Founder / Managing Director",
//     department: "Leadership",
//     focus: "Investments & Partnerships",
//     image:
//       "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: "03",
//     name: "Team Member 03",
//     role: "Team Leader - Sales",
//     department: "Sales & Advisory",
//     focus: "Residential Plots & Homes",
//     image:
//       "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: "04",
//     name: "Team Member 04",
//     role: "Senior Property Advisor",
//     department: "Sales & Advisory",
//     focus: "Commercial & Retail Spaces",
//     image:
//       "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: "05",
//     name: "Team Member 05",
//     role: "RERA & Documentation Lead",
//     department: "Legal & Ops",
//     focus: "Title & Compliance Checks",
//     image:
//       "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: "06",
//     name: "Team Member 06",
//     role: "Client Relations Coordinator",
//     department: "Legal & Ops",
//     focus: "Site Visits & Handover Care",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
//   },
// ];

// const cultureValues = [
//   {
//     number: "01",
//     title: "Advisory Over Pressure",
//     desc: "We listen first, shortlist honestly, and give you space to compare properties without rushed decisions.",
//     Icon: Handshake,
//   },
//   {
//     number: "02",
//     title: "Local Ground Knowledge",
//     desc: "Every advisor tracks neighbourhood growth, connectivity, and realistic pricing trends firsthand.",
//     Icon: Award,
//   },
//   {
//     number: "03",
//     title: "Verified Process Care",
//     desc: "From initial site visit to RERA and registry steps, our operations team keeps every milestone clear.",
//     Icon: ShieldCheck,
//   },
// ];

// export default function Team() {
//   const [selectedDept, setSelectedDept] = useState("All");

//   const filteredMembers =
//     selectedDept === "All"
//       ? coreTeam
//       : coreTeam.filter((member) => member.department === selectedDept);

//   return (
//     <>
//       <Navbar />

//       <main className="mt-[68px] overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
//         {/* ================= HERO SECTION ================= */}
//         <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
//           <img
//             src={HERO_IMG}
//             alt="Virsaa Properties Team"
//             className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
//           />

//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 "linear-gradient(90deg, rgba(28, 25, 23, 0.84) 0%, rgba(28, 25, 23, 0.56) 55%, rgba(234, 88, 12, 0.24) 100%)",
//             }}
//           />

//           <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
//               <Sparkles size={14} className="shrink-0 text-[#F97316]" />
//               <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
//                 The People Behind Virsaa
//               </span>
//             </div>

//             <div className="mt-6 grid grid-cols-1 items-end gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
//               <div className="lg:col-span-7">
//                 <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
//                   Dedicated Advisors,{" "}
//                   <span className="italic text-[#F97316]">Trusted</span>{" "}
//                   Guidance.
//                 </h1>
//               </div>

//               <div className="w-full rounded-2xl border border-white/15 bg-[#1C1917]/65 p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
//                 <p className="text-sm leading-7 text-stone-200 sm:text-base sm:leading-8">
//                   Behind every successful property decision is a team that
//                   values transparency, local expertise, and personal attention
//                   at every step of your journey.
//                 </p>

//                 <Link
//                   to="/contact"
//                   className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
//                 >
//                   <span>Connect With Our Advisors</span>
//                   <ArrowUpRight size={17} className="text-[#F97316]" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ================= LEADERSHIP SPOTLIGHT (BALANCED 2-COLUMN) ================= */}
//         <section className="border-b border-stone-200/80 bg-white px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:pb-8 md:flex-row md:items-end">
//               <div>
//                 <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                   Leadership
//                 </span>
//                 <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Guided By{" "}
//                   <span className="italic text-[#EA580C]">Experience</span>
//                 </h2>
//               </div>

//               <p className="max-w-md text-sm leading-6 text-stone-600">
//                 Our leadership brings hands-on market insight and a commitment
//                 to ethical, stress-free real estate advisory.
//               </p>
//             </div>

//             <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
//               {leaders.map((leader) => (
//                 <article
//                   key={leader.id}
//                   className="group grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_14px_38px_rgba(28,25,23,0.05)] transition-all duration-300 hover:border-[#EA580C] sm:grid-cols-12 sm:rounded-3xl"
//                 >
//                   {/* PORTRAIT (5 COLS) */}
//                   <div className="relative min-h-[250px] bg-[#FFF7ED] sm:col-span-5 sm:min-h-[300px]">
//                     <img
//                       src={leader.image}
//                       alt={leader.name}
//                       className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
//                       loading="lazy"
//                     />
//                     <span className="absolute left-4 top-4 rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-bold tracking-[2px] text-[#FDBA74] backdrop-blur-xs">
//                       {leader.id}
//                     </span>
//                   </div>

//                   {/* DETAILS (7 COLS) */}
//                   <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-8">
//                     <div>
//                       <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-[#EA580C] ring-1 ring-orange-200">
//                         {leader.role}
//                       </span>

//                       <h3 className="mt-3 text-xl font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C] sm:text-2xl">
//                         {leader.name}
//                       </h3>

//                       <p className="mt-1 text-xs font-semibold text-stone-500">
//                         {leader.experience}
//                       </p>

//                       <p className="mt-3.5 text-sm leading-7 text-stone-600 sm:mt-4">
//                         {leader.bio}
//                       </p>
//                     </div>

//                     <div className="mt-5 border-t border-stone-200/80 pt-4 sm:mt-6">
//                       <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-stone-400">
//                         Core Focus
//                       </p>
//                       <p className="mt-0.5 text-xs font-semibold text-[#1C1917]">
//                         {leader.specialty}
//                       </p>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= ALL TEAM MEMBERS (FILTERABLE UNIQUE CARDS) ================= */}
//         <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
//           <div className="mx-auto max-w-6xl">
//             {/* HEADER + DEPARTMENT FILTER */}
//             <div className="flex flex-col items-center text-center">
//               <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
//                 Meet Our Team
//               </span>

//               <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                 Specialists Across Every{" "}
//                 <span className="italic text-[#EA580C]">Stage</span>
//               </h2>

//               <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-stone-600 md:text-base">
//                 Filter by department to meet the professionals handling
//                 shortlisting, site visits, and legal coordination.
//               </p>

//               {/* FILTER PILLS */}
//               <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-2.5">
//                 {departments.map((dept) => {
//                   const isActive = selectedDept === dept;
//                   return (
//                     <button
//                       key={dept}
//                       type="button"
//                       onClick={() => setSelectedDept(dept)}
//                       className={`rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] transition sm:px-4 sm:text-xs sm:tracking-[1.4px] ${
//                         isActive
//                           ? "bg-[#EA580C] text-white shadow-xs"
//                           : "border border-stone-300 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                       }`}
//                     >
//                       {dept}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* CENTERED ARCHITECTURAL TEAM CARDS GRID */}
//             <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
//               {filteredMembers.map((member) => (
//                 <article
//                   key={member.id}
//                   className="group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-gradient-to-b from-white via-white to-[#FFF7ED]/70 p-5 text-center shadow-[0_12px_30px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-[0_18px_40px_rgba(234,88,12,0.12)] sm:p-6"
//                 >
//                   {/* TOP ORANGE ACCENT BAR */}
//                   <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] opacity-80 transition-opacity group-hover:opacity-100" />

//                   <div className="flex w-full flex-col items-center">
//                     {/* TOP META ROW */}
//                     <div className="mb-4 flex w-full items-center justify-between gap-2">
//                       <span className="inline-flex items-center rounded-full bg-[#FFF7ED] px-3 py-0.5 text-[11px] font-bold tracking-[2px] text-[#EA580C] ring-1 ring-orange-200/80">
//                         {member.id}
//                       </span>
//                       <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-stone-400">
//                         {member.department}
//                       </span>
//                     </div>

//                     {/* CENTERED PORTRAIT WITH WARM FRAME */}
//                     <div className="relative h-48 w-44 overflow-hidden rounded-xl border-2 border-orange-100 bg-[#FFF7ED] p-1 transition duration-300 group-hover:border-[#F97316] sm:h-[210px] sm:w-[72%]">
//                       <img
//                         src={member.image}
//                         alt={member.name}
//                         className="h-full w-full rounded-lg object-cover object-top transition duration-500 group-hover:scale-105"
//                         loading="lazy"
//                       />
//                     </div>

//                     {/* CENTERED ACCENT LINE */}
//                     <div className="mx-auto mt-4 h-[2px] w-8 rounded-full bg-[#EA580C]/70 transition-all duration-300 group-hover:w-14 group-hover:bg-[#EA580C]" />

//                     {/* CENTERED NAME + ROLE + FOCUS */}
//                     <div className="mt-3">
//                       <h3 className="text-lg font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C]">
//                         {member.name}
//                       </h3>
//                       <p className="mt-1 text-sm font-medium text-stone-600">
//                         {member.role}
//                       </p>
//                       <p className="mt-2 inline-block rounded-full bg-stone-100 px-3 py-1 text-[11px] font-semibold text-stone-600">
//                         {member.focus}
//                       </p>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= HOW OUR TEAM WORKS (3 ALIGNED PILLARS) ================= */}
//         <section className="border-y border-stone-200/80 bg-[#FFF7ED] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="text-center">
//               <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                 Our Culture
//               </span>
//               <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl">
//                 What Defines{" "}
//                 <span className="italic text-[#EA580C]">Virsaa</span>
//               </h2>
//             </div>

//             <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
//               {cultureValues.map((item) => {
//                 const { Icon } = item;
//                 return (
//                   <div
//                     key={item.number}
//                     className="flex flex-col justify-between rounded-2xl border border-orange-200/80 bg-white p-5 shadow-2xs sm:p-7"
//                   >
//                     <div>
//                       <div className="flex items-center justify-between">
//                         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
//                           <Icon size={20} />
//                         </div>
//                         <span className="text-xs font-bold tracking-[2px] text-[#EA580C]">
//                           {item.number}
//                         </span>
//                       </div>

//                       <h3 className="mt-5 text-lg font-bold text-[#1C1917] sm:text-xl">
//                         {item.title}
//                       </h3>
//                       <p className="mt-2.5 text-sm leading-7 text-stone-600">
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ================= LAYERED BOTTOM CTA ================= */}
//         <section className="relative z-10 overflow-hidden bg-[#FAF8F4] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
//           <div className="mx-auto max-w-7xl">
//             <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-[#1C1917] px-5 py-10 text-white shadow-[0_24px_60px_rgba(28,25,23,0.16)] sm:rounded-3xl sm:px-10 md:py-16 lg:px-14">
//               <div
//                 className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-2xl"
//                 style={{
//                   background:
//                     "radial-gradient(circle, rgba(234, 88, 12, 0.28) 0%, rgba(28, 25, 23, 0) 70%)",
//                 }}
//               />
//               <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[36px] border-[#F97316]/10" />

//               <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
//                 <div className="lg:col-span-7">
//                   <span className="inline-flex items-center rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#FDBA74] sm:px-4 sm:text-xs sm:tracking-[2.5px]">
//                     Work With Our Advisors
//                   </span>

//                   <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl">
//                     Ready To Speak With A{" "}
//                     <span className="italic text-[#F97316]">Dedicated</span>{" "}
//                     Property Expert?
//                   </h2>

//                   <p className="mt-3.5 max-w-xl text-sm leading-7 text-stone-300 sm:mt-4 sm:text-base">
//                     Schedule a one-on-one call or office visit with our team to
//                     discuss residential plots, family homes, or commercial
//                     investments.
//                   </p>

//                   <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
//                     <Link
//                       to="/contact"
//                       className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-lg shadow-orange-950/50 transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto sm:px-7 sm:py-4"
//                     >
//                       <span>Schedule A Call</span>
//                       <ArrowUpRight size={17} />
//                     </Link>

//                     <Link
//                       to="/services"
//                       className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-stone-200 transition hover:border-[#F97316]/60 hover:text-white sm:w-auto sm:py-4"
//                     >
//                       <span>Explore Services</span>
//                     </Link>
//                   </div>
//                 </div>

//                 <div className="rounded-2xl border border-white/10 bg-[#292524]/90 p-5 backdrop-blur-xs sm:p-7 lg:col-span-5">
//                   <p className="text-xs font-bold uppercase tracking-[2px] text-[#F97316]">
//                     Direct Desk Support
//                   </p>

//                   <div className="mt-4 space-y-4 text-sm text-stone-200 sm:mt-5">
//                     <div className="flex items-center gap-3">
//                       <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/20 text-[#F97316]">
//                         <PhoneCall size={16} />
//                       </span>
//                       <div>
//                         <p className="text-xs text-stone-400">
//                           Call Advisory Desk
//                         </p>
//                         <p className="font-semibold text-white">
//                           +91 XXXXX XXXXX
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-3">
//                       <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/20 text-[#F97316]">
//                         <Mail size={16} />
//                       </span>
//                       <div>
//                         <p className="text-xs text-stone-400">Email Our Team</p>
//                         <p className="break-all font-semibold text-white sm:break-normal">
//                           info@virsaaproperties.com
//                         </p>
//                       </div>
//                     </div>
//                   </div>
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


import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteData } from "../context/SiteDataContext";
import {
  ArrowUpRight,
  Award,
  Handshake,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Mail,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=85";

const departments = ["All", "Leadership", "Sales & Advisory", "Legal & Ops"];

const EXCLUDED_NAMES = ["harpreet gill", "simranjit kaur"];

const defaultLeaders = [
  {
    id: "01",
    name: "Team Member 01",
    role: "Founder / CEO",
    department: "Leadership",
    experience: "10+ Years in Real Estate Advisory",
    specialty: "Residential & Commercial Strategy",
    bio: "Focused on building a transparent, client-first property advisory experience where every buyer and investor receives honest market clarity.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "02",
    name: "Team Member 02",
    role: "Founder / Managing Director",
    department: "Leadership",
    experience: "9+ Years in Property & Investments",
    specialty: "Land Parcels, Villas & Growth Corridors",
    bio: "Leads site evaluations, builder partnerships, and high-growth investment shortlists with a sharp eye on long-term location value.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  },
];

const coreTeam = [
  {
    id: "01",
    name: "Team Member 01",
    role: "Founder / CEO",
    department: "Leadership",
    experience: "10+ Years in Real Estate Advisory",
    focus: "Client Strategy & Vision",
    specialty: "Client Strategy & Vision",
    bio: "Focused on building a transparent, client-first property advisory experience where every buyer and investor receives honest market clarity.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "02",
    name: "Team Member 02",
    role: "Founder / Managing Director",
    department: "Leadership",
    experience: "9+ Years in Property & Investments",
    focus: "Investments & Partnerships",
    specialty: "Investments & Partnerships",
    bio: "Leads site evaluations, builder partnerships, and high-growth investment shortlists with a sharp eye on long-term location value.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "03",
    name: "Team Member 03",
    role: "Team Leader - Sales",
    department: "Sales & Advisory",
    experience: "7+ Years in Tricity Sales",
    focus: "Residential Plots & Homes",
    specialty: "Residential Plots & Homes",
    bio: "Guides homebuyers and families through sector comparisons, walkthroughs, and smooth booking milestones.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "04",
    name: "Team Member 04",
    role: "Senior Property Advisor",
    department: "Sales & Advisory",
    experience: "6+ Years in Mohali Corridors",
    focus: "Commercial & Retail Spaces",
    specialty: "Commercial & Retail Spaces",
    bio: "Helps buyers compare plotted options, apartments, and commercial spaces along key Mohali corridors.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "05",
    name: "Team Member 05",
    role: "RERA & Documentation Lead",
    department: "Legal & Ops",
    experience: "8+ Years in Property Documentation",
    focus: "Title & Compliance Checks",
    specialty: "Title & Compliance Checks",
    bio: "Coordinates documentation checkpoints, approvals, and agreement clarity prior to closure.",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "06",
    name: "Team Member 06",
    role: "Client Relations Coordinator",
    department: "Legal & Ops",
    experience: "6+ Years in Client Operations",
    focus: "Site Visits & Handover Care",
    specialty: "Site Visits & Handover Care",
    bio: "Manages visit scheduling, remote walkthroughs, and post-booking handover coordination.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

const cultureValues = [
  {
    number: "01",
    title: "Advisory Over Pressure",
    desc: "We listen first, shortlist honestly, and give you space to compare properties without rushed decisions.",
    Icon: Handshake,
  },
  {
    number: "02",
    title: "Local Ground Knowledge",
    desc: "Every advisor tracks neighbourhood growth, connectivity, and realistic pricing trends firsthand.",
    Icon: Award,
  },
  {
    number: "03",
    title: "Verified Process Care",
    desc: "From initial site visit to RERA and registry steps, our operations team keeps every milestone clear.",
    Icon: ShieldCheck,
  },
];

const normalizeDeptLabel = (dept = "") => {
  const clean = String(dept || "").trim().toUpperCase();
  if (clean === "SALES & ADVISORY") return "Sales & Advisory";
  if (clean === "LEGAL & OPS") return "Legal & Ops";
  if (clean === "LEADERSHIP" || clean === "") return "Leadership";
  return dept.trim();
};

const isExcludedMember = (member) => {
  if (!member) return true;
  const cleanName = String(member.name || "").trim().toLowerCase();
  return EXCLUDED_NAMES.includes(cleanName);
};

export default function Team() {
  const siteData = useSiteData();
  const storeTeam = siteData?.team;
  const settings = siteData?.settings;

  const [selectedDept, setSelectedDept] = useState("All");
  const [, setSyncTick] = useState(0);

  useEffect(() => {
    const handleSync = () => setSyncTick((prev) => prev + 1);
    window.addEventListener("storage", handleSync);
    window.addEventListener("virsaa-data-updated", handleSync);
    return () => {
      window.removeEventListener("storage", handleSync);
      window.removeEventListener("virsaa-data-updated", handleSync);
    };
  }, []);

  // All valid members from Dashboard + default 6 coreTeam members
  const combinedTeam = useMemo(() => {
    const incoming = Array.isArray(storeTeam)
      ? storeTeam.filter((m) => m && (m.name || m.role) && !isExcludedMember(m))
      : [];

    const normalizedIncoming = incoming.map((m, idx) => {
      const focusVal =
        m.coreFocus ||
        m.focus ||
        m.specialty ||
        m.corridor ||
        "Client Advisory & Support";

      return {
        id: String(m._id || m.id || `admin-${idx}`),
        name: m.name || `Team Member ${String(idx + 1).padStart(2, "0")}`,
        role: m.role || "Property Advisor",
        department: normalizeDeptLabel(m.department || m.corridor),
        experience: m.experience || "Real Estate Advisory Team",
        focus: focusVal,
        specialty: focusVal,
        bio:
          m.bio ||
          "Focused on building a transparent, client-first property advisory experience where every buyer and investor receives honest market clarity.",
        image:
          m.image ||
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      };
    });

    const seenNames = new Set();
    const merged = [];

    for (const item of [...normalizedIncoming, ...coreTeam]) {
      const nameKey = String(item.name || "").trim().toLowerCase();
      if (!nameKey || seenNames.has(nameKey)) continue;
      seenNames.add(nameKey);
      merged.push(item);
    }

    return merged.map((member, index) => ({
      ...member,
      badgeNum: String(index + 1).padStart(2, "0"),
    }));
  }, [storeTeam]);

  // Dynamic Leadership section: includes newly added leadership members from Dashboard (like Shivi)
  const activeLeaders = useMemo(() => {
    const incomingLeaders = Array.isArray(storeTeam)
      ? storeTeam.filter((m) => {
          if (!m || isExcludedMember(m)) return false;
          const dept = normalizeDeptLabel(m.department).toLowerCase();
          const roleText = String(m.role || "").toLowerCase();
          return (
            dept === "leadership" ||
            roleText.includes("ceo") ||
            roleText.includes("founder") ||
            roleText.includes("director")
          );
        })
      : [];

    if (incomingLeaders.length > 0) {
      return incomingLeaders.map((m, idx) => {
        const fallback = defaultLeaders[idx] || defaultLeaders[0];
        const focusVal =
          m.coreFocus ||
          m.specialty ||
          m.focus ||
          fallback.specialty ||
          "Client Advisory & Support";
        return {
          id: String(m._id || m.id || `leader-${idx}`),
          badgeNum: String(idx + 1).padStart(2, "0"),
          name: m.name || fallback.name,
          role: m.role || fallback.role,
          department: "Leadership",
          experience: m.experience || fallback.experience,
          specialty: focusVal,
          bio: m.bio || fallback.bio,
          image: m.image || fallback.image,
        };
      });
    }

    return defaultLeaders.map((l, idx) => ({
      ...l,
      badgeNum: String(idx + 1).padStart(2, "0"),
    }));
  }, [storeTeam]);

  const filteredMembers = useMemo(() => {
    if (selectedDept === "All") return combinedTeam;
    return combinedTeam.filter(
      (member) =>
        member.department.toLowerCase() === selectedDept.toLowerCase(),
    );
  }, [combinedTeam, selectedDept]);

  const phoneNumber = settings?.phone || "+91 XXXXX XXXXX";
  const emailAddress = settings?.email || "info@virsaaproperties.com";

  return (
    <>
      <Navbar />

      <main className="mt-[68px] overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
          <img
            src={HERO_IMG}
            alt="Virsaa Properties Team"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(28, 25, 23, 0.84) 0%, rgba(28, 25, 23, 0.56) 55%, rgba(234, 88, 12, 0.24) 100%)",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
              <Sparkles size={14} className="shrink-0 text-[#F97316]" />
              <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
                The People Behind Virsaa
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-end gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Dedicated Advisors,{" "}
                  <span className="italic text-[#F97316]">Trusted</span>{" "}
                  Guidance.
                </h1>
              </div>

              <div className="w-full rounded-2xl border border-white/15 bg-[#1C1917]/65 p-5 backdrop-blur-md sm:p-6 lg:col-span-5">
                <p className="text-sm leading-7 text-stone-200 sm:text-base sm:leading-8">
                  Behind every successful property decision is a team that
                  values transparency, local expertise, and personal attention
                  at every step of your journey.
                </p>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
                >
                  <span>Connect With Our Advisors</span>
                  <ArrowUpRight size={17} className="text-[#F97316]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= LEADERSHIP SPOTLIGHT ================= */}
        <section className="border-b border-stone-200/80 bg-white px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:pb-8 md:flex-row md:items-end">
              <div>
                <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                  Leadership
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Guided By{" "}
                  <span className="italic text-[#EA580C]">Experience</span>
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-stone-600">
                Our leadership brings hands-on market insight and a commitment
                to ethical, stress-free real estate advisory.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
              {activeLeaders.map((leader) => (
                <article
                  key={leader.id}
                  className="group grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_14px_38px_rgba(28,25,23,0.05)] transition-all duration-300 hover:border-[#EA580C] sm:grid-cols-12 sm:rounded-3xl"
                >
                  <div className="relative min-h-[250px] bg-[#FFF7ED] sm:col-span-5 sm:min-h-[300px]">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-bold tracking-[2px] text-[#FDBA74] backdrop-blur-xs">
                      {leader.badgeNum}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-8">
                    <div>
                      <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-[#EA580C] ring-1 ring-orange-200">
                        {leader.role}
                      </span>

                      <h3 className="mt-3 text-xl font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C] sm:text-2xl">
                        {leader.name}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-stone-500">
                        {leader.experience}
                      </p>

                      <p className="mt-3.5 text-sm leading-7 text-stone-600 sm:mt-4">
                        {leader.bio}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-stone-200/80 pt-4 sm:mt-6">
                      <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-stone-400">
                        Core Focus
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#1C1917]">
                        {leader.specialty}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ALL TEAM MEMBERS (FILTERABLE UNIQUE CARDS) ================= */}
        <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center text-center">
              <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
                Meet Our Team
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                Specialists Across Every{" "}
                <span className="italic text-[#EA580C]">Stage</span>
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-stone-600 md:text-base">
                Filter by department to meet the professionals handling
                shortlisting, site visits, and legal coordination.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-2.5">
                {departments.map((dept) => {
                  const isActive = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      className={`rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] transition sm:px-4 sm:text-xs sm:tracking-[1.4px] ${
                        isActive
                          ? "bg-[#EA580C] text-white shadow-xs"
                          : "border border-stone-300 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {filteredMembers.map((member) => (
                <article
                  key={member.id}
                  className="group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-gradient-to-b from-white via-white to-[#FFF7ED]/70 p-5 text-center shadow-[0_12px_30px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-[0_18px_40px_rgba(234,88,12,0.12)] sm:p-6"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] opacity-80 transition-opacity group-hover:opacity-100" />

                  <div className="flex w-full flex-col items-center">
                    <div className="mb-4 flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#FFF7ED] px-3 py-0.5 text-[11px] font-bold tracking-[2px] text-[#EA580C] ring-1 ring-orange-200/80">
                        {member.badgeNum}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-stone-400">
                        {member.department}
                      </span>
                    </div>

                    <div className="relative h-48 w-44 overflow-hidden rounded-xl border-2 border-orange-100 bg-[#FFF7ED] p-1 transition duration-300 group-hover:border-[#F97316] sm:h-[210px] sm:w-[72%]">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full rounded-lg object-cover object-top transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <div className="mx-auto mt-4 h-[2px] w-8 rounded-full bg-[#EA580C]/70 transition-all duration-300 group-hover:w-14 group-hover:bg-[#EA580C]" />

                    <div className="mt-3">
                      <h3 className="text-lg font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C]">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-stone-600">
                        {member.role}
                      </p>
                      <p className="mt-2 inline-block rounded-full bg-stone-100 px-3 py-1 text-[11px] font-semibold text-stone-600">
                        {member.focus}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= HOW OUR TEAM WORKS (3 ALIGNED PILLARS) ================= */}
        <section className="border-y border-stone-200/80 bg-[#FFF7ED] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Our Culture
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl">
                What Defines{" "}
                <span className="italic text-[#EA580C]">Virsaa</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
              {cultureValues.map((item) => {
                const { Icon } = item;
                return (
                  <div
                    key={item.number}
                    className="flex flex-col justify-between rounded-2xl border border-orange-200/80 bg-white p-5 shadow-2xs sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                          <Icon size={20} />
                        </div>
                        <span className="text-xs font-bold tracking-[2px] text-[#EA580C]">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[#1C1917] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-stone-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= LAYERED BOTTOM CTA ================= */}
        <section className="relative z-10 overflow-hidden bg-[#FAF8F4] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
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
                    Work With Our Advisors
                  </span>

                  <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl">
                    Ready To Speak With A{" "}
                    <span className="italic text-[#F97316]">Dedicated</span>{" "}
                    Property Expert?
                  </h2>

                  <p className="mt-3.5 max-w-xl text-sm leading-7 text-stone-300 sm:mt-4 sm:text-base">
                    Schedule a one-on-one call or office visit with our team to
                    discuss residential plots, family homes, or commercial
                    investments.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    <Link
                      to="/contact"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-lg shadow-orange-950/50 transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto sm:px-7 sm:py-4"
                    >
                      <span>Schedule A Call</span>
                      <ArrowUpRight size={17} />
                    </Link>

                    <Link
                      to="/services"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-stone-200 transition hover:border-[#F97316]/60 hover:text-white sm:w-auto sm:py-4"
                    >
                      <span>Explore Services</span>
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#292524]/90 p-5 backdrop-blur-xs sm:p-7 lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#F97316]">
                    Direct Desk Support
                  </p>

                  <div className="mt-4 space-y-4 text-sm text-stone-200 sm:mt-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/20 text-[#F97316]">
                        <PhoneCall size={16} />
                      </span>
                      <div>
                        <p className="text-xs text-stone-400">
                          Call Advisory Desk
                        </p>
                        <p className="font-semibold text-white">
                          {phoneNumber}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/20 text-[#F97316]">
                        <Mail size={16} />
                      </span>
                      <div>
                        <p className="text-xs text-stone-400">Email Our Team</p>
                        <p className="break-all font-semibold text-white sm:break-normal">
                          {emailAddress}
                        </p>
                      </div>
                    </div>
                  </div>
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
