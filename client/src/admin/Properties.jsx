// import React, { useMemo, useState } from "react";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import { useSiteData } from "../context/SiteDataContext";
// import {
//   Search,
//   MapPin,
//   ArrowRight,
//   ArrowUpRight,
//   Building2,
//   Compass,
//   CheckCircle2,
//   Calendar,
//   Sparkles,
//   X,
// } from "lucide-react";

// const HERO_IMG =
//   "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85";

// const CATEGORIES = [
//   "All",
//   "Luxury Villa",
//   "Independent Kothi",
//   "Modern Apartment",
//   "Residential Plot",
// ];

// function Properties() {
//   const { properties, siteContent, addEnquiry } = useSiteData();
//   const pageCopy = siteContent.propertiesPage || {};

//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCorridor, setSelectedCorridor] = useState("All");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [activeProperty, setActiveProperty] = useState(null);
//   const [enquiryForm, setEnquiryForm] = useState({
//     name: "",
//     phone: "",
//     note: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const corridors = useMemo(() => {
//     const dynamicList = Array.from(
//       new Set(properties.map((p) => p.corridor).filter(Boolean)),
//     );
//     return ["All", ...dynamicList];
//   }, [properties]);

//   const filteredProperties = useMemo(() => {
//     return properties.filter((item) => {
//       const corridorOk =
//         selectedCorridor === "All" || item.corridor === selectedCorridor;
//       const categoryOk =
//         selectedCategory === "All" ||
//         (item.category || "").toLowerCase() === selectedCategory.toLowerCase();
//       const q = searchTerm.trim().toLowerCase();
//       const searchOk =
//         !q ||
//         (item.title || "").toLowerCase().includes(q) ||
//         (item.location || "").toLowerCase().includes(q) ||
//         (item.category || "").toLowerCase().includes(q);
//       return corridorOk && categoryOk && searchOk;
//     });
//   }, [properties, searchTerm, selectedCorridor, selectedCategory]);

//   const handleEnquirySubmit = (e) => {
//     e.preventDefault();
//     addEnquiry({
//       name: enquiryForm.name,
//       project: `${enquiryForm.note || "Properties Page Visit"} (${enquiryForm.phone})`,
//     });
//     setSubmitted(true);
//   };

//   return (
//     <>
//       <Navbar />

//       <main className="min-h-screen overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] selection:bg-[#EA580C] selection:text-white">
//         <section className="relative overflow-hidden bg-[#1C1410] pb-16 pt-32 text-white md:pb-20 md:pt-36">
//           <img
//             src={HERO_IMG}
//             alt="Curated homes and plots by Virsaa Properties"
//             className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
//           />
//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 "linear-gradient(105deg, rgba(22,14,10,0.92) 0%, rgba(22,14,10,0.75) 55%, rgba(22,14,10,0.45) 100%)",
//             }}
//           />

//           <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//             <div className="max-w-3xl">
//               <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#FDBA74] backdrop-blur-md">
//                 <Sparkles size={13} className="text-[#F97316]" />
//                 <span>{pageCopy.badge || "Curated Portfolio"}</span>
//               </span>

//               <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
//                 {pageCopy.headingPrefix || "Explore"}{" "}
//                 <span className="italic text-[#F97316]">
//                   {pageCopy.headingHighlight || "Properties"}
//                 </span>{" "}
//                 {pageCopy.headingSuffix || "Across Mohali"}
//               </h1>

//               <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
//                 {pageCopy.subtitle}
//               </p>
//             </div>

//             <div className="mt-8 rounded-3xl border border-orange-200/80 bg-white p-4 text-[#1C1917] shadow-xl sm:p-5">
//               <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
//                 <div className="flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 transition focus-within:border-[#EA580C] focus-within:bg-white lg:col-span-5">
//                   <Search size={17} className="shrink-0 text-stone-400" />
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search by property name, sector, or type..."
//                     className="w-full bg-transparent text-sm font-medium text-[#1C1917] outline-none placeholder:text-stone-400"
//                   />
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
//                   {corridors.map((corridor) => {
//                     const active = selectedCorridor === corridor;
//                     return (
//                       <button
//                         key={corridor}
//                         type="button"
//                         onClick={() => setSelectedCorridor(corridor)}
//                         className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
//                           active
//                             ? "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm"
//                             : "border border-stone-200 bg-[#FAF8F4] text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                         }`}
//                       >
//                         {corridor === "All" ? "All Corridors" : corridor}
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
//                 <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
//                   <Compass size={13} className="text-[#EA580C]" />
//                   <span>Type:</span>
//                 </span>
//                 {CATEGORIES.map((cat) => {
//                   const active = selectedCategory === cat;
//                   return (
//                     <button
//                       key={cat}
//                       type="button"
//                       onClick={() => setSelectedCategory(cat)}
//                       className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
//                         active
//                           ? "bg-[#1C1917] text-white"
//                           : "bg-[#FFF7ED] text-[#1C1917] ring-1 ring-orange-200/80 hover:bg-[#EA580C] hover:text-white"
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 md:py-20">
//           <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
//             <h2 className="font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
//               Available <span className="italic text-[#EA580C]">Listings</span>{" "}
//               <span className="font-sans text-lg font-semibold text-stone-500">
//                 ({filteredProperties.length})
//               </span>
//             </h2>
//           </div>

//           {filteredProperties.length === 0 ? (
//             <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-2xs">
//               <Building2 size={32} className="mx-auto text-[#EA580C]" />
//               <h3 className="mt-3 font-serif text-xl font-bold text-[#1C1917]">
//                 No matching properties found
//               </h3>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
//               {filteredProperties.map((prop) => {
//                 const key = prop._id || prop.id;
//                 return (
//                   <article
//                     key={key}
//                     className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl"
//                   >
//                     <div className="relative h-56 w-full overflow-hidden">
//                       <img
//                         src={prop.image}
//                         alt={prop.title}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                       />
//                       <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-2xs">
//                         {prop.category || "Property"}
//                       </span>
//                       <span className="absolute right-4 top-4 rounded-full bg-[#1C1917]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
//                         {prop.type || "For Sale"}
//                       </span>
//                       <span className="absolute bottom-4 right-4 rounded-xl bg-[#EA580C] px-3.5 py-1.5 text-sm font-bold text-white shadow-md">
//                         {prop.price}
//                       </span>
//                     </div>

//                     <div className="flex flex-1 flex-col justify-between p-6">
//                       <div>
//                         <h3 className="font-serif text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
//                           {prop.title}
//                         </h3>
//                         <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-600">
//                           <MapPin
//                             size={14}
//                             className="shrink-0 text-[#EA580C]"
//                           />
//                           <span>{prop.location}</span>
//                         </p>
//                         {prop.specs && (
//                           <p className="mt-2 text-xs font-bold text-stone-500">
//                             {prop.specs}
//                           </p>
//                         )}
//                         <p className="mt-3 text-sm leading-6 text-stone-600">
//                           {prop.description}
//                         </p>
//                       </div>

//                       <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
//                         <button
//                           type="button"
//                           onClick={() => setActiveProperty(prop)}
//                           className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1C1917] transition hover:text-[#EA580C]"
//                         >
//                           <span>Details</span>
//                           <ArrowUpRight size={15} />
//                         </button>

//                         <a
//                           href="#visit-request"
//                           onClick={() =>
//                             setEnquiryForm((prev) => ({
//                               ...prev,
//                               note: `Interested in ${prop.title} (${prop.location})`,
//                             }))
//                           }
//                           className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF7ED] px-4 py-2 text-xs font-bold text-[#EA580C] ring-1 ring-orange-200 transition hover:bg-[#EA580C] hover:text-white"
//                         >
//                           <span>Book Visit</span>
//                           <ArrowRight size={14} />
//                         </a>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </section>

//         <section
//           id="visit-request"
//           className="border-t border-stone-200/80 bg-white px-5 py-16 sm:px-8 lg:px-10 md:py-20"
//         >
//           <div className="mx-auto max-w-7xl rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#FFF7ED] via-[#FAF8F4] to-white p-7 shadow-sm sm:p-12">
//             <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
//               <div className="lg:col-span-6">
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                   <Calendar size={14} />
//                   <span>Guided Walkthrough</span>
//                 </span>
//                 <h2 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
//                   Want More Options Or A{" "}
//                   <span className="italic text-[#EA580C]">Site Visit?</span>
//                 </h2>
//                 <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
//                   Submit your request—it appears directly in Admin Enquiries.
//                 </p>
//               </div>

//               <div className="lg:col-span-6">
//                 {submitted ? (
//                   <div className="rounded-2xl border border-orange-200 bg-white p-7 text-center shadow-md">
//                     <CheckCircle2
//                       size={32}
//                       className="mx-auto text-[#EA580C]"
//                     />
//                     <h3 className="mt-3 font-serif text-xl font-bold text-[#1C1917]">
//                       Visit Request Sent
//                     </h3>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSubmitted(false);
//                         setEnquiryForm({ name: "", phone: "", note: "" });
//                       }}
//                       className="mt-5 cursor-pointer rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white"
//                     >
//                       Send Another Request
//                     </button>
//                   </div>
//                 ) : (
//                   <form
//                     onSubmit={handleEnquirySubmit}
//                     className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-md sm:p-7"
//                   >
//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                       <input
//                         type="text"
//                         required
//                         value={enquiryForm.name}
//                         onChange={(e) =>
//                           setEnquiryForm({ ...enquiryForm, name: e.target.value })
//                         }
//                         placeholder="Your Full Name"
//                         className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm outline-none focus:border-[#EA580C] focus:bg-white"
//                       />
//                       <input
//                         type="tel"
//                         required
//                         value={enquiryForm.phone}
//                         onChange={(e) =>
//                           setEnquiryForm({
//                             ...enquiryForm,
//                             phone: e.target.value,
//                           })
//                         }
//                         placeholder="Phone Number"
//                         className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm outline-none focus:border-[#EA580C] focus:bg-white"
//                       />
//                     </div>
//                     <input
//                       type="text"
//                       value={enquiryForm.note}
//                       onChange={(e) =>
//                         setEnquiryForm({ ...enquiryForm, note: e.target.value })
//                       }
//                       placeholder="Preferred corridor, BHK / plot size, or visit day"
//                       className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm outline-none focus:border-[#EA580C] focus:bg-white"
//                     />
//                     <button
//                       type="submit"
//                       className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-md"
//                     >
//                       <span>Request Site Visit</span>
//                       <ArrowRight size={17} />
//                     </button>
//                   </form>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       {activeProperty && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
//           <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-stone-200 bg-white text-[#1C1917] shadow-2xl">
//             <div className="relative h-56 w-full">
//               <img
//                 src={activeProperty.image}
//                 alt={activeProperty.title}
//                 className="h-full w-full object-cover"
//               />
//               <button
//                 type="button"
//                 aria-label="Close modal"
//                 onClick={() => setActiveProperty(null)}
//                 className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/95 p-2 text-[#1C1917] shadow"
//               >
//                 <X size={18} />
//               </button>
//               <span className="absolute bottom-4 left-4 rounded-full bg-[#EA580C] px-4 py-1 text-sm font-bold text-white">
//                 {activeProperty.price}
//               </span>
//             </div>
//             <div className="p-6">
//               <h3 className="font-serif text-2xl font-bold text-[#1C1917]">
//                 {activeProperty.title}
//               </h3>
//               <p className="mt-1 text-sm text-stone-600">
//                 {activeProperty.location}
//               </p>
//               <p className="mt-3 text-sm leading-6 text-stone-600">
//                 {activeProperty.description}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </>
//   );
// }

// export default Properties;
