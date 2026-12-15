// import React, { useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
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

// const GALLERY_CATEGORIES = [
//   "All",
//   "Villas & Kothis",
//   "Apartments",
//   "Interiors",
//   "Corridors & Skyline",
// ];

// const GALLERY_ITEMS = [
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

// function Gallery() {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [lightboxIndex, setLightboxIndex] = useState(null);

//   const filteredItems = useMemo(() => {
//     return GALLERY_ITEMS.filter((item) => {
//       const matchesCat =
//         selectedCategory === "All" || item.category === selectedCategory;
//       const q = searchQuery.trim().toLowerCase();
//       const matchesQuery =
//         !q ||
//         item.title.toLowerCase().includes(q) ||
//         item.location.toLowerCase().includes(q) ||
//         item.tag.toLowerCase().includes(q);
//       return matchesCat && matchesQuery;
//     });
//   }, [selectedCategory, searchQuery]);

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
//                 <span>Visual Showcase</span>
//               </span>

//               <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
//                 Property &amp; Living{" "}
//                 <span className="italic text-[#F97316]">Gallery</span>
//               </h1>

//               <p className="mt-4 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
//                 Browse curated glimpses of residences, interiors, and growth
//                 corridors highlighted by Virsaa Properties.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* FILTER BAR + SEARCH */}
//         <section className="border-b border-stone-200/80 bg-[#FAF8F4] px-5 py-6 md:px-10">
//           <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 lg:flex-row lg:items-center">
//             <div className="flex flex-wrap gap-2">
//               {GALLERY_CATEGORIES.map((category) => {
//                 const isActive = selectedCategory === category;
//                 return (
//                   <button
//                     key={category}
//                     type="button"
//                     onClick={() => {
//                       setSelectedCategory(category);
//                       setLightboxIndex(null);
//                     }}
//                     className={`rounded-full px-4 py-2 text-xs font-bold transition ${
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
//                   className="mt-5 rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C]"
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
//                 className="absolute right-4 top-4 rounded-full bg-white/95 p-2.5 text-[#1C1917] shadow hover:bg-white"
//               >
//                 <X size={18} />
//               </button>

//               {filteredItems.length > 1 && (
//                 <>
//                   <button
//                     type="button"
//                     aria-label="Previous image"
//                     onClick={handlePrevPhoto}
//                     className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
//                   >
//                     <ChevronLeft size={20} />
//                   </button>
//                   <button
//                     type="button"
//                     aria-label="Next image"
//                     onClick={handleNextPhoto}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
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
















import React, { useMemo, useState, useEffect } from "react";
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
} from "lucide-react";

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
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Contemporary elevation with warm ambient lighting, open sit-outs, and generous driveway space.",
  },
  {
    id: "gal-2",
    title: "Architectural Living Lounge",
    category: "Interiors",
    location: "Sector 82, Mohali",
    tag: "Interior Showcase",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Warm neutral palette, natural daylight flow, and balanced seating layout designed for everyday comfort.",
  },
  {
    id: "gal-3",
    title: "Modern Residential Tower",
    category: "Apartments",
    location: "Sector 99, Mohali",
    tag: "3 BHK Residence",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Clean balcony lines, landscaped surroundings, and practical family floor plans.",
  },
  {
    id: "gal-4",
    title: "Private Terrace & Dining Space",
    category: "Interiors",
    location: "Aerocity (PR-7), Mohali",
    tag: "Indoor-Outdoor Flow",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Seamless transition from indoor dining to outdoor deck for relaxed family evenings.",
  },
  {
    id: "gal-5",
    title: "Dusk Residence & Garden View",
    category: "Villas & Kothis",
    location: "New Chandigarh",
    tag: "Independent Home",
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
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Expanding residential and commercial avenues connected across the wider region.",
  },
  {
    id: "gal-7",
    title: "Minimalist Suite & Study",
    category: "Interiors",
    location: "Sector 66, Mohali",
    tag: "Custom Finishes",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Thoughtful lighting, clean textures, and quiet corners built for work and rest.",
  },
  {
    id: "gal-8",
    title: "Contemporary Facade & Deck",
    category: "Apartments",
    location: "Airport Road PR-7",
    tag: "Prime Connectivity",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    caption:
      "Modern architectural styling pairing visual warmth with everyday convenience.",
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

    // When store has only the initial 2 seed items (gal-1, gal-2), use the full 8-item showcase
    const isOnlyInitialDefaults =
      rawList.length > 0 &&
      rawList.length <= 2 &&
      rawList.every((g) => ["gal-1", "gal-2"].includes(String(g.id || g._id)));

    const sourceItems =
      rawList.length === 0 || isOnlyInitialDefaults
        ? FALLBACK_RICH_GALLERY
        : rawList;

    return sourceItems.map((item, idx) => {
      const richMatch = FALLBACK_RICH_GALLERY.find(
        (f) =>
          f.title.toLowerCase() === String(item.title || "").trim().toLowerCase(),
      );

      const category = inferCategoryFromItem(item, idx);
      const location =
        item.location ||
        (item.corridor ? `${item.corridor}, Mohali` : "") ||
        richMatch?.location ||
        "Mohali Corridor";

      const tag =
        item.tag ||
        item.corridor ||
        richMatch?.tag ||
        category;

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
        image:
          item.image ||
          richMatch?.image ||
          FALLBACK_RICH_GALLERY[idx % FALLBACK_RICH_GALLERY.length].image,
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

  const handlePrevPhoto = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1,
    );
  };

  const handleNextPhoto = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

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

        {/* GALLERY GRID */}
        <section className="px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center justify-between text-xs font-semibold uppercase tracking-[1.8px] text-stone-500">
              <span>
                Showing {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "space" : "spaces"}
              </span>
              <span>Click any card to open full view</span>
            </div>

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
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item, idx) => (
                  <article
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
                    className="group cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-white hover:shadow-xl"
                  >
                    <div className="relative h-64 w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-xs">
                        {item.category}
                      </span>
                      <span className="absolute bottom-4 left-4 rounded-lg bg-[#1C1917]/85 px-3 py-1 text-xs font-semibold text-white">
                        {item.tag}
                      </span>
                    </div>

                    <div className="p-6">
                      <h2 className="text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-600">
                        <MapPin size={14} className="shrink-0 text-[#EA580C]" />
                        <span>{item.location}</span>
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">
                        {item.caption}
                      </p>
                    </div>
                  </article>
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

      {/* LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl"
          >
            <div className="relative h-72 w-full bg-[#1C1410] sm:h-[440px]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 cursor-pointer rounded-full bg-white/95 p-2.5 text-[#1C1917] shadow hover:bg-white"
              >
                <X size={18} />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={handlePrevPhoto}
                    className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={handleNextPhoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/90 p-2.5 text-[#1C1917] shadow hover:bg-white"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  {activeLightboxItem.category} • {activeLightboxItem.tag}
                </span>
                <h3 className="mt-1 text-2xl font-bold">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                  <MapPin size={14} className="text-[#EA580C]" />
                  <span>{activeLightboxItem.location}</span>
                </p>
                <p className="mt-2.5 max-w-2xl text-sm leading-6 text-stone-600">
                  {activeLightboxItem.caption}
                </p>
              </div>

              <Link
                to="/contact"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C2410C]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Gallery;
