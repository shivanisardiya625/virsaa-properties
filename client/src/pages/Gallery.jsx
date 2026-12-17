// import React, { useMemo, useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import { useSiteData } from "../context/SiteDataContext";
// import {
//   Camera,
//   Search,
//   MapPin,
//   ArrowUpRight,
//   ChevronLeft,
//   ChevronRight,
//   X,
//   Sparkles,
// } from "lucide-react";

// const BASE_GALLERY_CATEGORIES = [
//   "All",
//   "Villas & Kothis",
//   "Apartments",
//   "Interiors",
//   "Corridors & Skyline",
// ];

// const FALLBACK_RICH_GALLERY = [
//   {
//     id: "gal-1",
//     title: "Sunlit Courtyard Villa",
//     category: "Villas & Kothis",
//     location: "Sector 126, Mohali",
//     tag: "4 BHK Villa",
//     image:
//       "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Contemporary elevation with warm ambient lighting, open sit-outs, and generous driveway space.",
//   },
//   {
//     id: "gal-2",
//     title: "Architectural Living Lounge",
//     category: "Interiors",
//     location: "Sector 82, Mohali",
//     tag: "Interior Showcase",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Warm neutral palette, natural daylight flow, and balanced seating layout designed for everyday comfort.",
//   },
//   {
//     id: "gal-3",
//     title: "Modern Residential Tower",
//     category: "Apartments",
//     location: "Sector 99, Mohali",
//     tag: "3 BHK Residence",
//     image:
//       "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Clean balcony lines, landscaped surroundings, and practical family floor plans.",
//   },
//   {
//     id: "gal-4",
//     title: "Private Terrace & Dining Space",
//     category: "Interiors",
//     location: "Aerocity (PR-7), Mohali",
//     tag: "Indoor-Outdoor Flow",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Seamless transition from indoor dining to outdoor deck for relaxed family evenings.",
//   },
//   {
//     id: "gal-5",
//     title: "Dusk Residence & Garden View",
//     category: "Villas & Kothis",
//     location: "New Chandigarh",
//     tag: "Independent Home",
//     image:
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Calm evening facade with manicured lawn frontage and low-density neighborhood charm.",
//   },
//   {
//     id: "gal-6",
//     title: "Tricity Urban Skyline",
//     category: "Corridors & Skyline",
//     location: "Mohali – Chandigarh Belt",
//     tag: "Growth Corridor",
//     image:
//       "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Expanding residential and commercial avenues connected across the wider region.",
//   },
//   {
//     id: "gal-7",
//     title: "Minimalist Suite & Study",
//     category: "Interiors",
//     location: "Sector 66, Mohali",
//     tag: "Custom Finishes",
//     image:
//       "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Thoughtful lighting, clean textures, and quiet corners built for work and rest.",
//   },
//   {
//     id: "gal-8",
//     title: "Contemporary Facade & Deck",
//     category: "Apartments",
//     location: "Airport Road PR-7",
//     tag: "Prime Connectivity",
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
//     caption:
//       "Modern architectural styling pairing visual warmth with everyday convenience.",
//   },
// ];

// const inferCategoryFromItem = (item, idx) => {
//   if (item.category && String(item.category).trim()) {
//     return String(item.category).trim();
//   }
//   const corridor = String(item.corridor || "").trim().toLowerCase();
//   if (corridor === "aerocity") return "Villas & Kothis";
//   if (corridor === "sector 66") return "Interiors";
//   if (corridor === "it city") return "Corridors & Skyline";
//   return FALLBACK_RICH_GALLERY[idx % FALLBACK_RICH_GALLERY.length].category;
// };

// function Gallery() {
//   const { gallery: contextGallery, pages } = useSiteData();
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [lightboxIndex, setLightboxIndex] = useState(null);

//   const galleryItems = useMemo(() => {
//     const rawList = Array.isArray(contextGallery) ? contextGallery : [];

//     // When store has only the initial 2 seed items (gal-1, gal-2), use the full 8-item showcase
//     const isOnlyInitialDefaults =
//       rawList.length > 0 &&
//       rawList.length <= 2 &&
//       rawList.every((g) => ["gal-1", "gal-2"].includes(String(g.id || g._id)));

//     const sourceItems =
//       rawList.length === 0 || isOnlyInitialDefaults
//         ? FALLBACK_RICH_GALLERY
//         : rawList;

//     return sourceItems.map((item, idx) => {
//       const richMatch = FALLBACK_RICH_GALLERY.find(
//         (f) =>
//           f.title.toLowerCase() === String(item.title || "").trim().toLowerCase(),
//       );

//       const category = inferCategoryFromItem(item, idx);
//       const location =
//         item.location ||
//         (item.corridor ? `${item.corridor}, Mohali` : "") ||
//         richMatch?.location ||
//         "Mohali Corridor";

//       const tag =
//         item.tag ||
//         item.corridor ||
//         richMatch?.tag ||
//         category;

//       const caption =
//         item.caption ||
//         item.description ||
//         richMatch?.caption ||
//         `Curated visual highlight from ${location} showcased by Virsaa Properties.`;

//       return {
//         id: item._id || item.id || `gal-${idx + 1}`,
//         title: item.title || richMatch?.title || `Featured Space ${idx + 1}`,
//         category,
//         corridor: item.corridor || "",
//         location,
//         tag,
//         image:
//           item.image ||
//           richMatch?.image ||
//           FALLBACK_RICH_GALLERY[idx % FALLBACK_RICH_GALLERY.length].image,
//         caption,
//       };
//     });
//   }, [contextGallery]);

//   const galleryCategories = useMemo(() => {
//     const extraCats = galleryItems
//       .map((item) => item.category)
//       .filter((cat) => cat && !BASE_GALLERY_CATEGORIES.includes(cat));
//     return [...BASE_GALLERY_CATEGORIES, ...Array.from(new Set(extraCats))];
//   }, [galleryItems]);

//   const filteredItems = useMemo(() => {
//     return galleryItems.filter((item) => {
//       const matchesCat =
//         selectedCategory === "All" || item.category === selectedCategory;
//       const q = searchQuery.trim().toLowerCase();
//       const matchesQuery =
//         !q ||
//         item.title.toLowerCase().includes(q) ||
//         item.location.toLowerCase().includes(q) ||
//         item.tag.toLowerCase().includes(q) ||
//         item.category.toLowerCase().includes(q);
//       return matchesCat && matchesQuery;
//     });
//   }, [galleryItems, selectedCategory, searchQuery]);

//   const activeLightboxItem =
//     lightboxIndex !== null && filteredItems[lightboxIndex]
//       ? filteredItems[lightboxIndex]
//       : null;

//   const handlePrevPhoto = () => {
//     if (filteredItems.length === 0 || lightboxIndex === null) return;
//     setLightboxIndex((prev) =>
//       prev === 0 ? filteredItems.length - 1 : prev - 1,
//     );
//   };

//   const handleNextPhoto = () => {
//     if (filteredItems.length === 0 || lightboxIndex === null) return;
//     setLightboxIndex((prev) =>
//       prev === filteredItems.length - 1 ? 0 : prev + 1,
//     );
//   };

//   useEffect(() => {
//     if (lightboxIndex === null) return;
//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setLightboxIndex(null);
//       if (e.key === "ArrowLeft") handlePrevPhoto();
//       if (e.key === "ArrowRight") handleNextPhoto();
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   });

//   const heroSubtitle =
//     pages?.gallery?.subtitle ||
//     "Browse curated glimpses of residences, interiors, and growth corridors highlighted by Virsaa Properties.";

//   return (
//     <>
//       <Navbar />

//       <main className="overflow-x-clip bg-white text-[#1C1917]">
//         {/* HERO HEADER */}
//         <section className="relative overflow-hidden bg-[#1C1410] px-5 pb-16 pt-32 text-white md:px-10 md:pb-20 md:pt-36">
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#F97316]/20 blur-3xl"
//           />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="max-w-3xl">
//               <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#FDBA74] backdrop-blur-md">
//                 <Camera size={14} className="text-[#F97316]" />
//                 <span>{pages?.gallery?.badge || "Visual Showcase"}</span>
//               </span>

//               <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
//                 Property &amp; Living{" "}
//                 <span className="italic text-[#F97316]">Gallery</span>
//               </h1>

//               <p className="mt-4 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
//                 {heroSubtitle}
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* FILTER BAR + SEARCH */}
//         <section className="border-b border-stone-200/80 bg-[#FAF8F4] px-5 py-6 md:px-10">
//           <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 lg:flex-row lg:items-center">
//             <div className="flex flex-wrap gap-2">
//               {galleryCategories.map((category) => {
//                 const isActive = selectedCategory === category;
//                 return (
//                   <button
//                     key={category}
//                     type="button"
//                     onClick={() => {
//                       setSelectedCategory(category);
//                       setLightboxIndex(null);
//                     }}
//                     className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
//                       isActive
//                         ? "bg-[#EA580C] text-white shadow-sm"
//                         : "border border-stone-200 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                     }`}
//                   >
//                     {category}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="relative w-full lg:w-80">
//               <Search
//                 size={16}
//                 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
//               />
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => {
//                   setSearchQuery(e.target.value);
//                   setLightboxIndex(null);
//                 }}
//                 placeholder="Search by sector, home type, or tag..."
//                 className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C]"
//               />
//             </div>
//           </div>
//         </section>

//         {/* GALLERY GRID */}
//         <section className="px-5 py-16 md:px-10 md:py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-8 flex items-center justify-between text-xs font-semibold uppercase tracking-[1.8px] text-stone-500">
//               <span>
//                 Showing {filteredItems.length}{" "}
//                 {filteredItems.length === 1 ? "space" : "spaces"}
//               </span>
//               <span>Click any card to open full view</span>
//             </div>

//             {filteredItems.length === 0 ? (
//               <div className="rounded-3xl border border-dashed border-orange-300 bg-[#FAF8F4] p-12 text-center">
//                 <p className="text-base font-bold text-[#1C1917]">
//                   No matching gallery photos found.
//                 </p>
//                 <p className="mt-1 text-sm text-stone-600">
//                   Try clearing your search or switching to another category.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSelectedCategory("All");
//                     setSearchQuery("");
//                   }}
//                   className="mt-5 cursor-pointer rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C]"
//                 >
//                   Reset Filters
//                 </button>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
//                 {filteredItems.map((item, idx) => (
//                   <article
//                     key={item.id}
//                     onClick={() => setLightboxIndex(idx)}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         setLightboxIndex(idx);
//                       }
//                     }}
//                     className="group cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-white hover:shadow-xl"
//                   >
//                     <div className="relative h-64 w-full overflow-hidden">
//                       <img
//                         src={item.image}
//                         alt={item.title}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-transparent to-transparent" />
//                       <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-xs">
//                         {item.category}
//                       </span>
//                       <span className="absolute bottom-4 left-4 rounded-lg bg-[#1C1917]/85 px-3 py-1 text-xs font-semibold text-white">
//                         {item.tag}
//                       </span>
//                     </div>

//                     <div className="p-6">
//                       <h2 className="text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
//                         {item.title}
//                       </h2>
//                       <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-600">
//                         <MapPin size={14} className="shrink-0 text-[#EA580C]" />
//                         <span>{item.location}</span>
//                       </p>
//                       <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">
//                         {item.caption}
//                       </p>
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>

//         {/* BOTTOM CTA */}
//         <section className="border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-16 md:px-10">
//           <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-orange-200/80 bg-gradient-to-r from-[#FFF7ED] via-white to-[#FFEDD5]/70 p-8 shadow-sm sm:p-10 lg:flex-row lg:items-center">
//             <div>
//               <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#EA580C]">
//                 <Sparkles size={14} />
//                 <span>Personalised Walkthrough</span>
//               </span>
//               <h2 className="mt-2 font-serif text-2xl font-bold text-[#1C1917] sm:text-4xl">
//                 Liked A Space In The{" "}
//                 <span className="italic text-[#EA580C]">Gallery?</span>
//               </h2>
//               <p className="mt-2 text-sm leading-7 text-stone-600">
//                 Connect with our team to check availability, pricing, and
//                 convenient visit slots.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
//               >
//                 <span>Book a Visit</span>
//                 <ArrowUpRight size={16} />
//               </Link>
//               <Link
//                 to="/"
//                 className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-[#1C1917] transition hover:border-[#EA580C] hover:text-[#EA580C]"
//               >
//                 <span>Back to Home</span>
//               </Link>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* LIGHTBOX MODAL */}
//       {activeLightboxItem && (
//         <div
//           onClick={() => setLightboxIndex(null)}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl"
//           >
//             <div className="relative h-72 w-full bg-[#1C1410] sm:h-[440px]">
//               <img
//                 src={activeLightboxItem.image}
//                 alt={activeLightboxItem.title}
//                 className="h-full w-full object-cover"
//               />

//               <button
//                 type="button"
//                 aria-label="Close gallery preview"
//                 onClick={() => setLightboxIndex(null)}
//                 className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/95 p-2.5 text-[#1C1917] shadow hover:bg-white"
//               >
//                 <X size={18} />
//               </button>

//               {filteredItems.length > 1 && (
//                 <>
//                   <button
//                     type="button"
//                     aria-label="Previous image"
//                     onClick={handlePrevPhoto}
//                     className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
//                   >
//                     <ChevronLeft size={20} />
//                   </button>
//                   <button
//                     type="button"
//                     aria-label="Next image"
//                     onClick={handleNextPhoto}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
//                   >
//                     <ChevronRight size={20} />
//                   </button>
//                 </>
//               )}
//             </div>

//             <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
//               <div>
//                 <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
//                   {activeLightboxItem.category} • {activeLightboxItem.tag}
//                 </span>
//                 <h3 className="mt-1 text-2xl font-bold">
//                   {activeLightboxItem.title}
//                 </h3>
//                 <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-stone-500">
//                   <MapPin size={14} className="text-[#EA580C]" />
//                   <span>{activeLightboxItem.location}</span>
//                 </p>
//                 <p className="mt-2.5 max-w-2xl text-sm leading-6 text-stone-600">
//                   {activeLightboxItem.caption}
//                 </p>
//               </div>

//               <Link
//                 to="/contact"
//                 onClick={() => setLightboxIndex(null)}
//                 className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C2410C]"
//               >
//                 <span>Enquire Now</span>
//                 <ArrowUpRight size={15} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </>
//   );
// }

// export default Gallery;




import React, { useMemo, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteData } from "../context/SiteDataContext";
import {
  Camera,
  Search,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Maximize2,
  Home,
  Ruler,
  BadgeCheck,
} from "lucide-react";

const TARGET_CARD_COUNT = 15;

const BASE_GALLERY_CATEGORIES = [
  "All",
  "Villas & Kothis",
  "Apartments",
  "Interiors",
  "Corridors & Skyline",
];

const FALLBACK_RICH_GALLERY = [
  {
    id: "gal-1",
    title: "Sunlit Courtyard Villa",
    category: "Villas & Kothis",
    location: "Sector 126, Mohali",
    tag: "4 BHK Villa",
    area: "300 Sq. Yds.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Contemporary elevation with warm ambient lighting, open sit-outs, and generous driveway space designed for modern family living.",
  },
  {
    id: "gal-2",
    title: "Architectural Living Lounge",
    category: "Interiors",
    location: "Sector 82, Mohali",
    tag: "Interior Showcase",
    area: "2,450 Sq. Ft.",
    status: "Sample Flat",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Warm neutral palette, natural daylight flow, and balanced seating layout designed for everyday comfort and hosting.",
  },
  {
    id: "gal-3",
    title: "Modern Residential Tower",
    category: "Apartments",
    location: "Sector 99, Mohali",
    tag: "3 BHK Residence",
    area: "1,850 Sq. Ft.",
    status: "Under Construction",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Clean balcony lines, landscaped surroundings, and practical family floor plans with ample ventilation.",
  },
  {
    id: "gal-4",
    title: "Private Terrace & Dining Space",
    category: "Interiors",
    location: "Aerocity (PR-7), Mohali",
    tag: "Indoor-Outdoor Flow",
    area: "2,100 Sq. Ft.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Seamless transition from indoor dining to outdoor deck for relaxed family evenings and weekend gatherings.",
  },
  {
    id: "gal-5",
    title: "Dusk Residence & Garden View",
    category: "Villas & Kothis",
    location: "New Chandigarh",
    tag: "Independent Home",
    area: "400 Sq. Yds.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Calm evening facade with manicured lawn frontage and low-density neighborhood charm.",
  },
  {
    id: "gal-6",
    title: "Tricity Urban Skyline",
    category: "Corridors & Skyline",
    location: "Mohali – Chandigarh Belt",
    tag: "Growth Corridor",
    area: "PR-7 Belt",
    status: "Active Zone",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Expanding residential and commercial avenues connected across the wider Tricity region.",
  },
  {
    id: "gal-7",
    title: "Minimalist Suite & Study",
    category: "Interiors",
    location: "Sector 66, Mohali",
    tag: "Custom Finishes",
    area: "1,650 Sq. Ft.",
    status: "Sample Flat",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Thoughtful lighting, clean textures, and quiet corners built for focused work and rest.",
  },
  {
    id: "gal-8",
    title: "Contemporary Facade & Deck",
    category: "Apartments",
    location: "Airport Road PR-7",
    tag: "Prime Connectivity",
    area: "2,200 Sq. Ft.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Modern architectural styling pairing visual warmth with everyday convenience near Airport Road.",
  },
  {
    id: "gal-9",
    title: "Heritage Corner Kothi",
    category: "Villas & Kothis",
    location: "Sector 80, Mohali",
    tag: "5 BHK Kothi",
    area: "500 Sq. Yds.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Spacious corner plot residence featuring private lawn frontage, double-height lobby, and wide parking.",
  },
  {
    id: "gal-10",
    title: "Modular Kitchen & Breakfast Bar",
    category: "Interiors",
    location: "Sector 88, Mohali",
    tag: "Chef's Kitchen",
    area: "3 BHK Flat",
    status: "Sample Flat",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Sleek matte cabinetry, quartz countertop, and warm pendant lighting tailored for modern homes.",
  },
  {
    id: "gal-11",
    title: "Skyline Penthouse Balconies",
    category: "Apartments",
    location: "IT City, Mohali",
    tag: "4 BHK Penthouse",
    area: "3,400 Sq. Ft.",
    status: "New Launch",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Elevated city living with wrap-around terraces, floor-to-ceiling glazing, and clubhouse access.",
  },
  {
    id: "gal-12",
    title: "Aerocity Boulevard View",
    category: "Corridors & Skyline",
    location: "Aerocity Block G, Mohali",
    tag: "Airport Corridor",
    area: "200 Ft. Road",
    status: "Active Zone",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
    caption:
      "High-growth boulevard offering direct connectivity to Chandigarh International Airport and IT hubs.",
  },
  {
    id: "gal-13",
    title: "Serene Poolside Villa",
    category: "Villas & Kothis",
    location: "Eco City Phase 2, New Chandigarh",
    tag: "4 BHK Pool Villa",
    area: "350 Sq. Yds.",
    status: "Ready to Move",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Private courtyard with sunlit deck, open-plan living areas, and peaceful green surroundings.",
  },
  {
    id: "gal-14",
    title: "Executive Bedroom Suite",
    category: "Interiors",
    location: "Sector 91, Mohali",
    tag: "Master Suite",
    area: "2,600 Sq. Ft.",
    status: "Sample Flat",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Soft warm lighting, tailored headboard wall, and walk-in wardrobe space designed for calm evenings.",
  },
  {
    id: "gal-15",
    title: "IT City Express Avenue",
    category: "Corridors & Skyline",
    location: "IT City Sector 82A, Mohali",
    tag: "Commercial & Infra",
    area: "Wide Expressway",
    status: "Active Zone",
    price: "On Request",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Modern infrastructure belt linking residential sectors with business hubs and arterial roads.",
  },
];

const inferCategoryFromItem = (item, idx) => {
  if (item.category && String(item.category).trim()) {
    return String(item.category).trim();
  }
  const corridor = String(item.corridor || "").trim().toLowerCase();
  if (corridor === "aerocity") return "Villas & Kothis";
  if (corridor === "sector 66") return "Interiors";
  if (corridor === "it city") return "Corridors & Skyline";
  return FALLBACK_RICH_GALLERY[idx % FALLBACK_RICH_GALLERY.length].category;
};

function Gallery() {
  const { gallery: contextGallery, pages } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryItems = useMemo(() => {
    const rawList = Array.isArray(contextGallery) ? contextGallery : [];

    // Merge context items with fallback items so we always have 15 cards
    const mergedSource = [...rawList];
    if (mergedSource.length < TARGET_CARD_COUNT) {
      for (const fallback of FALLBACK_RICH_GALLERY) {
        if (mergedSource.length >= TARGET_CARD_COUNT) break;
        const alreadyExists = mergedSource.some(
          (existing) =>
            String(existing.id || existing._id) === fallback.id ||
            String(existing.title || "").trim().toLowerCase() ===
              fallback.title.toLowerCase()
        );
        if (!alreadyExists) {
          mergedSource.push(fallback);
        }
      }
    }

    return mergedSource.slice(0, TARGET_CARD_COUNT).map((item, idx) => {
      const richMatch =
        FALLBACK_RICH_GALLERY.find(
          (f) =>
            f.title.toLowerCase() === String(item.title || "").trim().toLowerCase()
        ) || FALLBACK_RICH_GALLERY[idx % FALLBACK_RICH_GALLERY.length];

      const category = inferCategoryFromItem(item, idx);
      const location =
        item.location ||
        (item.corridor ? `${item.corridor}, Mohali` : "") ||
        richMatch?.location ||
        "Mohali Corridor";

      const tag = item.tag || item.corridor || richMatch?.tag || category;
      const caption =
        item.caption ||
        item.description ||
        richMatch?.caption ||
        `Curated visual highlight from ${location} showcased by Virsaa Properties.`;

      return {
        id: item._id || item.id || `gal-${idx + 1}`,
        title: item.title || richMatch?.title || `Featured Space ${idx + 1}`,
        category,
        corridor: item.corridor || "",
        location,
        tag,
        area: item.area || richMatch?.area || "On Request",
        status: item.status || richMatch?.status || "Available",
        price: item.price || richMatch?.price || "On Request",
        image: item.image || richMatch?.image,
        caption,
      };
    });
  }, [contextGallery]);

  const galleryCategories = useMemo(() => {
    const extraCats = galleryItems
      .map((item) => item.category)
      .filter((cat) => cat && !BASE_GALLERY_CATEGORIES.includes(cat));
    return [...BASE_GALLERY_CATEGORIES, ...Array.from(new Set(extraCats))];
  }, [galleryItems]);

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [galleryItems, selectedCategory, searchQuery]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handlePrevPhoto = useCallback(() => {
    if (filteredItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  }, [filteredItems.length]);

  const handleNextPhoto = useCallback(() => {
    if (filteredItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, handlePrevPhoto, handleNextPhoto]);

  const heroSubtitle =
    pages?.gallery?.subtitle ||
    "Browse curated glimpses of residences, interiors, and growth corridors highlighted by Virsaa Properties.";

  return (
    <>
      <Navbar />

      <main className="overflow-x-clip bg-white text-[#1C1917]">
        {/* HERO HEADER */}
        <section className="relative overflow-hidden bg-[#1C1410] px-5 pb-16 pt-32 text-white md:px-10 md:pb-20 md:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#F97316]/20 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#FDBA74] backdrop-blur-md">
                <Camera size={14} className="text-[#F97316]" />
                <span>{pages?.gallery?.badge || "Visual Showcase"}</span>
              </span>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
                Property &amp; Living{" "}
                <span className="italic text-[#F97316]">Gallery</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
                {heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* FILTER BAR + SEARCH */}
        <section className="border-b border-stone-200/80 bg-[#FAF8F4] px-5 py-6 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {galleryCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                      isActive
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "border border-stone-200 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setLightboxIndex(null);
                }}
                placeholder="Search by sector, home type, or tag..."
                className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C]"
              />
            </div>
          </div>
        </section>

        {/* EQUAL-SIZE GALLERY GRID (15 CARDS) */}
        <section className="px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">

            {filteredItems.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-orange-300 bg-[#FAF8F4] p-12 text-center">
                <p className="text-base font-bold text-[#1C1917]">
                  No matching gallery photos found.
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Try clearing your search or switching to another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-5 cursor-pointer rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item, idx) => (
                  <figure
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className="group relative h-72 w-full cursor-pointer overflow-hidden rounded-2xl bg-stone-100 shadow-sm transition duration-300 hover:shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="eager"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Subtle Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#EA580C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                          {item.category}
                        </span>
                        <span className="rounded-full bg-white/90 p-2 text-[#1C1917] shadow-sm">
                          <Maximize2 size={14} />
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-white">
                          {item.title}
                        </h2>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/85">
                          <MapPin size={13} className="text-[#F97316]" />
                          <span>{item.location}</span>
                        </p>
                      </div>
                    </div>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-16 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-orange-200/80 bg-gradient-to-r from-[#FFF7ED] via-white to-[#FFEDD5]/70 p-8 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#EA580C]">
                <Sparkles size={14} />
                <span>Personalised Walkthrough</span>
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#1C1917] sm:text-4xl">
                Liked A Space In The{" "}
                <span className="italic text-[#EA580C]">Gallery?</span>
              </h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Connect with our team to check availability, pricing, and
                convenient visit slots.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
              >
                <span>Book a Visit</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-[#1C1917] transition hover:border-[#EA580C] hover:text-[#EA580C]"
              >
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FULL PROPERTY DETAILS LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close gallery preview"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-20 cursor-pointer rounded-full bg-white/95 p-2 text-[#1C1917] shadow-md transition hover:bg-orange-50 hover:text-[#EA580C]"
            >
              <X size={20} />
            </button>

            {/* Left: Large Image + Prev/Next */}
            <div className="relative h-72 w-full bg-[#1C1410] sm:h-96 md:col-span-7 md:h-[520px]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="h-full w-full object-cover"
              />

              {/* Image Counter */}
              <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous property"
                    onClick={handlePrevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow-lg transition hover:bg-white hover:text-[#EA580C]"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next property"
                    onClick={handleNextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow-lg transition hover:bg-white hover:text-[#EA580C]"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {/* Right: Property Details */}
            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-7">
              <div>
                <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                  {activeLightboxItem.category}
                </span>

                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#1C1917]">
                  {activeLightboxItem.title}
                </h3>

                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-stone-600">
                  <MapPin size={15} className="shrink-0 text-[#EA580C]" />
                  <span>{activeLightboxItem.location}</span>
                </p>

                {/* Key Info Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF8F4] p-4">
                  <div>
                    <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                      <Home size={12} className="text-[#EA580C]" />
                      <span>Type</span>
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1C1917]">
                      {activeLightboxItem.tag}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                      <Ruler size={12} className="text-[#EA580C]" />
                      <span>Area</span>
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1C1917]">
                      {activeLightboxItem.area}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                      <BadgeCheck size={12} className="text-[#EA580C]" />
                      <span>Status</span>
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1C1917]">
                      {activeLightboxItem.status}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                      Price
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#EA580C]">
                      {activeLightboxItem.price}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-stone-600">
                  {activeLightboxItem.caption}
                </p>
              </div>

              {/* Actions + Bottom Prev/Next Navigation */}
              <div className="mt-6 space-y-3 border-t border-stone-200/80 pt-5">
                <Link
                  to="/contact"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:from-[#C2410C] hover:to-[#EA580C]"
                >
                  <span>Enquire About This Property</span>
                  <ArrowUpRight size={15} />
                </Link>

                {filteredItems.length > 1 && (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-stone-200 py-2 text-xs font-semibold text-stone-700 transition hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <ChevronLeft size={14} />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-stone-200 py-2 text-xs font-semibold text-stone-700 transition hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <span>Next</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Gallery;
