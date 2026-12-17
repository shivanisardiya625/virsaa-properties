// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
// } from "react";

// const STORAGE_KEY = "virsaa_properties_vercel_store_v1";
// const TEAM_MIRROR_KEY = "virsaa_team";
// const CHANNEL_NAME = "virsaa_live_sync_channel_v1";
// export const LIVE_SITE_URL = "https://virsaa-properties.vercel.app";
// const API_BASE = import.meta.env.VITE_API_URL || "https://virsaa-properties.onrender.com/api";


// const EXCLUDED_TEAM_NAMES = ["harpreet gill", "simranjit kaur"];

// const isExcludedTeamMember = (member) => {
//   if (!member) return true;
//   const name = String(member.name || "").trim().toLowerCase();
//   return EXCLUDED_TEAM_NAMES.includes(name);
// };

// export const DEFAULT_STORE = {
//   siteUrl: LIVE_SITE_URL,
//   properties: [
//     {
//       _id: "vp-1",
//       id: "vp-1",
//       title: "Virsaa Courtyard Villa",
//       category: "Luxury Villa",
//       corridor: "Sector 66",
//       location: "Sector 66, Mohali",
//       price: "₹2.75 Cr",
//       type: "For Sale",
//       specs: "4 BHK • 3,200 Sq.Ft.",
//       views: 248,
//       featured: true,
//       image:
//         "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
//       description:
//         "Thoughtfully planned residence in Sector 66, Mohali with sunlit interiors, sit-out spaces, and smooth Tricity connectivity.",
//       highlights: ["Sector 66 address", "Spacious sit-out", "Family-ready"],
//     },
//     {
//       _id: "vp-2",
//       id: "vp-2",
//       title: "Aerocity PR-7 Sky Penthouse",
//       category: "Modern Apartment",
//       corridor: "Aerocity",
//       location: "Aerocity (PR-7), Mohali",
//       price: "₹52,000 /mo",
//       type: "For Rent",
//       specs: "3 BHK + Terrace • 2,100 Sq.Ft.",
//       views: 186,
//       featured: true,
//       image:
//         "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
//       description:
//         "Modern apartment along Airport Road PR-7 with open terrace views and convenient access to Mohali & Chandigarh.",
//       highlights: ["PR-7 connectivity", "Terrace view", "Move-in ready"],
//     },
//     {
//       _id: "vp-3",
//       id: "vp-3",
//       title: "IT City Crest Residential Plot",
//       category: "Residential Plot",
//       corridor: "IT City",
//       location: "IT City, Mohali",
//       price: "₹96 Lakh",
//       type: "For Sale",
//       specs: "250 Sq.Yds. • Freehold",
//       views: 159,
//       featured: true,
//       image:
//         "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
//       description:
//         "Well-proportioned plot in the IT City growth corridor of Mohali with clean road access and long-term value.",
//       highlights: ["IT City corridor", "Custom build option", "Clear road access"],
//     },
//   ],
//   enquiries: [
//     {
//       id: 1,
//       initials: "PS",
//       name: "Priya Sharma",
//       email: "priya@gmail.com",
//       phone: "+91 98765 00001",
//       project: "Virsaa Courtyard Villa • Sector 66",
//       status: "New",
//       avatarClass: "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200",
//       date: "Today",
//     },
//     {
//       id: 2,
//       initials: "RM",
//       name: "Rohan Mehta",
//       email: "rohan@gmail.com",
//       phone: "+91 98765 00002",
//       project: "Aerocity PR-7 Sky Penthouse",
//       status: "Contacted",
//       avatarClass: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
//       date: "Yesterday",
//     },
//     {
//       id: 3,
//       initials: "AS",
//       name: "Amit Singh",
//       email: "amit@gmail.com",
//       phone: "+91 98765 00003",
//       project: "IT City Crest Residential Plot",
//       status: "Interested",
//       avatarClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
//       date: "Dec 10",
//     },
//     {
//       id: 4,
//       initials: "NK",
//       name: "Neha Kapoor",
//       email: "neha@gmail.com",
//       phone: "+91 98765 00004",
//       project: "Virsaa Courtyard Villa • Sector 66",
//       status: "Closed",
//       avatarClass: "bg-stone-100 text-[#1C1917] ring-1 ring-stone-200",
//       date: "Dec 08",
//     },
//   ],
//   services: [
//     {
//       id: "srv-1",
//       title: "Curated Property Buying",
//       summary:
//         "Shortlisted villas, kothis, flats, and plots in Mohali matched to your budget, sector preference, and lifestyle.",
//       tag: "Buying",
//     },
//     {
//       id: "srv-2",
//       title: "Guided & Remote Site Visits",
//       summary:
//         "On-ground walkthroughs across Aerocity, Sector 66, and IT City—plus live video tours for outstation buyers.",
//       tag: "Site Visit",
//     },
//     {
//       id: "srv-3",
//       title: "Rentals & Leasing Guidance",
//       summary:
//         "Transparent rental and leasing support for families and professionals moving to Mohali.",
//       tag: "Leasing",
//     },
//   ],
//   blogs: [
//     {
//       id: "blog-1",
//       title: "Aerocity PR-7 vs Sector 66: Choosing Your Mohali Address",
//       category: "Mohali Corridors",
//       readTime: "4 min read",
//       date: "Dec 12, 2026",
//       image:
//         "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
//       excerpt:
//         "Compare daily commute, road connectivity, and neighborhood feel across Aerocity and Sector 66, Mohali.",
//     },
//     {
//       id: "blog-2",
//       title: "What to Check Before Booking a Plot Near IT City, Mohali",
//       category: "Buyer Guide",
//       readTime: "5 min read",
//       date: "Dec 06, 2026",
//       image:
//         "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//       excerpt:
//         "Key points to review on plot dimensions, sector planning, and long-term family living.",
//     },
//   ],
//   gallery: [
//     {
//       id: "gal-1",
//       title: "Courtyard Villa Facade",
//       corridor: "Sector 66",
//       image:
//         "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
//     },
//     {
//       id: "gal-2",
//       title: "Terrace & Living Lounge",
//       corridor: "Aerocity",
//       image:
//         "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
//     },
//     {
//       id: "gal-3",
//       title: "IT City Residential Streetscape",
//       corridor: "IT City",
//       image:
//         "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
//     },
//   ],
//   team: [
//     {
//       id: "01",
//       name: "Team Member 01",
//       role: "Founder / CEO",
//       department: "Leadership",
//       experience: "10+ Years in Real Estate Advisory",
//       focus: "Client Strategy & Vision",
//       specialty: "Residential & Commercial Strategy",
//       bio: "Focused on building a transparent, client-first property advisory experience where every buyer and investor receives honest market clarity.",
//       image:
//         "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "02",
//       name: "Team Member 02",
//       role: "Founder / Managing Director",
//       department: "Leadership",
//       experience: "9+ Years in Property & Investments",
//       focus: "Investments & Partnerships",
//       specialty: "Land Parcels, Villas & Growth Corridors",
//       bio: "Leads site evaluations, builder partnerships, and high-growth investment shortlists with a sharp eye on long-term location value.",
//       image:
//         "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "03",
//       name: "Team Member 03",
//       role: "Team Leader - Sales",
//       department: "Sales & Advisory",
//       experience: "7+ Years in Tricity Sales",
//       focus: "Residential Plots & Homes",
//       specialty: "Residential Plots & Homes",
//       bio: "Guides homebuyers and families through sector comparisons, walkthroughs, and smooth booking milestones.",
//       image:
//         "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "04",
//       name: "Team Member 04",
//       role: "Senior Property Advisor",
//       department: "Sales & Advisory",
//       experience: "6+ Years in Mohali Corridors",
//       focus: "Commercial & Retail Spaces",
//       specialty: "Commercial & Retail Spaces",
//       bio: "Helps buyers compare plotted options, apartments, and commercial spaces along key Mohali corridors.",
//       image:
//         "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "05",
//       name: "Team Member 05",
//       role: "RERA & Documentation Lead",
//       department: "Legal & Ops",
//       experience: "8+ Years in Property Documentation",
//       focus: "Title & Compliance Checks",
//       specialty: "Title & Compliance Checks",
//       bio: "Coordinates documentation checkpoints, approvals, and agreement clarity prior to closure.",
//       image:
//         "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "06",
//       name: "Team Member 06",
//       role: "Client Relations Coordinator",
//       department: "Legal & Ops",
//       experience: "6+ Years in Client Operations",
//       focus: "Site Visits & Handover Care",
//       specialty: "Site Visits & Handover Care",
//       bio: "Manages visit scheduling, remote walkthroughs, and post-booking handover coordination.",
//       image:
//         "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
//     },
//   ],
//   testimonials: [
//     {
//       id: "tst-1",
//       client: "Vikram & Meera S.",
//       location: "Sector 66, Mohali",
//       quote:
//         "Clear property guidance, honest options, and smooth walkthroughs from start to finish.",
//     },
//     {
//       id: "tst-2",
//       client: "Ananya Verma",
//       location: "Aerocity, Mohali",
//       quote:
//         "Helpful team that made shortlisting and visiting homes in Mohali stress-free.",
//     },
//   ],
//   pages: {
//     home: {
//       heroBadge: "Your Trusted Real Estate Partner",
//       heroTitle: "Find Your Dream Property",
//       heroHighlight: "With Confidence.",
//       heroSubtitle:
//         "Discover exceptional properties across Mohali and find a place that truly feels like home—simple, transparent, and rewarding.",
//     },
//     about: {
//       title: "Rooted in Mohali, Built on Trust",
//       subtitle:
//         "Virsaa Properties guides buyers, renters, and families with clear property options and personal walkthrough support.",
//     },
//     services: {
//       badge: "Our Services",
//       subtitle:
//         "From residential plots and family homes to commercial investments and legal guidance, every service is built around clarity, trust, and long-term value.",
//     },
//     blogs: {
//       badge: "Insights & Guides",
//       subtitle:
//         "Clear, jargon-free notes on buying plots, evaluating commercial spaces, planning site visits, and understanding key paperwork.",
//     },
//     gallery: {
//       badge: "Visual Showcase",
//       subtitle:
//         "Browse curated glimpses of residences, interiors, and growth corridors highlighted by Virsaa Properties.",
//     },
//     contact: {
//       officeName: "Virsaa Properties — Mohali Studio",
//       address: "Sector 66 / Aerocity Corridor, Mohali, Punjab",
//       phone: "+91 98765 43210",
//       email: "hello@virsaaproperties.com",
//     },
//   },
// };

// const getItemKey = (item) => String(item?._id ?? item?.id ?? "");

// const mergeWithExisting = (savedList, defaultList, deletedSet, getKey) => {
//   const base = Array.isArray(savedList)
//     ? savedList.filter((item) => !deletedSet.has(getKey(item)))
//     : defaultList;
//   const existingKeys = new Set(base.map(getKey));
//   const missingDefaults = defaultList.filter(
//     (item) => !existingKeys.has(getKey(item)) && !deletedSet.has(getKey(item)),
//   );
//   return [...base, ...missingDefaults];
// };

// const readTeamMirror = () => {
//   try {
//     const raw = localStorage.getItem(TEAM_MIRROR_KEY);
//     if (!raw) return null;
//     const parsed = JSON.parse(raw);
//     if (!Array.isArray(parsed)) return null;
//     return parsed.filter((m) => m && !isExcludedTeamMember(m));
//   } catch {
//     return null;
//   }
// };

// const readStore = () => {
//   try {
//     const raw = localStorage.getItem(STORAGE_KEY);
//     const mirrorTeam = readTeamMirror();

//     if (!raw) {
//       return {
//         ...DEFAULT_STORE,
//         team:
//           mirrorTeam && mirrorTeam.length > 0
//             ? mirrorTeam
//             : DEFAULT_STORE.team,
//       };
//     }

//     const parsed = JSON.parse(raw);
//     const deleted = parsed._deleted || {};
//     const deletedTeamSet = new Set((deleted.team || []).map(String));

//     const rawTeamSource =
//       Array.isArray(parsed.team) && parsed.team.length > 0
//         ? parsed.team
//         : mirrorTeam && mirrorTeam.length > 0
//           ? mirrorTeam
//           : DEFAULT_STORE.team;

//     const cleanedTeamBase = rawTeamSource.filter(
//       (m) =>
//         m &&
//         !isExcludedTeamMember(m) &&
//         !deletedTeamSet.has(String(m._id || m.id)),
//     );

//     const mergedTeam = mergeWithExisting(
//       cleanedTeamBase,
//       DEFAULT_STORE.team,
//       deletedTeamSet,
//       (m) => String(m.name || m._id || m.id).trim().toLowerCase(),
//     ).filter((m) => !isExcludedTeamMember(m));

//     return {
//       ...DEFAULT_STORE,
//       ...parsed,
//       _deleted: deleted,
//       properties: mergeWithExisting(
//         parsed.properties,
//         DEFAULT_STORE.properties,
//         new Set((deleted.properties || []).map(String)),
//         getItemKey,
//       ),
//       enquiries: mergeWithExisting(
//         parsed.enquiries,
//         DEFAULT_STORE.enquiries,
//         new Set((deleted.enquiries || []).map(String)),
//         getItemKey,
//       ),
//       services: mergeWithExisting(
//         parsed.services,
//         DEFAULT_STORE.services,
//         new Set((deleted.services || []).map(String)),
//         getItemKey,
//       ),
//       blogs: mergeWithExisting(
//         parsed.blogs,
//         DEFAULT_STORE.blogs,
//         new Set((deleted.blogs || []).map(String)),
//         getItemKey,
//       ),
//       gallery: mergeWithExisting(
//         parsed.gallery,
//         DEFAULT_STORE.gallery,
//         new Set((deleted.gallery || []).map(String)),
//         getItemKey,
//       ),
//       team: mergedTeam,
//       testimonials: mergeWithExisting(
//         parsed.testimonials,
//         DEFAULT_STORE.testimonials,
//         new Set((deleted.testimonials || []).map(String)),
//         getItemKey,
//       ),
//       pages: {
//         home: { ...DEFAULT_STORE.pages.home, ...(parsed.pages?.home || {}) },
//         about: { ...DEFAULT_STORE.pages.about, ...(parsed.pages?.about || {}) },
//         services: {
//           ...DEFAULT_STORE.pages.services,
//           ...(parsed.pages?.services || {}),
//         },
//         blogs: {
//           ...DEFAULT_STORE.pages.blogs,
//           ...(parsed.pages?.blogs || {}),
//         },
//         gallery: {
//           ...DEFAULT_STORE.pages.gallery,
//           ...(parsed.pages?.gallery || {}),
//         },
//         contact: {
//           ...DEFAULT_STORE.pages.contact,
//           ...(parsed.pages?.contact || {}),
//         },
//       },
//     };
//   } catch {
//     return DEFAULT_STORE;
//   }
// };

// const writeStoreImmediate = (nextStore) => {
//   try {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore));
//     if (Array.isArray(nextStore.team)) {
//       localStorage.setItem(TEAM_MIRROR_KEY, JSON.stringify(nextStore.team));
//     }
//   } catch {}
// };

// const SiteDataContext = createContext(null);

// export const SiteDataProvider = ({ children }) => {
//   const [store, setStore] = useState(() => {
//     const initial = readStore();
//     writeStoreImmediate(initial);
//     return initial;
//   });

//   const isSelfUpdatingRef = useRef(false);
//   const channelRef = useRef(null);

//   const broadcastStore = useCallback((nextStore) => {
//     writeStoreImmediate(nextStore);
//     isSelfUpdatingRef.current = true;
//     try {
//       channelRef.current?.postMessage({ type: "STORE_UPDATE", payload: nextStore });
//     } catch {}
//     try {
//       window.dispatchEvent(
//         new CustomEvent("virsaa:instant-sync", { detail: nextStore }),
//       );
//       window.dispatchEvent(new Event("virsaa-data-updated"));
//     } catch {}
//     queueMicrotask(() => {
//       isSelfUpdatingRef.current = false;
//     });
//   }, []);

//   const commitStore = useCallback(
//     (updater) => {
//       setStore((prev) => {
//         const computed = typeof updater === "function" ? updater(prev) : updater;
//         broadcastStore(computed);
//         return computed;
//       });
//     },
//     [broadcastStore],
//   );

//   useEffect(() => {
//     let channel;
//     try {
//       channel = new BroadcastChannel(CHANNEL_NAME);
//       channelRef.current = channel;
//       channel.onmessage = (event) => {
//         if (event?.data?.type === "STORE_UPDATE" && event.data.payload) {
//           setStore(event.data.payload);
//         }
//       };
//     } catch {}

//     const onStorage = (e) => {
//       if (e.key === STORAGE_KEY || e.key === TEAM_MIRROR_KEY) {
//         setStore(readStore());
//       }
//     };

//     const onInstantSync = (e) => {
//       if (isSelfUpdatingRef.current) return;
//       if (e?.detail) {
//         setStore(e.detail);
//       } else {
//         setStore(readStore());
//       }
//     };

//     window.addEventListener("storage", onStorage);
//     window.addEventListener("virsaa:instant-sync", onInstantSync);

//     return () => {
//       window.removeEventListener("storage", onStorage);
//       window.removeEventListener("virsaa:instant-sync", onInstantSync);
//       try {
//         channel?.close();
//       } catch {}
//     };
//   }, []);

//   const syncFromSources = useCallback(async () => {
//     try {
//       const token = localStorage.getItem("virsaa_admin_token");
//       const res = await fetch(`${API_BASE}/properties`, {
//         headers: token ? { Authorization: `Bearer ${token}` } : {},
//       });
//       if (res.ok) {
//         const data = await res.json();
//         const apiList = Array.isArray(data) ? data : data?.properties;
//         if (Array.isArray(apiList) && apiList.length > 0) {
//           commitStore((prev) => {
//             const deletedSet = new Set(
//               (prev._deleted?.properties || []).map(String),
//             );
//             const cleanApi = apiList.filter(
//               (p) => !deletedSet.has(getItemKey(p)),
//             );
//             const apiKeys = new Set(cleanApi.map(getItemKey));
//             const localExtra = (prev.properties || []).filter(
//               (p) => !apiKeys.has(getItemKey(p)) && !deletedSet.has(getItemKey(p)),
//             );
//             return { ...prev, properties: [...localExtra, ...cleanApi] };
//           });
//           return;
//         }
//       }
//     } catch {}

//     try {
//       const res = await fetch(`${LIVE_SITE_URL}/virsaa-data.json`, {
//         cache: "no-store",
//       });
//       if (!res.ok) return;
//       const remoteData = await res.json();
//       if (
//         Array.isArray(remoteData?.properties) &&
//         remoteData.properties.length > 0
//       ) {
//         commitStore((prev) => ({
//           ...prev,
//           properties: mergeWithExisting(
//             prev.properties,
//             remoteData.properties,
//             new Set((prev._deleted?.properties || []).map(String)),
//             getItemKey,
//           ),
//         }));
//       }
//     } catch {}
//   }, [commitStore]);

//   useEffect(() => {
//     syncFromSources();
//   }, [syncFromSources]);

//   const addProperty = async (payload) => {
//     const id = `vp-${Date.now()}`;
//     const item = {
//       _id: id,
//       id,
//       title: payload.title.trim(),
//       price: payload.price.trim(),
//       corridor: payload.corridor || "Sector 66",
//       location: payload.location || `${payload.corridor || "Sector 66"}, Mohali`,
//       category: payload.category || "Luxury Villa",
//       type: payload.type || "For Sale",
//       specs: payload.specs || "4 BHK • Modern Layout",
//       views: 24,
//       featured: true,
//       image:
//         payload.image ||
//         "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
//       description:
//         payload.description ||
//         "Curated Mohali listing published from Virsaa Properties Studio.",
//       highlights: payload.highlights || ["Verified listing", "Prime Mohali access"],
//     };

//     commitStore((prev) => ({
//       ...prev,
//       _deleted: {
//         ...(prev._deleted || {}),
//         properties: (prev._deleted?.properties || []).filter(
//           (k) => String(k) !== id,
//         ),
//       },
//       properties: [item, ...(prev.properties || [])],
//     }));

//     try {
//       const token = localStorage.getItem("virsaa_admin_token");
//       await fetch(`${API_BASE}/properties`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           ...(token ? { Authorization: `Bearer ${token}` } : {}),
//         },
//         body: JSON.stringify(item),
//       });
//     } catch {}
//   };

//   const updateProperty = (id, updatedData) => {
//     const key = String(id);
//     commitStore((prev) => ({
//       ...prev,
//       properties: (prev.properties || []).map((p) =>
//         getItemKey(p) === key
//           ? {
//               ...p,
//               ...updatedData,
//               id: p.id || key,
//               _id: p._id || key,
//             }
//           : p,
//       ),
//     }));
//   };

//   const deleteProperty = async (id) => {
//     const key = String(id);
//     commitStore((prev) => ({
//       ...prev,
//       _deleted: {
//         ...(prev._deleted || {}),
//         properties: Array.from(
//           new Set([...(prev._deleted?.properties || []), key]),
//         ),
//       },
//       properties: (prev.properties || []).filter((p) => getItemKey(p) !== key),
//     }));

//     try {
//       const token = localStorage.getItem("virsaa_admin_token");
//       await fetch(`${API_BASE}/properties/${id}`, {
//         method: "DELETE",
//         headers: token ? { Authorization: `Bearer ${token}` } : {},
//       });
//     } catch {}
//   };

//   const addEnquiry = (payload) => {
//     const initials = (payload.name || "VP")
//       .split(" ")
//       .map((s) => s[0])
//       .join("")
//       .slice(0, 2)
//       .toUpperCase();

//     const item = {
//       id: Date.now(),
//       initials,
//       name: payload.name || "Visitor",
//       email: payload.email || "enquiry@virsaaproperties.com",
//       phone: payload.phone || "",
//       project: payload.project || "Website Callback Request",
//       status: "New",
//       avatarClass: "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200",
//       date: "Just now",
//     };

//     commitStore((prev) => ({
//       ...prev,
//       enquiries: [item, ...(prev.enquiries || [])],
//     }));
//   };

//   const updateEnquiryStatus = (id, status) => {
//     const key = String(id);
//     commitStore((prev) => ({
//       ...prev,
//       enquiries: (prev.enquiries || []).map((e) =>
//         getItemKey(e) === key ? { ...e, status } : e,
//       ),
//     }));
//   };

//   const addCollectionItem = (collection, item) => {
//     const id = item?.id || item?._id || `${collection}-${Date.now()}`;
//     const newEntry = {
//       _id: id,
//       id,
//       ...item,
//     };

//     if (collection === "team" && isExcludedTeamMember(newEntry)) {
//       return;
//     }

//     commitStore((prev) => ({
//       ...prev,
//       _deleted: {
//         ...(prev._deleted || {}),
//         [collection]: (prev._deleted?.[collection] || []).filter(
//           (k) => String(k) !== String(id),
//         ),
//       },
//       [collection]: [newEntry, ...(prev[collection] || [])],
//     }));
//   };

//   const updateCollectionItem = useCallback(
//     (collection, id, updatedData) => {
//       const targetKey = String(id);
//       commitStore((prev) => ({
//         ...prev,
//         [collection]: (prev[collection] || []).map((item) => {
//           if (getItemKey(item) !== targetKey) return item;
//           return {
//             ...item,
//             ...updatedData,
//             id: item.id || targetKey,
//             _id: item._id || targetKey,
//           };
//         }),
//       }));
//     },
//     [commitStore],
//   );

//   const deleteCollectionItem = (collection, id) => {
//     const key = String(id);
//     commitStore((prev) => ({
//       ...prev,
//       _deleted: {
//         ...(prev._deleted || {}),
//         [collection]: Array.from(
//           new Set([...(prev._deleted?.[collection] || []), key]),
//         ),
//       },
//       [collection]: (prev[collection] || []).filter(
//         (item) => getItemKey(item) !== key,
//       ),
//     }));
//   };

//   const updatePageSection = (pageKey, updates) => {
//     commitStore((prev) => ({
//       ...prev,
//       pages: {
//         ...prev.pages,
//         [pageKey]: {
//           ...(prev.pages?.[pageKey] || {}),
//           ...updates,
//         },
//       },
//     }));
//   };

//   const addTeamMember = useCallback(
//     (member) => {
//       if (!member || isExcludedTeamMember(member)) return;
//       const id = member.id || member._id || `tm-${Date.now()}`;
//       const newItem = {
//         _id: id,
//         id,
//         name: (member.name || "").trim(),
//         role: (member.role || "Property Advisor").trim(),
//         department: (member.department || "Leadership").trim(),
//         experience: (member.experience || "").trim(),
//         focus:
//           (member.focus || member.coreFocus || member.specialty || "").trim() ||
//           "Client Advisory & Support",
//         specialty:
//           (member.specialty || member.coreFocus || member.focus || "").trim() ||
//           "Client Advisory & Support",
//         bio: (member.bio || "").trim(),
//         image:
//           (member.image || "").trim() ||
//           "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
//       };

//       commitStore((prev) => ({
//         ...prev,
//         _deleted: {
//           ...(prev._deleted || {}),
//           team: (prev._deleted?.team || []).filter((k) => String(k) !== String(id)),
//         },
//         team: [newItem, ...(prev.team || [])],
//       }));
//     },
//     [commitStore],
//   );

//   const updateTeamMember = useCallback(
//     (id, updatedData) => {
//       const targetKey = String(id);
//       commitStore((prev) => ({
//         ...prev,
//         team: (prev.team || []).map((item) => {
//           if (getItemKey(item) !== targetKey) return item;
//           const merged = { ...item, ...updatedData };
//           if (updatedData?.coreFocus && !updatedData?.focus) {
//             merged.focus = updatedData.coreFocus;
//           }
//           if (updatedData?.coreFocus && !updatedData?.specialty) {
//             merged.specialty = updatedData.coreFocus;
//           }
//           return merged;
//         }),
//       }));
//     },
//     [commitStore],
//   );

//   const deleteTeamMember = useCallback(
//     (id) => {
//       const targetKey = String(id);
//       commitStore((prev) => ({
//         ...prev,
//         _deleted: {
//           ...(prev._deleted || {}),
//           team: Array.from(
//             new Set([...(prev._deleted?.team || []), targetKey]),
//           ),
//         },
//         team: (prev.team || []).filter((item) => getItemKey(item) !== targetKey),
//       }));
//     },
//     [commitStore],
//   );

//   return (
//     <SiteDataContext.Provider
//       value={{
//         ...store,
//         addTeamMember,
//         updateTeamMember,
//         deleteTeamMember,
//         addProperty,
//         updateProperty,
//         deleteProperty,
//         addEnquiry,
//         updateEnquiryStatus,
//         addCollectionItem,
//         updateCollectionItem,
//         deleteCollectionItem,
//         updatePageSection,
//       }}
//     >
//       {children}
//     </SiteDataContext.Provider>
//   );
// };

// export const useSiteData = () => {
//   const ctx = useContext(SiteDataContext);
//   if (ctx) return ctx;

//   return {
//     ...DEFAULT_STORE,
//     addTeamMember: () => {},
//     updateTeamMember: () => {},
//     deleteTeamMember: () => {},
//     addProperty: async () => {},
//     updateProperty: () => {},
//     deleteProperty: async () => {},
//     addEnquiry: () => {},
//     updateEnquiryStatus: () => {},
//     addCollectionItem: () => {},
//     updateCollectionItem: () => {},
//     deleteCollectionItem: () => {},
//     updatePageSection: () => {},
//   };
// };




import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

 const STORAGE_KEY = "virsaa_properties_vercel_store_v1";
const TEAM_MIRROR_KEY = "virsaa_team";
const CHANNEL_NAME = "virsaa_live_sync_channel_v1";
export const LIVE_SITE_URL = "https://virsaa-properties.vercel.app";
// const API_BASE = import.meta.env.VITE_API_URL || "https://virsaa-properties.onrender.com/api";

const RAW_API = (
  import.meta.env.VITE_API_URL || "https://virsaa-properties.onrender.com/api"
)
  .trim()
  .replace(/\/+$/, "");

const API_BASE = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;





// const EXCLUDED_TEAM_NAMES = ["harpreet gill", "simranjit kaur"];

const isExcludedTeamMember = (member) => {
  if (!member) return true;
  const name = String(member.name || "").trim().toLowerCase();
  return EXCLUDED_TEAM_NAMES.includes(name);
};

export const DEFAULT_STORE = {
  siteUrl: LIVE_SITE_URL,
  properties: [
    {
      _id: "vp-1",
      id: "vp-1",
      title: "Virsaa Courtyard Villa",
      category: "Luxury Villa",
      corridor: "Sector 66",
      location: "Sector 66, Mohali",
      price: "₹2.75 Cr",
      type: "For Sale",
      specs: "4 BHK • 3,200 Sq.Ft.",
      views: 248,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
      description:
        "Thoughtfully planned residence in Sector 66, Mohali with sunlit interiors, sit-out spaces, and smooth Tricity connectivity.",
      highlights: ["Sector 66 address", "Spacious sit-out", "Family-ready"],
    },
    {
      _id: "vp-2",
      id: "vp-2",
      title: "Aerocity PR-7 Sky Penthouse",
      category: "Modern Apartment",
      corridor: "Aerocity",
      location: "Aerocity (PR-7), Mohali",
      price: "₹52,000 /mo",
      type: "For Rent",
      specs: "3 BHK + Terrace • 2,100 Sq.Ft.",
      views: 186,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
      description:
        "Modern apartment along Airport Road PR-7 with open terrace views and convenient access to Mohali & Chandigarh.",
      highlights: ["PR-7 connectivity", "Terrace view", "Move-in ready"],
    },
    {
      _id: "vp-3",
      id: "vp-3",
      title: "IT City Crest Residential Plot",
      category: "Residential Plot",
      corridor: "IT City",
      location: "IT City, Mohali",
      price: "₹96 Lakh",
      type: "For Sale",
      specs: "250 Sq.Yds. • Freehold",
      views: 159,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      description:
        "Well-proportioned plot in the IT City growth corridor of Mohali with clean road access and long-term value.",
      highlights: ["IT City corridor", "Custom build option", "Clear road access"],
    },
  ],
  enquiries: [
    {
      id: 1,
      initials: "PS",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "+91 98765 00001",
      project: "Virsaa Courtyard Villa • Sector 66",
      status: "New",
      avatarClass: "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200",
      date: "Today",
    },
    {
      id: 2,
      initials: "RM",
      name: "Rohan Mehta",
      email: "rohan@gmail.com",
      phone: "+91 98765 00002",
      project: "Aerocity PR-7 Sky Penthouse",
      status: "Contacted",
      avatarClass: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
      date: "Yesterday",
    },
    {
      id: 3,
      initials: "AS",
      name: "Amit Singh",
      email: "amit@gmail.com",
      phone: "+91 98765 00003",
      project: "IT City Crest Residential Plot",
      status: "Interested",
      avatarClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
      date: "Dec 10",
    },
    {
      id: 4,
      initials: "NK",
      name: "Neha Kapoor",
      email: "neha@gmail.com",
      phone: "+91 98765 00004",
      project: "Virsaa Courtyard Villa • Sector 66",
      status: "Closed",
      avatarClass: "bg-stone-100 text-[#1C1917] ring-1 ring-stone-200",
      date: "Dec 08",
    },
  ],
  services: [
    {
      id: "srv-1",
      title: "Curated Property Buying",
      summary:
        "Shortlisted villas, kothis, flats, and plots in Mohali matched to your budget, sector preference, and lifestyle.",
      tag: "Buying",
    },
    {
      id: "srv-2",
      title: "Guided & Remote Site Visits",
      summary:
        "On-ground walkthroughs across Aerocity, Sector 66, and IT City—plus live video tours for outstation buyers.",
      tag: "Site Visit",
    },
    {
      id: "srv-3",
      title: "Rentals & Leasing Guidance",
      summary:
        "Transparent rental and leasing support for families and professionals moving to Mohali.",
      tag: "Leasing",
    },
  ],
  blogs: [
    {
      id: "blog-1",
      title: "Aerocity PR-7 vs Sector 66: Choosing Your Mohali Address",
      category: "Mohali Corridors",
      readTime: "4 min read",
      date: "Dec 12, 2026",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      excerpt:
        "Compare daily commute, road connectivity, and neighborhood feel across Aerocity and Sector 66, Mohali.",
    },
    {
      id: "blog-2",
      title: "What to Check Before Booking a Plot Near IT City, Mohali",
      category: "Buyer Guide",
      readTime: "5 min read",
      date: "Dec 06, 2026",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      excerpt:
        "Key points to review on plot dimensions, sector planning, and long-term family living.",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Sunlit Courtyard Villa",
      category: "Villas & Kothis",
      corridor: "Sector 126",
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
      corridor: "Sector 82",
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
      corridor: "Sector 99",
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
      corridor: "Aerocity",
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
      corridor: "New Chandigarh",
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
      corridor: "Mohali – Chandigarh Belt",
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
      corridor: "Sector 66",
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
      corridor: "Airport Road PR-7",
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
      corridor: "Sector 80",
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
      corridor: "Sector 88",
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
      corridor: "IT City",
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
      corridor: "Aerocity Block G",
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
      corridor: "New Chandigarh",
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
      corridor: "Sector 91",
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
      corridor: "IT City",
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
  ],
  team: [
    {
      id: "01",
      name: "Team Member 01",
      role: "Founder / CEO",
      department: "Leadership",
      experience: "10+ Years in Real Estate Advisory",
      focus: "Client Strategy & Vision",
      specialty: "Residential & Commercial Strategy",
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
      specialty: "Land Parcels, Villas & Growth Corridors",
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
  ],
  testimonials: [
    {
      id: "tst-1",
      client: "Vikram & Meera S.",
      location: "Sector 66, Mohali",
      quote:
        "Clear property guidance, honest options, and smooth walkthroughs from start to finish.",
    },
    {
      id: "tst-2",
      client: "Ananya Verma",
      location: "Aerocity, Mohali",
      quote:
        "Helpful team that made shortlisting and visiting homes in Mohali stress-free.",
    },
  ],
  pages: {
    home: {
      heroBadge: "Your Trusted Real Estate Partner",
      heroTitle: "Find Your Dream Property",
      heroHighlight: "With Confidence.",
      heroSubtitle:
        "Discover exceptional properties across Mohali and find a place that truly feels like home—simple, transparent, and rewarding.",
    },
    about: {
      title: "Rooted in Mohali, Built on Trust",
      subtitle:
        "Virsaa Properties guides buyers, renters, and families with clear property options and personal walkthrough support.",
    },
    services: {
      badge: "Our Services",
      subtitle:
        "From residential plots and family homes to commercial investments and legal guidance, every service is built around clarity, trust, and long-term value.",
    },
    blogs: {
      badge: "Insights & Guides",
      subtitle:
        "Clear, jargon-free notes on buying plots, evaluating commercial spaces, planning site visits, and understanding key paperwork.",
    },
    gallery: {
      badge: "Visual Showcase",
      subtitle:
        "Browse curated glimpses of residences, interiors, and growth corridors highlighted by Virsaa Properties.",
    },
    contact: {
      officeName: "Virsaa Properties — Mohali Studio",
      address: "Sector 66 / Aerocity Corridor, Mohali, Punjab",
      phone: "+91 98765 43210",
      email: "hello@virsaaproperties.com",
    },
  },
};

const getItemKey = (item) => String(item?._id ?? item?.id ?? "");

const mergeWithExisting = (savedList, defaultList, deletedSet, getKey) => {
  const base = Array.isArray(savedList)
    ? savedList.filter((item) => !deletedSet.has(getKey(item)))
    : defaultList;
  const existingKeys = new Set(base.map(getKey));
  const missingDefaults = defaultList.filter(
    (item) => !existingKeys.has(getKey(item)) && !deletedSet.has(getKey(item)),
  );
  return [...base, ...missingDefaults];
};

const readTeamMirror = () => {
  try {
    const raw = localStorage.getItem(TEAM_MIRROR_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter((m) => m && !isExcludedTeamMember(m));
  } catch {
    return null;
  }
};

const readStore = () => {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem(LEGACY_STORAGE_KEY);
    const mirrorTeam = readTeamMirror();

    if (!raw) {
      return {
        ...DEFAULT_STORE,
        team:
          mirrorTeam && mirrorTeam.length > 0
            ? mirrorTeam
            : DEFAULT_STORE.team,
      };
    }

    const parsed = JSON.parse(raw);
    const deleted = parsed._deleted || {};
    const deletedTeamSet = new Set((deleted.team || []).map(String));

    const rawTeamSource =
      Array.isArray(parsed.team) && parsed.team.length > 0
        ? parsed.team
        : mirrorTeam && mirrorTeam.length > 0
          ? mirrorTeam
          : DEFAULT_STORE.team;

    const cleanedTeamBase = rawTeamSource.filter(
      (m) =>
        m &&
        !isExcludedTeamMember(m) &&
        !deletedTeamSet.has(String(m._id || m.id)),
    );

    const mergedTeam = mergeWithExisting(
      cleanedTeamBase,
      DEFAULT_STORE.team,
      deletedTeamSet,
      (m) => String(m.name || m._id || m.id).trim().toLowerCase(),
    ).filter((m) => !isExcludedTeamMember(m));

    return {
      ...DEFAULT_STORE,
      ...parsed,
      _deleted: deleted,
      properties: mergeWithExisting(
        parsed.properties,
        DEFAULT_STORE.properties,
        new Set((deleted.properties || []).map(String)),
        getItemKey,
      ),
      enquiries: mergeWithExisting(
        parsed.enquiries,
        DEFAULT_STORE.enquiries,
        new Set((deleted.enquiries || []).map(String)),
        getItemKey,
      ),
      services: mergeWithExisting(
        parsed.services,
        DEFAULT_STORE.services,
        new Set((deleted.services || []).map(String)),
        getItemKey,
      ),
      blogs: mergeWithExisting(
        parsed.blogs,
        DEFAULT_STORE.blogs,
        new Set((deleted.blogs || []).map(String)),
        getItemKey,
      ),
      gallery: mergeWithExisting(
        parsed.gallery,
        DEFAULT_STORE.gallery,
        new Set((deleted.gallery || []).map(String)),
        getItemKey,
      ),
      team: mergedTeam,
      testimonials: mergeWithExisting(
        parsed.testimonials,
        DEFAULT_STORE.testimonials,
        new Set((deleted.testimonials || []).map(String)),
        getItemKey,
      ),
      pages: {
        home: { ...DEFAULT_STORE.pages.home, ...(parsed.pages?.home || {}) },
        about: { ...DEFAULT_STORE.pages.about, ...(parsed.pages?.about || {}) },
        services: {
          ...DEFAULT_STORE.pages.services,
          ...(parsed.pages?.services || {}),
        },
        blogs: {
          ...DEFAULT_STORE.pages.blogs,
          ...(parsed.pages?.blogs || {}),
        },
        gallery: {
          ...DEFAULT_STORE.pages.gallery,
          ...(parsed.pages?.gallery || {}),
        },
        contact: {
          ...DEFAULT_STORE.pages.contact,
          ...(parsed.pages?.contact || {}),
        },
      },
    };
  } catch {
    return DEFAULT_STORE;
  }
};

const writeStoreImmediate = (nextStore) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore));
    if (Array.isArray(nextStore.team)) {
      localStorage.setItem(TEAM_MIRROR_KEY, JSON.stringify(nextStore.team));
    }
  } catch {}
};

const SiteDataContext = createContext(null);

export const SiteDataProvider = ({ children }) => {
  const [store, setStore] = useState(() => {
    const initial = readStore();
    writeStoreImmediate(initial);
    return initial;
  });

  const isSelfUpdatingRef = useRef(false);
  const channelRef = useRef(null);

  const broadcastStore = useCallback((nextStore) => {
    writeStoreImmediate(nextStore);
    isSelfUpdatingRef.current = true;
    try {
      channelRef.current?.postMessage({ type: "STORE_UPDATE", payload: nextStore });
    } catch {}
    try {
      window.dispatchEvent(
        new CustomEvent("virsaa:instant-sync", { detail: nextStore }),
      );
      window.dispatchEvent(new Event("virsaa-data-updated"));
    } catch {}
    queueMicrotask(() => {
      isSelfUpdatingRef.current = false;
    });
  }, []);

  const commitStore = useCallback(
    (updater) => {
      setStore((prev) => {
        const computed = typeof updater === "function" ? updater(prev) : updater;
        broadcastStore(computed);
        return computed;
      });
    },
    [broadcastStore],
  );

  useEffect(() => {
    let channel;
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channelRef.current = channel;
      channel.onmessage = (event) => {
        if (event?.data?.type === "STORE_UPDATE" && event.data.payload) {
          setStore(event.data.payload);
        }
      };
    } catch {}

    const onStorage = (e) => {
      if (
        e.key === STORAGE_KEY ||
        e.key === LEGACY_STORAGE_KEY ||
        e.key === TEAM_MIRROR_KEY
      ) {
        setStore(readStore());
      }
    };

    const onInstantSync = (e) => {
      if (isSelfUpdatingRef.current) return;
      if (e?.detail) {
        setStore(e.detail);
      } else {
        setStore(readStore());
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("virsaa:instant-sync", onInstantSync);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("virsaa:instant-sync", onInstantSync);
      try {
        channel?.close();
      } catch {}
    };
  }, []);

  const syncFromSources = useCallback(async () => {
    try {
      const token = localStorage.getItem("virsaa_admin_token");
      const res = await fetch(`${API_BASE}/properties`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        const apiList = Array.isArray(data) ? data : data?.properties;
        if (Array.isArray(apiList) && apiList.length > 0) {
          commitStore((prev) => {
            const deletedSet = new Set(
              (prev._deleted?.properties || []).map(String),
            );
            const cleanApi = apiList.filter(
              (p) => !deletedSet.has(getItemKey(p)),
            );
            const apiKeys = new Set(cleanApi.map(getItemKey));
            const localExtra = (prev.properties || []).filter(
              (p) => !apiKeys.has(getItemKey(p)) && !deletedSet.has(getItemKey(p)),
            );
            return { ...prev, properties: [...localExtra, ...cleanApi] };
          });
          return;
        }
      }
    } catch {}

    try {
      const res = await fetch(`${LIVE_SITE_URL}/virsaa-data.json`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const remoteData = await res.json();
      if (
        Array.isArray(remoteData?.properties) &&
        remoteData.properties.length > 0
      ) {
        commitStore((prev) => ({
          ...prev,
          properties: mergeWithExisting(
            prev.properties,
            remoteData.properties,
            new Set((prev._deleted?.properties || []).map(String)),
            getItemKey,
          ),
        }));
      }
    } catch {}
  }, [commitStore]);

  useEffect(() => {
    syncFromSources();
  }, [syncFromSources]);

  const addProperty = async (payload) => {
    const id = `vp-${Date.now()}`;
    const item = {
      _id: id,
      id,
      title: payload.title.trim(),
      price: payload.price.trim(),
      corridor: payload.corridor || "Sector 66",
      location: payload.location || `${payload.corridor || "Sector 66"}, Mohali`,
      category: payload.category || "Luxury Villa",
      type: payload.type || "For Sale",
      specs: payload.specs || "4 BHK • Modern Layout",
      views: 24,
      featured: true,
      image:
        payload.image ||
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
      description:
        payload.description ||
        "Curated Mohali listing published from Virsaa Properties Studio.",
      highlights: payload.highlights || ["Verified listing", "Prime Mohali access"],
    };

    commitStore((prev) => ({
      ...prev,
      _deleted: {
        ...(prev._deleted || {}),
        properties: (prev._deleted?.properties || []).filter(
          (k) => String(k) !== id,
        ),
      },
      properties: [item, ...(prev.properties || [])],
    }));

    try {
      const token = localStorage.getItem("virsaa_admin_token");
      await fetch(`${API_BASE}/properties`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(item),
      });
    } catch {}
  };

  const updateProperty = (id, updatedData) => {
    const key = String(id);
    commitStore((prev) => ({
      ...prev,
      properties: (prev.properties || []).map((p) =>
        getItemKey(p) === key
          ? {
              ...p,
              ...updatedData,
              id: p.id || key,
              _id: p._id || key,
            }
          : p,
      ),
    }));
  };

  const deleteProperty = async (id) => {
    const key = String(id);
    commitStore((prev) => ({
      ...prev,
      _deleted: {
        ...(prev._deleted || {}),
        properties: Array.from(
          new Set([...(prev._deleted?.properties || []), key]),
        ),
      },
      properties: (prev.properties || []).filter((p) => getItemKey(p) !== key),
    }));

    try {
      const token = localStorage.getItem("virsaa_admin_token");
      await fetch(`${API_BASE}/properties/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
    } catch {}
  };

  const addEnquiry = (payload) => {
    const initials = (payload.name || "VP")
      .split(" ")
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const item = {
      id: Date.now(),
      initials,
      name: payload.name || "Visitor",
      email: payload.email || "enquiry@virsaaproperties.com",
      phone: payload.phone || "",
      project: payload.project || "Website Callback Request",
      status: "New",
      avatarClass: "bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200",
      date: "Just now",
    };

    commitStore((prev) => ({
      ...prev,
      enquiries: [item, ...(prev.enquiries || [])],
    }));
  };

  const updateEnquiryStatus = (id, status) => {
    const key = String(id);
    commitStore((prev) => ({
      ...prev,
      enquiries: (prev.enquiries || []).map((e) =>
        getItemKey(e) === key ? { ...e, status } : e,
      ),
    }));
  };

  const addCollectionItem = (collection, item) => {
    const id = item?.id || item?._id || `${collection}-${Date.now()}`;
    const newEntry = {
      _id: id,
      id,
      ...item,
    };

    if (collection === "team" && isExcludedTeamMember(newEntry)) {
      return;
    }

    commitStore((prev) => ({
      ...prev,
      _deleted: {
        ...(prev._deleted || {}),
        [collection]: (prev._deleted?.[collection] || []).filter(
          (k) => String(k) !== String(id),
        ),
      },
      [collection]: [newEntry, ...(prev[collection] || [])],
    }));
  };

  const updateCollectionItem = useCallback(
    (collection, id, updatedData) => {
      const targetKey = String(id);
      commitStore((prev) => ({
        ...prev,
        [collection]: (prev[collection] || []).map((item) => {
          if (getItemKey(item) !== targetKey) return item;
          return {
            ...item,
            ...updatedData,
            id: item.id || targetKey,
            _id: item._id || targetKey,
          };
        }),
      }));
    },
    [commitStore],
  );

  const deleteCollectionItem = (collection, id) => {
    const key = String(id);
    commitStore((prev) => ({
      ...prev,
      _deleted: {
        ...(prev._deleted || {}),
        [collection]: Array.from(
          new Set([...(prev._deleted?.[collection] || []), key]),
        ),
      },
      [collection]: (prev[collection] || []).filter(
        (item) => getItemKey(item) !== key,
      ),
    }));
  };

  const updatePageSection = (pageKey, updates) => {
    commitStore((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [pageKey]: {
          ...(prev.pages?.[pageKey] || {}),
          ...updates,
        },
      },
    }));
  };

  const addTeamMember = useCallback(
    (member) => {
      if (!member || isExcludedTeamMember(member)) return;
      const id = member.id || member._id || `tm-${Date.now()}`;
      const newItem = {
        _id: id,
        id,
        name: (member.name || "").trim(),
        role: (member.role || "Property Advisor").trim(),
        department: (member.department || "Leadership").trim(),
        experience: (member.experience || "").trim(),
        focus:
          (member.focus || member.coreFocus || member.specialty || "").trim() ||
          "Client Advisory & Support",
        specialty:
          (member.specialty || member.coreFocus || member.focus || "").trim() ||
          "Client Advisory & Support",
        bio: (member.bio || "").trim(),
        image:
          (member.image || "").trim() ||
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      };

      commitStore((prev) => ({
        ...prev,
        _deleted: {
          ...(prev._deleted || {}),
          team: (prev._deleted?.team || []).filter((k) => String(k) !== String(id)),
        },
        team: [newItem, ...(prev.team || [])],
      }));
    },
    [commitStore],
  );

  const updateTeamMember = useCallback(
    (id, updatedData) => {
      const targetKey = String(id);
      commitStore((prev) => ({
        ...prev,
        team: (prev.team || []).map((item) => {
          if (getItemKey(item) !== targetKey) return item;
          const merged = { ...item, ...updatedData };
          if (updatedData?.coreFocus && !updatedData?.focus) {
            merged.focus = updatedData.coreFocus;
          }
          if (updatedData?.coreFocus && !updatedData?.specialty) {
            merged.specialty = updatedData.coreFocus;
          }
          return merged;
        }),
      }));
    },
    [commitStore],
  );

  const deleteTeamMember = useCallback(
    (id) => {
      const targetKey = String(id);
      commitStore((prev) => ({
        ...prev,
        _deleted: {
          ...(prev._deleted || {}),
          team: Array.from(
            new Set([...(prev._deleted?.team || []), targetKey]),
          ),
        },
        team: (prev.team || []).filter((item) => getItemKey(item) !== targetKey),
      }));
    },
    [commitStore],
  );

  return (
    <SiteDataContext.Provider
      value={{
        ...store,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        addProperty,
        updateProperty,
        deleteProperty,
        addEnquiry,
        updateEnquiryStatus,
        addCollectionItem,
        updateCollectionItem,
        deleteCollectionItem,
        updatePageSection,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const ctx = useContext(SiteDataContext);
  if (ctx) return ctx;

  return {
    ...DEFAULT_STORE,
    addTeamMember: () => {},
    updateTeamMember: () => {},
    deleteTeamMember: () => {},
    addProperty: async () => {},
    updateProperty: () => {},
    deleteProperty: async () => {},
    addEnquiry: () => {},
    updateEnquiryStatus: () => {},
    addCollectionItem: () => {},
    updateCollectionItem: () => {},
    deleteCollectionItem: () => {},
    updatePageSection: () => {},
  };
};
