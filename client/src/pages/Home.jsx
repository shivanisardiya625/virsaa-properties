// import React, { useEffect, useRef, useState, useMemo } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   ChevronDown,
//   Star,
//   Quote,
//   ArrowUpRight,
//   Sparkles,
//   Building2,
//   ShieldCheck,
//   Phone,
//   MapPin,
//   CheckCircle2,
//   Compass,
//   Calendar,
//   HelpCircle,
//   Globe,
//   Video,
//   Clock,
//   Award,
//   Layers,
//   X,
// } from "lucide-react";
// import Footer from "../components/Footer";
// import { useSiteData } from "../context/SiteDataContext";

// const HERO_BG_IMAGE =
//   "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=90";

// const SHOWCASE_VIDEO_SRC =
//   "https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-at-dusk-42860-large.mp4";

// const SHOWCASE_VIDEO_POSTER =
//   "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85";

// const SECOND_TESTIMONIAL_BG =
//   "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85";

// const INITIAL_FEATURED_PROPERTIES = [
//   {
//     id: "prop-1",
//     title: "The Grand Residence",
//     category: "Luxury Villa",
//     corridor: "Sector 88–126",
//     location: "Sector 126, Mohali",
//     price: "₹2.80 Cr",
//     specs: "4 BHK • 3,200 Sq.Ft.",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
//     description:
//       "Spacious family villa in Sector 126 with bright living spaces, landscaped sit-outs, and smooth connectivity across Mohali and Tricity.",
//   },
//   {
//     id: "prop-2",
//     title: "Aerocity Avenue Kothi",
//     category: "Independent Kothi",
//     corridor: "Aerocity PR-7",
//     location: "Aerocity (PR-7), Mohali",
//     price: "₹3.45 Cr",
//     specs: "4 BHK • 2,700 Sq.Ft.",
//     image:
//       "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
//     description:
//       "Independent corner-style residence along Airport Road PR-7 with wide road frontage and quick access to the International Airport.",
//   },
//   {
//     id: "prop-3",
//     title: "Skyline Residency",
//     category: "Modern Apartment",
//     corridor: "Sector 66–82",
//     location: "Sector 82, Mohali",
//     price: "₹92 Lac",
//     specs: "3 BHK • 1,650 Sq.Ft.",
//     image:
//       "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
//     description:
//       "Well-ventilated apartment near Sector 82 and IT City road, ideal for families and working professionals seeking everyday convenience.",
//   },
// ];

// const whyWorkPillars = [
//   {
//     num: "01",
//     title: "Local Tricity Clarity",
//     desc: "Practical insights into sectors, road connectivity, neighborhood maturity, and surrounding infrastructure before you commit.",
//     icon: Compass,
//   },
//   {
//     num: "02",
//     title: "Curated, Not Cluttered",
//     desc: "We share focused options matched to your real budget and timeline instead of flooding you with mismatched listings.",
//     icon: Layers,
//   },
//   {
//     num: "03",
//     title: "Honest Price & Process",
//     desc: "Clear discussions on pricing, payment milestones, and documentation checkpoints—zero pushy sales tactics.",
//     icon: ShieldCheck,
//   },
//   {
//     num: "04",
//     title: "End-to-End Coordination",
//     desc: "From first site visit to developer/seller follow-ups and handover milestones, one dedicated team stays responsive.",
//     icon: Award,
//   },
// ];

// const howWeHelpProfiles = [
//   {
//     id: "buyers",
//     label: "Home & Plot Buyers",
//     headline: "Find A Space That Fits Your Family & Future.",
//     points: [
//       "Shortlist apartments, independent kothis, villas, and residential plots by budget and lifestyle.",
//       "Compare connectivity to schools, hospitals, IT hubs, and major Tricity roads.",
//       "Coordinate guided site visits and transparent next steps toward booking.",
//     ],
//   },
//   {
//     id: "investors",
//     label: "Investors",
//     headline: "Evaluate Corridors With Practical Market Context.",
//     points: [
//       "Explore emerging residential and commercial pockets across Mohali and growth belts.",
//       "Assess holding horizon, rental demand, and developer track record clearly.",
//       "Get organized comparisons so you can act on opportunities with confidence.",
//     ],
//   },
//   {
//     id: "owners",
//     label: "Property Owners & Sellers",
//     headline: "Position & Transition Your Property Smoothly.",
//     points: [
//       "Connect with genuine buyers or tenants looking in your specific sector.",
//       "Receive clear feedback on market positioning and realistic inquiry follow-ups.",
//       "Coordinate visits and closure milestones with minimal hassle.",
//     ],
//   },
// ];

// const whereWeWorkAreas = [
//   {
//     zone: "Aerocity & PR-7",
//     subtitle: "Airport Road & Plotted Belt",
//     detail:
//       "Wide avenues, planned residential blocks, and direct access toward the International Airport and Zirakpur/Mohali links.",
//   },
//   {
//     zone: "Sector 66–82",
//     subtitle: "IT City & Commercial Hub",
//     detail:
//       "Active residential and commercial pockets near IT hubs, educational institutions, and everyday urban conveniences.",
//   },
//   {
//     zone: "Sector 88–126",
//     subtitle: "Established Residential & Plotted Sectors",
//     detail:
//       "Popular family neighborhoods offering villas, builder floors, apartments, and plots with growing civic amenities.",
//   },
//   {
//     zone: "New Chandigarh & Tricity",
//     subtitle: "Foothill Expansion & Nearby Belts",
//     detail:
//       "Lower-density surroundings and broader Tricity options for buyers balancing long-term value and peaceful living.",
//   },
// ];

// const buyingSteps = [
//   {
//     step: "01",
//     tag: "Discovery & Brief",
//     title: "Share Your Requirement",
//     desc: "Tell us your preferred sector in Mohali, budget range, and whether you are looking for a home, plot, or investment.",
//     checkpoint: "Budget, corridor & possession alignment",
//   },
//   {
//     step: "02",
//     tag: "Shortlist & Walkthrough",
//     title: "Curated Shortlist & Site Visit",
//     desc: "Compare matching properties with clear pricing and visit on-site—or join a live video walkthrough from anywhere.",
//     checkpoint: "Side-by-side comparison & guided visits",
//   },
//   {
//     step: "03",
//     tag: "Closure & Care",
//     title: "Clarity Until Handover",
//     desc: "We stay involved through documentation checks, bank/loan coordination, and final possession milestones.",
//     checkpoint: "Smooth paperwork & post-move support",
//   },
// ];

// const INITIAL_TESTIMONIALS = [
//   {
//     quote:
//       "I had an exceptional experience working with VIRSAA PROPERTIES for my real estate investment. They provided insightful guidance on the best developers, prime locations, and profitable opportunities, ensuring I made a well-informed decision. Their professionalism and commitment to securing the best deal truly set them apart. I highly recommend them to anyone looking to invest in the real estate market!",
//     author: "Raviraj M K",
//     role: "Property Investor",
//     image: SECOND_TESTIMONIAL_BG,
//   },
//   {
//     quote:
//       "Finding a home that fits both lifestyle and long-term value can be overwhelming, but the team made the entire process effortless. From site visits to paperwork, every detail was handled with honesty, clarity, and prompt follow-ups.",
//     author: "Ananya Sharma",
//     role: "Homebuyer",
//     image: SECOND_TESTIMONIAL_BG,
//   },
//   {
//     quote:
//       "Transparent advice, zero pressure, and deep market knowledge. Whether you are buying your first apartment or planning a commercial investment, their guidance gives you complete confidence at every stage.",
//     author: "Vikramaditya Nair",
//     role: "Commercial Client",
//     image: SECOND_TESTIMONIAL_BG,
//   },
// ];

// const faqItems = [
//   {
//     question: "How does Virsaa Properties help shortlist the right property?",
//     answer:
//       "We start by understanding your exact budget, timeline, family or investment goals, and preferred location—then share a focused shortlist of matching options instead of overwhelming you with irrelevant listings.",
//   },
//   {
//     question: "Can I schedule a guided site visit or remote walkthrough?",
//     answer:
//       "Yes. You can book an in-person site visit at a convenient time or request a live video walkthrough if you are outside the city or shortlisting remotely.",
//   },
//   {
//     question: "Do you assist with both residential homes and investment properties?",
//     answer:
//       "Yes. Our team guides homebuyers looking for apartments, villas, or plots as well as investors evaluating commercial spaces and long-term growth corridors.",
//   },
//   {
//     question: "What kind of support do you provide after shortlisting a property?",
//     answer:
//       "We help coordinate developer or seller discussions, basic documentation and approval checkpoints, loan/bank alignment where needed, and smooth progression toward handover.",
//   },
//   {
//     question: "How do I get a quick callback or consultation?",
//     answer:
//       "You can fill out the callback form in the hero or contact section above, click Call us, or visit our Contact page to speak directly with an advisor.",
//   },
// ];

// const matchesZoneFilter = (prop, zone) => {
//   if (zone === "All") return true;
//   const corridor = (prop.corridor || "").toLowerCase();
//   const location = (prop.location || "").toLowerCase();
//   if (zone === "Aerocity PR-7") {
//     return (
//       corridor.includes("aerocity") ||
//       location.includes("aerocity") ||
//       corridor.includes("pr-7")
//     );
//   }
//   if (zone === "Sector 66–82") {
//     return (
//       corridor.includes("66") ||
//       corridor.includes("82") ||
//       location.includes("66") ||
//       location.includes("82") ||
//       corridor.includes("it city")
//     );
//   }
//   if (zone === "Sector 88–126") {
//     return (
//       corridor.includes("88") ||
//       corridor.includes("126") ||
//       location.includes("88") ||
//       location.includes("126")
//     );
//   }
//   return (
//     corridor === zone.toLowerCase() || location.includes(zone.toLowerCase())
//   );
// };

// function Home() {
//   const {
//     properties: storeProperties,
//     testimonials: storeTestimonials,
//     pages: storePages,
//     addEnquiry,
//   } = useSiteData();

//   const allProperties = useMemo(() => {
//     const incoming = Array.isArray(storeProperties) ? storeProperties : [];
//     const seen = new Set();
//     const combined = [];
//     for (const item of [...incoming, ...INITIAL_FEATURED_PROPERTIES]) {
//       const key = String(item._id || item.id || item.title).toLowerCase();
//       if (!seen.has(key)) {
//         seen.add(key);
//         combined.push({
//           ...item,
//           id: item._id || item.id,
//           category: item.category || "Curated Residence",
//           corridor: item.corridor || item.location || "Mohali",
//           location: item.location || item.corridor || "Mohali",
//           specs: item.specs || "Modern Mohali Layout",
//           description:
//             item.description ||
//             "Curated property option across Mohali with clear location and pricing details.",
//         });
//       }
//     }
//     return combined;
//   }, [storeProperties]);

//   const allTestimonials = useMemo(() => {
//     const incoming = Array.isArray(storeTestimonials) ? storeTestimonials : [];
//     const mappedAdmin = incoming
//       .filter((t) => t && (t.quote || t.client || t.author))
//       .map((t) => ({
//         quote: t.quote || "",
//         author: t.client || t.author || "Verified Client",
//         role: t.location || t.role || "Mohali Client",
//         image: t.image || SECOND_TESTIMONIAL_BG,
//       }));
//     return [...mappedAdmin, ...INITIAL_TESTIMONIALS];
//   }, [storeTestimonials]);

//   const homeCopy = storePages?.home || {};

//   const videoSlotRef = useRef(null);
//   const [isVideoFixed, setIsVideoFixed] = useState(false);
//   const [selectedCorridor, setSelectedCorridor] = useState("All");
//   const [activePropertyModal, setActivePropertyModal] = useState(null);
//   const [activeStepIdx, setActiveStepIdx] = useState(0);
//   const [openFaqIdx, setOpenFaqIdx] = useState(0);
//   const [activeHelpTab, setActiveHelpTab] = useState("buyers");
//   const [activeWorkZoneIdx, setActiveWorkZoneIdx] = useState(0);

//   const [heroContact, setHeroContact] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     requirement: "",
//   });
//   const [heroSubmitted, setHeroSubmitted] = useState(false);

//   const [siteVisitForm, setSiteVisitForm] = useState({
//     name: "",
//     phone: "",
//     requirement: "",
//   });

//   useEffect(() => {
//     const handleScroll = () => {
//       if (!videoSlotRef.current) return;
//       const rect = videoSlotRef.current.getBoundingClientRect();
//       const windowHeight = window.innerHeight;

//       const active = rect.top <= 0 && rect.bottom > windowHeight * 0.15;
//       setIsVideoFixed(active);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     handleScroll();
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleHeroContactSubmit = (e) => {
//     e.preventDefault();
//     addEnquiry({
//       name: heroContact.name,
//       phone: heroContact.phone,
//       email: heroContact.email,
//       project: heroContact.requirement || "Hero Callback Request",
//     });
//     setHeroSubmitted(true);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     addEnquiry({
//       name: siteVisitForm.name || "Site Visit Visitor",
//       phone: siteVisitForm.phone || "",
//       project: siteVisitForm.requirement || "Site Visit Request",
//     });
//     setSiteVisitForm({ name: "", phone: "", requirement: "" });
//     alert("Thank you! Your enquiry has been submitted.");
//   };

//   const [activeTestimonial, setActiveTestimonial] = useState(0);
//   const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

//   const handlePrevTestimonial = () => {
//     setActiveTestimonial((prev) =>
//       prev === 0 ? allTestimonials.length - 1 : prev - 1,
//     );
//   };

//   useEffect(() => {
//     if (isTestimonialPaused || allTestimonials.length <= 1) return;
//     const timer = setInterval(() => {
//       setActiveTestimonial((prev) =>
//         prev === allTestimonials.length - 1 ? 0 : prev + 1,
//       );
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [isTestimonialPaused, allTestimonials.length]);

//   const handleNextTestimonial = () => {
//     setActiveTestimonial((prev) =>
//       prev === allTestimonials.length - 1 ? 0 : prev + 1,
//     );
//   };

//   const aboutTabs = [
//     {
//       id: "story",
//       label: "Our Story",
//       heading: "Rooted In Trust, Guided By Local Insight.",
//       body:
//         storePages?.about?.subtitle ||
//         "Virsaa Properties was built with a simple belief: buying a home, plot, or commercial space should feel transparent, calm, and well-informed. We combine deep neighbourhood knowledge with honest advisory so every family and investor makes confident decisions.",
//     },
//     {
//       id: "approach",
//       label: "Our Approach",
//       heading: "Curated Options Over Endless Listings.",
//       body: "Instead of overwhelming you with mismatched properties, we listen carefully to your budget, location preference, and timeline—shortlisting only verified residential and commercial opportunities worth your time.",
//     },
//     {
//       id: "promise",
//       label: "Our Promise",
//       heading: "Clarity From First Visit To Final Handover.",
//       body: "From transparent price comparisons and guided site visits to RERA and documentation checkpoints, our team stands beside you at every milestone without high-pressure sales tactics.",
//     },
//   ];

//   const [selectedAboutTab, setSelectedAboutTab] = useState("story");
//   const activeAboutContent =
//     aboutTabs.find((tab) => tab.id === selectedAboutTab) || aboutTabs[0];

//   const highlights = [
//     { value: "450+", label: "Families & Investors Guided" },
//     { value: "100%", label: "Transparent Process" },
//     { value: "15+", label: "Prime Growth Corridors" },
//   ];

//   const reviewList = allTestimonials;

//   const currentIdx =
//     typeof activeTestimonial === "number" &&
//     activeTestimonial >= 0 &&
//     activeTestimonial < reviewList.length
//       ? activeTestimonial
//       : 0;

//   const goPrev = () => handlePrevTestimonial();
//   const goNext = () => handleNextTestimonial();
//   const selectReview = (idx) => setActiveTestimonial(idx);

//   const activeItem = reviewList[currentIdx] || INITIAL_TESTIMONIALS[0];

//   const getInitials = (name = "VP") =>
//     name
//       .split(" ")
//       .filter(Boolean)
//       .slice(0, 2)
//       .map((part) => part[0].toUpperCase())
//       .join("");

//   const activeInitials = getInitials(activeItem.author);

//   const switcherItems = Array.from(
//     { length: Math.min(3, reviewList.length) },
//     (_, i) => {
//       const idx = (currentIdx + i) % reviewList.length;
//       return { ...reviewList[idx], originalIndex: idx };
//     },
//   );

//   const visibleProperties = useMemo(
//     () => allProperties.filter((p) => matchesZoneFilter(p, selectedCorridor)),
//     [allProperties, selectedCorridor],
//   );

//   const activeHelpProfile =
//     howWeHelpProfiles.find((item) => item.id === activeHelpTab) ||
//     howWeHelpProfiles[0];

//   const activeWorkArea =
//     whereWeWorkAreas[activeWorkZoneIdx] || whereWeWorkAreas[0];
    

//   return (
//     <>
//       <Navbar />

//       <main className="overflow-x-clip bg-white">
//         {/* HERO SECTION WITH RIGHT-SIDE CONTACT FORM */}
//         <section className="relative z-10 flex min-h-[760px] items-center bg-[#1C1410]">
//           <div className="absolute inset-0">
//             <img
//               src={HERO_BG_IMAGE}
//               alt="Luxury modern villa by Virsaa Properties"
//               className="h-full w-full object-cover object-center"
//             />

//             <div
//               className="absolute inset-0"
//               style={{
//                 background: `
//                   radial-gradient(
//                     ellipse 440px 220px at 14% 14%,
//                     rgba(249, 115, 22, 0.28),
//                     transparent 80%
//                   ),
//                   linear-gradient(
//                     90deg,
//                     rgba(22, 14, 10, 0.90) 0%,
//                     rgba(22, 14, 10, 0.72) 55%,
//                     rgba(22, 14, 10, 0.48) 100%
//                   )
//                 `,
//               }}
//             ></div>
//           </div>

//           <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pt-36">
//             <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
//               {/* LEFT HERO COPY */}
//               <div className="lg:col-span-7">
//                 <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FDBA74] backdrop-blur-md sm:text-sm">
//                   <span className="h-2 w-2 rounded-full bg-[#F97316]"></span>
//                   {homeCopy.heroBadge || "YOUR TRUSTED REAL ESTATE PARTNER"}
//                 </span>

//                 <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
//                   {homeCopy.heroTitle || "Find Your"}
//                   <span className="block text-[#F97316]">
//                     {homeCopy.heroHighlight || "Dream Property"}
//                   </span>
//                   With Confidence.
//                 </h1>

//                 <p className="mb-9 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
//                   {homeCopy.heroSubtitle ||
//                     "Discover exceptional properties and find a place that truly feels like home. We make your real estate journey simple, transparent and rewarding."}
//                 </p>

//                 <div className="flex flex-wrap items-center gap-4">
//                   <a
//                     href="#properties"
//                     className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-4 font-semibold text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/45 active:scale-95"
//                   >
//                     <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

//                     <span className="relative z-10">Explore Properties</span>
//                     <ArrowRight
//                       size={19}
//                       className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
//                     />
//                   </a>

//                   <a
//                     href="#contact"
//                     className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/60 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316] hover:shadow-lg hover:shadow-orange-500/25 active:scale-95"
//                   >
//                     <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-[#EA580C] to-[#F97316] transition-transform duration-300 ease-out group-hover:translate-y-0" />

//                     <Phone
//                       size={18}
//                       className="relative z-10 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
//                     />
//                     <span className="relative z-10">Call us</span>
//                   </a>
//                 </div>
//               </div>

//               {/* RIGHT CONTACT FORM CARD */}
//               <div className="lg:col-span-5">
//                 <div className="rounded-3xl border border-orange-200/80 bg-white p-6 text-[#1C1917] shadow-2xl sm:p-7">
//                   <span className="text-[11px] font-bold uppercase tracking-[2.2px] text-[#EA580C]">
//                     Quick Callback
//                   </span>
//                   <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1917]">
//                     Get Property Guidance
//                   </h2>
//                   <p className="mt-1 text-xs text-stone-600">
//                     Share your contact details for curated options and visit
//                     slots.
//                   </p>

//                   {heroSubmitted ? (
//                     <div className="mt-5 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-5 text-center">
//                       <CheckCircle2
//                         size={28}
//                         className="mx-auto text-[#EA580C]"
//                       />
//                       <p className="mt-2 text-sm font-bold text-[#1C1917]">
//                         Enquiry Submitted
//                       </p>
//                       <p className="mt-1 text-xs text-stone-600">
//                         Our team will reach out to you shortly.
//                       </p>
//                       <button
//                         type="button"
//                         onClick={() => {
//                           setHeroSubmitted(false);
//                           setHeroContact({
//                             name: "",
//                             phone: "",
//                             email: "",
//                             requirement: "",
//                           });
//                         }}
//                         className="mt-4 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
//                       >
//                         Send Another
//                       </button>
//                     </div>
//                   ) : (
//                     <form
//                       onSubmit={handleHeroContactSubmit}
//                       className="mt-4 space-y-3"
//                     >
//                       <input
//                         type="text"
//                         required
//                         value={heroContact.name}
//                         onChange={(e) =>
//                           setHeroContact({
//                             ...heroContact,
//                             name: e.target.value,
//                           })
//                         }
//                         placeholder="Full Name"
//                         className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                       />

//                       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                         <input
//                           type="tel"
//                           required
//                           value={heroContact.phone}
//                           onChange={(e) =>
//                             setHeroContact({
//                               ...heroContact,
//                               phone: e.target.value,
//                             })
//                           }
//                           placeholder="Phone Number"
//                           className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                         />
//                         <input
//                           type="email"
//                           required
//                           value={heroContact.email}
//                           onChange={(e) =>
//                             setHeroContact({
//                               ...heroContact,
//                               email: e.target.value,
//                             })
//                           }
//                           placeholder="Email Address"
//                           className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                         />
//                       </div>

//                       <textarea
//                         rows={2}
//                         value={heroContact.requirement}
//                         onChange={(e) =>
//                           setHeroContact({
//                             ...heroContact,
//                             requirement: e.target.value,
//                           })
//                         }
//                         placeholder="Preferred location, BHK / plot size, or budget..."
//                         className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                       />

//                       <button
//                         type="submit"
//                         className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
//                       >
//                         <span>Request Callback</span>
//                         <ArrowRight size={16} />
//                       </button>
//                     </form>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#1C1410]/50 to-transparent"></div>
//         </section>

//         {/* ABOUT VIRSAA SECTION */}
//         <section
//           id="about"
//           aria-label="About Virsaa Properties"
//           className="relative z-10 overflow-hidden bg-white py-16 font-sans text-[#1C1917] md:py-24"
//         >
//           <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] bg-[#FAF8F4] lg:block" />

//           <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//             <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
//               <div className="flex flex-col lg:col-span-6">
//                 <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_20px_50px_rgba(28,25,23,0.10)] sm:min-h-[500px]">
//                   <img
//                     src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
//                     alt="Warm modern interior by Virsaa Properties"
//                     className="absolute inset-0 h-full w-full object-cover object-center"
//                     loading="lazy"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/15 to-transparent" />

//                   <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
//                     <div className="inline-flex items-center gap-2 rounded-full bg-[#1C1917]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#FDBA74] backdrop-blur-xs">
//                       <Sparkles size={13} className="text-[#F97316]" />
//                       <span>Virsaa Legacy</span>
//                     </div>
//                   </div>

//                   <div className="relative z-10 mt-auto grid grid-cols-1 items-end gap-4 p-5 sm:grid-cols-12 sm:p-6">
//                     <div className="flex items-center gap-3.5 rounded-2xl border border-orange-200/80 bg-[#FFF7ED]/95 px-4 py-3.5 shadow-lg backdrop-blur-xs sm:col-span-6">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
//                         <Building2 size={20} />
//                       </div>
//                       <div>
//                         <p className="text-lg font-bold leading-none text-[#1C1917]">
//                           10+ Years
//                         </p>
//                         <p className="mt-1 text-xs font-medium text-stone-600">
//                           Trusted Property Advisory
//                         </p>
//                       </div>
//                     </div>

//                     <div className="overflow-hidden rounded-2xl border-2 border-white/90 bg-white shadow-lg sm:col-span-6">
//                       <img
//                         src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
//                         alt="Architectural Interior & Advisory"
//                         className="h-28 w-full object-cover object-center sm:h-32"
//                         loading="lazy"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-col justify-between lg:col-span-6">
//                 <div>
//                   <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
//                     About Virsaa Properties
//                   </span>

//                   <h2 className="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                     {storePages?.about?.title || (
//                       <>
//                         Building Confidence In Every{" "}
//                         <span className="italic text-[#EA580C]">Property</span>{" "}
//                         Move.
//                       </>
//                     )}
//                   </h2>

//                   <div className="mt-6 flex flex-wrap items-center gap-2">
//                     {aboutTabs.map((tab) => {
//                       const isActive = tab.id === selectedAboutTab;
//                       return (
//                         <button
//                           key={tab.id}
//                           type="button"
//                           onClick={() => setSelectedAboutTab(tab.id)}
//                           className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[1.4px] transition ${
//                             isActive
//                               ? "bg-[#1C1917] text-white shadow-xs"
//                               : "border border-stone-200 bg-[#FAF8F4] text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
//                           }`}
//                         >
//                           {tab.label}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   <div className="mt-5 rounded-2xl border border-stone-200/80 bg-[#FAF8F4] p-6">
//                     <h3 className="text-lg font-bold text-[#1C1917]">
//                       {activeAboutContent.heading}
//                     </h3>
//                     <p className="mt-2.5 text-sm leading-7 text-stone-600 sm:text-base">
//                       {activeAboutContent.body}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-6">
//                   <div className="grid grid-cols-3 gap-3.5">
//                     {highlights.map((item) => (
//                       <div
//                         key={item.label}
//                         className="rounded-2xl border border-stone-200/90 bg-white p-4 text-center shadow-2xs transition hover:border-[#EA580C]"
//                       >
//                         <p className="text-xl font-bold text-[#EA580C] sm:text-2xl">
//                           {item.value}
//                         </p>
//                         <p className="mt-1 text-[11px] font-medium leading-4 text-stone-600 sm:text-xs">
//                           {item.label}
//                         </p>
//                       </div>
//                     ))}
//                   </div>

//                   <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
//                     <Link
//                       to="/about"
//                       className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#F97316] hover:to-[#EA580C]"
//                     >
//                       <span>Discover Our Story</span>
//                       <ArrowUpRight size={16} />
//                     </Link>

//                     <div className="flex items-center gap-2 text-xs font-semibold text-stone-600">
//                       <ShieldCheck size={17} className="text-[#EA580C]" />
//                       <span>RERA-Aligned &amp; Client-First Advisory</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* MODERN SECTION 1: WHY WORK WITH US */}
//         <section
//           id="why-work-with-us"
//           aria-label="Why Work With Us"
//           className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
//           />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 border-b border-stone-200/90 pb-8 lg:flex-row lg:items-end">
//               <div>
//                 <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                   <Sparkles size={13} />
//                   <span>Why Work With Us</span>
//                 </span>
//                 <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Thoughtful Guidance{" "}
//                   <span className="italic text-[#EA580C]">At Every Step</span>
//                 </h2>
//               </div>

//               <p className="max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
//                 Real estate decisions deserve grounded information, clear
//                 communication, and curated options aligned with your real goals.
//               </p>
//             </div>

//             <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//               {whyWorkPillars.map((pillar) => {
//                 const IconComp = pillar.icon;
//                 return (
//                   <div
//                     key={pillar.num}
//                     className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl hover:shadow-orange-600/10"
//                   >
//                     <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

//                     <div>
//                       <div className="flex items-center justify-between">
//                         <span className="inline-flex h-9 items-center rounded-full bg-[#FFF7ED] px-3 text-xs font-extrabold tracking-widest text-[#EA580C] ring-1 ring-orange-200/80">
//                           {pillar.num}
//                         </span>
//                         <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF8F4] text-[#EA580C] ring-1 ring-stone-200/80 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#EA580C] group-hover:to-[#F97316] group-hover:text-white group-hover:ring-0">
//                           <IconComp size={20} />
//                         </div>
//                       </div>

//                       <h3 className="mt-6 text-lg font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C]">
//                         {pillar.title}
//                       </h3>
//                       <p className="mt-2.5 text-sm leading-7 text-stone-600">
//                         {pillar.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* FEATURED MOHALI PROPERTIES */}
//         <section
//           id="properties"
//           aria-label="Featured Properties"
//           className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
//               <div>
//                 <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C]">
//                   <Compass size={14} />
//                   <span>Handpicked Selection</span>
//                 </span>
//                 <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Featured <span className="italic text-[#EA580C]">Properties</span>
//                 </h2>
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 {["All", "Aerocity PR-7", "Sector 66–82", "Sector 88–126"].map(
//                   (zone) => {
//                     const active = selectedCorridor === zone;
//                     return (
//                       <button
//                         key={zone}
//                         type="button"
//                         onClick={() => setSelectedCorridor(zone)}
//                         className={`rounded-full px-4 py-2 text-xs font-bold transition ${
//                           active
//                             ? "bg-[#EA580C] text-white shadow-sm"
//                             : "border border-stone-200 bg-[#FAF8F4] text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                         }`}
//                       >
//                         {zone === "All" ? "All Zones" : zone}
//                       </button>
//                     );
//                   },
//                 )}
//               </div>
//             </div>

//             <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
//               {visibleProperties.map((prop) => (
//                 <article
//                   key={prop.id}
//                   className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-white hover:shadow-xl"
//                 >
//                   <div className="relative h-56 w-full overflow-hidden">
//                     <img
//                       src={prop.image}
//                       alt={prop.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                     />
//                     <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-xs">
//                       {prop.category}
//                     </span>
//                     <span className="absolute bottom-4 right-4 rounded-xl bg-[#1C1917]/90 px-3.5 py-1.5 text-sm font-bold text-white">
//                       {prop.price}
//                     </span>
//                   </div>

//                   <div className="flex flex-1 flex-col justify-between p-6">
//                     <div>
//                       <h3 className="text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
//                         {prop.title}
//                       </h3>
//                       <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-600">
//                         <MapPin size={14} className="shrink-0 text-[#EA580C]" />
//                         <span>{prop.location}</span>
//                       </p>
//                       <p className="mt-3 text-xs font-semibold text-stone-500">
//                         {prop.specs}
//                       </p>
//                       <p className="mt-2.5 text-sm leading-6 text-stone-600">
//                         {prop.description}
//                       </p>
//                     </div>

//                     <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
//                       <button
//                         type="button"
//                         onClick={() => setActivePropertyModal(prop)}
//                         className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C] hover:text-[#1C1917]"
//                       >
//                         <span>Quick Details</span>
//                         <ArrowUpRight size={15} />
//                       </button>
//                       <a
//                         href="#contact"
//                         className="rounded-lg bg-[#FFF7ED] px-3.5 py-2 text-xs font-bold text-[#EA580C] ring-1 ring-orange-200 transition hover:bg-[#EA580C] hover:text-white"
//                       >
//                         Enquire
//                       </a>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* LIGHT SECTION: WHAT WE DO — OUR EXPERTISE */}
//         <section
//           id="experts"
//           className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
//           />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 border-b border-stone-200/90 pb-10 lg:flex-row lg:items-end">
//               <div>
//                 <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                   What We Do
//                 </span>

//                 <h2 className="mt-4 font-serif text-4xl font-bold text-[#1C1917] md:text-5xl">
//                   Our <span className="italic text-[#EA580C]">Expertise</span>
//                 </h2>
//               </div>

//               <p className="max-w-xl text-base leading-8 text-stone-600">
//                 At Virsaa Properties, we focus on what matters most — delivering
//                 reliable real estate solutions built around your needs.
//               </p>
//             </div>

//             <div className="mt-12 grid items-stretch gap-7 md:grid-cols-3">
//               {/* CARD 1 */}
//               <div className="group relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
//                 <div>
//                   <div className="flex items-center justify-between">
//                     <span className="rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold tracking-widest text-[#EA580C] ring-1 ring-orange-200">
//                       01 • ADVISORY
//                     </span>
//                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
//                       <svg
//                         width="28"
//                         height="28"
//                         viewBox="0 0 64 64"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <path d="M9 17h12l7 5 8 1 5 5-3 3-10-2-7-5" />
//                         <path d="M9 17v15h10V17" />
//                         <path d="M19 32l9 8 7-1 5 3-3 5-11 4-13-8" />
//                         <path d="M40 28l7-7 6 5-7 8" />
//                       </svg>
//                     </div>
//                   </div>

//                   <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
//                     Buy &amp; Sell Properties
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
//                     We assist with buying and selling residential and commercial
//                     properties, ensuring a smooth and transparent process from
//                     start to finish.
//                   </p>
//                 </div>

//                 <a
//                   href="#contact"
//                   className="mt-8 inline-flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
//                 >
//                   <span>LEARN MORE</span>
//                   <span className="text-lg transition-transform group-hover:translate-x-1.5">
//                     →
//                   </span>
//                 </a>
//               </div>

//               {/* CARD 2 */}
//               <div className="group relative flex flex-col justify-between rounded-3xl border border-orange-200/90 bg-gradient-to-b from-[#FFF7ED] to-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
//                 <div>
//                   <div className="flex items-center justify-between">
//                     <span className="rounded-full bg-[#EA580C] px-3.5 py-1 text-xs font-bold tracking-widest text-white">
//                       02 • STRATEGY
//                     </span>
//                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#EA580C] ring-1 ring-orange-200 transition group-hover:bg-[#EA580C] group-hover:text-white">
//                       <svg
//                         width="28"
//                         height="28"
//                         viewBox="0 0 64 64"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <path d="M8 52V19l15-5v38" />
//                         <path d="M23 52V8l13 4v40" />
//                         <path d="M36 52V25h9v27" />
//                         <path d="M39 18c-5 5-8 10-8 16 0 8 6 13 13 13s13-5 13-13c0-6-6-14-13-20z" />
//                       </svg>
//                     </div>
//                   </div>

//                   <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
//                     Investment Guidance
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
//                     Whether you&apos;re a first-time investor or growing your
//                     portfolio, we provide expert guidance backed by market
//                     research and valuable insights.
//                   </p>
//                 </div>

//                 <a
//                   href="#contact"
//                   className="mt-8 inline-flex items-center justify-between border-t border-orange-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
//                 >
//                   <span>LEARN MORE</span>
//                   <span className="text-lg transition-transform group-hover:translate-x-1.5">
//                     →
//                   </span>
//                 </a>
//               </div>

//               {/* CARD 3 */}
//               <div className="group relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
//                 <div>
//                   <div className="flex items-center justify-between">
//                     <span className="rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold tracking-widest text-[#EA580C] ring-1 ring-orange-200">
//                       03 • CARE
//                     </span>
//                     <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
//                       <svg
//                         width="28"
//                         height="28"
//                         viewBox="0 0 64 64"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <path d="M10 8h29l8 8v14" />
//                         <path d="M16 18h17M16 24h15" />
//                         <rect x="8" y="34" width="22" height="22" rx="2" />
//                         <circle cx="48" cy="49" r="8" />
//                       </svg>
//                     </div>
//                   </div>

//                   <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
//                     Property Management
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
//                     We offer reliable property management support, including
//                     tenant coordination, maintenance and regular updates to make
//                     property ownership easier.
//                   </p>
//                 </div>

//                 <a
//                   href="#contact"
//                   className="mt-8 inline-flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
//                 >
//                   <span>LEARN MORE</span>
//                   <span className="text-lg transition-transform group-hover:translate-x-1.5">
//                     →
//                   </span>
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* MODERN SECTION 2: HOW WE HELP */}
//         <section
//           id="how-we-help"
//           aria-label="How We Help"
//           className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//               <div>
//                 <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                   How We Help
//                 </span>
//                 <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Tailored Support{" "}
//                   <span className="italic text-[#EA580C]">For Your Goal</span>
//                 </h2>
//               </div>

//               <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-1.5">
//                 {howWeHelpProfiles.map((profile) => {
//                   const active = profile.id === activeHelpTab;
//                   return (
//                     <button
//                       key={profile.id}
//                       type="button"
//                       onClick={() => setActiveHelpTab(profile.id)}
//                       className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 ${
//                         active
//                           ? "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm"
//                           : "text-stone-600 hover:bg-white hover:text-[#EA580C]"
//                       }`}
//                     >
//                       {profile.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="mt-10 overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#FFF7ED] via-[#FAF8F4] to-white p-7 shadow-md shadow-orange-950/5 sm:p-10">
//               <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
//                 <div className="lg:col-span-5">
//                   <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                     {activeHelpProfile.label}
//                   </span>
//                   <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
//                     {activeHelpProfile.headline}
//                   </h3>
//                   <p className="mt-3 text-sm leading-7 text-stone-600">
//                     Every requirement is approached with practical local context,
//                     clear comparisons, and steady follow-through.
//                   </p>
//                   <a
//                     href="#contact"
//                     className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
//                   >
//                     <span>Discuss Your Requirement</span>
//                     <ArrowRight size={15} />
//                   </a>
//                 </div>

//                 <div className="space-y-4 lg:col-span-7">
//                   {activeHelpProfile.points.map((pt, index) => (
//                     <div
//                       key={pt}
//                       className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60"
//                     >
//                       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-xs font-extrabold text-[#EA580C] ring-1 ring-orange-200">
//                         0{index + 1}
//                       </span>
//                       <p className="text-sm font-medium leading-6 text-[#1C1917]">
//                         {pt}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* MODERN SECTION 3: WHERE WE WORK */}
//         <section
//           id="where-we-work"
//           aria-label="Where We Work"
//           className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//               <div>
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                   <MapPin size={13} />
//                   <span>Where We Work</span>
//                 </span>
//                 <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Key Corridors{" "}
//                   <span className="italic text-[#EA580C]">Across Mohali</span>
//                 </h2>
//               </div>

//               <p className="max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
//                 Select a corridor card to preview neighborhood character,
//                 connectivity highlights, and advisory focus.
//               </p>
//             </div>

//             <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
//                 {whereWeWorkAreas.map((area, idx) => {
//                   const selected = idx === activeWorkZoneIdx;
//                   return (
//                     <button
//                       key={area.zone}
//                       type="button"
//                       onClick={() => setActiveWorkZoneIdx(idx)}
//                       className={`group rounded-2xl border p-5 text-left transition-all duration-200 ${
//                         selected
//                           ? "border-[#EA580C] bg-white shadow-lg shadow-orange-600/10 ring-2 ring-[#EA580C]/20"
//                           : "border-stone-200/90 bg-white/85 hover:border-[#EA580C]/70 hover:bg-white"
//                       }`}
//                     >
//                       <div className="flex items-center justify-between">
//                         <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EA580C]">
//                           0{idx + 1} • Corridor
//                         </span>
//                         <span
//                           className={`h-2.5 w-2.5 rounded-full transition ${
//                             selected
//                               ? "bg-[#EA580C]"
//                               : "bg-stone-300 group-hover:bg-[#F97316]"
//                           }`}
//                         />
//                       </div>
//                       <h3 className="mt-2.5 text-lg font-bold text-[#1C1917]">
//                         {area.zone}
//                       </h3>
//                       <p className="mt-1 text-xs font-medium text-stone-600">
//                         {area.subtitle}
//                       </p>
//                     </button>
//                   );
//                 })}
//               </div>

//               <div className="flex flex-col justify-between rounded-3xl border border-orange-200/90 bg-white p-7 shadow-md sm:p-8 lg:col-span-5">
//                 <div>
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EA580C] ring-1 ring-orange-200">
//                       <Compass size={13} />
//                       <span>Active Corridor</span>
//                     </span>
//                     <span className="text-xs font-bold text-stone-400">
//                       0{activeWorkZoneIdx + 1} / 0{whereWeWorkAreas.length}
//                     </span>
//                   </div>

//                   <h3 className="mt-5 font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
//                     {activeWorkArea.zone}
//                   </h3>
//                   <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
//                     {activeWorkArea.subtitle}
//                   </p>
//                   <p className="mt-4 text-sm leading-7 text-stone-600">
//                     {activeWorkArea.detail}
//                   </p>
//                 </div>

//                 <div className="mt-7 border-t border-stone-100 pt-5">
//                   <a
//                     href="#contact"
//                     className="inline-flex w-full items-center justify-between rounded-xl bg-[#FAF8F4] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#1C1917] ring-1 ring-stone-200 transition hover:bg-[#EA580C] hover:text-white hover:ring-[#EA580C]"
//                   >
//                     <span>Explore Options In {activeWorkArea.zone}</span>
//                     <ArrowUpRight size={16} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* MODERN SECTION 4: OVERSEAS BUYER DESK */}
//         <section
//           id="overseas-desk"
//           aria-label="Overseas Buyer Desk"
//           className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#FFF7ED] via-[#FAF8F4] to-white p-7 shadow-md shadow-orange-950/5 sm:p-12">
//             <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
//               <div className="lg:col-span-7">
//                 <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#EA580C] ring-1 ring-orange-200 shadow-2xs">
//                   <Globe size={14} />
//                   <span>Overseas Buyer Desk</span>
//                 </span>

//                 <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   Buying From Abroad{" "}
//                   <span className="italic text-[#EA580C]">Made Simple</span>
//                 </h2>

//                 <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
//                   For NRIs and overseas buyers planning a home, plot, or
//                   investment back home, our Overseas Buyer Desk coordinates
//                   remote walkthroughs, clear updates, and family-friendly
//                   scheduling across time zones.
//                 </p>

//                 <div className="mt-7 flex flex-wrap items-center gap-3">
//                   <a
//                     href="#contact"
//                     className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
//                   >
//                     <span>Schedule Virtual Session</span>
//                     <ArrowRight size={16} />
//                   </a>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
//                 <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
//                     <Video size={19} />
//                   </div>
//                   <h3 className="mt-3.5 text-base font-bold text-[#1C1917]">
//                     Live Video Walkthroughs
//                   </h3>
//                   <p className="mt-1.5 text-xs leading-6 text-stone-600">
//                     Real-time site &amp; property tours from wherever you are.
//                   </p>
//                 </div>

//                 <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
//                     <Clock size={19} />
//                   </div>
//                   <h3 className="mt-3.5 text-base font-bold text-[#1C1917]">
//                     Flexible Time Slots
//                   </h3>
//                   <p className="mt-1.5 text-xs leading-6 text-stone-600">
//                     Calls and updates planned around your overseas schedule.
//                   </p>
//                 </div>

//                 <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60 sm:col-span-2">
//                   <div className="flex items-center gap-3">
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
//                       <ShieldCheck size={19} />
//                     </div>
//                     <div>
//                       <h3 className="text-base font-bold text-[#1C1917]">
//                         Family &amp; Milestone Coordination
//                       </h3>
//                       <p className="mt-0.5 text-xs leading-6 text-stone-600">
//                         Smooth coordination with your local family members,
//                         documentation steps, and booking milestones.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* SIMPLE PROCESS — HOW WE GUIDE YOUR MOVE */}
//         <section
//           aria-label="Simple Process - How We Guide Your Move"
//           className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//               <div>
//                 <span className="inline-block rounded-full bg-[#FFF7ED] px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                   Simple Process
//                 </span>
//                 <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
//                   How We Guide{" "}
//                   <span className="italic text-[#EA580C]">Your Move</span>
//                 </h2>
//               </div>

//               <div className="flex items-center gap-2">
//                 {buyingSteps.map((s, idx) => (
//                   <button
//                     key={s.step}
//                     type="button"
//                     onClick={() => setActiveStepIdx(idx)}
//                     className={`rounded-full px-4 py-2 text-xs font-bold transition ${
//                       activeStepIdx === idx
//                         ? "bg-[#EA580C] text-white shadow-sm"
//                         : "border border-stone-200 bg-white text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
//                     }`}
//                   >
//                     Step {s.step}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-[2px] bg-gradient-to-r from-[#EA580C]/25 via-[#EA580C] to-[#EA580C]/25 md:block"
//               />

//               {buyingSteps.map((item, idx) => {
//                 const isSelected = activeStepIdx === idx;
//                 return (
//                   <div
//                     key={item.step}
//                     onClick={() => setActiveStepIdx(idx)}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         setActiveStepIdx(idx);
//                       }
//                     }}
//                     className={`relative z-10 cursor-pointer rounded-3xl border p-8 transition-all duration-300 ${
//                       isSelected
//                         ? "border-[#EA580C] bg-[#FFF7ED] shadow-xl shadow-orange-600/10"
//                         : "border-stone-200/90 bg-white hover:border-[#EA580C]/60"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between">
//                       <span
//                         className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold transition ${
//                           isSelected
//                             ? "bg-[#EA580C] text-white shadow-md shadow-orange-600/30"
//                             : "bg-[#1C1917] text-white"
//                         }`}
//                       >
//                         {item.step}
//                       </span>
//                       <span className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#EA580C]">
//                         {item.tag}
//                       </span>
//                     </div>

//                     <h3 className="mt-6 text-xl font-bold text-[#1C1917]">
//                       {item.title}
//                     </h3>

//                     <p className="mt-3 text-sm leading-7 text-stone-600">
//                       {item.desc}
//                     </p>

//                     <div className="mt-5 flex items-center gap-2 border-t border-stone-200/80 pt-4 text-xs font-semibold text-[#1C1917]">
//                       <CheckCircle2
//                         size={15}
//                         className="shrink-0 text-[#EA580C]"
//                       />
//                       <span>{item.checkpoint}</span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* VIDEO SECTION ABOVE CLIENT STORIES */}
//         <div
//           ref={videoSlotRef}
//           className="relative h-screen w-full overflow-hidden bg-[#102D50]"
//         >
//           <div
//             className={
//               isVideoFixed
//                 ? "fixed inset-0 z-0 h-screen w-full overflow-hidden bg-[#102D50]"
//                 : "relative h-full w-full overflow-hidden bg-[#102D50]"
//             }
//           >
//             <video
//               src={SHOWCASE_VIDEO_SRC}
//               poster={SHOWCASE_VIDEO_POSTER}
//               autoPlay
//               loop
//               muted
//               playsInline
//               className="h-full w-full object-cover"
//             />
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1410]/70 via-[#1C1410]/20 to-transparent" />
//             <div className="pointer-events-none absolute bottom-10 left-5 right-5 z-10 mx-auto max-w-7xl md:left-10 md:right-10">
//               <span className="inline-block rounded-full bg-[#EA580C] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2.2px] text-white">
//                 Living Showcase
//               </span>
//               <p className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl md:text-4xl">
//                 Spaces Designed For Modern Living
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* ================= CLIENT TESTIMONIALS SECTION ================= */}
//         <section
//           aria-label="What People Say About Us"
//           onMouseEnter={() => {
//             if (typeof setIsTestimonialPaused === "function") {
//               setIsTestimonialPaused(true);
//             }
//           }}
//           onMouseLeave={() => {
//             if (typeof setIsTestimonialPaused === "function") {
//               setIsTestimonialPaused(false);
//             }
//           }}
//           className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-white py-16 font-sans text-[#1C1917] md:py-24"
//         >
//           <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-[#EA580C]/10" />

//           <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//             <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
//               <div>
//                 <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
//                   Client Stories
//                 </span>
//                 <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
//                   What People Say{" "}
//                   <span className="italic text-[#EA580C]">About Us</span>
//                 </h2>
//               </div>

//               <div className="flex items-center gap-3 self-start md:self-auto">
//                 <span className="mr-2 text-xs font-semibold uppercase tracking-[1.5px] text-stone-500">
//                   0{currentIdx + 1} / 0{reviewList.length}
//                 </span>
//                 <button
//                   type="button"
//                   onClick={goPrev}
//                   aria-label="Previous testimonial"
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
//                 >
//                   <ChevronLeft size={18} />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={goNext}
//                   aria-label="Next testimonial"
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
//                 >
//                   <ChevronRight size={18} />
//                 </button>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
//               <article className="relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-[#FAF8F4] p-7 shadow-[0_18px_45px_rgba(28,25,23,0.06)] sm:p-9 lg:col-span-7">
//                 <div>
//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     {activeItem.role && (
//                       <span className="inline-flex items-center rounded-full bg-[#FFF7ED] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[1.6px] text-[#EA580C] ring-1 ring-orange-200">
//                         {activeItem.role}
//                       </span>
//                     )}

//                     <div className="flex items-center gap-1">
//                       {[0, 1, 2, 3, 4].map((star) => (
//                         <Star
//                           key={star}
//                           size={16}
//                           className="fill-[#F97316] text-[#F97316]"
//                         />
//                       ))}
//                     </div>
//                   </div>

//                   <Quote size={34} className="mt-6 text-[#FDBA74]" />

//                   <blockquote className="mt-3 text-lg font-medium leading-8 text-[#1C1917] sm:text-xl sm:leading-9">
//                     &ldquo;{activeItem.quote}&rdquo;
//                   </blockquote>
//                 </div>

//                 <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200/80 pt-6">
//                   <div className="flex items-center gap-3.5">
//                     {activeItem.image ? (
//                       <img
//                         src={activeItem.image}
//                         alt={activeItem.author}
//                         className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-[#EA580C]/30"
//                       />
//                     ) : (
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1C1917] text-sm font-bold text-[#FDBA74]">
//                         {activeInitials}
//                       </div>
//                     )}

//                     <div>
//                       <h3 className="text-base font-bold text-[#1C1917]">
//                         {activeItem.author}
//                       </h3>
//                       <p className="text-xs text-stone-500">
//                         {activeItem.timeAgo || "Verified Client"}
//                       </p>
//                     </div>
//                   </div>

//                   <Link
//                     to="/contact"
//                     className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[1.5px] text-[#EA580C] transition hover:text-[#1C1917]"
//                   >
//                     <span>Book Consultation</span>
//                     <ArrowUpRight size={15} />
//                   </Link>
//                 </div>
//               </article>

//               <div className="flex flex-col justify-between gap-4 lg:col-span-5">
//                 <div className="flex flex-col gap-3.5">
//                   {switcherItems.map((item, idx) => {
//                     const isSelected = item.originalIndex === currentIdx;
//                     const itemInitials = getInitials(item.author);

//                     return (
//                       <button
//                         key={`${item.author || "item"}-${item.originalIndex}-${idx}`}
//                         type="button"
//                         onClick={() => selectReview(item.originalIndex)}
//                         className={`group relative w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
//                           isSelected
//                             ? "border-[#EA580C] bg-[#1C1917] text-white shadow-[0_14px_30px_rgba(28,25,23,0.14)]"
//                             : "border-stone-200/90 bg-[#FAF8F4]/70 text-[#1C1917] hover:border-[#EA580C]/70 hover:bg-[#FFF7ED]"
//                         }`}
//                       >
//                         <div className="flex items-start justify-between gap-3">
//                           <div className="flex items-center gap-3">
//                             <div
//                               className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//                                 isSelected
//                                   ? "bg-[#EA580C] text-white"
//                                   : "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200"
//                               }`}
//                             >
//                               {itemInitials}
//                             </div>

//                             <div>
//                               <p
//                                 className={`text-sm font-bold ${
//                                   isSelected ? "text-white" : "text-[#1C1917]"
//                                 }`}
//                               >
//                                 {item.author}
//                               </p>
//                               <p
//                                 className={`text-xs ${
//                                   isSelected
//                                     ? "text-[#FDBA74]"
//                                     : "text-stone-500"
//                                 }`}
//                               >
//                                 {item.role || item.timeAgo || "Verified Client"}
//                               </p>
//                             </div>
//                           </div>

//                           <span
//                             className={`text-[11px] font-bold uppercase tracking-wider ${
//                               isSelected ? "text-[#F97316]" : "text-stone-400"
//                             }`}
//                           >
//                             0{item.originalIndex + 1}
//                           </span>
//                         </div>

//                         <p
//                           className={`mt-3 line-clamp-2 text-xs leading-6 ${
//                             isSelected ? "text-stone-200" : "text-stone-600"
//                           }`}
//                         >
//                           &ldquo;{item.quote}&rdquo;
//                         </p>
//                       </button>
//                     );
//                   })}
//                 </div>

//                 <div className="flex items-center justify-between rounded-2xl border border-orange-200/80 bg-[#FFF7ED] px-5 py-4">
//                   <div>
//                     <p className="text-sm font-bold text-[#1C1917]">
//                       4.9 / 5 Average Rating
//                     </p>
//                     <p className="text-xs text-stone-600">
//                       Trusted by families &amp; property investors
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-0.5 text-[#F97316]">
//                     {[0, 1, 2, 3, 4].map((star) => (
//                       <Star
//                         key={star}
//                         size={14}
//                         className="fill-[#F97316] text-[#F97316]"
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-10 flex items-center justify-center gap-2.5">
//               {reviewList.map((item, idx) => {
//                 const isActive = idx === currentIdx;
//                 return (
//                   <button
//                     key={`${item.author || "dot"}-${idx}`}
//                     type="button"
//                     onClick={() => selectReview(idx)}
//                     aria-label={`View testimonial from ${item.author || "client"}`}
//                     className={`h-2.5 rounded-full transition-all duration-300 ${
//                       isActive
//                         ? "w-8 bg-[#EA580C]"
//                         : "w-2.5 bg-stone-300 hover:bg-[#F97316]/60"
//                     }`}
//                   />
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* QUICK SITE VISIT & CALLBACK ENQUIRY */}
//         <section
//           id="contact"
//           aria-label="Schedule a Site Visit"
//           className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-7xl rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FFEDD5]/60 p-7 shadow-sm sm:p-12">
//             <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
//               <div className="lg:col-span-6">
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                   <Calendar size={14} />
//                   <span>Book a Site Visit</span>
//                 </span>
//                 <h2 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
//                   Ready To Shortlist Your{" "}
//                   <span className="italic text-[#EA580C]">Next Space?</span>
//                 </h2>
//                 <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
//                   Share your name, phone number, and preferred area—our advisory
//                   team will connect with suitable options and visit timings.
//                 </p>

//                 <div className="mt-6 space-y-2.5 text-sm font-medium text-stone-700">
//                   <p className="flex items-center gap-2">
//                     <CheckCircle2 size={17} className="text-[#EA580C]" />
//                     <span>Guided site visits &amp; property walkthroughs</span>
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <CheckCircle2 size={17} className="text-[#EA580C]" />
//                     <span>Clear pricing &amp; location comparisons</span>
//                   </p>
//                 </div>
//               </div>

//               <div className="lg:col-span-6">
//                 <form
//                   onSubmit={handleSubmit}
//                   className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-md sm:p-7"
//                 >
//                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                     <input
//                       type="text"
//                       required
//                       value={siteVisitForm.name}
//                       onChange={(e) =>
//                         setSiteVisitForm({
//                           ...siteVisitForm,
//                           name: e.target.value,
//                         })
//                       }
//                       placeholder="Your Full Name"
//                       className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                     />
//                     <input
//                       type="tel"
//                       required
//                       value={siteVisitForm.phone}
//                       onChange={(e) =>
//                         setSiteVisitForm({
//                           ...siteVisitForm,
//                           phone: e.target.value,
//                         })
//                       }
//                       placeholder="Phone Number"
//                       className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                     />
//                   </div>
//                   <input
//                     type="text"
//                     value={siteVisitForm.requirement}
//                     onChange={(e) =>
//                       setSiteVisitForm({
//                         ...siteVisitForm,
//                         requirement: e.target.value,
//                       })
//                     }
//                     placeholder="Preferred Location or Property Type (e.g. 3 BHK, Villa, Plot)"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
//                   />
//                   <button
//                     type="submit"
//                     className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
//                   >
//                     <span>Request Callback</span>
//                     <ArrowRight size={17} />
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* LAST SECTION: FAQ ACCORDION */}
//         <section
//           id="faq"
//           aria-label="Frequently Asked Questions"
//           className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 md:px-10 md:py-24"
//         >
//           <div className="mx-auto max-w-4xl">
//             <div className="text-center">
//               <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
//                 <HelpCircle size={14} />
//                 <span>Common Questions</span>
//               </span>
//               <h2 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
//                 Frequently Asked{" "}
//                 <span className="italic text-[#EA580C]">Questions</span>
//               </h2>
//               <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
//                 Clear answers about site visits, property shortlisting, and how
//                 we support buyers and investors.
//               </p>
//             </div>

//             <div className="mt-10 space-y-3.5">
//               {faqItems.map((item, idx) => {
//                 const isOpen = openFaqIdx === idx;
//                 return (
//                   <div
//                     key={item.question}
//                     className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
//                       isOpen
//                         ? "border-[#EA580C] bg-[#FFF7ED]/60 shadow-sm"
//                         : "border-stone-200/90 bg-[#FAF8F4] hover:border-[#EA580C]/60"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
//                       aria-expanded={isOpen}
//                       className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
//                     >
//                       <span className="text-sm font-bold text-[#1C1917] sm:text-base">
//                         {item.question}
//                       </span>
//                       <ChevronDown
//                         size={19}
//                         className={`shrink-0 text-[#EA580C] transition-transform duration-300 ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>

//                     {isOpen && (
//                       <div className="border-t border-stone-200/70 px-6 pb-5 pt-3 text-sm leading-7 text-stone-600">
//                         {item.answer}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* PROPERTY QUICK DETAILS MODAL */}
//       {activePropertyModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
//           <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl">
//             <div className="relative h-52 w-full">
//               <img
//                 src={activePropertyModal.image}
//                 alt={activePropertyModal.title}
//                 className="h-full w-full object-cover"
//               />
//               <button
//                 type="button"
//                 aria-label="Close property details"
//                 onClick={() => setActivePropertyModal(null)}
//                 className="absolute right-4 top-4 rounded-full bg-white/95 p-2 text-[#1C1917] shadow hover:bg-white"
//               >
//                 <X size={18} />
//               </button>
//               <span className="absolute bottom-4 left-4 rounded-full bg-[#EA580C] px-4 py-1 text-sm font-bold text-white">
//                 {activePropertyModal.price}
//               </span>
//             </div>

//             <div className="p-6">
//               <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
//                 {activePropertyModal.category} • {activePropertyModal.corridor}
//               </span>
//               <h3 className="mt-1 text-2xl font-bold">
//                 {activePropertyModal.title}
//               </h3>
//               <p className="mt-1 text-sm text-stone-600">
//                 {activePropertyModal.location} — {activePropertyModal.specs}
//               </p>
//               <p className="mt-3 text-sm leading-6 text-stone-600">
//                 {activePropertyModal.description}
//               </p>

//               <div className="mt-6 flex justify-end gap-3 border-t border-stone-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setActivePropertyModal(null)}
//                   className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
//                 >
//                   Close
//                 </button>
//                 <a
//                   href="#contact"
//                   onClick={() => setActivePropertyModal(null)}
//                   className="rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
//                 >
//                   Book Visit
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </>
//   );
// }

// export default Home;







import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Quote,
  ArrowUpRight,
  Sparkles,
  Building2,
  ShieldCheck,
  Phone,
  MapPin,
  CheckCircle2,
  Compass,
  Calendar,
  HelpCircle,
  Globe,
  Video,
  Clock,
  Award,
  Layers,
  X,
} from "lucide-react";
import Footer from "../components/Footer";
import { useSiteData } from "../context/SiteDataContext";

const HERO_BG_IMAGE =
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=90";

const SHOWCASE_VIDEO_SRC =
  "https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-at-dusk-42860-large.mp4";

const SHOWCASE_VIDEO_POSTER =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85";

const SECOND_TESTIMONIAL_BG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85";

const FALLBACK_INTERIOR_GALLERY = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
];

const INITIAL_FEATURED_PROPERTIES = [
  {
    id: "prop-1",
    title: "The Grand Residence",
    category: "Luxury Villa",
    corridor: "Sector 88–126",
    location: "Sector 126, Mohali",
    price: "₹2.80 Cr",
    specs: "4 BHK • 3,200 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Spacious family villa in Sector 126 with bright living spaces, landscaped sit-outs, and smooth connectivity across Mohali and Tricity.",
  },
  {
    id: "prop-2",
    title: "Aerocity Avenue Kothi",
    category: "Independent Kothi",
    corridor: "Aerocity PR-7",
    location: "Aerocity (PR-7), Mohali",
    price: "₹3.45 Cr",
    specs: "4 BHK • 2,700 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Independent corner-style residence along Airport Road PR-7 with wide road frontage and quick access to the International Airport.",
  },
  {
    id: "prop-3",
    title: "Skyline Residency",
    category: "Modern Apartment",
    corridor: "Sector 66–82",
    location: "Sector 82, Mohali",
    price: "₹92 Lac",
    specs: "3 BHK • 1,650 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Well-ventilated apartment near Sector 82 and IT City road, ideal for families and working professionals seeking everyday convenience.",
  },
];

const whyWorkPillars = [
  {
    num: "01",
    title: "Local Tricity Clarity",
    desc: "Practical insights into sectors, road connectivity, neighborhood maturity, and surrounding infrastructure before you commit.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Curated, Not Cluttered",
    desc: "We share focused options matched to your real budget and timeline instead of flooding you with mismatched listings.",
    icon: Layers,
  },
  {
    num: "03",
    title: "Honest Price & Process",
    desc: "Clear discussions on pricing, payment milestones, and documentation checkpoints—zero pushy sales tactics.",
    icon: ShieldCheck,
  },
  {
    num: "04",
    title: "End-to-End Coordination",
    desc: "From first site visit to developer/seller follow-ups and handover milestones, one dedicated team stays responsive.",
    icon: Award,
  },
];

const howWeHelpProfiles = [
  {
    id: "buyers",
    label: "Home & Plot Buyers",
    headline: "Find A Space That Fits Your Family & Future.",
    points: [
      "Shortlist apartments, independent kothis, villas, and residential plots by budget and lifestyle.",
      "Compare connectivity to schools, hospitals, IT hubs, and major Tricity roads.",
      "Coordinate guided site visits and transparent next steps toward booking.",
    ],
  },
  {
    id: "investors",
    label: "Investors",
    headline: "Evaluate Corridors With Practical Market Context.",
    points: [
      "Explore emerging residential and commercial pockets across Mohali and growth belts.",
      "Assess holding horizon, rental demand, and developer track record clearly.",
      "Get organized comparisons so you can act on opportunities with confidence.",
    ],
  },
  {
    id: "owners",
    label: "Property Owners & Sellers",
    headline: "Position & Transition Your Property Smoothly.",
    points: [
      "Connect with genuine buyers or tenants looking in your specific sector.",
      "Receive clear feedback on market positioning and realistic inquiry follow-ups.",
      "Coordinate visits and closure milestones with minimal hassle.",
    ],
  },
];

const whereWeWorkAreas = [
  {
    zone: "Aerocity & PR-7",
    subtitle: "Airport Road & Plotted Belt",
    detail:
      "Wide avenues, planned residential blocks, and direct access toward the International Airport and Zirakpur/Mohali links.",
  },
  {
    zone: "Sector 66–82",
    subtitle: "IT City & Commercial Hub",
    detail:
      "Active residential and commercial pockets near IT hubs, educational institutions, and everyday urban conveniences.",
  },
  {
    zone: "Sector 88–126",
    subtitle: "Established Residential & Plotted Sectors",
    detail:
      "Popular family neighborhoods offering villas, builder floors, apartments, and plots with growing civic amenities.",
  },
  {
    zone: "New Chandigarh & Tricity",
    subtitle: "Foothill Expansion & Nearby Belts",
    detail:
      "Lower-density surroundings and broader Tricity options for buyers balancing long-term value and peaceful living.",
  },
];

const buyingSteps = [
  {
    step: "01",
    tag: "Discovery & Brief",
    title: "Share Your Requirement",
    desc: "Tell us your preferred sector in Mohali, budget range, and whether you are looking for a home, plot, or investment.",
    checkpoint: "Budget, corridor & possession alignment",
  },
  {
    step: "02",
    tag: "Shortlist & Walkthrough",
    title: "Curated Shortlist & Site Visit",
    desc: "Compare matching properties with clear pricing and visit on-site—or join a live video walkthrough from anywhere.",
    checkpoint: "Side-by-side comparison & guided visits",
  },
  {
    step: "03",
    tag: "Closure & Care",
    title: "Clarity Until Handover",
    desc: "We stay involved through documentation checks, bank/loan coordination, and final possession milestones.",
    checkpoint: "Smooth paperwork & post-move support",
  },
];

const INITIAL_TESTIMONIALS = [
  {
    quote:
      "I had an exceptional experience working with VIRSAA PROPERTIES for my real estate investment. They provided insightful guidance on the best developers, prime locations, and profitable opportunities, ensuring I made a well-informed decision. Their professionalism and commitment to securing the best deal truly set them apart. I highly recommend them to anyone looking to invest in the real estate market!",
    author: "Raviraj M K",
    role: "Property Investor",
    image: SECOND_TESTIMONIAL_BG,
  },
  {
    quote:
      "Finding a home that fits both lifestyle and long-term value can be overwhelming, but the team made the entire process effortless. From site visits to paperwork, every detail was handled with honesty, clarity, and prompt follow-ups.",
    author: "Ananya Sharma",
    role: "Homebuyer",
    image: SECOND_TESTIMONIAL_BG,
  },
  {
    quote:
      "Transparent advice, zero pressure, and deep market knowledge. Whether you are buying your first apartment or planning a commercial investment, their guidance gives you complete confidence at every stage.",
    author: "Vikramaditya Nair",
    role: "Commercial Client",
    image: SECOND_TESTIMONIAL_BG,
  },
];

const faqItems = [
  {
    question: "How does Virsaa Properties help shortlist the right property?",
    answer:
      "We start by understanding your exact budget, timeline, family or investment goals, and preferred location—then share a focused shortlist of matching options instead of overwhelming you with irrelevant listings.",
  },
  {
    question: "Can I schedule a guided site visit or remote walkthrough?",
    answer:
      "Yes. You can book an in-person site visit at a convenient time or request a live video walkthrough if you are outside the city or shortlisting remotely.",
  },
  {
    question: "Do you assist with both residential homes and investment properties?",
    answer:
      "Yes. Our team guides homebuyers looking for apartments, villas, or plots as well as investors evaluating commercial spaces and long-term growth corridors.",
  },
  {
    question: "What kind of support do you provide after shortlisting a property?",
    answer:
      "We help coordinate developer or seller discussions, basic documentation and approval checkpoints, loan/bank alignment where needed, and smooth progression toward handover.",
  },
  {
    question: "How do I get a quick callback or consultation?",
    answer:
      "You can fill out the callback form in the hero or contact section above, click Call us, or visit our Contact page to speak directly with an advisor.",
  },
];

const matchesZoneFilter = (prop, zone) => {
  if (zone === "All") return true;
  const corridor = (prop.corridor || "").toLowerCase();
  const location = (prop.location || "").toLowerCase();
  if (zone === "Aerocity PR-7") {
    return (
      corridor.includes("aerocity") ||
      location.includes("aerocity") ||
      corridor.includes("pr-7")
    );
  }
  if (zone === "Sector 66–82") {
    return (
      corridor.includes("66") ||
      corridor.includes("82") ||
      location.includes("66") ||
      location.includes("82") ||
      corridor.includes("it city")
    );
  }
  if (zone === "Sector 88–126") {
    return (
      corridor.includes("88") ||
      corridor.includes("126") ||
      location.includes("88") ||
      location.includes("126")
    );
  }
  return (
    corridor === zone.toLowerCase() || location.includes(zone.toLowerCase())
  );
};

function Home() {
  const {
    properties: storeProperties,
    testimonials: storeTestimonials,
    pages: storePages,
    addEnquiry,
  } = useSiteData();

  const allProperties = useMemo(() => {
    const incoming = Array.isArray(storeProperties) ? storeProperties : [];
    const seen = new Set();
    const combined = [];
    for (const item of [...incoming, ...INITIAL_FEATURED_PROPERTIES]) {
      const key = String(item._id || item.id || item.title).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const existingGallery = Array.isArray(item.gallery)
          ? item.gallery.filter(Boolean)
          : [];
        const gallery =
          existingGallery.length >= 3
            ? existingGallery.slice(0, 3)
            : [
                ...existingGallery,
                ...FALLBACK_INTERIOR_GALLERY.filter(
                  (img) => img !== item.image,
                ),
              ].slice(0, 3);

        combined.push({
          ...item,
          id: item._id || item.id,
          category: item.category || "Curated Residence",
          corridor: item.corridor || item.location || "Mohali",
          location: item.location || item.corridor || "Mohali",
          specs: item.specs || "Modern Mohali Layout",
          gallery,
          description:
            item.description ||
            "Curated property option across Mohali with clear location and pricing details.",
        });
      }
    }
    return combined;
  }, [storeProperties]);

  const allTestimonials = useMemo(() => {
    const incoming = Array.isArray(storeTestimonials) ? storeTestimonials : [];
    const mappedAdmin = incoming
      .filter((t) => t && (t.quote || t.client || t.author))
      .map((t) => ({
        quote: t.quote || "",
        author: t.client || t.author || "Verified Client",
        role: t.location || t.role || "Mohali Client",
        image: t.image || SECOND_TESTIMONIAL_BG,
      }));
    return [...mappedAdmin, ...INITIAL_TESTIMONIALS];
  }, [storeTestimonials]);

  const homeCopy = storePages?.home || {};

  const videoSlotRef = useRef(null);
  const [isVideoFixed, setIsVideoFixed] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState("All");
  const [activePropertyModal, setActivePropertyModal] = useState(null);
  const [activeModalImageIdx, setActiveModalImageIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeHelpTab, setActiveHelpTab] = useState("buyers");
  const [activeWorkZoneIdx, setActiveWorkZoneIdx] = useState(0);

  const [heroContact, setHeroContact] = useState({
    name: "",
    phone: "",
    email: "",
    requirement: "",
  });
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  const [siteVisitForm, setSiteVisitForm] = useState({
    name: "",
    phone: "",
    requirement: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      if (!videoSlotRef.current) return;
      const rect = videoSlotRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const active = rect.top <= 0 && rect.bottom > windowHeight * 0.15;
      setIsVideoFixed(active);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroContactSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      name: heroContact.name,
      phone: heroContact.phone,
      email: heroContact.email,
      project: heroContact.requirement || "Hero Callback Request",
    });
    setHeroSubmitted(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      name: siteVisitForm.name || "Site Visit Visitor",
      phone: siteVisitForm.phone || "",
      project: siteVisitForm.requirement || "Site Visit Request",
    });
    setSiteVisitForm({ name: "", phone: "", requirement: "" });
    alert("Thank you! Your enquiry has been submitted.");
  };

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? allTestimonials.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    if (isTestimonialPaused || allTestimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === allTestimonials.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [isTestimonialPaused, allTestimonials.length]);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === allTestimonials.length - 1 ? 0 : prev + 1,
    );
  };

  const aboutTabs = [
    {
      id: "story",
      label: "Our Story",
      heading: "Rooted In Trust, Guided By Local Insight.",
      body:
        storePages?.about?.subtitle ||
        "Virsaa Properties was built with a simple belief: buying a home, plot, or commercial space should feel transparent, calm, and well-informed. We combine deep neighbourhood knowledge with honest advisory so every family and investor makes confident decisions.",
    },
    {
      id: "approach",
      label: "Our Approach",
      heading: "Curated Options Over Endless Listings.",
      body: "Instead of overwhelming you with mismatched properties, we listen carefully to your budget, location preference, and timeline—shortlisting only verified residential and commercial opportunities worth your time.",
    },
    {
      id: "promise",
      label: "Our Promise",
      heading: "Clarity From First Visit To Final Handover.",
      body: "From transparent price comparisons and guided site visits to RERA and documentation checkpoints, our team stands beside you at every milestone without high-pressure sales tactics.",
    },
  ];

  const [selectedAboutTab, setSelectedAboutTab] = useState("story");
  const activeAboutContent =
    aboutTabs.find((tab) => tab.id === selectedAboutTab) || aboutTabs[0];

  const highlights = [
    { value: "450+", label: "Families & Investors Guided" },
    { value: "100%", label: "Transparent Process" },
    { value: "15+", label: "Prime Growth Corridors" },
  ];

  const reviewList = allTestimonials;

  const currentIdx =
    typeof activeTestimonial === "number" &&
    activeTestimonial >= 0 &&
    activeTestimonial < reviewList.length
      ? activeTestimonial
      : 0;

  const goPrev = () => handlePrevTestimonial();
  const goNext = () => handleNextTestimonial();
  const selectReview = (idx) => setActiveTestimonial(idx);

  const activeItem = reviewList[currentIdx] || INITIAL_TESTIMONIALS[0];

  const getInitials = (name = "VP") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  const activeInitials = getInitials(activeItem.author);

  const switcherItems = Array.from(
    { length: Math.min(3, reviewList.length) },
    (_, i) => {
      const idx = (currentIdx + i) % reviewList.length;
      return { ...reviewList[idx], originalIndex: idx };
    },
  );

  // const visibleProperties = useMemo(
  //   () => allProperties.filter((p) => matchesZoneFilter(p, selectedCorridor)),
  //   [allProperties, selectedCorridor],
  // );


    const visibleProperties = useMemo(
    () => allProperties.filter((p) => matchesZoneFilter(p, selectedCorridor)),
    [allProperties, selectedCorridor],
  );

  const activeHelpProfile =
    howWeHelpProfiles.find((item) => item.id === activeHelpTab) ||
    howWeHelpProfiles[0];

  const activeWorkArea =
    whereWeWorkAreas[activeWorkZoneIdx] || whereWeWorkAreas[0];

  const modalPhotos = useMemo(() => {
    if (!activePropertyModal) return [];
    const interiorList = Array.isArray(activePropertyModal.gallery)
      ? activePropertyModal.gallery.filter(Boolean)
      : [];
    const combined = [activePropertyModal.image, ...interiorList].filter(Boolean);
    return Array.from(new Set(combined)).slice(0, 3);
  }, [activePropertyModal]);


// Arrow button

 const handlePrevModalPhoto = () => {
  if (!modalPhotos.length) return;
  setActiveModalImageIdx((prev) =>
    prev === 0 ? modalPhotos.length - 1 : prev - 1,
  );
};

const handleNextModalPhoto = () => {
  if (!modalPhotos.length) return;
  setActiveModalImageIdx((prev) =>
    prev === modalPhotos.length - 1 ? 0 : prev + 1,
  );
};


  return (
    <>
      <Navbar />

      <main className="overflow-x-clip bg-white">
        {/* HERO SECTION WITH RIGHT-SIDE CONTACT FORM */}
        <section className="relative z-10 flex min-h-[760px] items-center bg-[#1C1410]">
          <div className="absolute inset-0">
            <img
              src={HERO_BG_IMAGE}
              alt="Luxury modern villa by Virsaa Properties"
              className="h-full w-full object-cover object-center"
            />

            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(
                    ellipse 440px 220px at 14% 14%,
                    rgba(249, 115, 22, 0.28),
                    transparent 80%
                  ),
                  linear-gradient(
                    90deg,
                    rgba(22, 14, 10, 0.90) 0%,
                    rgba(22, 14, 10, 0.72) 55%,
                    rgba(22, 14, 10, 0.48) 100%
                  )
                `,
              }}
            ></div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pt-36">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* LEFT HERO COPY */}
              <div className="lg:col-span-7">
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FDBA74] backdrop-blur-md sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]"></span>
                  {homeCopy.heroBadge || "YOUR TRUSTED REAL ESTATE PARTNER"}
                </span>

                <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  {homeCopy.heroTitle || "Find Your"}
                  <span className="block text-[#F97316]">
                    {homeCopy.heroHighlight || "Dream Property"}
                  </span>
                  With Confidence.
                </h1>

                <p className="mb-9 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                  {homeCopy.heroSubtitle ||
                    "Discover exceptional properties and find a place that truly feels like home. We make your real estate journey simple, transparent and rewarding."}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#properties"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-4 font-semibold text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/45 active:scale-95"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

                    <span className="relative z-10">Explore Properties</span>
                    <ArrowRight
                      size={19}
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </a>

                  <a
                    href="#contact"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/60 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316] hover:shadow-lg hover:shadow-orange-500/25 active:scale-95"
                  >
                    <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-[#EA580C] to-[#F97316] transition-transform duration-300 ease-out group-hover:translate-y-0" />

                    <Phone
                      size={18}
                      className="relative z-10 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                    />
                    <span className="relative z-10">Call us</span>
                  </a>
                </div>
              </div>

              {/* RIGHT CONTACT FORM CARD */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-orange-200/80 bg-white p-6 text-[#1C1917] shadow-2xl sm:p-7">
                  <span className="text-[11px] font-bold uppercase tracking-[2.2px] text-[#EA580C]">
                    Quick Callback
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1917]">
                    Get Property Guidance
                  </h2>
                  <p className="mt-1 text-xs text-stone-600">
                    Share your contact details for curated options and visit
                    slots.
                  </p>

                  {heroSubmitted ? (
                    <div className="mt-5 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-5 text-center">
                      <CheckCircle2
                        size={28}
                        className="mx-auto text-[#EA580C]"
                      />
                      <p className="mt-2 text-sm font-bold text-[#1C1917]">
                        Enquiry Submitted
                      </p>
                      <p className="mt-1 text-xs text-stone-600">
                        Our team will reach out to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setHeroSubmitted(false);
                          setHeroContact({
                            name: "",
                            phone: "",
                            email: "",
                            requirement: "",
                          });
                        }}
                        className="mt-4 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
                      >
                        Send Another
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleHeroContactSubmit}
                      className="mt-4 space-y-3"
                    >
                      <input
                        type="text"
                        required
                        value={heroContact.name}
                        onChange={(e) =>
                          setHeroContact({
                            ...heroContact,
                            name: e.target.value,
                          })
                        }
                        placeholder="Full Name"
                        className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                      />

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="tel"
                          required
                          value={heroContact.phone}
                          onChange={(e) =>
                            setHeroContact({
                              ...heroContact,
                              phone: e.target.value,
                            })
                          }
                          placeholder="Phone Number"
                          className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                        />
                        <input
                          type="email"
                          required
                          value={heroContact.email}
                          onChange={(e) =>
                            setHeroContact({
                              ...heroContact,
                              email: e.target.value,
                            })
                          }
                          placeholder="Email Address"
                          className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={heroContact.requirement}
                        onChange={(e) =>
                          setHeroContact({
                            ...heroContact,
                            requirement: e.target.value,
                          })
                        }
                        placeholder="Preferred location, BHK / plot size, or budget..."
                        className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                      />

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
                      >
                        <span>Request Callback</span>
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#1C1410]/50 to-transparent"></div>
        </section>

        {/* ABOUT VIRSAA SECTION */}
        <section
          id="about"
          aria-label="About Virsaa Properties"
          className="relative z-10 overflow-hidden bg-white py-16 font-sans text-[#1C1917] md:py-24"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] bg-[#FAF8F4] lg:block" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col lg:col-span-6">
                <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_20px_50px_rgba(28,25,23,0.10)] sm:min-h-[500px]">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                    alt="Warm modern interior by Virsaa Properties"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/15 to-transparent" />

                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#1C1917]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#FDBA74] backdrop-blur-xs">
                      <Sparkles size={13} className="text-[#F97316]" />
                      <span>Virsaa Legacy</span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto grid grid-cols-1 items-end gap-4 p-5 sm:grid-cols-12 sm:p-6">
                    <div className="flex items-center gap-3.5 rounded-2xl border border-orange-200/80 bg-[#FFF7ED]/95 px-4 py-3.5 shadow-lg backdrop-blur-xs sm:col-span-6">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <p className="text-lg font-bold leading-none text-[#1C1917]">
                          10+ Years
                        </p>
                        <p className="mt-1 text-xs font-medium text-stone-600">
                          Trusted Property Advisory
                        </p>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border-2 border-white/90 bg-white shadow-lg sm:col-span-6">
                      <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                        alt="Architectural Interior & Advisory"
                        className="h-28 w-full object-cover object-center sm:h-32"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
                    About Virsaa Properties
                  </span>

                  <h2 className="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                    {storePages?.about?.title || (
                      <>
                        Building Confidence In Every{" "}
                        <span className="italic text-[#EA580C]">Property</span>{" "}
                        Move.
                      </>
                    )}
                  </h2>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {aboutTabs.map((tab) => {
                      const isActive = tab.id === selectedAboutTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSelectedAboutTab(tab.id)}
                          className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[1.4px] transition ${
                            isActive
                              ? "bg-[#1C1917] text-white shadow-xs"
                              : "border border-stone-200 bg-[#FAF8F4] text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-2xl border border-stone-200/80 bg-[#FAF8F4] p-6">
                    <h3 className="text-lg font-bold text-[#1C1917]">
                      {activeAboutContent.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-stone-600 sm:text-base">
                      {activeAboutContent.body}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="grid grid-cols-3 gap-3.5">
                    {highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-stone-200/90 bg-white p-4 text-center shadow-2xs transition hover:border-[#EA580C]"
                      >
                        <p className="text-xl font-bold text-[#EA580C] sm:text-2xl">
                          {item.value}
                        </p>
                        <p className="mt-1 text-[11px] font-medium leading-4 text-stone-600 sm:text-xs">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#F97316] hover:to-[#EA580C]"
                    >
                      <span>Discover Our Story</span>
                      <ArrowUpRight size={16} />
                    </Link>

                    <div className="flex items-center gap-2 text-xs font-semibold text-stone-600">
                      <ShieldCheck size={17} className="text-[#EA580C]" />
                      <span>RERA-Aligned &amp; Client-First Advisory</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MODERN SECTION 1: WHY WORK WITH US */}
        <section
          id="why-work-with-us"
          aria-label="Why Work With Us"
          className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-stone-200/90 pb-8 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                  <Sparkles size={13} />
                  <span>Why Work With Us</span>
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Thoughtful Guidance{" "}
                  <span className="italic text-[#EA580C]">At Every Step</span>
                </h2>
              </div>

              <p className="max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                Real estate decisions deserve grounded information, clear
                communication, and curated options aligned with your real goals.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyWorkPillars.map((pillar) => {
                const IconComp = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl hover:shadow-orange-600/10"
                  >
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 items-center rounded-full bg-[#FFF7ED] px-3 text-xs font-extrabold tracking-widest text-[#EA580C] ring-1 ring-orange-200/80">
                          {pillar.num}
                        </span>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF8F4] text-[#EA580C] ring-1 ring-stone-200/80 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#EA580C] group-hover:to-[#F97316] group-hover:text-white group-hover:ring-0">
                          <IconComp size={20} />
                        </div>
                      </div>

                      <h3 className="mt-6 text-lg font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-stone-600">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURED MOHALI PROPERTIES */}
        {/* <section
          id="properties"
          aria-label="Featured Properties"
          className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C]">
                  <Compass size={14} />
                  <span>Handpicked Selection</span>
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
                  Featured <span className="italic text-[#EA580C]">Properties</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Aerocity PR-7", "Sector 66–82", "Sector 88–126"].map(
                  (zone) => {
                    const active = selectedCorridor === zone;
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setSelectedCorridor(zone)}
                        className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                          active
                            ? "bg-[#EA580C] text-white shadow-sm"
                            : "border border-stone-200 bg-[#FAF8F4] text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                        }`}
                      >
                        {zone === "All" ? "All Zones" : zone}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
              {visibleProperties.map((prop) => (
                <article
                  key={prop.id}
                  onClick={() => {
                    setActiveModalImageIdx(0);
                    setActivePropertyModal(prop);
                  }}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-white hover:shadow-xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-xs">
                      {prop.category}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-xl bg-[#1C1917]/90 px-3.5 py-1.5 text-sm font-bold text-white">
                      {prop.price}
                    </span>
                  </div>

                  {/* 3 Interior / Detail Preview Strip */}
                  {/* <div className="grid grid-cols-3 gap-1.5 border-b border-stone-200/70 bg-white px-4 py-2.5">
                    {(prop.gallery || FALLBACK_INTERIOR_GALLERY)
                      .slice(0, 3)
                      .map((imgUrl, idx) => (
                        <img
                          key={`${prop.id}-thumb-${idx}`}
                          src={imgUrl}
                          alt={`${prop.title} interior ${idx + 1}`}
                          loading="lazy"
                          className="h-12 w-full rounded-lg object-cover"
                        />
                      ))}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
                        {prop.title}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-600">
                        <MapPin size={14} className="shrink-0 text-[#EA580C]" />
                        <span>{prop.location}</span>
                      </p>
                      <p className="mt-3 text-xs font-semibold text-stone-500">
                        {prop.specs}
                      </p>
                      <p className="mt-2.5 text-sm leading-6 text-stone-600">
                        {prop.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalImageIdx(0);
                          setActivePropertyModal(prop);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C] hover:text-[#1C1917]"
                      >
                        <span>View 4 Photos</span>
                        <ArrowUpRight size={15} />
                      </button>
                      <a
                        href="#contact"
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-lg bg-[#FFF7ED] px-3.5 py-2 text-xs font-bold text-[#EA580C] ring-1 ring-orange-200 transition hover:bg-[#EA580C] hover:text-white"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>  */}



<section
  id="properties"
  aria-label="Featured Properties"
  className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 md:px-10 md:py-24"
>
  <div className="mx-auto max-w-7xl">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C]">
          <Compass size={14} />
          <span>Handpicked Selection</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
          Featured <span className="italic text-[#EA580C]">Properties</span>
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Aerocity PR-7", "Sector 66–82", "Sector 88–126"].map(
          (zone) => {
            const active = selectedCorridor === zone;
            return (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedCorridor(zone)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#EA580C] text-white shadow-sm"
                    : "border border-stone-200 bg-[#FAF8F4] text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                }`}
              >
                {zone === "All" ? "All Zones" : zone}
              </button>
            );
          },
        )}
      </div>
    </div>

    <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
      {visibleProperties.map((prop) => (
        <article
          key={prop.id}
          onClick={() => {
            setActiveModalImageIdx(0);
            setActivePropertyModal(prop);
          }}
          className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-white hover:shadow-xl"
        >
          <div className="relative h-56 w-full overflow-hidden">
            <img
              src={prop.image}
              alt={prop.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] shadow-xs">
              {prop.category}
            </span>
            <span className="absolute bottom-4 right-4 rounded-xl bg-[#1C1917]/90 px-3.5 py-1.5 text-sm font-bold text-white">
              {prop.price}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <h3 className="text-xl font-bold text-[#1C1917] transition group-hover:text-[#EA580C]">
                {prop.title}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-600">
                <MapPin size={14} className="shrink-0 text-[#EA580C]" />
                <span>{prop.location}</span>
              </p>
              <p className="mt-3 text-xs font-semibold text-stone-500">
                {prop.specs}
              </p>
              <p className="mt-2.5 text-sm leading-6 text-stone-600">
                {prop.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModalImageIdx(0);
                  setActivePropertyModal(prop);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C] hover:text-[#1C1917]"
              >
                <span>View 3 Photos</span>
                <ArrowUpRight size={15} />
              </button>
              <a
                href="#contact"
                onClick={(e) => e.stopPropagation()}
                className="rounded-lg bg-[#FFF7ED] px-3.5 py-2 text-xs font-bold text-[#EA580C] ring-1 ring-orange-200 transition hover:bg-[#EA580C] hover:text-white"
              >
                Enquire
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>






        {/* LIGHT SECTION: WHAT WE DO — OUR EXPERTISE */}
        <section
          id="experts"
          className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 border-b border-stone-200/90 pb-10 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                  What We Do
                </span>

                <h2 className="mt-4 font-serif text-4xl font-bold text-[#1C1917] md:text-5xl">
                  Our <span className="italic text-[#EA580C]">Expertise</span>
                </h2>
              </div>

              <p className="max-w-xl text-base leading-8 text-stone-600">
                At Virsaa Properties, we focus on what matters most — delivering
                reliable real estate solutions built around your needs.
              </p>
            </div>

            <div className="mt-12 grid items-stretch gap-7 md:grid-cols-3">
              {/* CARD 1 */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold tracking-widest text-[#EA580C] ring-1 ring-orange-200">
                      01 • ADVISORY
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 17h12l7 5 8 1 5 5-3 3-10-2-7-5" />
                        <path d="M9 17v15h10V17" />
                        <path d="M19 32l9 8 7-1 5 3-3 5-11 4-13-8" />
                        <path d="M40 28l7-7 6 5-7 8" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
                    Buy &amp; Sell Properties
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                    We assist with buying and selling residential and commercial
                    properties, ensuring a smooth and transparent process from
                    start to finish.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
                >
                  <span>LEARN MORE</span>
                  <span className="text-lg transition-transform group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>

              {/* CARD 2 */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-orange-200/90 bg-gradient-to-b from-[#FFF7ED] to-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#EA580C] px-3.5 py-1 text-xs font-bold tracking-widest text-white">
                      02 • STRATEGY
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#EA580C] ring-1 ring-orange-200 transition group-hover:bg-[#EA580C] group-hover:text-white">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M8 52V19l15-5v38" />
                        <path d="M23 52V8l13 4v40" />
                        <path d="M36 52V25h9v27" />
                        <path d="M39 18c-5 5-8 10-8 16 0 8 6 13 13 13s13-5 13-13c0-6-6-14-13-20z" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
                    Investment Guidance
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                    Whether you&apos;re a first-time investor or growing your
                    portfolio, we provide expert guidance backed by market
                    research and valuable insights.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-between border-t border-orange-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
                >
                  <span>LEARN MORE</span>
                  <span className="text-lg transition-transform group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>

              {/* CARD 3 */}
              <div className="group relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold tracking-widest text-[#EA580C] ring-1 ring-orange-200">
                      03 • CARE
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 8h29l8 8v14" />
                        <path d="M16 18h17M16 24h15" />
                        <rect x="8" y="34" width="22" height="22" rx="2" />
                        <circle cx="48" cy="49" r="8" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-bold text-[#1C1917]">
                    Property Management
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                    We offer reliable property management support, including
                    tenant coordination, maintenance and regular updates to make
                    property ownership easier.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] transition hover:text-[#1C1917]"
                >
                  <span>LEARN MORE</span>
                  <span className="text-lg transition-transform group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* MODERN SECTION 2: HOW WE HELP */}
        <section
          id="how-we-help"
          aria-label="How We Help"
          className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                  How We Help
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Tailored Support{" "}
                  <span className="italic text-[#EA580C]">For Your Goal</span>
                </h2>
              </div>

              <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-1.5">
                {howWeHelpProfiles.map((profile) => {
                  const active = profile.id === activeHelpTab;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setActiveHelpTab(profile.id)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 ${
                        active
                          ? "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm"
                          : "text-stone-600 hover:bg-white hover:text-[#EA580C]"
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#FFF7ED] via-[#FAF8F4] to-white p-7 shadow-md shadow-orange-950/5 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                    {activeHelpProfile.label}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
                    {activeHelpProfile.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    Every requirement is approached with practical local context,
                    clear comparisons, and steady follow-through.
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
                  >
                    <span>Discuss Your Requirement</span>
                    <ArrowRight size={15} />
                  </a>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  {activeHelpProfile.points.map((pt, index) => (
                    <div
                      key={pt}
                      className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-xs font-extrabold text-[#EA580C] ring-1 ring-orange-200">
                        0{index + 1}
                      </span>
                      <p className="text-sm font-medium leading-6 text-[#1C1917]">
                        {pt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MODERN SECTION 3: WHERE WE WORK */}
        <section
          id="where-we-work"
          aria-label="Where We Work"
          className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                  <MapPin size={13} />
                  <span>Where We Work</span>
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Key Corridors{" "}
                  <span className="italic text-[#EA580C]">Across Mohali</span>
                </h2>
              </div>

              <p className="max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                Select a corridor card to preview neighborhood character,
                connectivity highlights, and advisory focus.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {whereWeWorkAreas.map((area, idx) => {
                  const selected = idx === activeWorkZoneIdx;
                  return (
                    <button
                      key={area.zone}
                      type="button"
                      onClick={() => setActiveWorkZoneIdx(idx)}
                      className={`group rounded-2xl border p-5 text-left transition-all duration-200 ${
                        selected
                          ? "border-[#EA580C] bg-white shadow-lg shadow-orange-600/10 ring-2 ring-[#EA580C]/20"
                          : "border-stone-200/90 bg-white/85 hover:border-[#EA580C]/70 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EA580C]">
                          0{idx + 1} • Corridor
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition ${
                            selected
                              ? "bg-[#EA580C]"
                              : "bg-stone-300 group-hover:bg-[#F97316]"
                          }`}
                        />
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-[#1C1917]">
                        {area.zone}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-stone-600">
                        {area.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-orange-200/90 bg-white p-7 shadow-md sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EA580C] ring-1 ring-orange-200">
                      <Compass size={13} />
                      <span>Active Corridor</span>
                    </span>
                    <span className="text-xs font-bold text-stone-400">
                      0{activeWorkZoneIdx + 1} / 0{whereWeWorkAreas.length}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
                    {activeWorkArea.zone}
                  </h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    {activeWorkArea.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-stone-600">
                    {activeWorkArea.detail}
                  </p>
                </div>

                <div className="mt-7 border-t border-stone-100 pt-5">
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-between rounded-xl bg-[#FAF8F4] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#1C1917] ring-1 ring-stone-200 transition hover:bg-[#EA580C] hover:text-white hover:ring-[#EA580C]"
                  >
                    <span>Explore Options In {activeWorkArea.zone}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MODERN SECTION 4: OVERSEAS BUYER DESK */}
        <section
          id="overseas-desk"
          aria-label="Overseas Buyer Desk"
          className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 text-[#1C1917] md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#FFF7ED] via-[#FAF8F4] to-white p-7 shadow-md shadow-orange-950/5 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[2.4px] text-[#EA580C] ring-1 ring-orange-200 shadow-2xs">
                  <Globe size={14} />
                  <span>Overseas Buyer Desk</span>
                </span>

                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  Buying From Abroad{" "}
                  <span className="italic text-[#EA580C]">Made Simple</span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
                  For NRIs and overseas buyers planning a home, plot, or
                  investment back home, our Overseas Buyer Desk coordinates
                  remote walkthroughs, clear updates, and family-friendly
                  scheduling across time zones.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
                  >
                    <span>Schedule Virtual Session</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
                <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                    <Video size={19} />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1C1917]">
                    Live Video Walkthroughs
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-stone-600">
                    Real-time site &amp; property tours from wherever you are.
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                    <Clock size={19} />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#1C1917]">
                    Flexible Time Slots
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-stone-600">
                    Calls and updates planned around your overseas schedule.
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition hover:border-[#EA580C]/60 sm:col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                      <ShieldCheck size={19} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#1C1917]">
                        Family &amp; Milestone Coordination
                      </h3>
                      <p className="mt-0.5 text-xs leading-6 text-stone-600">
                        Smooth coordination with your local family members,
                        documentation steps, and booking milestones.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIMPLE PROCESS — HOW WE GUIDE YOUR MOVE */}
        <section
          aria-label="Simple Process - How We Guide Your Move"
          className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-block rounded-full bg-[#FFF7ED] px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                  Simple Process
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
                  How We Guide{" "}
                  <span className="italic text-[#EA580C]">Your Move</span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {buyingSteps.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      activeStepIdx === idx
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "border border-stone-200 bg-white text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
                    }`}
                  >
                    Step {s.step}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-[2px] bg-gradient-to-r from-[#EA580C]/25 via-[#EA580C] to-[#EA580C]/25 md:block"
              />

              {buyingSteps.map((item, idx) => {
                const isSelected = activeStepIdx === idx;
                return (
                  <div
                    key={item.step}
                    onClick={() => setActiveStepIdx(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setActiveStepIdx(idx);
                      }
                    }}
                    className={`relative z-10 cursor-pointer rounded-3xl border p-8 transition-all duration-300 ${
                      isSelected
                        ? "border-[#EA580C] bg-[#FFF7ED] shadow-xl shadow-orange-600/10"
                        : "border-stone-200/90 bg-white hover:border-[#EA580C]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold transition ${
                          isSelected
                            ? "bg-[#EA580C] text-white shadow-md shadow-orange-600/30"
                            : "bg-[#1C1917] text-white"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#EA580C]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#1C1917]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      {item.desc}
                    </p>

                    <div className="mt-5 flex items-center gap-2 border-t border-stone-200/80 pt-4 text-xs font-semibold text-[#1C1917]">
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-[#EA580C]"
                      />
                      <span>{item.checkpoint}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* VIDEO SECTION ABOVE CLIENT STORIES */}
        <div
          ref={videoSlotRef}
          className="relative h-screen w-full overflow-hidden bg-[#102D50]"
        >
          <div
            className={
              isVideoFixed
                ? "fixed inset-0 z-0 h-screen w-full overflow-hidden bg-[#102D50]"
                : "relative h-full w-full overflow-hidden bg-[#102D50]"
            }
          >
            <video
              src={SHOWCASE_VIDEO_SRC}
              poster={SHOWCASE_VIDEO_POSTER}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1410]/70 via-[#1C1410]/20 to-transparent" />
            <div className="pointer-events-none absolute bottom-10 left-5 right-5 z-10 mx-auto max-w-7xl md:left-10 md:right-10">
              <span className="inline-block rounded-full bg-[#EA580C] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2.2px] text-white">
                Living Showcase
              </span>
              <p className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Spaces Designed For Modern Living
              </p>
            </div>
          </div>
        </div>

        {/* ================= CLIENT TESTIMONIALS SECTION ================= */}
        <section
          aria-label="What People Say About Us"
          onMouseEnter={() => {
            if (typeof setIsTestimonialPaused === "function") {
              setIsTestimonialPaused(true);
            }
          }}
          onMouseLeave={() => {
            if (typeof setIsTestimonialPaused === "function") {
              setIsTestimonialPaused(false);
            }
          }}
          className="relative z-10 overflow-hidden border-t border-stone-200/80 bg-white py-16 font-sans text-[#1C1917] md:py-24"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-[#EA580C]/10" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
                  Client Stories
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                  What People Say{" "}
                  <span className="italic text-[#EA580C]">About Us</span>
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <span className="mr-2 text-xs font-semibold uppercase tracking-[1.5px] text-stone-500">
                  0{currentIdx + 1} / 0{reviewList.length}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1917] shadow-xs transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <article className="relative flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-[#FAF8F4] p-7 shadow-[0_18px_45px_rgba(28,25,23,0.06)] sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {activeItem.role && (
                      <span className="inline-flex items-center rounded-full bg-[#FFF7ED] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[1.6px] text-[#EA580C] ring-1 ring-orange-200">
                        {activeItem.role}
                      </span>
                    )}

                    <div className="flex items-center gap-1">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className="fill-[#F97316] text-[#F97316]"
                        />
                      ))}
                    </div>
                  </div>

                  <Quote size={34} className="mt-6 text-[#FDBA74]" />

                  <blockquote className="mt-3 text-lg font-medium leading-8 text-[#1C1917] sm:text-xl sm:leading-9">
                    &ldquo;{activeItem.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200/80 pt-6">
                  <div className="flex items-center gap-3.5">
                    {activeItem.image ? (
                      <img
                        src={activeItem.image}
                        alt={activeItem.author}
                        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-[#EA580C]/30"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1C1917] text-sm font-bold text-[#FDBA74]">
                        {activeInitials}
                      </div>
                    )}

                    <div>
                      <h3 className="text-base font-bold text-[#1C1917]">
                        {activeItem.author}
                      </h3>
                      <p className="text-xs text-stone-500">
                        {activeItem.timeAgo || "Verified Client"}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[1.5px] text-[#EA580C] transition hover:text-[#1C1917]"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>

              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div className="flex flex-col gap-3.5">
                  {switcherItems.map((item, idx) => {
                    const isSelected = item.originalIndex === currentIdx;
                    const itemInitials = getInitials(item.author);

                    return (
                      <button
                        key={`${item.author || "item"}-${item.originalIndex}-${idx}`}
                        type="button"
                        onClick={() => selectReview(item.originalIndex)}
                        className={`group relative w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                          isSelected
                            ? "border-[#EA580C] bg-[#1C1917] text-white shadow-[0_14px_30px_rgba(28,25,23,0.14)]"
                            : "border-stone-200/90 bg-[#FAF8F4]/70 text-[#1C1917] hover:border-[#EA580C]/70 hover:bg-[#FFF7ED]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                isSelected
                                  ? "bg-[#EA580C] text-white"
                                  : "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200"
                              }`}
                            >
                              {itemInitials}
                            </div>

                            <div>
                              <p
                                className={`text-sm font-bold ${
                                  isSelected ? "text-white" : "text-[#1C1917]"
                                }`}
                              >
                                {item.author}
                              </p>
                              <p
                                className={`text-xs ${
                                  isSelected
                                    ? "text-[#FDBA74]"
                                    : "text-stone-500"
                                }`}
                              >
                                {item.role || item.timeAgo || "Verified Client"}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider ${
                              isSelected ? "text-[#F97316]" : "text-stone-400"
                            }`}
                          >
                            0{item.originalIndex + 1}
                          </span>
                        </div>

                        <p
                          className={`mt-3 line-clamp-2 text-xs leading-6 ${
                            isSelected ? "text-stone-200" : "text-stone-600"
                          }`}
                        >
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-orange-200/80 bg-[#FFF7ED] px-5 py-4">
                  <div>
                    <p className="text-sm font-bold text-[#1C1917]">
                      4.9 / 5 Average Rating
                    </p>
                    <p className="text-xs text-stone-600">
                      Trusted by families &amp; property investors
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#F97316]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        className="fill-[#F97316] text-[#F97316]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-center gap-2.5">
              {reviewList.map((item, idx) => {
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={`${item.author || "dot"}-${idx}`}
                    type="button"
                    onClick={() => selectReview(idx)}
                    aria-label={`View testimonial from ${item.author || "client"}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#EA580C]"
                        : "w-2.5 bg-stone-300 hover:bg-[#F97316]/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* QUICK SITE VISIT & CALLBACK ENQUIRY */}
        <section
          id="contact"
          aria-label="Schedule a Site Visit"
          className="relative z-10 border-t border-stone-200/80 bg-[#FAF8F4] px-5 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-7xl rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FFEDD5]/60 p-7 shadow-sm sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                  <Calendar size={14} />
                  <span>Book a Site Visit</span>
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                  Ready To Shortlist Your{" "}
                  <span className="italic text-[#EA580C]">Next Space?</span>
                </h2>
                <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
                  Share your name, phone number, and preferred area—our advisory
                  team will connect with suitable options and visit timings.
                </p>

                <div className="mt-6 space-y-2.5 text-sm font-medium text-stone-700">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#EA580C]" />
                    <span>Guided site visits &amp; property walkthroughs</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#EA580C]" />
                    <span>Clear pricing &amp; location comparisons</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-md sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={siteVisitForm.name}
                      onChange={(e) =>
                        setSiteVisitForm({
                          ...siteVisitForm,
                          name: e.target.value,
                        })
                      }
                      placeholder="Your Full Name"
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                    />
                    <input
                      type="tel"
                      required
                      value={siteVisitForm.phone}
                      onChange={(e) =>
                        setSiteVisitForm({
                          ...siteVisitForm,
                          phone: e.target.value,
                        })
                      }
                      placeholder="Phone Number"
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                    />
                  </div>
                  <input
                    type="text"
                    value={siteVisitForm.requirement}
                    onChange={(e) =>
                      setSiteVisitForm({
                        ...siteVisitForm,
                        requirement: e.target.value,
                      })
                    }
                    placeholder="Preferred Location or Property Type (e.g. 3 BHK, Villa, Plot)"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:bg-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:from-[#C2410C] hover:to-[#EA580C]"
                  >
                    <span>Request Callback</span>
                    <ArrowRight size={17} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* LAST SECTION: FAQ ACCORDION */}
        <section
          id="faq"
          aria-label="Frequently Asked Questions"
          className="relative z-10 border-t border-stone-200/80 bg-white px-5 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-[#EA580C] ring-1 ring-orange-200">
                <HelpCircle size={14} />
                <span>Common Questions</span>
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl md:text-5xl">
                Frequently Asked{" "}
                <span className="italic text-[#EA580C]">Questions</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                Clear answers about site visits, property shortlisting, and how
                we support buyers and investors.
              </p>
            </div>

            <div className="mt-10 space-y-3.5">
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#EA580C] bg-[#FFF7ED]/60 shadow-sm"
                        : "border-stone-200/90 bg-[#FAF8F4] hover:border-[#EA580C]/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-sm font-bold text-[#1C1917] sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-[#EA580C] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-stone-200/70 px-6 pb-5 pt-3 text-sm leading-7 text-stone-600">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* PROPERTY QUICK DETAILS MODAL */}
      {activePropertyModal && (
        <div
          onClick={() => setActivePropertyModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl"
          >
            <div className="relative h-56 w-full">
              <img
                src={modalPhotos[activeModalImageIdx] || activePropertyModal.image}
                alt={`${activePropertyModal.title} view ${activeModalImageIdx + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Close property details"
                onClick={() => setActivePropertyModal(null)}
                className="absolute right-4 top-4 rounded-full bg-white/95 p-2 text-[#1C1917] shadow hover:bg-white"
              >
                <X size={18} />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#EA580C] px-4 py-1 text-sm font-bold text-white">
                {activePropertyModal.price}
              </span>
            </div>

            {/* Exterior + 3 Related Interior Views */}
            <div className="grid grid-cols-4 gap-2 border-b border-stone-200/70 bg-[#FAF8F4] px-6 py-3">
              {modalPhotos.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveModalImageIdx(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeModalImageIdx === idx
                      ? "border-[#EA580C] ring-2 ring-[#EA580C]/25"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${activePropertyModal.title} view ${idx + 1}`}
                    className="h-14 w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {activePropertyModal.category} • {activePropertyModal.corridor}
              </span>
              <h3 className="mt-1 text-2xl font-bold">
                {activePropertyModal.title}
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                {activePropertyModal.location} — {activePropertyModal.specs}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {activePropertyModal.description}
              </p>

              <div className="mt-6 flex justify-end gap-3 border-t border-stone-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActivePropertyModal(null)}
                  className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setActivePropertyModal(null)}
                  className="rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
                >
                  Book Visit
                </a>
              </div>
            </div>
          </div>
        </div>
      )}


            {/* PROPERTY QUICK DETAILS MODAL */}
      {activePropertyModal && (
        <div
          onClick={() => setActivePropertyModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white text-[#1C1917] shadow-2xl"
          >
            <div className="relative h-64 w-full">
              <img
                src={modalPhotos[activeModalImageIdx] || activePropertyModal.image}
                alt={`${activePropertyModal.title} photo ${activeModalImageIdx + 1}`}
                className="h-full w-full object-cover"
              />

              {modalPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={handlePrevModalPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1C1917] shadow transition hover:bg-[#EA580C] hover:text-white"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={handleNextModalPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1C1917] shadow transition hover:bg-[#EA580C] hover:text-white"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              <button
                type="button"
                aria-label="Close property details"
                onClick={() => setActivePropertyModal(null)}
                className="absolute right-4 top-4 rounded-full bg-white/95 p-2 text-[#1C1917] shadow hover:bg-white"
              >
                <X size={18} />
              </button>

              <span className="absolute bottom-4 left-4 rounded-full bg-[#EA580C] px-4 py-1 text-sm font-bold text-white">
                {activePropertyModal.price}
              </span>

              <span className="absolute bottom-4 right-4 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-white">
                {activeModalImageIdx + 1} / {modalPhotos.length}
              </span>
            </div>

            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {activePropertyModal.category} • {activePropertyModal.corridor}
              </span>
              <h3 className="mt-1 text-2xl font-bold">
                {activePropertyModal.title}
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                {activePropertyModal.location} — {activePropertyModal.specs}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {activePropertyModal.description}
              </p>

              <div className="mt-6 flex justify-end gap-3 border-t border-stone-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActivePropertyModal(null)}
                  className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setActivePropertyModal(null)}
                  className="rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-bold text-white hover:bg-[#C2410C]"
                >
                  Book Visit
                </a>
              </div>
            </div>
          </div>
        </div>
      )}


      <Footer />
    </>
  );
}

export default Home;
