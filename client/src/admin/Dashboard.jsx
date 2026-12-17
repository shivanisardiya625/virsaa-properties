// import React, { useState, useMemo } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   Search,
//   Bell,
//   Calendar,
//   Menu,
//   X,
//   LayoutDashboard,
//   Building2,
//   Users,
//   Mail,
//   UserCheck,
//   Star,
//   FileText,
//   Wrench,
//   Image as ImageIcon,
//   Settings,
//   LogOut,
//   ChevronRight,
//   Home,
//   Eye,
//   Plus,
//   ArrowRight,
//   ArrowUpRight,
//   MapPin,
//   TrendingUp,
//   Trash2,
//   CheckCircle2,
//   Sparkles,
//   PhoneCall,
//   Quote,
//   Clock,
//   Layers,
//   Globe,
//   SlidersHorizontal,
//   Edit3,
// } from "lucide-react";
// import { useSiteData } from "../context/SiteDataContext";

// const STATUS_STYLES = {
//   New: "bg-[#FFF7ED] text-[#EA580C] border-orange-200",
//   Contacted: "bg-sky-50 text-sky-700 border-sky-200",
//   Interested: "bg-emerald-50 text-emerald-700 border-emerald-200",
//   Closed: "bg-stone-100 text-[#1C1917] border-stone-300",
// };

// const NAV_ITEMS = [
//   { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, expandable: false },
//   { id: "properties", label: "Properties", icon: Building2, expandable: true },
//   { id: "leads", label: "Leads", icon: Users, expandable: false },
//   { id: "enquiries", label: "Enquiries", icon: Mail, expandable: false },
//   { id: "team", label: "Our Team", icon: UserCheck, expandable: false },
//   { id: "testimonials", label: "Testimonials", icon: Star, expandable: false },
//   { id: "blogs", label: "Blogs", icon: FileText, expandable: false },
//   { id: "services", label: "Services", icon: Wrench, expandable: false },
//   { id: "media", label: "Media Gallery", icon: ImageIcon, expandable: false },
//   { id: "settings", label: "Settings", icon: Settings, expandable: false },
// ];

// const CORRIDORS = ["All Mohali", "Aerocity", "Sector 66", "IT City"];

// const CHART_SERIES = {
//   "7 Days": [42, 58, 54, 74, 81, 88, 96],
//   "30 Days": [34, 49, 63, 72, 83, 90, 98],
//   "90 Days": [26, 42, 57, 68, 79, 87, 95],
//   "1 Year": [22, 38, 53, 67, 80, 90, 100],
// };

// const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// const normalizeDept = (dept = "") => {
//   const d = String(dept || "").trim().toUpperCase();
//   if (d === "SALES & ADVISORY") return "SALES & ADVISORY";
//   if (d === "LEGAL & OPS") return "LEGAL & OPS";
//   if (d === "LEADERSHIP" || d === "") return "LEADERSHIP";
//   return d;
// };

// const getEntityId = (item) => item?._id ?? item?.id;

// const Dashboard = () => {
//   const navigate = useNavigate();

//   const {
//     properties = [],
//     enquiries = [],
//     services = [],
//     blogs = [],
//     gallery = [],
//     team = [],
//     testimonials = [],
//     pages = {},
//     addProperty,
//     deleteProperty,
//     updateEnquiryStatus,
//     addCollectionItem,
//     updateCollectionItem,
//     deleteCollectionItem,
//     updatePageSection,
//     addTeamMember,
//     updateTeamMember,
//     deleteTeamMember,
//   } = useSiteData();

//   const [activeNav, setActiveNav] = useState("dashboard");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [selectedCorridor, setSelectedCorridor] = useState("All Mohali");
//   const [timeframe, setTimeframe] = useState("7 Days");
//   const [hoveredDayIdx, setHoveredDayIdx] = useState(6);
//   const [hoveredStage, setHoveredStage] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [toast, setToast] = useState("");

//   // Sub-page states
//   const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
//   const [galleryCorridorFilter, setGalleryCorridorFilter] = useState("All");
//   const [lightboxItem, setLightboxItem] = useState(null);
//   const [propTypeFilter, setPropTypeFilter] = useState("All");

//   // Team states connected to SiteDataContext
//   const [teamFilter, setTeamFilter] = useState("ALL");
//   const [editingTeamId, setEditingTeamId] = useState(null);
//   const [newTeamMember, setNewTeamMember] = useState({
//     name: "",
//     role: "",
//     department: "LEADERSHIP",
//     experience: "",
//     coreFocus: "",
//     bio: "",
//     image: "",
//   });

//   // Add Property Modal
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newProp, setNewProp] = useState({
//     title: "",
//     location: "Sector 66, Mohali",
//     corridor: "Sector 66",
//     category: "Luxury Villa",
//     price: "",
//     type: "For Sale",
//     specs: "4 BHK • 3,100 Sq.Ft.",
//     image:
//       "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
//     description: "",
//   });

//   // Collection Add / Edit states
//   const [editingBlogId, setEditingBlogId] = useState(null);
//   const [newBlog, setNewBlog] = useState({
//     title: "",
//     category: "Mohali Corridors",
//     readTime: "4 min read",
//     excerpt: "",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//   });

//   const [editingServiceId, setEditingServiceId] = useState(null);
//   const [newService, setNewService] = useState({
//     title: "",
//     tag: "Advisory",
//     summary: "",
//   });

//   const [newGalleryItem, setNewGalleryItem] = useState({
//     title: "",
//     corridor: "Aerocity",
//     image:
//       "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
//   });

//   const [editingTestimonialId, setEditingTestimonialId] = useState(null);
//   const [newTestimonial, setNewTestimonial] = useState({
//     client: "",
//     location: "Mohali",
//     quote: "",
//   });

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(""), 2600);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("virsaa_admin_token");
//     navigate("/admin/login");
//   };

//   const handleCreateProperty = async (e) => {
//     e.preventDefault();
//     if (!newProp.title.trim() || !newProp.price.trim()) return;

//     await addProperty({
//       ...newProp,
//       date: "Dec 15, 2026",
//     });

//     setNewProp({
//       title: "",
//       location: "Sector 66, Mohali",
//       corridor: "Sector 66",
//       category: "Luxury Villa",
//       price: "",
//       type: "For Sale",
//       specs: "4 BHK • 3,100 Sq.Ft.",
//       image:
//         "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
//       description: "",
//     });
//     setIsModalOpen(false);
//     showToast("Published property — live on user website");
//   };

//   const handleDeleteProperty = async (id) => {
//     await deleteProperty(id);
//     showToast("Property removed");
//   };

//   const handleStatusChange = (id, nextStatus) => {
//     updateEnquiryStatus(id, nextStatus);
//     showToast(`Status updated: ${nextStatus}`);
//   };

//   // Team handlers
//   const resetTeamForm = () => {
//     setEditingTeamId(null);
//     setNewTeamMember({
//       name: "",
//       role: "",
//       department: "LEADERSHIP",
//       experience: "",
//       coreFocus: "",
//       bio: "",
//       image: "",
//     });
//   };

//   const handleTeamSubmit = (e) => {
//     e.preventDefault();
//     const cleanName = newTeamMember.name.trim();
//     const cleanRole = newTeamMember.role.trim();
//     if (!cleanName || !cleanRole) return;

//     const focusText =
//       newTeamMember.coreFocus.trim() || "Client Advisory & Support";

//     const payload = {
//       name: cleanName,
//       role: cleanRole,
//       department: normalizeDept(newTeamMember.department),
//       experience:
//         newTeamMember.experience.trim() || "Experienced Real Estate Team",
//       coreFocus: focusText,
//       focus: focusText,
//       specialty: focusText,
//       bio:
//         newTeamMember.bio.trim() ||
//         "Dedicated to transparent guidance and smooth property decisions.",
//       image:
//         newTeamMember.image.trim() ||
//         "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
//     };

//     if (editingTeamId) {
//       updateTeamMember(editingTeamId, payload);
//       showToast("Team member updated — synced to website");
//     } else {
//       addTeamMember({ id: `tm-${Date.now()}`, ...payload });
//       showToast("Team member added — synced to website");
//     }

//     resetTeamForm();
//   };

//   const handleEditTeamMember = (member) => {
//     const memberId = getEntityId(member);
//     setEditingTeamId(memberId);
//     setNewTeamMember({
//       name: member.name || "",
//       role: member.role || "",
//       department: normalizeDept(member.department),
//       experience: member.experience || "",
//       coreFocus: member.coreFocus || member.focus || member.specialty || "",
//       bio: member.bio || "",
//       image: member.image || "",
//     });
//   };

//   const handleDeleteTeamMember = (member) => {
//     const memberId = getEntityId(member);
//     deleteTeamMember(memberId);
//     if (editingTeamId === memberId) resetTeamForm();
//     showToast("Team member removed — synced to website");
//   };

//   // Blog handlers
//   const handleBlogSubmit = (e) => {
//     e.preventDefault();
//     if (!newBlog.title.trim()) return;

//     if (editingBlogId) {
//       updateCollectionItem("blogs", editingBlogId, {
//         ...newBlog,
//         title: newBlog.title.trim(),
//         category: (newBlog.category || "Mohali Corridors").trim(),
//         readTime: (newBlog.readTime || "4 min read").trim(),
//         excerpt: newBlog.excerpt.trim(),
//       });
//       setEditingBlogId(null);
//       showToast("Article updated on /blogs");
//     } else {
//       addCollectionItem("blogs", {
//         ...newBlog,
//         title: newBlog.title.trim(),
//         category: (newBlog.category || "Mohali Corridors").trim(),
//         readTime: (newBlog.readTime || "4 min read").trim(),
//         excerpt: newBlog.excerpt.trim(),
//         date: "Dec 15, 2026",
//       });
//       showToast("Article published to /blogs");
//     }

//     setNewBlog({
//       title: "",
//       category: "Mohali Corridors",
//       readTime: "4 min read",
//       excerpt: "",
//       image:
//         "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//     });
//   };

//   // Service handlers
//   const handleServiceSubmit = (e) => {
//     e.preventDefault();
//     if (!newService.title.trim()) return;

//     if (editingServiceId) {
//       updateCollectionItem("services", editingServiceId, {
//         title: newService.title.trim(),
//         tag: (newService.tag || "Advisory").trim(),
//         summary: newService.summary.trim(),
//       });
//       setEditingServiceId(null);
//       showToast("Service pillar updated");
//     } else {
//       addCollectionItem("services", {
//         title: newService.title.trim(),
//         tag: (newService.tag || "Advisory").trim(),
//         summary: newService.summary.trim(),
//       });
//       showToast("Service pillar added");
//     }

//     setNewService({ title: "", tag: "Advisory", summary: "" });
//   };

//   // Testimonial handlers
//   const handleTestimonialSubmit = (e) => {
//     e.preventDefault();
//     const client = newTestimonial.client.trim();
//     const location = (newTestimonial.location || "Mohali").trim();
//     const quote = newTestimonial.quote.trim();
//     if (!client || !quote) return;

//     if (editingTestimonialId) {
//       updateCollectionItem("testimonials", editingTestimonialId, {
//         client,
//         location,
//         quote,
//       });
//       setEditingTestimonialId(null);
//       showToast("Client story updated");
//     } else {
//       addCollectionItem("testimonials", { client, location, quote });
//       showToast("Client story added");
//     }

//     setNewTestimonial({ client: "", location: "Mohali", quote: "" });
//   };

//   const syncedTeamList = useMemo(() => {
//     const list = Array.isArray(team) ? team : [];
//     return list.map((m, idx) => ({
//       ...m,
//       id: getEntityId(m) || `tm-${idx}`,
//       department: normalizeDept(m.department),
//       coreFocus:
//         m.coreFocus || m.focus || m.specialty || "Client Advisory & Support",
//     }));
//   }, [team]);

//   const leadershipMembers = useMemo(() => {
//     return syncedTeamList.filter((m) => m.department === "LEADERSHIP");
//   }, [syncedTeamList]);

//   const filteredTeamMembers = useMemo(() => {
//     if (teamFilter === "ALL") return syncedTeamList;
//     return syncedTeamList.filter((m) => m.department === teamFilter);
//   }, [syncedTeamList, teamFilter]);

//   const pipelineStages = useMemo(() => {
//     const total = enquiries.length || 1;
//     const countOf = (st) => enquiries.filter((e) => e.status === st).length;

//     const raw = [
//       {
//         key: "New",
//         label: "New Enquiries",
//         count: countOf("New"),
//         color: "#EA580C",
//         dotClass: "bg-[#EA580C]",
//       },
//       {
//         key: "Contacted",
//         label: "Contacted",
//         count: countOf("Contacted"),
//         color: "#0284C7",
//         dotClass: "bg-sky-600",
//       },
//       {
//         key: "Interested",
//         label: "Interested",
//         count: countOf("Interested"),
//         color: "#059669",
//         dotClass: "bg-emerald-600",
//       },
//       {
//         key: "Closed",
//         label: "Closed",
//         count: countOf("Closed"),
//         color: "#1C1917",
//         dotClass: "bg-[#1C1917]",
//       },
//     ];

//     const radius = 58;
//     const circumference = 2 * Math.PI * radius;
//     let cumulative = 0;

//     return raw.map((stage) => {
//       const pct = Math.round((stage.count / total) * 100);
//       const fraction = stage.count / total;
//       const strokeLength = fraction * circumference;
//       const dashOffset = -cumulative * circumference;
//       cumulative += fraction;

//       return {
//         ...stage,
//         pct,
//         radius,
//         circumference,
//         strokeLength,
//         dashOffset,
//       };
//     });
//   }, [enquiries]);

//   const filteredProperties = useMemo(() => {
//     return properties.filter((p) => {
//       const matchesCorridor =
//         selectedCorridor === "All Mohali" ||
//         p.corridor === selectedCorridor ||
//         p.location?.toLowerCase().includes(selectedCorridor.toLowerCase());
//       const matchesType =
//         propTypeFilter === "All" || (p.type || "For Sale") === propTypeFilter;
//       const q = searchQuery.trim().toLowerCase();
//       const matchesSearch =
//         !q ||
//         p.title?.toLowerCase().includes(q) ||
//         p.location?.toLowerCase().includes(q) ||
//         p.category?.toLowerCase().includes(q);
//       return matchesCorridor && matchesType && matchesSearch;
//     });
//   }, [properties, selectedCorridor, propTypeFilter, searchQuery]);

//   const filteredEnquiries = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return enquiries;
//     return enquiries.filter(
//       (e) =>
//         e.name?.toLowerCase().includes(q) ||
//         e.email?.toLowerCase().includes(q) ||
//         e.project?.toLowerCase().includes(q) ||
//         e.status?.toLowerCase().includes(q),
//     );
//   }, [enquiries, searchQuery]);

//   const activeEnquiry = useMemo(() => {
//     if (!filteredEnquiries.length) return null;
//     return (
//       filteredEnquiries.find((e) => e.id === selectedEnquiryId) ||
//       filteredEnquiries[0]
//     );
//   }, [filteredEnquiries, selectedEnquiryId]);

//   const points = CHART_SERIES[timeframe] || CHART_SERIES["7 Days"];

//   const chartGeometry = useMemo(() => {
//     const width = 560;
//     const height = 140;
//     const padX = 24;
//     const padY = 18;
//     const innerW = width - padX * 2;
//     const innerH = height - padY * 2;

//     const coords = points.map((val, idx) => {
//       const x = padX + (idx / (points.length - 1)) * innerW;
//       const y = padY + innerH - (val / 100) * innerH;
//       return { x, y, val, day: DAYS[idx] };
//     });

//     const linePath = coords
//       .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
//       .join(" ");

//     const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
//       height - 6
//     } L ${coords[0].x} ${height - 6} Z`;

//     return { width, height, coords, linePath, areaPath };
//   }, [points]);

//   const activeStageObj =
//     pipelineStages.find((s) => s.key === hoveredStage) || null;

//   const totalViews = useMemo(() => {
//     const sumFromProps = properties.reduce(
//       (acc, p) => acc + (Number(p.views) || 0),
//       0,
//     );
//     return 660 + sumFromProps;
//   }, [properties]);

//   return (
//     <div className="flex min-h-screen bg-[#FAF8F4] font-sans text-[#1C1917] selection:bg-[#EA580C] selection:text-white">
//       {toast && (
//         <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-orange-400/35 bg-[#1C1917] px-4 py-3 text-xs font-semibold text-white shadow-xl">
//           <CheckCircle2 size={16} className="shrink-0 text-[#F97316]" />
//           <span>{toast}</span>
//         </div>
//       )}

//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 z-30 bg-black/45 lg:hidden"
//         />
//       )}

//       {/* LEFT SIDEBAR */}
//       <aside
//         className={`fixed left-0 top-0 z-40 flex h-screen w-64 shrink-0 flex-col justify-between bg-gradient-to-b from-[#1C1410] via-[#241913] to-[#160F0C] text-white shadow-2xl transition-transform duration-300 lg:sticky ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
//         }`}
//       >
//         <div className="px-4 pb-2 pt-4">
//           <div className="flex items-center justify-between rounded-2xl border border-orange-200/80 bg-white p-3 text-[#1C1917] shadow-sm">
//             <div className="flex items-center gap-2.5">
//               <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0" fill="none">
//                 <path
//                   d="M4 28 L24 6 L44 28"
//                   stroke="#EA580C"
//                   strokeWidth="4"
//                   strokeLinecap="round"
//                 />
//                 <path
//                   d="M12 28 L24 14 L36 28"
//                   stroke="#1C1917"
//                   strokeWidth="3"
//                   strokeLinecap="round"
//                 />
//                 <rect
//                   x="20"
//                   y="20"
//                   width="8"
//                   height="8"
//                   rx="1"
//                   fill="#F97316"
//                 />
//               </svg>
//               <div>
//                 <p className="font-serif text-lg font-bold leading-none">
//                   <span className="text-[#EA580C]">V</span>irsaa
//                 </p>
//                 <p className="font-serif text-xs font-semibold leading-tight text-[#EA580C]">
//                   Properties
//                 </p>
//                 <p className="mt-0.5 text-[9px] italic leading-none text-stone-500">
//                   Build Better. Live Better.
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={() => setSidebarOpen(false)}
//               className="rounded-lg p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-800 lg:hidden"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         </div>

//         <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = activeNav === item.id;
//             return (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => {
//                   setActiveNav(item.id);
//                   setSidebarOpen(false);
//                 }}
//                 className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
//                   isActive
//                     ? "bg-gradient-to-r from-[#EA580C] to-[#F97316] font-bold text-white shadow-md shadow-orange-600/20"
//                     : "text-white/80 hover:bg-white/10 hover:text-white"
//                 }`}
//               >
//                 <span className="flex items-center gap-3">
//                   <Icon
//                     size={18}
//                     className={isActive ? "text-white" : "text-[#FDBA74]"}
//                   />
//                   <span>{item.label}</span>
//                 </span>
//                 {item.expandable && (
//                   <ChevronRight
//                     size={15}
//                     className={isActive ? "text-white" : "text-white/50"}
//                   />
//                 )}
//               </button>
//             );
//           })}
//         </nav>

//         <div className="mt-auto px-4 pb-4 pt-3">
//           <div className="mb-2.5 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-xs">
//             <img
//               src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
//               alt="Admin Avatar"
//               className="h-9 w-9 rounded-full border-2 border-[#F97316] object-cover"
//             />
//             <div className="min-w-0">
//               <p className="truncate text-xs font-bold text-white">
//                 Admin Account
//               </p>
//               <p className="truncate text-[11px] text-[#FDBA74]">Mohali Hub</p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={handleLogout}
//             className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
//           >
//             <LogOut size={17} />
//             <span>Logout</span>
//           </button>
//         </div>
//       </aside>

//       {/* RIGHT WORKSPACE */}
//       <div className="flex min-w-0 flex-1 flex-col">
//         <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-stone-200/80 bg-[#FAF8F4]/90 px-4 py-3.5 backdrop-blur-md sm:px-7">
//           <div className="flex max-w-md flex-1 items-center gap-3">
//             <button
//               type="button"
//               onClick={() => setSidebarOpen(true)}
//               className="rounded-xl border border-stone-200 bg-white p-2 text-[#1C1917] transition hover:border-[#EA580C] lg:hidden"
//               aria-label="Open menu"
//             >
//               <Menu size={20} />
//             </button>

//             <div className="flex w-full items-center gap-2.5 rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2 shadow-2xs transition focus-within:border-[#EA580C] focus-within:ring-4 focus-within:ring-[#EA580C]/10">
//               <Search size={17} className="shrink-0 text-stone-400" />
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search Mohali properties, Aerocity, Sec 66..."
//                 className="w-full bg-transparent text-sm text-[#1C1917] outline-none placeholder:text-stone-400"
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-2.5 sm:gap-3">
//             <Link
//               to="/"
//               className="hidden items-center gap-1 rounded-2xl border border-stone-200 bg-white px-3 py-2.5 text-xs font-bold text-[#1C1917] transition hover:border-[#EA580C] hover:text-[#EA580C] sm:inline-flex"
//             >
//               <span>View Website</span>
//               <ArrowUpRight size={14} />
//             </Link>

//             <button
//               type="button"
//               onClick={() => setIsModalOpen(true)}
//               className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-600/20 transition hover:-translate-y-0.5 hover:from-[#C2410C] hover:to-[#EA580C]"
//             >
//               <Plus size={15} />
//               <span>Add Property</span>
//             </button>

//             <button
//               type="button"
//               onClick={() => setActiveNav("enquiries")}
//               className="relative cursor-pointer rounded-2xl border border-stone-200/90 bg-white p-2.5 text-[#1C1917] shadow-2xs transition hover:border-[#EA580C]"
//               aria-label="Notifications"
//             >
//               <Bell size={18} />
//               <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EA580C] text-[10px] font-bold text-white">
//                 {enquiries.filter((e) => e.status === "New").length}
//               </span>
//             </button>

//             <div className="hidden items-center gap-2 rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs md:flex">
//               <Calendar size={15} className="text-[#EA580C]" />
//               <span>Dec 15, 2026</span>
//             </div>
//           </div>
//         </header>

//         <main className="mx-auto w-full max-w-[1380px] space-y-6 p-4 sm:p-7">
//           {/* 1. DASHBOARD OVERVIEW PAGE */}
//           {activeNav === "dashboard" && (
//             <>
//               <section className="group relative flex min-h-[210px] items-center overflow-hidden rounded-3xl border border-stone-200/90 bg-[#1C1410] text-white shadow-md">
//                 <img
//                   src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85"
//                   alt="Virsaa Mohali Villa"
//                   className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
//                 />
//                 <div
//                   className="absolute inset-0"
//                   style={{
//                     background:
//                       "linear-gradient(95deg, rgba(22,14,10,0.92) 0%, rgba(22,14,10,0.72) 55%, rgba(22,14,10,0.32) 100%)",
//                   }}
//                 />
//                 <div className="relative z-10 max-w-2xl px-6 py-7 sm:px-9">
//                   <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FDBA74] backdrop-blur-md">
//                     <Sparkles size={12} className="text-[#F97316]" />
//                     <span>Mohali Executive Studio</span>
//                   </div>
//                   <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-4xl">
//                     Welcome Back,{" "}
//                     <span className="italic font-normal text-[#F97316]">
//                       Virsaa Admin
//                     </span>
//                   </h1>
//                   <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
//                     Curate premium villas, apartments, and plots across
//                     Aerocity, Sector 66 &amp; IT City, Mohali—and turn enquiries
//                     into site visits.
//                   </p>
//                   <div className="mt-4 flex flex-wrap gap-2">
//                     {CORRIDORS.map((c) => (
//                       <button
//                         key={c}
//                         type="button"
//                         onClick={() => setSelectedCorridor(c)}
//                         className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
//                           selectedCorridor === c
//                             ? "bg-[#EA580C] text-white shadow-sm"
//                             : "border border-white/15 bg-white/10 text-white/90 hover:bg-white/20"
//                         }`}
//                       >
//                         {c}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </section>

//               {/* 4 KPI CARDS */}
//               <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//                 <div
//                   onClick={() => setActiveNav("properties")}
//                   className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
//                 >
//                   <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316]" />
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/80 bg-[#FFF7ED] text-[#EA580C]">
//                       <Home size={20} />
//                     </div>
//                     <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
//                       ↑ 12%
//                     </span>
//                   </div>
//                   <div className="mt-4 flex items-end justify-between">
//                     <div>
//                       <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
//                         Total Properties
//                       </p>
//                       <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
//                         {properties.length}
//                       </p>
//                     </div>
//                     <span className="text-[11px] font-medium text-stone-500">
//                       Manage →
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   onClick={() => setActiveNav("leads")}
//                   className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
//                 >
//                   <span className="absolute inset-x-0 top-0 h-1 bg-[#1C1917]" />
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C1917] text-[#FDBA74]">
//                       <Users size={20} />
//                     </div>
//                     <span className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
//                       ↑ 18%
//                     </span>
//                   </div>
//                   <div className="mt-4 flex items-end justify-between">
//                     <div>
//                       <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
//                         Total Leads
//                       </p>
//                       <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
//                         {92 + enquiries.length}
//                       </p>
//                     </div>
//                     <span className="text-[11px] font-medium text-stone-500">
//                       Kanban →
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   onClick={() => setActiveNav("enquiries")}
//                   className="group relative cursor-pointer overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FAF8F4] p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
//                 >
//                   <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] to-amber-500" />
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#F97316] text-white shadow-sm">
//                       <Mail size={20} />
//                     </div>
//                     <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
//                       ↑ 20%
//                     </span>
//                   </div>
//                   <div className="mt-4 flex items-end justify-between">
//                     <div>
//                       <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
//                         New Enquiries
//                       </p>
//                       <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
//                         {enquiries.filter((e) => e.status === "New").length}
//                       </p>
//                     </div>
//                     <span className="text-[11px] font-medium text-[#EA580C]">
//                       Inbox →
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   onClick={() => setActiveNav("media")}
//                   className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
//                 >
//                   <span className="absolute inset-x-0 top-0 h-1 bg-emerald-600" />
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
//                       <Eye size={20} />
//                     </div>
//                     <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
//                       ↑ 15%
//                     </span>
//                   </div>
//                   <div className="mt-4 flex items-end justify-between">
//                     <div>
//                       <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
//                         Website Views
//                       </p>
//                       <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
//                         {totalViews.toLocaleString()}
//                       </p>
//                     </div>
//                     <span className="text-[11px] font-medium text-stone-500">
//                       Organic reach
//                     </span>
//                   </div>
//                 </div>
//               </section>

//               {/* AREA TREND + CIRCULAR LEAD PIPELINE */}
//               <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
//                 <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-7">
//                   <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//                     <div>
//                       <div className="flex items-center gap-2">
//                         <h2 className="text-base font-bold text-[#1C1917]">
//                           Mohali Listing &amp; Lead Momentum
//                         </h2>
//                         <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
//                           <TrendingUp size={12} />
//                           <span>
//                             {DAYS[hoveredDayIdx]}: {points[hoveredDayIdx]}%
//                           </span>
//                         </span>
//                       </div>
//                       <p className="mt-0.5 text-xs text-stone-500">
//                         Hover or select a day point to inspect engagement score
//                       </p>
//                     </div>

//                     <div className="flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF8F4] p-1">
//                       {Object.keys(CHART_SERIES).map((tf) => (
//                         <button
//                           key={tf}
//                           type="button"
//                           onClick={() => setTimeframe(tf)}
//                           className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
//                             timeframe === tf
//                               ? "bg-[#EA580C] text-white shadow-2xs"
//                               : "text-stone-600 hover:text-[#1C1917]"
//                           }`}
//                         >
//                           {tf}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="mt-2">
//                     <svg
//                       viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
//                       className="h-40 w-full overflow-visible"
//                     >
//                       <defs>
//                         <linearGradient
//                           id="virsaaMomentumArea"
//                           x1="0"
//                           y1="0"
//                           x2="0"
//                           y2="1"
//                         >
//                           <stop
//                             offset="0%"
//                             stopColor="#EA580C"
//                             stopOpacity="0.28"
//                           />
//                           <stop
//                             offset="100%"
//                             stopColor="#EA580C"
//                             stopOpacity="0.01"
//                           />
//                         </linearGradient>
//                       </defs>

//                       {[28, 68, 108].map((yPos) => (
//                         <line
//                           key={yPos}
//                           x1="16"
//                           y1={yPos}
//                           x2={chartGeometry.width - 16}
//                           y2={yPos}
//                           stroke="#E7E5E4"
//                           strokeDasharray="4 4"
//                           strokeWidth="1"
//                         />
//                       ))}

//                       <path
//                         d={chartGeometry.areaPath}
//                         fill="url(#virsaaMomentumArea)"
//                       />
//                       <path
//                         d={chartGeometry.linePath}
//                         fill="none"
//                         stroke="#EA580C"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       />

//                       {chartGeometry.coords.map((pt, idx) => {
//                         const isHovered = hoveredDayIdx === idx;
//                         return (
//                           <g
//                             key={pt.day}
//                             className="cursor-pointer"
//                             onMouseEnter={() => setHoveredDayIdx(idx)}
//                             onClick={() => setHoveredDayIdx(idx)}
//                           >
//                             {isHovered && (
//                               <line
//                                 x1={pt.x}
//                                 y1={pt.y}
//                                 x2={pt.x}
//                                 y2={chartGeometry.height - 8}
//                                 stroke="#EA580C"
//                                 strokeDasharray="3 3"
//                                 strokeWidth="1.5"
//                               />
//                             )}
//                             <circle
//                               cx={pt.x}
//                               cy={pt.y}
//                               r={isHovered ? 6.5 : 4.5}
//                               fill={isHovered ? "#EA580C" : "#FFFFFF"}
//                               stroke="#EA580C"
//                               strokeWidth="2.5"
//                             />
//                           </g>
//                         );
//                       })}
//                     </svg>

//                     <div className="mt-1 flex items-center justify-between px-4">
//                       {DAYS.map((day, idx) => (
//                         <button
//                           key={day}
//                           type="button"
//                           onMouseEnter={() => setHoveredDayIdx(idx)}
//                           onClick={() => setHoveredDayIdx(idx)}
//                           className={`cursor-pointer rounded-md px-2 py-0.5 text-[11px] font-bold transition ${
//                             hoveredDayIdx === idx
//                               ? "bg-[#FFF7ED] text-[#EA580C]"
//                               : "text-stone-500 hover:text-[#1C1917]"
//                           }`}
//                         >
//                           {day}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-5">
//                   <div className="mb-3 flex items-center justify-between">
//                     <div>
//                       <h2 className="text-base font-bold text-[#1C1917]">
//                         Lead Pipeline Status
//                       </h2>
//                       <p className="text-xs text-stone-500">
//                         Circular breakdown across {enquiries.length} enquiries
//                       </p>
//                     </div>
//                     <span className="rounded-full border border-orange-200 bg-[#FFF7ED] px-3 py-1 text-xs font-extrabold text-[#EA580C]">
//                       {enquiries.length} Active
//                     </span>
//                   </div>

//                   <div className="my-auto grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
//                     <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:col-span-5">
//                       <svg
//                         viewBox="0 0 150 150"
//                         className="h-full w-full -rotate-90 transform"
//                       >
//                         <circle
//                           cx="75"
//                           cy="75"
//                           r="58"
//                           fill="transparent"
//                           stroke="#F5F5F4"
//                           strokeWidth="15"
//                         />
//                         {pipelineStages.map((seg) => {
//                           const isHovered = hoveredStage === seg.key;
//                           return (
//                             <circle
//                               key={seg.key}
//                               cx="75"
//                               cy="75"
//                               r={seg.radius}
//                               fill="transparent"
//                               stroke={seg.color}
//                               strokeWidth={isHovered ? 18 : 15}
//                               strokeDasharray={`${Math.max(
//                                 0,
//                                 seg.strokeLength - 2.5,
//                               )} ${seg.circumference}`}
//                               strokeDashoffset={seg.dashOffset}
//                               strokeLinecap="round"
//                               className="cursor-pointer transition-all duration-300"
//                               onMouseEnter={() => setHoveredStage(seg.key)}
//                               onMouseLeave={() => setHoveredStage(null)}
//                             />
//                           );
//                         })}
//                       </svg>

//                       <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
//                         <span className="font-serif text-2xl font-bold leading-none text-[#1C1917]">
//                           {activeStageObj
//                             ? `${activeStageObj.pct}%`
//                             : enquiries.length}
//                         </span>
//                         <span className="mt-1 max-w-[76px] truncate text-[10px] font-bold uppercase tracking-wider text-stone-500">
//                           {activeStageObj ? activeStageObj.key : "Total Leads"}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-2.5 sm:col-span-7">
//                       {pipelineStages.map((stage) => {
//                         const isHovered = hoveredStage === stage.key;
//                         return (
//                           <div
//                             key={stage.key}
//                             onMouseEnter={() => setHoveredStage(stage.key)}
//                             onMouseLeave={() => setHoveredStage(null)}
//                             className={`cursor-pointer rounded-2xl border p-3 transition-all ${
//                               isHovered
//                                 ? "border-[#EA580C] bg-[#FFF7ED]/70 shadow-2xs"
//                                 : "border-stone-200/80 bg-[#FAF8F4]"
//                             }`}
//                           >
//                             <div className="flex items-center justify-between gap-1">
//                               <span
//                                 className={`h-2.5 w-2.5 rounded-full ${stage.dotClass}`}
//                               />
//                               <span className="text-xs font-extrabold text-[#1C1917]">
//                                 {stage.pct}%
//                               </span>
//                             </div>
//                             <p className="mt-1.5 truncate text-xs font-bold text-[#1C1917]">
//                               {stage.label}
//                             </p>
//                             <p className="text-[10px] font-medium text-stone-500">
//                               {stage.count}{" "}
//                               {stage.count === 1 ? "enquiry" : "enquiries"}
//                             </p>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               {/* RECENT PROPERTIES + ENQUIRIES */}
//               <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
//                 <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 xl:col-span-8">
//                   <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//                     <div>
//                       <h2 className="flex items-center gap-2 text-base font-bold text-[#1C1917]">
//                         <Home size={18} className="text-[#EA580C]" />
//                         <span>Recent Properties ({selectedCorridor})</span>
//                       </h2>
//                       <p className="text-xs text-stone-500">
//                         Signature villas, apartments &amp; plots in Mohali
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setActiveNav("properties")}
//                       className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#EA580C] hover:text-[#1C1917]"
//                     >
//                       <span>Open All ({properties.length})</span>
//                       <ArrowRight size={13} />
//                     </button>
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//                     {filteredProperties.slice(0, 3).map((prop) => {
//                       const propId = getEntityId(prop);
//                       return (
//                         <div
//                           key={propId}
//                           className="group overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FAF8F4] transition-all hover:border-[#EA580C] hover:bg-white hover:shadow-lg"
//                         >
//                           <div className="relative h-40 overflow-hidden">
//                             <img
//                               src={prop.image}
//                               alt={prop.title}
//                               className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                             />
//                             <span className="absolute right-2.5 top-2.5 rounded-full bg-[#1C1917]/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
//                               {prop.type || "For Sale"}
//                             </span>
//                           </div>
//                           <div className="p-3.5">
//                             <h3 className="truncate text-sm font-bold text-[#1C1917]">
//                               {prop.title}
//                             </h3>
//                             <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-stone-500">
//                               <MapPin
//                                 size={12}
//                                 className="shrink-0 text-[#EA580C]"
//                               />
//                               <span>{prop.location}</span>
//                             </p>
//                             <div className="mt-3 flex items-center justify-between border-t border-stone-200/70 pt-2.5">
//                               <span className="text-sm font-extrabold text-[#EA580C]">
//                                 {prop.price}
//                               </span>
//                               <span className="flex items-center gap-1 text-[11px] text-stone-400">
//                                 <Eye size={12} /> {prop.views ?? 100}
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 xl:col-span-4">
//                   <div>
//                     <div className="mb-4 flex items-center justify-between">
//                       <div>
//                         <h2 className="flex items-center gap-2 text-base font-bold text-[#1C1917]">
//                           <PhoneCall size={17} className="text-[#EA580C]" />
//                           <span>Recent Enquiries</span>
//                         </h2>
//                         <p className="text-xs text-stone-500">
//                           Update status live
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => setActiveNav("enquiries")}
//                         className="cursor-pointer text-xs font-bold text-[#EA580C]"
//                       >
//                         Inbox →
//                       </button>
//                     </div>

//                     <div className="divide-y divide-stone-100">
//                       {enquiries.slice(0, 4).map((enq) => (
//                         <div
//                           key={enq.id}
//                           className="flex items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
//                         >
//                           <div className="flex min-w-0 items-center gap-2.5">
//                             <div
//                               className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${enq.avatarClass}`}
//                             >
//                               {enq.initials}
//                             </div>
//                             <div className="min-w-0">
//                               <p className="truncate text-xs font-bold text-[#1C1917]">
//                                 {enq.name}
//                               </p>
//                               <p className="truncate text-[11px] text-stone-500">
//                                 {enq.project}
//                               </p>
//                             </div>
//                           </div>
//                           <select
//                             aria-label={`Status for ${enq.name}`}
//                             value={enq.status}
//                             onChange={(e) =>
//                               handleStatusChange(enq.id, e.target.value)
//                             }
//                             className={`cursor-pointer rounded-full border px-2 py-1 text-[10px] font-bold outline-none ${
//                               STATUS_STYLES[enq.status] || ""
//                             }`}
//                           >
//                             <option value="New">New</option>
//                             <option value="Contacted">Contacted</option>
//                             <option value="Interested">Interested</option>
//                             <option value="Closed">Closed</option>
//                           </select>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </section>
//             </>
//           )}

//           {/* 2. PROPERTIES CATALOG PAGE */}
//           {activeNav === "properties" && (
//             <section className="space-y-6">
//               <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-2xs">
//                 <div>
//                   <span className="text-[11px] font-bold uppercase tracking-widest text-[#EA580C]">
//                     Inventory &amp; Listings
//                   </span>
//                   <h1 className="mt-1 font-serif text-3xl font-bold">
//                     Mohali Properties Catalog ({filteredProperties.length})
//                   </h1>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2">
//                   {["All", "For Sale", "For Rent"].map((t) => (
//                     <button
//                       key={t}
//                       type="button"
//                       onClick={() => setPropTypeFilter(t)}
//                       className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
//                         propTypeFilter === t
//                           ? "bg-[#1C1917] text-white"
//                           : "bg-[#FAF8F4] text-stone-700 hover:bg-orange-50"
//                       }`}
//                     >
//                       {t}
//                     </button>
//                   ))}
//                   <button
//                     type="button"
//                     onClick={() => setIsModalOpen(true)}
//                     className="cursor-pointer rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-2 text-xs font-bold text-white shadow-sm"
//                   >
//                     + New Listing
//                   </button>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 {filteredProperties.map((prop) => {
//                   const propId = getEntityId(prop);
//                   return (
//                     <article
//                       key={propId}
//                       className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-xl"
//                     >
//                       <div className="relative h-52 overflow-hidden">
//                         <img
//                           src={prop.image}
//                           alt={prop.title}
//                           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         />
//                         <span className="absolute bottom-3 left-3 rounded-xl bg-[#EA580C] px-3.5 py-1 text-sm font-bold text-white shadow">
//                           {prop.price}
//                         </span>
//                         <span className="absolute right-3 top-3 rounded-full bg-[#1C1917]/90 px-3 py-1 text-[10px] font-bold text-white">
//                           {prop.type || "For Sale"}
//                         </span>
//                         <button
//                           type="button"
//                           onClick={() => handleDeleteProperty(propId)}
//                           title="Delete Property"
//                           className="absolute left-3 top-3 cursor-pointer rounded-xl bg-white/95 p-2 text-red-600 shadow hover:bg-red-600 hover:text-white"
//                         >
//                           <Trash2 size={14} />
//                         </button>
//                       </div>
//                       <div className="p-5">
//                         <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
//                           {prop.category || "Curated Residence"}
//                         </span>
//                         <h3 className="mt-1 font-serif text-xl font-bold">
//                           {prop.title}
//                         </h3>
//                         <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
//                           <MapPin size={13} className="text-[#EA580C]" />
//                           <span>{prop.location}</span>
//                         </p>
//                         {prop.specs && (
//                           <p className="mt-2 text-xs font-semibold text-stone-600">
//                             {prop.specs}
//                           </p>
//                         )}
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             </section>
//           )}

//           {/* 3. LEADS KANBAN BOARD PAGE */}
//           {activeNav === "leads" && (
//             <section className="space-y-5">
//               <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-2xs">
//                 <span className="text-[11px] font-bold uppercase tracking-widest text-[#EA580C]">
//                   Sales Funnel
//                 </span>
//                 <h1 className="mt-1 font-serif text-3xl font-bold">
//                   Leads Kanban Board ({filteredEnquiries.length})
//                 </h1>
//                 <p className="mt-1 text-xs text-stone-500">
//                   Move buyer &amp; tenant leads across stages—updates circular
//                   analytics automatically
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
//                 {["New", "Contacted", "Interested", "Closed"].map((stage) => {
//                   const stageItems = filteredEnquiries.filter(
//                     (e) => e.status === stage,
//                   );
//                   return (
//                     <div
//                       key={stage}
//                       className="flex flex-col rounded-3xl border border-stone-200 bg-white p-4 shadow-2xs"
//                     >
//                       <div className="mb-3 flex items-center justify-between border-b border-stone-100 pb-3">
//                         <span
//                           className={`rounded-full border px-3 py-1 text-xs font-bold ${STATUS_STYLES[stage]}`}
//                         >
//                           {stage}
//                         </span>
//                         <span className="text-xs font-extrabold text-stone-500">
//                           {stageItems.length}
//                         </span>
//                       </div>

//                       <div className="space-y-3">
//                         {stageItems.length === 0 ? (
//                           <p className="rounded-2xl border border-dashed border-stone-200 p-6 text-center text-xs text-stone-400">
//                             No leads in {stage}
//                           </p>
//                         ) : (
//                           stageItems.map((lead) => (
//                             <div
//                               key={lead.id}
//                               className="rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-4 transition hover:border-[#EA580C] hover:bg-white"
//                             >
//                               <div className="flex items-center gap-2.5">
//                                 <div
//                                   className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${lead.avatarClass}`}
//                                 >
//                                   {lead.initials}
//                                 </div>
//                                 <div className="min-w-0">
//                                   <p className="truncate text-sm font-bold">
//                                     {lead.name}
//                                   </p>
//                                   <p className="text-[11px] text-stone-400">
//                                     {lead.date}
//                                   </p>
//                                 </div>
//                               </div>
//                               <p className="mt-2.5 text-xs font-medium text-stone-700">
//                                 {lead.project}
//                               </p>
//                               <div className="mt-3 flex items-center justify-between border-t border-stone-200/70 pt-2.5">
//                                 <span className="text-[10px] font-bold uppercase text-stone-400">
//                                   Move to:
//                                 </span>
//                                 <select
//                                   value={lead.status}
//                                   onChange={(e) =>
//                                     handleStatusChange(lead.id, e.target.value)
//                                   }
//                                   className="cursor-pointer rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-bold"
//                                 >
//                                   <option value="New">New</option>
//                                   <option value="Contacted">Contacted</option>
//                                   <option value="Interested">Interested</option>
//                                   <option value="Closed">Closed</option>
//                                 </select>
//                               </div>
//                             </div>
//                           ))
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>
//           )}

//           {/* 4. ENQUIRIES SPLIT INBOX PAGE */}
//           {activeNav === "enquiries" && (
//             <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
//               <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-2xs lg:col-span-5">
//                 <h2 className="font-serif text-2xl font-bold">
//                   Client Inbox ({filteredEnquiries.length})
//                 </h2>
//                 <p className="mt-0.5 text-xs text-stone-500">
//                   Select an enquiry to inspect details &amp; update status
//                 </p>

//                 <div className="mt-4 divide-y divide-stone-100">
//                   {filteredEnquiries.map((item) => {
//                     const selected = activeEnquiry?.id === item.id;
//                     return (
//                       <button
//                         key={item.id}
//                         type="button"
//                         onClick={() => setSelectedEnquiryId(item.id)}
//                         className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition ${
//                           selected
//                             ? "bg-[#FFF7ED] ring-1 ring-[#EA580C]"
//                             : "hover:bg-[#FAF8F4]"
//                         }`}
//                       >
//                         <div className="flex min-w-0 items-center gap-3">
//                           <div
//                             className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${item.avatarClass}`}
//                           >
//                             {item.initials}
//                           </div>
//                           <div className="min-w-0">
//                             <p className="truncate text-sm font-bold">
//                               {item.name}
//                             </p>
//                             <p className="truncate text-xs text-stone-500">
//                               {item.project}
//                             </p>
//                           </div>
//                         </div>
//                         <span
//                           className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${STATUS_STYLES[item.status]}`}
//                         >
//                           {item.status}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
//                 {activeEnquiry ? (
//                   <div className="space-y-6">
//                     <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
//                       <div className="flex items-center gap-3.5">
//                         <div
//                           className={`flex h-14 w-14 items-center justify-center rounded-2xl text-base font-bold ${activeEnquiry.avatarClass}`}
//                         >
//                           {activeEnquiry.initials}
//                         </div>
//                         <div>
//                           <h3 className="font-serif text-2xl font-bold">
//                             {activeEnquiry.name}
//                           </h3>
//                           <p className="text-xs text-stone-500">
//                             Received {activeEnquiry.date}
//                           </p>
//                         </div>
//                       </div>

//                       <select
//                         value={activeEnquiry.status}
//                         onChange={(e) =>
//                           handleStatusChange(activeEnquiry.id, e.target.value)
//                         }
//                         className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold ${STATUS_STYLES[activeEnquiry.status]}`}
//                       >
//                         <option value="New">New</option>
//                         <option value="Contacted">Contacted</option>
//                         <option value="Interested">Interested</option>
//                         <option value="Closed">Closed</option>
//                       </select>
//                     </div>

//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                       <div className="rounded-2xl bg-[#FAF8F4] p-4">
//                         <p className="text-[11px] font-bold uppercase text-stone-400">
//                           Email Address
//                         </p>
//                         <p className="mt-1 text-sm font-semibold">
//                           {activeEnquiry.email}
//                         </p>
//                       </div>
//                       <div className="rounded-2xl bg-[#FAF8F4] p-4">
//                         <p className="text-[11px] font-bold uppercase text-stone-400">
//                           Phone Number
//                         </p>
//                         <p className="mt-1 text-sm font-semibold">
//                           {activeEnquiry.phone || "+91 98765 43210"}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="rounded-2xl border border-orange-200/80 bg-[#FFF7ED]/60 p-5">
//                       <p className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
//                         Property / Requirement Note
//                       </p>
//                       <p className="mt-2 text-base font-bold text-[#1C1917]">
//                         {activeEnquiry.project}
//                       </p>
//                     </div>
//                   </div>
//                 ) : (
//                   <p className="text-sm text-stone-500">No enquiry selected.</p>
//                 )}
//               </div>
//             </section>
//           )}

//           {/* 5. OUR TEAM PAGE */}
//           {activeNav === "team" && (
//             <section className="space-y-8 text-[#1C1917]">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-7">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <div>
//                     <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                       Our Team Manager
//                     </span>
//                     <h1 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
//                       {editingTeamId ? "Edit Team Member" : "Add Team Member"} (
//                       {syncedTeamList.length})
//                     </h1>
//                   </div>

//                   {editingTeamId && (
//                     <button
//                       type="button"
//                       onClick={resetTeamForm}
//                       className="cursor-pointer rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
//                     >
//                       Cancel Edit
//                     </button>
//                   )}
//                 </div>

//                 <form
//                   onSubmit={handleTeamSubmit}
//                   className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F4] p-4 sm:grid-cols-2 lg:grid-cols-4"
//                 >
//                   <input
//                     type="text"
//                     required
//                     value={newTeamMember.name}
//                     onChange={(e) =>
//                       setNewTeamMember({ ...newTeamMember, name: e.target.value })
//                     }
//                     placeholder="Member Name (e.g. Team Member 01)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
//                   />

//                   <input
//                     type="text"
//                     required
//                     value={newTeamMember.role}
//                     onChange={(e) =>
//                       setNewTeamMember({ ...newTeamMember, role: e.target.value })
//                     }
//                     placeholder="Role (e.g. Founder / CEO)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
//                   />

//                   <select
//                     value={newTeamMember.department}
//                     onChange={(e) =>
//                       setNewTeamMember({
//                         ...newTeamMember,
//                         department: e.target.value,
//                       })
//                     }
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
//                   >
//                     <option value="LEADERSHIP">LEADERSHIP</option>
//                     <option value="SALES & ADVISORY">SALES & ADVISORY</option>
//                     <option value="LEGAL & OPS">LEGAL & OPS</option>
//                   </select>

//                   <input
//                     type="text"
//                     value={newTeamMember.experience}
//                     onChange={(e) =>
//                       setNewTeamMember({
//                         ...newTeamMember,
//                         experience: e.target.value,
//                       })
//                     }
//                     placeholder="Experience (e.g. 10+ Years in Real Estate Advisory)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
//                   />

//                   <input
//                     type="text"
//                     value={newTeamMember.coreFocus}
//                     onChange={(e) =>
//                       setNewTeamMember({
//                         ...newTeamMember,
//                         coreFocus: e.target.value,
//                       })
//                     }
//                     placeholder="Core Focus (e.g. Residential & Commercial Strategy)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] lg:col-span-2"
//                   />

//                   <input
//                     type="url"
//                     value={newTeamMember.image}
//                     onChange={(e) =>
//                       setNewTeamMember({
//                         ...newTeamMember,
//                         image: e.target.value,
//                       })
//                     }
//                     placeholder="Photo URL (https://...)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] lg:col-span-2"
//                   />

//                   <textarea
//                     rows={2}
//                     value={newTeamMember.bio}
//                     onChange={(e) =>
//                       setNewTeamMember({ ...newTeamMember, bio: e.target.value })
//                     }
//                     placeholder="Short bio / leadership note..."
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] sm:col-span-2 lg:col-span-3"
//                   />

//                   <button
//                     type="submit"
//                     className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C2410C]"
//                   >
//                     {editingTeamId ? "Update Member" : "+ Add Team Member"}
//                   </button>
//                 </form>
//               </div>

//               {/* SUB-SECTION 1: LEADERSHIP */}
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
//                 <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 md:flex-row md:items-end">
//                   <div>
//                     <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
//                       LEADERSHIP
//                     </span>
//                     <h2 className="mt-2.5 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
//                       Guided By{" "}
//                       <span className="italic text-[#EA580C]">Experience</span>
//                     </h2>
//                   </div>
//                   <p className="max-w-md text-xs leading-6 text-stone-600 sm:text-sm">
//                     Our leadership brings hands-on market insight and a
//                     commitment to ethical, stress-free real estate advisory.
//                   </p>
//                 </div>

//                 <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
//                   {leadershipMembers.map((member, index) => (
//                     <div
//                       key={member.id}
//                       className="flex flex-col overflow-hidden rounded-3xl border border-orange-200/90 bg-[#FAF8F4] shadow-xs sm:flex-row"
//                     >
//                       <div className="relative h-60 w-full shrink-0 sm:h-auto sm:w-48">
//                         <img
//                           src={member.image}
//                           alt={member.name}
//                           className="h-full w-full object-cover object-top"
//                         />
//                         <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-extrabold text-[#EA580C] shadow-2xs">
//                           {String(index + 1).padStart(2, "0")}
//                         </span>
//                       </div>

//                       <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
//                         <div>
//                           <div className="flex items-start justify-between gap-2">
//                             <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[1.6px] text-[#EA580C] ring-1 ring-orange-200">
//                               {member.role}
//                             </span>

//                             <div className="flex items-center gap-2">
//                               <button
//                                 type="button"
//                                 onClick={() => handleEditTeamMember(member)}
//                                 className="cursor-pointer rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                               >
//                                 Edit
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => handleDeleteTeamMember(member)}
//                                 className="cursor-pointer rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
//                                 aria-label={`Delete ${member.name}`}
//                               >
//                                 <Trash2 size={14} />
//                               </button>
//                             </div>
//                           </div>

//                           <h3 className="mt-3 text-xl font-bold text-[#1C1917]">
//                             {member.name}
//                           </h3>
//                           {member.experience && (
//                             <p className="mt-0.5 text-xs font-semibold text-stone-500">
//                               {member.experience}
//                             </p>
//                           )}
//                           {member.bio && (
//                             <p className="mt-3 text-xs leading-6 text-stone-600 sm:text-sm">
//                               {member.bio}
//                             </p>
//                           )}
//                         </div>

//                         <div className="mt-5 border-t border-stone-200/80 pt-3">
//                           <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-stone-400">
//                             CORE FOCUS
//                           </p>
//                           <p className="mt-0.5 text-xs font-bold text-[#1C1917]">
//                             {member.coreFocus}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* SUB-SECTION 2: FILTERABLE TEAM DIRECTORY */}
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
//                 <div className="flex flex-wrap items-center justify-center gap-2.5">
//                   {["ALL", "LEADERSHIP", "SALES & ADVISORY", "LEGAL & OPS"].map(
//                     (dept) => {
//                       const active = teamFilter === dept;
//                       return (
//                         <button
//                           key={dept}
//                           type="button"
//                           onClick={() => setTeamFilter(dept)}
//                           className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[1.4px] transition ${
//                             active
//                               ? "bg-[#EA580C] text-white shadow-sm"
//                               : "border border-stone-200 bg-[#FAF8F4] text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
//                           }`}
//                         >
//                           {dept}
//                         </button>
//                       );
//                     },
//                   )}
//                 </div>

//                 <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
//                   {filteredTeamMembers.map((member, idx) => {
//                     const isHighlighted = idx === 1;
//                     return (
//                       <div
//                         key={member.id}
//                         className={`flex flex-col justify-between rounded-3xl p-6 text-center transition ${
//                           isHighlighted
//                             ? "border-2 border-[#EA580C] bg-[#FFF7ED]/50 shadow-md"
//                             : "border border-stone-200/90 bg-[#FAF8F4]"
//                         }`}
//                       >
//                         <div>
//                           <div className="flex items-center justify-between text-[11px] font-extrabold tracking-widest">
//                             <span className="rounded-md bg-[#FFF7ED] px-2.5 py-1 text-[#EA580C] ring-1 ring-orange-200">
//                               {String(idx + 1).padStart(2, "0")}
//                             </span>
//                             <span className="uppercase text-stone-400">
//                               {member.department}
//                             </span>
//                           </div>

//                           <div className="mx-auto mt-4 h-36 w-36 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
//                             <img
//                               src={member.image}
//                               alt={member.name}
//                               className="h-full w-full object-cover object-top"
//                             />
//                           </div>

//                           <div className="mx-auto mt-4 h-0.5 w-7 bg-[#EA580C]/70" />

//                           <h3
//                             className={`mt-3 text-lg font-bold ${
//                               isHighlighted
//                                 ? "text-[#EA580C]"
//                                 : "text-[#1C1917]"
//                             }`}
//                           >
//                             {member.name}
//                           </h3>
//                           <p className="mt-0.5 text-xs font-medium text-stone-600">
//                             {member.role}
//                           </p>
//                         </div>

//                         <div className="mt-4 flex flex-col items-center gap-3">
//                           <span className="inline-block rounded-full border border-stone-200 bg-white px-3.5 py-1 text-[11px] font-medium text-stone-600">
//                             {member.coreFocus}
//                           </span>

//                           <div className="flex items-center gap-2 pt-1">
//                             <button
//                               type="button"
//                               onClick={() => handleEditTeamMember(member)}
//                               className="cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                             >
//                               Edit
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteTeamMember(member)}
//                               className="cursor-pointer rounded-lg border border-red-200 bg-white px-3 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50"
//                             >
//                               Delete
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </section>
//           )}

//           {/* 6. TESTIMONIALS EDITORIAL QUOTE PAGE */}
//           {activeNav === "testimonials" && (
//             <section className="space-y-6">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                 <div className="flex items-center justify-between gap-3">
//                   <h1 className="font-serif text-3xl font-bold">
//                     Client Testimonials ({testimonials.length})
//                   </h1>
//                   {editingTestimonialId && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setEditingTestimonialId(null);
//                         setNewTestimonial({
//                           client: "",
//                           location: "Mohali",
//                           quote: "",
//                         });
//                       }}
//                       className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
//                     >
//                       Cancel Edit
//                     </button>
//                   )}
//                 </div>
//                 <form
//                   onSubmit={handleTestimonialSubmit}
//                   className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-4"
//                 >
//                   <input
//                     type="text"
//                     required
//                     value={newTestimonial.client}
//                     onChange={(e) =>
//                       setNewTestimonial({
//                         ...newTestimonial,
//                         client: e.target.value,
//                       })
//                     }
//                     placeholder="Client Name"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={newTestimonial.location}
//                     onChange={(e) =>
//                       setNewTestimonial({
//                         ...newTestimonial,
//                         location: e.target.value,
//                       })
//                     }
//                     placeholder="Sector / Location"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     required
//                     value={newTestimonial.quote}
//                     onChange={(e) =>
//                       setNewTestimonial({
//                         ...newTestimonial,
//                         quote: e.target.value,
//                       })
//                     }
//                     placeholder="Client Experience Quote"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <button
//                     type="submit"
//                     className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
//                   >
//                     {editingTestimonialId ? "Update Story" : "+ Add Story"}
//                   </button>
//                 </form>
//               </div>

//               <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                 {testimonials.map((t) => {
//                   const tId = getEntityId(t);
//                   return (
//                     <div
//                       key={tId}
//                       className="flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-white p-7 shadow-2xs"
//                     >
//                       <div>
//                         <div className="flex items-center justify-between">
//                           <Quote size={24} className="text-[#EA580C]" />
//                           <div className="flex items-center gap-2">
//                             <button
//                               type="button"
//                               onClick={() => {
//                                 setEditingTestimonialId(tId);
//                                 setNewTestimonial({
//                                   client: t.client || "",
//                                   location: t.location || "Mohali",
//                                   quote: t.quote || "",
//                                 });
//                               }}
//                               className="cursor-pointer rounded-lg border border-stone-200 px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
//                             >
//                               Edit
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => {
//                                 deleteCollectionItem("testimonials", tId);
//                                 showToast("Client story removed");
//                               }}
//                               className="cursor-pointer rounded-lg p-1 text-red-600 hover:bg-red-50"
//                             >
//                               <Trash2 size={15} />
//                             </button>
//                           </div>
//                         </div>
//                         <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#1C1917]">
//                           “{t.quote}”
//                         </p>
//                       </div>
//                       <div className="mt-5 border-t border-stone-100 pt-3">
//                         <p className="text-sm font-bold">{t.client}</p>
//                         <p className="text-xs text-stone-500">{t.location}</p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>
//           )}

//           {/* 7. BLOGS MAGAZINE STUDIO PAGE */}
//           {activeNav === "blogs" && (
//             <section className="space-y-6">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                 <div className="flex items-center justify-between gap-3">
//                   <h1 className="font-serif text-3xl font-bold">
//                     Editorial &amp; Market Guides ({blogs.length})
//                   </h1>
//                   {editingBlogId && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setEditingBlogId(null);
//                         setNewBlog({
//                           title: "",
//                           category: "Mohali Corridors",
//                           readTime: "4 min read",
//                           excerpt: "",
//                           image:
//                             "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//                         });
//                       }}
//                       className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
//                     >
//                       Cancel Edit
//                     </button>
//                   )}
//                 </div>
//                 <form
//                   onSubmit={handleBlogSubmit}
//                   className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-2 lg:grid-cols-5"
//                 >
//                   <input
//                     type="text"
//                     required
//                     value={newBlog.title}
//                     onChange={(e) =>
//                       setNewBlog({ ...newBlog, title: e.target.value })
//                     }
//                     placeholder="Article Headline"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={newBlog.category}
//                     onChange={(e) =>
//                       setNewBlog({ ...newBlog, category: e.target.value })
//                     }
//                     placeholder="Category"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     required
//                     value={newBlog.excerpt}
//                     onChange={(e) =>
//                       setNewBlog({ ...newBlog, excerpt: e.target.value })
//                     }
//                     placeholder="Summary"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="url"
//                     value={newBlog.image}
//                     onChange={(e) =>
//                       setNewBlog({ ...newBlog, image: e.target.value })
//                     }
//                     placeholder="Cover Image URL"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <button
//                     type="submit"
//                     className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
//                   >
//                     {editingBlogId ? "Update Guide" : "+ Publish Guide"}
//                   </button>
//                 </form>
//               </div>

//               <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//                 {blogs.map((b) => {
//                   const bId = getEntityId(b);
//                   return (
//                     <article
//                       key={bId}
//                       className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs"
//                     >
//                       <img
//                         src={b.image}
//                         alt={b.title}
//                         className="h-48 w-full object-cover"
//                       />
//                       <div className="p-6">
//                         <div className="flex items-center justify-between text-xs">
//                           <span className="font-bold text-[#EA580C]">
//                             {b.category}
//                           </span>
//                           <span className="flex items-center gap-1 text-stone-400">
//                             <Clock size={12} /> {b.readTime}
//                           </span>
//                         </div>
//                         <h3 className="mt-2 font-serif text-xl font-bold">
//                           {b.title}
//                         </h3>
//                         <p className="mt-2 text-sm text-stone-600">{b.excerpt}</p>
//                         <div className="mt-4 flex items-center justify-end gap-3 border-t border-stone-100 pt-3">
//                           <button
//                             type="button"
//                             onClick={() => {
//                               setEditingBlogId(bId);
//                               setNewBlog({
//                                 title: b.title || "",
//                                 category: b.category || "Mohali Corridors",
//                                 readTime: b.readTime || "4 min read",
//                                 excerpt: b.excerpt || "",
//                                 image:
//                                   b.image ||
//                                   "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//                               });
//                             }}
//                             className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-stone-700 hover:text-[#EA580C]"
//                           >
//                             <Edit3 size={13} /> Edit
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => {
//                               deleteCollectionItem("blogs", bId);
//                               showToast("Article removed");
//                             }}
//                             className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-red-600"
//                           >
//                             <Trash2 size={14} /> Delete
//                           </button>
//                         </div>
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             </section>
//           )}

//           {/* 8. SERVICES NUMBERED PILLARS PAGE */}
//           {activeNav === "services" && (
//             <section className="space-y-6">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                 <div className="flex items-center justify-between gap-3">
//                   <h1 className="font-serif text-3xl font-bold">
//                     Advisory Services ({services.length})
//                   </h1>
//                   {editingServiceId && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setEditingServiceId(null);
//                         setNewService({ title: "", tag: "Advisory", summary: "" });
//                       }}
//                       className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
//                     >
//                       Cancel Edit
//                     </button>
//                   )}
//                 </div>
//                 <form
//                   onSubmit={handleServiceSubmit}
//                   className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-4"
//                 >
//                   <input
//                     type="text"
//                     required
//                     value={newService.title}
//                     onChange={(e) =>
//                       setNewService({ ...newService, title: e.target.value })
//                     }
//                     placeholder="Service Name"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={newService.tag}
//                     onChange={(e) =>
//                       setNewService({ ...newService, tag: e.target.value })
//                     }
//                     placeholder="Badge (e.g. Buying)"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <input
//                     type="text"
//                     required
//                     value={newService.summary}
//                     onChange={(e) =>
//                       setNewService({ ...newService, summary: e.target.value })
//                     }
//                     placeholder="Service Summary"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <button
//                     type="submit"
//                     className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
//                   >
//                     {editingServiceId ? "Update Pillar" : "+ Add Pillar"}
//                   </button>
//                 </form>
//               </div>

//               <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
//                 {services.map((s, idx) => {
//                   const sId = getEntityId(s);
//                   return (
//                     <div
//                       key={sId}
//                       className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs"
//                     >
//                       <div>
//                         <div className="flex items-center justify-between">
//                           <span className="font-serif text-3xl font-bold text-[#EA580C]/40">
//                             0{idx + 1}
//                           </span>
//                           <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold text-[#EA580C]">
//                             {s.tag}
//                           </span>
//                         </div>
//                         <h3 className="mt-4 font-serif text-xl font-bold">
//                           {s.title}
//                         </h3>
//                         <p className="mt-2 text-sm leading-6 text-stone-600">
//                           {s.summary}
//                         </p>
//                       </div>
//                       <div className="mt-5 flex items-center justify-end gap-3 border-t border-stone-100 pt-3">
//                         <button
//                           type="button"
//                           onClick={() => {
//                             setEditingServiceId(sId);
//                             setNewService({
//                               title: s.title || "",
//                               tag: s.tag || "Advisory",
//                               summary: s.summary || "",
//                             });
//                           }}
//                           className="cursor-pointer text-xs font-bold text-stone-700 hover:text-[#EA580C]"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => {
//                             deleteCollectionItem("services", sId);
//                             showToast("Service removed");
//                           }}
//                           className="cursor-pointer text-xs font-bold text-red-600"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>
//           )}

//           {/* 9. MEDIA GALLERY LIGHTBOX STUDIO PAGE */}
//           {activeNav === "media" && (
//             <section className="space-y-6">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <h1 className="font-serif text-3xl font-bold">
//                     Media Gallery Studio ({gallery.length})
//                   </h1>
//                   <div className="flex flex-wrap gap-1.5">
//                     {["All", "Sector 66", "Aerocity", "IT City"].map((c) => (
//                       <button
//                         key={c}
//                         type="button"
//                         onClick={() => setGalleryCorridorFilter(c)}
//                         className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold ${
//                           galleryCorridorFilter === c
//                             ? "bg-[#EA580C] text-white"
//                             : "bg-[#FAF8F4] text-stone-700"
//                         }`}
//                       >
//                         {c}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 <form
//                   onSubmit={(e) => {
//                     e.preventDefault();
//                     if (!newGalleryItem.title.trim()) return;
//                     addCollectionItem("gallery", {
//                       ...newGalleryItem,
//                       title: newGalleryItem.title.trim(),
//                       location: `${newGalleryItem.corridor}, Mohali`,
//                     });
//                     setNewGalleryItem({ ...newGalleryItem, title: "" });
//                     showToast("Photo published to /gallery");
//                   }}
//                   className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-4"
//                 >
//                   <input
//                     type="text"
//                     required
//                     value={newGalleryItem.title}
//                     onChange={(e) =>
//                       setNewGalleryItem({
//                         ...newGalleryItem,
//                         title: e.target.value,
//                       })
//                     }
//                     placeholder="Photo Caption"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <select
//                     value={newGalleryItem.corridor}
//                     onChange={(e) =>
//                       setNewGalleryItem({
//                         ...newGalleryItem,
//                         corridor: e.target.value,
//                       })
//                     }
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   >
//                     <option value="Aerocity">Aerocity</option>
//                     <option value="Sector 66">Sector 66</option>
//                     <option value="IT City">IT City</option>
//                   </select>
//                   <input
//                     type="url"
//                     required
//                     value={newGalleryItem.image}
//                     onChange={(e) =>
//                       setNewGalleryItem({
//                         ...newGalleryItem,
//                         image: e.target.value,
//                       })
//                     }
//                     placeholder="Image URL"
//                     className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
//                   />
//                   <button
//                     type="submit"
//                     className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
//                   >
//                     + Upload Photo
//                   </button>
//                 </form>
//               </div>

//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                 {gallery
//                   .filter(
//                     (g) =>
//                       galleryCorridorFilter === "All" ||
//                       g.corridor === galleryCorridorFilter,
//                   )
//                   .map((g) => {
//                     const gId = getEntityId(g);
//                     return (
//                       <div
//                         key={gId}
//                         className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs"
//                       >
//                         <div
//                           onClick={() => setLightboxItem(g)}
//                           className="relative h-56 cursor-pointer overflow-hidden"
//                         >
//                           <img
//                             src={g.image}
//                             alt={g.title}
//                             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                           />
//                           <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold text-white">
//                             {g.corridor}
//                           </span>
//                         </div>
//                         <div className="flex items-center justify-between p-4">
//                           <span className="font-serif text-base font-bold">
//                             {g.title}
//                           </span>
//                           <button
//                             type="button"
//                             onClick={() => {
//                               deleteCollectionItem("gallery", gId);
//                               showToast("Photo removed from gallery");
//                             }}
//                             className="cursor-pointer rounded-lg p-1.5 text-red-600 hover:bg-red-50"
//                           >
//                             <Trash2 size={15} />
//                           </button>
//                         </div>
//                       </div>
//                     );
//                   })}
//               </div>
//             </section>
//           )}

//           {/* 10. SETTINGS LIVE SITE COPY STUDIO PAGE */}
//           {activeNav === "settings" && (
//             <section className="space-y-6">
//               <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                 <div className="flex items-center gap-2 text-[#EA580C]">
//                   <SlidersHorizontal size={18} />
//                   <span className="text-xs font-bold uppercase tracking-widest">
//                     Global Website Controls
//                   </span>
//                 </div>
//                 <h1 className="mt-1 font-serif text-3xl font-bold">
//                   Live Page Copy &amp; Office Details
//                 </h1>
//               </div>

//               <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
//                 <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                   <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
//                     <Globe size={18} />
//                     <span>Home Page Hero</span>
//                   </h2>
//                   <input
//                     type="text"
//                     value={pages.home?.heroBadge || ""}
//                     onChange={(e) =>
//                       updatePageSection("home", { heroBadge: e.target.value })
//                     }
//                     placeholder="Hero Badge"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={pages.home?.heroTitle || ""}
//                     onChange={(e) =>
//                       updatePageSection("home", { heroTitle: e.target.value })
//                     }
//                     placeholder="Hero Heading"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={pages.home?.heroHighlight || ""}
//                     onChange={(e) =>
//                       updatePageSection("home", {
//                         heroHighlight: e.target.value,
//                       })
//                     }
//                     placeholder="Highlighted Text"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <textarea
//                     rows={3}
//                     value={pages.home?.heroSubtitle || ""}
//                     onChange={(e) =>
//                       updatePageSection("home", {
//                         heroSubtitle: e.target.value,
//                       })
//                     }
//                     placeholder="Hero Subtitle"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                 </div>

//                 <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                   <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
//                     <Layers size={18} />
//                     <span>About Us Copy</span>
//                   </h2>
//                   <input
//                     type="text"
//                     value={pages.about?.title || ""}
//                     onChange={(e) =>
//                       updatePageSection("about", { title: e.target.value })
//                     }
//                     placeholder="About Title"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <textarea
//                     rows={5}
//                     value={pages.about?.subtitle || ""}
//                     onChange={(e) =>
//                       updatePageSection("about", { subtitle: e.target.value })
//                     }
//                     placeholder="About Story"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                 </div>

//                 <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
//                   <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
//                     <PhoneCall size={18} />
//                     <span>Contact &amp; Office</span>
//                   </h2>
//                   <input
//                     type="text"
//                     value={pages.contact?.officeName || ""}
//                     onChange={(e) =>
//                       updatePageSection("contact", {
//                         officeName: e.target.value,
//                       })
//                     }
//                     placeholder="Office Name"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <input
//                     type="text"
//                     value={pages.contact?.phone || ""}
//                     onChange={(e) =>
//                       updatePageSection("contact", { phone: e.target.value })
//                     }
//                     placeholder="Phone Number"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <input
//                     type="email"
//                     value={pages.contact?.email || ""}
//                     onChange={(e) =>
//                       updatePageSection("contact", { email: e.target.value })
//                     }
//                     placeholder="Email Address"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                   <textarea
//                     rows={2}
//                     value={pages.contact?.address || ""}
//                     onChange={(e) =>
//                       updatePageSection("contact", { address: e.target.value })
//                     }
//                     placeholder="Mohali Address"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
//                   />
//                 </div>
//               </div>
//             </section>
//           )}
//         </main>
//       </div>

//       {/* Lightbox Modal for Media Gallery */}
//       {lightboxItem && (
//         <div
//           onClick={() => setLightboxItem(null)}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
//           >
//             <img
//               src={lightboxItem.image}
//               alt={lightboxItem.title}
//               className="max-h-[70vh] w-full object-cover"
//             />
//             <div className="flex items-center justify-between p-4">
//               <div>
//                 <h3 className="font-serif text-lg font-bold">
//                   {lightboxItem.title}
//                 </h3>
//                 <p className="text-xs text-stone-500">
//                   {lightboxItem.corridor}, Mohali
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setLightboxItem(null)}
//                 className="cursor-pointer rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-bold text-white"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Add Property Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
//           <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-7">
//             <div className="mb-5 flex items-center justify-between">
//               <div>
//                 <h3 className="font-serif text-xl font-bold text-[#1C1917]">
//                   Add New Property
//                 </h3>
//                 <p className="text-xs text-stone-500">
//                   Publishes alongside existing Mohali listings
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="cursor-pointer rounded-xl p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <form onSubmit={handleCreateProperty} className="space-y-4">
//               <div>
//                 <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
//                   Property Title
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={newProp.title}
//                   onChange={(e) =>
//                     setNewProp({ ...newProp, title: e.target.value })
//                   }
//                   placeholder="e.g. Virsaa Signature Villa"
//                   className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
//                     Mohali Corridor
//                   </label>
//                   <select
//                     value={newProp.corridor}
//                     onChange={(e) =>
//                       setNewProp({
//                         ...newProp,
//                         corridor: e.target.value,
//                         location: `${e.target.value}, Mohali`,
//                       })
//                     }
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
//                   >
//                     <option value="Sector 66">Sector 66</option>
//                     <option value="Aerocity">Aerocity</option>
//                     <option value="IT City">IT City</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
//                     Price
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={newProp.price}
//                     onChange={(e) =>
//                       setNewProp({ ...newProp, price: e.target.value })
//                     }
//                     placeholder="₹1.85 Cr"
//                     className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
//                   Listing Type
//                 </label>
//                 <select
//                   value={newProp.type}
//                   onChange={(e) =>
//                     setNewProp({ ...newProp, type: e.target.value })
//                   }
//                   className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
//                 >
//                   <option value="For Sale">For Sale</option>
//                   <option value="For Rent">For Rent</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
//                   Photo URL
//                 </label>
//                 <input
//                   type="url"
//                   value={newProp.image}
//                   onChange={(e) =>
//                     setNewProp({ ...newProp, image: e.target.value })
//                   }
//                   className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
//                 />
//               </div>

//               <div className="flex items-center justify-end gap-2.5 pt-3">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold text-stone-600 hover:bg-stone-100"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="cursor-pointer rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:from-[#C2410C] hover:to-[#EA580C]"
//                 >
//                   Save Property
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;




import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  Calendar,
  Menu,
  X,
  LayoutDashboard,
  Building2,
  Users,
  Mail,
  UserCheck,
  Star,
  FileText,
  Wrench,
  Image as ImageIcon,
  Settings,
  LogOut,
  ChevronRight,
  Home,
  Eye,
  Plus,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  TrendingUp,
  Trash2,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Quote,
  Clock,
  Layers,
  Globe,
  SlidersHorizontal,
  Edit3,
} from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

const STATUS_STYLES = {
  New: "bg-[#FFF7ED] text-[#EA580C] border-orange-200",
  Contacted: "bg-sky-50 text-sky-700 border-sky-200",
  Interested: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Closed: "bg-stone-100 text-[#1C1917] border-stone-300",
};

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, expandable: false },
  { id: "properties", label: "Properties", icon: Building2, expandable: true },
  { id: "leads", label: "Leads", icon: Users, expandable: false },
  { id: "enquiries", label: "Enquiries", icon: Mail, expandable: false },
  { id: "team", label: "Our Team", icon: UserCheck, expandable: false },
  { id: "testimonials", label: "Testimonials", icon: Star, expandable: false },
  { id: "blogs", label: "Blogs", icon: FileText, expandable: false },
  { id: "services", label: "Services", icon: Wrench, expandable: false },
  { id: "media", label: "Media Gallery", icon: ImageIcon, expandable: false },
  { id: "settings", label: "Settings", icon: Settings, expandable: false },
];

const CORRIDORS = ["All Mohali", "Aerocity", "Sector 66", "IT City"];

const CHART_SERIES = {
  "7 Days": [42, 58, 54, 74, 81, 88, 96],
  "30 Days": [34, 49, 63, 72, 83, 90, 98],
  "90 Days": [26, 42, 57, 68, 79, 87, 95],
  "1 Year": [22, 38, 53, 67, 80, 90, 100],
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const normalizeDept = (dept = "") => {
  const d = String(dept || "").trim().toUpperCase();
  if (d === "SALES & ADVISORY") return "SALES & ADVISORY";
  if (d === "LEGAL & OPS") return "LEGAL & OPS";
  if (d === "LEADERSHIP" || d === "") return "LEADERSHIP";
  return d;
};

const getEntityId = (item) => item?._id ?? item?.id;

const Dashboard = () => {
  const navigate = useNavigate();

  const {
    properties = [],
    enquiries = [],
    services = [],
    blogs = [],
    gallery = [],
    team = [],
    testimonials = [],
    pages = {},
    addProperty,
    updateProperty,
    deleteProperty,
    updateEnquiryStatus,
    addCollectionItem,
    updateCollectionItem,
    deleteCollectionItem,
    updatePageSection,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
  } = useSiteData();

  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCorridor, setSelectedCorridor] = useState("All Mohali");
  const [timeframe, setTimeframe] = useState("7 Days");
  const [hoveredDayIdx, setHoveredDayIdx] = useState(6);
  const [hoveredStage, setHoveredStage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  // Sub-page states
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
  const [galleryCorridorFilter, setGalleryCorridorFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [propTypeFilter, setPropTypeFilter] = useState("All");

  // Team states connected to SiteDataContext
  const [teamFilter, setTeamFilter] = useState("ALL");
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [newTeamMember, setNewTeamMember] = useState({
    name: "",
    role: "",
    department: "LEADERSHIP",
    experience: "",
    coreFocus: "",
    bio: "",
    image: "",
  });

  // Add / Edit Property Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPropId, setEditingPropId] = useState(null);
  const [newProp, setNewProp] = useState({
    title: "",
    location: "Sector 66, Mohali",
    corridor: "Sector 66",
    category: "Luxury Villa",
    price: "",
    type: "For Sale",
    specs: "4 BHK • 3,100 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    description: "",
  });

  // Collection Add / Edit states
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "Mohali Corridors",
    readTime: "4 min read",
    excerpt: "",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  });

  const [editingServiceId, setEditingServiceId] = useState(null);
  const [newService, setNewService] = useState({
    title: "",
    tag: "Advisory",
    summary: "",
  });

  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [newGalleryItem, setNewGalleryItem] = useState({
    title: "",
    category: "Villas & Kothis",
    corridor: "Aerocity",
    tag: "Showcase",
    status: "Ready to Move",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
    caption: "",
  });

  const [editingTestimonialId, setEditingTestimonialId] = useState(null);
  const [newTestimonial, setNewTestimonial] = useState({
    client: "",
    location: "Mohali",
    quote: "",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const handleLogout = () => {
    localStorage.removeItem("virsaa_admin_token");
    navigate("/admin/login");
  };

  // Property modal helpers
  const openAddPropertyModal = () => {
    setEditingPropId(null);
    setNewProp({
      title: "",
      location: "Sector 66, Mohali",
      corridor: "Sector 66",
      category: "Luxury Villa",
      price: "",
      type: "For Sale",
      specs: "4 BHK • 3,100 Sq.Ft.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      description: "",
    });
    setIsModalOpen(true);
  };

  const openEditPropertyModal = (prop) => {
    setEditingPropId(getEntityId(prop));
    setNewProp({
      title: prop.title || "",
      location: prop.location || "Sector 66, Mohali",
      corridor: prop.corridor || "Sector 66",
      category: prop.category || "Luxury Villa",
      price: prop.price || "",
      type: prop.type || "For Sale",
      specs: prop.specs || "4 BHK • 3,100 Sq.Ft.",
      image:
        prop.image ||
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
      description: prop.description || "",
    });
    setIsModalOpen(true);
  };

  const handleSaveProperty = async (e) => {
    e.preventDefault();
    if (!newProp.title.trim() || !newProp.price.trim()) return;

    if (editingPropId) {
      updateProperty(editingPropId, {
        ...newProp,
        title: newProp.title.trim(),
        price: newProp.price.trim(),
        location: newProp.location || `${newProp.corridor}, Mohali`,
      });
      showToast("Property updated — synced to website");
    } else {
      await addProperty({
        ...newProp,
        date: "Dec 17, 2026",
      });
      showToast("Published property — live on user website");
    }

    setEditingPropId(null);
    setIsModalOpen(false);
  };

  const handleDeleteProperty = async (id) => {
    await deleteProperty(id);
    showToast("Property removed");
  };

  const handleStatusChange = (id, nextStatus) => {
    updateEnquiryStatus(id, nextStatus);
    showToast(`Status updated: ${nextStatus}`);
  };

  // Team handlers
  const resetTeamForm = () => {
    setEditingTeamId(null);
    setNewTeamMember({
      name: "",
      role: "",
      department: "LEADERSHIP",
      experience: "",
      coreFocus: "",
      bio: "",
      image: "",
    });
  };

  const handleTeamSubmit = (e) => {
    e.preventDefault();
    const cleanName = newTeamMember.name.trim();
    const cleanRole = newTeamMember.role.trim();
    if (!cleanName || !cleanRole) return;

    const focusText =
      newTeamMember.coreFocus.trim() || "Client Advisory & Support";

    const payload = {
      name: cleanName,
      role: cleanRole,
      department: normalizeDept(newTeamMember.department),
      experience:
        newTeamMember.experience.trim() || "Experienced Real Estate Team",
      coreFocus: focusText,
      focus: focusText,
      specialty: focusText,
      bio:
        newTeamMember.bio.trim() ||
        "Dedicated to transparent guidance and smooth property decisions.",
      image:
        newTeamMember.image.trim() ||
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    };

    if (editingTeamId) {
      updateTeamMember(editingTeamId, payload);
      showToast("Team member updated — synced to website");
    } else {
      addTeamMember({ id: `tm-${Date.now()}`, ...payload });
      showToast("Team member added — synced to website");
    }

    resetTeamForm();
  };

  const handleEditTeamMember = (member) => {
    const memberId = getEntityId(member);
    setEditingTeamId(memberId);
    setNewTeamMember({
      name: member.name || "",
      role: member.role || "",
      department: normalizeDept(member.department),
      experience: member.experience || "",
      coreFocus: member.coreFocus || member.focus || member.specialty || "",
      bio: member.bio || "",
      image: member.image || "",
    });
  };

  const handleDeleteTeamMember = (member) => {
    const memberId = getEntityId(member);
    deleteTeamMember(memberId);
    if (editingTeamId === memberId) resetTeamForm();
    showToast("Team member removed — synced to website");
  };

  // Blog handlers
  const handleBlogSubmit = (e) => {
    e.preventDefault();
    if (!newBlog.title.trim()) return;

    if (editingBlogId) {
      updateCollectionItem("blogs", editingBlogId, {
        ...newBlog,
        title: newBlog.title.trim(),
        category: (newBlog.category || "Mohali Corridors").trim(),
        readTime: (newBlog.readTime || "4 min read").trim(),
        excerpt: newBlog.excerpt.trim(),
      });
      setEditingBlogId(null);
      showToast("Article updated on /blogs");
    } else {
      addCollectionItem("blogs", {
        ...newBlog,
        title: newBlog.title.trim(),
        category: (newBlog.category || "Mohali Corridors").trim(),
        readTime: (newBlog.readTime || "4 min read").trim(),
        excerpt: newBlog.excerpt.trim(),
        date: "Dec 17, 2026",
      });
      showToast("Article published to /blogs");
    }

    setNewBlog({
      title: "",
      category: "Mohali Corridors",
      readTime: "4 min read",
      excerpt: "",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    });
  };

  // Service handlers
  const handleServiceSubmit = (e) => {
    e.preventDefault();
    if (!newService.title.trim()) return;

    if (editingServiceId) {
      updateCollectionItem("services", editingServiceId, {
        title: newService.title.trim(),
        tag: (newService.tag || "Advisory").trim(),
        summary: newService.summary.trim(),
      });
      setEditingServiceId(null);
      showToast("Service pillar updated");
    } else {
      addCollectionItem("services", {
        title: newService.title.trim(),
        tag: (newService.tag || "Advisory").trim(),
        summary: newService.summary.trim(),
      });
      showToast("Service pillar added");
    }

    setNewService({ title: "", tag: "Advisory", summary: "" });
  };

  // Gallery handlers (supports add & edit for all 15+ items)
  const resetGalleryForm = () => {
    setEditingGalleryId(null);
    setNewGalleryItem({
      title: "",
      category: "Villas & Kothis",
      corridor: "Aerocity",
      tag: "Showcase",
      status: "Ready to Move",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
      caption: "",
    });
  };

  const handleGallerySubmit = (e) => {
    e.preventDefault();
    if (!newGalleryItem.title.trim() || !newGalleryItem.image.trim()) return;

    const payload = {
      title: newGalleryItem.title.trim(),
      category: (newGalleryItem.category || "Villas & Kothis").trim(),
      corridor: (newGalleryItem.corridor || "Aerocity").trim(),
      location: `${(newGalleryItem.corridor || "Aerocity").trim()}, Mohali`,
      tag: (newGalleryItem.tag || "Showcase").trim(),
      status: (newGalleryItem.status || "Ready to Move").trim(),
      price: "On Request",
      image: newGalleryItem.image.trim(),
      caption: newGalleryItem.caption.trim(),
    };

    if (editingGalleryId) {
      updateCollectionItem("gallery", editingGalleryId, payload);
      showToast("Gallery item updated — synced to /gallery");
    } else {
      addCollectionItem("gallery", payload);
      showToast("Photo published to /gallery");
    }

    resetGalleryForm();
  };

  // Testimonial handlers
  const handleTestimonialSubmit = (e) => {
    e.preventDefault();
    const client = newTestimonial.client.trim();
    const location = (newTestimonial.location || "Mohali").trim();
    const quote = newTestimonial.quote.trim();
    if (!client || !quote) return;

    if (editingTestimonialId) {
      updateCollectionItem("testimonials", editingTestimonialId, {
        client,
        location,
        quote,
      });
      setEditingTestimonialId(null);
      showToast("Client story updated");
    } else {
      addCollectionItem("testimonials", { client, location, quote });
      showToast("Client story added");
    }

    setNewTestimonial({ client: "", location: "Mohali", quote: "" });
  };

  // Dynamic gallery corridor filter list built from SiteDataContext items
  const galleryCorridors = useMemo(() => {
    const unique = Array.from(
      new Set(
        gallery
          .map((g) => String(g.corridor || "").trim())
          .filter(Boolean),
      ),
    );
    return ["All", ...unique];
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gallery.filter((g) => {
      const matchesCorridor =
        galleryCorridorFilter === "All" ||
        g.corridor === galleryCorridorFilter;
      const matchesSearch =
        !q ||
        g.title?.toLowerCase().includes(q) ||
        g.corridor?.toLowerCase().includes(q) ||
        g.category?.toLowerCase().includes(q);
      return matchesCorridor && matchesSearch;
    });
  }, [gallery, galleryCorridorFilter, searchQuery]);

  const syncedTeamList = useMemo(() => {
    const list = Array.isArray(team) ? team : [];
    return list.map((m, idx) => ({
      ...m,
      id: getEntityId(m) || `tm-${idx}`,
      department: normalizeDept(m.department),
      coreFocus:
        m.coreFocus || m.focus || m.specialty || "Client Advisory & Support",
    }));
  }, [team]);

  const leadershipMembers = useMemo(() => {
    return syncedTeamList.filter((m) => m.department === "LEADERSHIP");
  }, [syncedTeamList]);

  const filteredTeamMembers = useMemo(() => {
    if (teamFilter === "ALL") return syncedTeamList;
    return syncedTeamList.filter((m) => m.department === teamFilter);
  }, [syncedTeamList, teamFilter]);

  const pipelineStages = useMemo(() => {
    const total = enquiries.length || 1;
    const countOf = (st) => enquiries.filter((e) => e.status === st).length;

    const raw = [
      {
        key: "New",
        label: "New Enquiries",
        count: countOf("New"),
        color: "#EA580C",
        dotClass: "bg-[#EA580C]",
      },
      {
        key: "Contacted",
        label: "Contacted",
        count: countOf("Contacted"),
        color: "#0284C7",
        dotClass: "bg-sky-600",
      },
      {
        key: "Interested",
        label: "Interested",
        count: countOf("Interested"),
        color: "#059669",
        dotClass: "bg-emerald-600",
      },
      {
        key: "Closed",
        label: "Closed",
        count: countOf("Closed"),
        color: "#1C1917",
        dotClass: "bg-[#1C1917]",
      },
    ];

    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;

    return raw.map((stage) => {
      const pct = Math.round((stage.count / total) * 100);
      const fraction = stage.count / total;
      const strokeLength = fraction * circumference;
      const dashOffset = -cumulative * circumference;
      cumulative += fraction;

      return {
        ...stage,
        pct,
        radius,
        circumference,
        strokeLength,
        dashOffset,
      };
    });
  }, [enquiries]);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesCorridor =
        selectedCorridor === "All Mohali" ||
        p.corridor === selectedCorridor ||
        p.location?.toLowerCase().includes(selectedCorridor.toLowerCase());
      const matchesType =
        propTypeFilter === "All" || (p.type || "For Sale") === propTypeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);
      return matchesCorridor && matchesType && matchesSearch;
    });
  }, [properties, selectedCorridor, propTypeFilter, searchQuery]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enquiries;
    return enquiries.filter(
      (e) =>
        e.name?.toLowerCase().includes(q) ||
        e.email?.toLowerCase().includes(q) ||
        e.project?.toLowerCase().includes(q) ||
        e.status?.toLowerCase().includes(q),
    );
  }, [enquiries, searchQuery]);

  const activeEnquiry = useMemo(() => {
    if (!filteredEnquiries.length) return null;
    return (
      filteredEnquiries.find((e) => e.id === selectedEnquiryId) ||
      filteredEnquiries[0]
    );
  }, [filteredEnquiries, selectedEnquiryId]);

  const points = CHART_SERIES[timeframe] || CHART_SERIES["7 Days"];

  const chartGeometry = useMemo(() => {
    const width = 560;
    const height = 140;
    const padX = 24;
    const padY = 18;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const coords = points.map((val, idx) => {
      const x = padX + (idx / (points.length - 1)) * innerW;
      const y = padY + innerH - (val / 100) * innerH;
      return { x, y, val, day: DAYS[idx] };
    });

    const linePath = coords
      .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
      .join(" ");

    const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
      height - 6
    } L ${coords[0].x} ${height - 6} Z`;

    return { width, height, coords, linePath, areaPath };
  }, [points]);

  const activeStageObj =
    pipelineStages.find((s) => s.key === hoveredStage) || null;

  const totalViews = useMemo(() => {
    const sumFromProps = properties.reduce(
      (acc, p) => acc + (Number(p.views) || 0),
      0,
    );
    return 660 + sumFromProps;
  }, [properties]);

  return (
    <div className="flex min-h-screen bg-[#FAF8F4] font-sans text-[#1C1917] selection:bg-[#EA580C] selection:text-white">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-orange-400/35 bg-[#1C1917] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <CheckCircle2 size={16} className="shrink-0 text-[#F97316]" />
          <span>{toast}</span>
        </div>
      )}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/45 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-64 shrink-0 flex-col justify-between bg-gradient-to-b from-[#1C1410] via-[#241913] to-[#160F0C] text-white shadow-2xl transition-transform duration-300 lg:sticky ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-4 pb-2 pt-4">
          <div className="flex items-center justify-between rounded-2xl border border-orange-200/80 bg-white p-3 text-[#1C1917] shadow-sm">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0" fill="none">
                <path
                  d="M4 28 L24 6 L44 28"
                  stroke="#EA580C"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M12 28 L24 14 L36 28"
                  stroke="#1C1917"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <rect
                  x="20"
                  y="20"
                  width="8"
                  height="8"
                  rx="1"
                  fill="#F97316"
                />
              </svg>
              <div>
                <p className="font-serif text-lg font-bold leading-none">
                  <span className="text-[#EA580C]">V</span>irsaa
                </p>
                <p className="font-serif text-xs font-semibold leading-tight text-[#EA580C]">
                  Properties
                </p>
                <p className="mt-0.5 text-[9px] italic leading-none text-stone-500">
                  Build Better. Live Better.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-800 lg:hidden"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#EA580C] to-[#F97316] font-bold text-white shadow-md shadow-orange-600/20"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    size={18}
                    className={isActive ? "text-white" : "text-[#FDBA74]"}
                  />
                  <span>{item.label}</span>
                </span>
                {item.expandable && (
                  <ChevronRight
                    size={15}
                    className={isActive ? "text-white" : "text-white/50"}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto px-4 pb-4 pt-3">
          <div className="mb-2.5 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-xs">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
              alt="Admin Avatar"
              className="h-9 w-9 rounded-full border-2 border-[#F97316] object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">
                Admin Account
              </p>
              <p className="truncate text-[11px] text-[#FDBA74]">Mohali Hub</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-stone-200/80 bg-[#FAF8F4]/90 px-4 py-3.5 backdrop-blur-md sm:px-7">
          <div className="flex max-w-md flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-stone-200 bg-white p-2 text-[#1C1917] transition hover:border-[#EA580C] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="flex w-full items-center gap-2.5 rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2 shadow-2xs transition focus-within:border-[#EA580C] focus-within:ring-4 focus-within:ring-[#EA580C]/10">
              <Search size={17} className="shrink-0 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Mohali properties, Aerocity, Sec 66..."
                className="w-full bg-transparent text-sm text-[#1C1917] outline-none placeholder:text-stone-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/"
              className="hidden items-center gap-1 rounded-2xl border border-stone-200 bg-white px-3 py-2.5 text-xs font-bold text-[#1C1917] transition hover:border-[#EA580C] hover:text-[#EA580C] sm:inline-flex"
            >
              <span>View Website</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={openAddPropertyModal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-600/20 transition hover:-translate-y-0.5 hover:from-[#C2410C] hover:to-[#EA580C]"
            >
              <Plus size={15} />
              <span>Add Property</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveNav("enquiries")}
              className="relative cursor-pointer rounded-2xl border border-stone-200/90 bg-white p-2.5 text-[#1C1917] shadow-2xs transition hover:border-[#EA580C]"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EA580C] text-[10px] font-bold text-white">
                {enquiries.filter((e) => e.status === "New").length}
              </span>
            </button>

            <div className="hidden items-center gap-2 rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs md:flex">
              <Calendar size={15} className="text-[#EA580C]" />
              <span>Dec 17, 2026</span>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1380px] space-y-6 p-4 sm:p-7">
          {/* 1. DASHBOARD OVERVIEW PAGE */}
          {activeNav === "dashboard" && (
            <>
              <section className="group relative flex min-h-[210px] items-center overflow-hidden rounded-3xl border border-stone-200/90 bg-[#1C1410] text-white shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85"
                  alt="Virsaa Mohali Villa"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(95deg, rgba(22,14,10,0.92) 0%, rgba(22,14,10,0.72) 55%, rgba(22,14,10,0.32) 100%)",
                  }}
                />
                <div className="relative z-10 max-w-2xl px-6 py-7 sm:px-9">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FDBA74] backdrop-blur-md">
                    <Sparkles size={12} className="text-[#F97316]" />
                    <span>Mohali Executive Studio</span>
                  </div>
                  <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-4xl">
                    Welcome Back,{" "}
                    <span className="italic font-normal text-[#F97316]">
                      Virsaa Admin
                    </span>
                  </h1>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
                    Curate premium villas, apartments, and plots across
                    Aerocity, Sector 66 &amp; IT City, Mohali—and turn enquiries
                    into site visits.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {CORRIDORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedCorridor(c)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
                          selectedCorridor === c
                            ? "bg-[#EA580C] text-white shadow-sm"
                            : "border border-white/15 bg-white/10 text-white/90 hover:bg-white/20"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* 4 KPI CARDS */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div
                  onClick={() => setActiveNav("properties")}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316]" />
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/80 bg-[#FFF7ED] text-[#EA580C]">
                      <Home size={20} />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
                      ↑ 12%
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Total Properties
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
                        {properties.length}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-stone-500">
                      Manage →
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveNav("leads")}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-[#1C1917]" />
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C1917] text-[#FDBA74]">
                      <Users size={20} />
                    </div>
                    <span className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
                      ↑ 18%
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Total Leads
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
                        {92 + enquiries.length}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-stone-500">
                      Kanban →
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveNav("enquiries")}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FAF8F4] p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] to-amber-500" />
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#F97316] text-white shadow-sm">
                      <Mail size={20} />
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
                      ↑ 20%
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        New Enquiries
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
                        {enquiries.filter((e) => e.status === "New").length}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#EA580C]">
                      Inbox →
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveNav("media")}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-lg"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-emerald-600" />
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
                      <Eye size={20} />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
                      {gallery.length} Photos
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Website Views
                      </p>
                      <p className="mt-1 font-serif text-3xl font-bold text-[#1C1917]">
                        {totalViews.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-stone-500">
                      Gallery →
                    </span>
                  </div>
                </div>
              </section>

              {/* AREA TREND + CIRCULAR LEAD PIPELINE */}
              <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-bold text-[#1C1917]">
                          Mohali Listing &amp; Lead Momentum
                        </h2>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-bold text-[#EA580C] ring-1 ring-orange-200">
                          <TrendingUp size={12} />
                          <span>
                            {DAYS[hoveredDayIdx]}: {points[hoveredDayIdx]}%
                          </span>
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-500">
                        Hover or select a day point to inspect engagement score
                      </p>
                    </div>

                    <div className="flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF8F4] p-1">
                      {Object.keys(CHART_SERIES).map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setTimeframe(tf)}
                          className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                            timeframe === tf
                              ? "bg-[#EA580C] text-white shadow-2xs"
                              : "text-stone-600 hover:text-[#1C1917]"
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2">
                    <svg
                      viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                      className="h-40 w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient
                          id="virsaaMomentumArea"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#EA580C"
                            stopOpacity="0.28"
                          />
                          <stop
                            offset="100%"
                            stopColor="#EA580C"
                            stopOpacity="0.01"
                          />
                        </linearGradient>
                      </defs>

                      {[28, 68, 108].map((yPos) => (
                        <line
                          key={yPos}
                          x1="16"
                          y1={yPos}
                          x2={chartGeometry.width - 16}
                          y2={yPos}
                          stroke="#E7E5E4"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                        />
                      ))}

                      <path
                        d={chartGeometry.areaPath}
                        fill="url(#virsaaMomentumArea)"
                      />
                      <path
                        d={chartGeometry.linePath}
                        fill="none"
                        stroke="#EA580C"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {chartGeometry.coords.map((pt, idx) => {
                        const isHovered = hoveredDayIdx === idx;
                        return (
                          <g
                            key={pt.day}
                            className="cursor-pointer"
                            onMouseEnter={() => setHoveredDayIdx(idx)}
                            onClick={() => setHoveredDayIdx(idx)}
                          >
                            {isHovered && (
                              <line
                                x1={pt.x}
                                y1={pt.y}
                                x2={pt.x}
                                y2={chartGeometry.height - 8}
                                stroke="#EA580C"
                                strokeDasharray="3 3"
                                strokeWidth="1.5"
                              />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={isHovered ? 6.5 : 4.5}
                              fill={isHovered ? "#EA580C" : "#FFFFFF"}
                              stroke="#EA580C"
                              strokeWidth="2.5"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-1 flex items-center justify-between px-4">
                      {DAYS.map((day, idx) => (
                        <button
                          key={day}
                          type="button"
                          onMouseEnter={() => setHoveredDayIdx(idx)}
                          onClick={() => setHoveredDayIdx(idx)}
                          className={`cursor-pointer rounded-md px-2 py-0.5 text-[11px] font-bold transition ${
                            hoveredDayIdx === idx
                              ? "bg-[#FFF7ED] text-[#EA580C]"
                              : "text-stone-500 hover:text-[#1C1917]"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 lg:col-span-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#1C1917]">
                        Lead Pipeline Status
                      </h2>
                      <p className="text-xs text-stone-500">
                        Circular breakdown across {enquiries.length} enquiries
                      </p>
                    </div>
                    <span className="rounded-full border border-orange-200 bg-[#FFF7ED] px-3 py-1 text-xs font-extrabold text-[#EA580C]">
                      {enquiries.length} Active
                    </span>
                  </div>

                  <div className="my-auto grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                    <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:col-span-5">
                      <svg
                        viewBox="0 0 150 150"
                        className="h-full w-full -rotate-90 transform"
                      >
                        <circle
                          cx="75"
                          cy="75"
                          r="58"
                          fill="transparent"
                          stroke="#F5F5F4"
                          strokeWidth="15"
                        />
                        {pipelineStages.map((seg) => {
                          const isHovered = hoveredStage === seg.key;
                          return (
                            <circle
                              key={seg.key}
                              cx="75"
                              cy="75"
                              r={seg.radius}
                              fill="transparent"
                              stroke={seg.color}
                              strokeWidth={isHovered ? 18 : 15}
                              strokeDasharray={`${Math.max(
                                0,
                                seg.strokeLength - 2.5,
                              )} ${seg.circumference}`}
                              strokeDashoffset={seg.dashOffset}
                              strokeLinecap="round"
                              className="cursor-pointer transition-all duration-300"
                              onMouseEnter={() => setHoveredStage(seg.key)}
                              onMouseLeave={() => setHoveredStage(null)}
                            />
                          );
                        })}
                      </svg>

                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-serif text-2xl font-bold leading-none text-[#1C1917]">
                          {activeStageObj
                            ? `${activeStageObj.pct}%`
                            : enquiries.length}
                        </span>
                        <span className="mt-1 max-w-[76px] truncate text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          {activeStageObj ? activeStageObj.key : "Total Leads"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:col-span-7">
                      {pipelineStages.map((stage) => {
                        const isHovered = hoveredStage === stage.key;
                        return (
                          <div
                            key={stage.key}
                            onMouseEnter={() => setHoveredStage(stage.key)}
                            onMouseLeave={() => setHoveredStage(null)}
                            className={`cursor-pointer rounded-2xl border p-3 transition-all ${
                              isHovered
                                ? "border-[#EA580C] bg-[#FFF7ED]/70 shadow-2xs"
                                : "border-stone-200/80 bg-[#FAF8F4]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`h-2.5 w-2.5 rounded-full ${stage.dotClass}`}
                              />
                              <span className="text-xs font-extrabold text-[#1C1917]">
                                {stage.pct}%
                              </span>
                            </div>
                            <p className="mt-1.5 truncate text-xs font-bold text-[#1C1917]">
                              {stage.label}
                            </p>
                            <p className="text-[10px] font-medium text-stone-500">
                              {stage.count}{" "}
                              {stage.count === 1 ? "enquiry" : "enquiries"}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* RECENT PROPERTIES + ENQUIRIES */}
              <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 xl:col-span-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="flex items-center gap-2 text-base font-bold text-[#1C1917]">
                        <Home size={18} className="text-[#EA580C]" />
                        <span>Recent Properties ({selectedCorridor})</span>
                      </h2>
                      <p className="text-xs text-stone-500">
                        Signature villas, apartments &amp; plots in Mohali
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav("properties")}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#EA580C] hover:text-[#1C1917]"
                    >
                      <span>Open All ({properties.length})</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {filteredProperties.slice(0, 3).map((prop) => {
                      const propId = getEntityId(prop);
                      return (
                        <div
                          key={propId}
                          className="group overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FAF8F4] transition-all hover:border-[#EA580C] hover:bg-white hover:shadow-lg"
                        >
                          <div className="relative h-40 overflow-hidden">
                            <img
                              src={prop.image}
                              alt={prop.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute right-2.5 top-2.5 rounded-full bg-[#1C1917]/90 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                              {prop.type || "For Sale"}
                            </span>
                          </div>
                          <div className="p-3.5">
                            <h3 className="truncate text-sm font-bold text-[#1C1917]">
                              {prop.title}
                            </h3>
                            <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-stone-500">
                              <MapPin
                                size={12}
                                className="shrink-0 text-[#EA580C]"
                              />
                              <span>{prop.location}</span>
                            </p>
                            <div className="mt-3 flex items-center justify-between border-t border-stone-200/70 pt-2.5">
                              <span className="text-sm font-extrabold text-[#EA580C]">
                                {prop.price}
                              </span>
                              <span className="flex items-center gap-1 text-[11px] text-stone-400">
                                <Eye size={12} /> {prop.views ?? 100}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs sm:p-6 xl:col-span-4">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <h2 className="flex items-center gap-2 text-base font-bold text-[#1C1917]">
                          <PhoneCall size={17} className="text-[#EA580C]" />
                          <span>Recent Enquiries</span>
                        </h2>
                        <p className="text-xs text-stone-500">
                          Update status live
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveNav("enquiries")}
                        className="cursor-pointer text-xs font-bold text-[#EA580C]"
                      >
                        Inbox →
                      </button>
                    </div>

                    <div className="divide-y divide-stone-100">
                      {enquiries.slice(0, 4).map((enq) => (
                        <div
                          key={enq.id}
                          className="flex items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${enq.avatarClass}`}
                            >
                              {enq.initials}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#1C1917]">
                                {enq.name}
                              </p>
                              <p className="truncate text-[11px] text-stone-500">
                                {enq.project}
                              </p>
                            </div>
                          </div>
                          <select
                            aria-label={`Status for ${enq.name}`}
                            value={enq.status}
                            onChange={(e) =>
                              handleStatusChange(enq.id, e.target.value)
                            }
                            className={`cursor-pointer rounded-full border px-2 py-1 text-[10px] font-bold outline-none ${
                              STATUS_STYLES[enq.status] || ""
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Interested">Interested</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* 2. PROPERTIES CATALOG PAGE */}
          {activeNav === "properties" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-2xs">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#EA580C]">
                    Inventory &amp; Listings
                  </span>
                  <h1 className="mt-1 font-serif text-3xl font-bold">
                    Mohali Properties Catalog ({filteredProperties.length})
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {["All", "For Sale", "For Rent"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPropTypeFilter(t)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        propTypeFilter === t
                          ? "bg-[#1C1917] text-white"
                          : "bg-[#FAF8F4] text-stone-700 hover:bg-orange-50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={openAddPropertyModal}
                    className="cursor-pointer rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-4 py-2 text-xs font-bold text-white shadow-sm"
                  >
                    + New Listing
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.map((prop) => {
                  const propId = getEntityId(prop);
                  return (
                    <article
                      key={propId}
                      className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-xl"
                    >
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 left-3 rounded-xl bg-[#EA580C] px-3.5 py-1 text-sm font-bold text-white shadow">
                          {prop.price}
                        </span>
                        <span className="absolute right-3 top-3 rounded-full bg-[#1C1917]/90 px-3 py-1 text-[10px] font-bold text-white">
                          {prop.type || "For Sale"}
                        </span>
                        <div className="absolute left-3 top-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditPropertyModal(prop)}
                            title="Edit Property"
                            className="cursor-pointer rounded-xl bg-white/95 p-2 text-stone-700 shadow hover:bg-[#EA580C] hover:text-white"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProperty(propId)}
                            title="Delete Property"
                            className="cursor-pointer rounded-xl bg-white/95 p-2 text-red-600 shadow hover:bg-red-600 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="p-5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                          {prop.category || "Curated Residence"}
                        </span>
                        <h3 className="mt-1 font-serif text-xl font-bold">
                          {prop.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                          <MapPin size={13} className="text-[#EA580C]" />
                          <span>{prop.location}</span>
                        </p>
                        {prop.specs && (
                          <p className="mt-2 text-xs font-semibold text-stone-600">
                            {prop.specs}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. LEADS KANBAN BOARD PAGE */}
          {activeNav === "leads" && (
            <section className="space-y-5">
              <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#EA580C]">
                  Sales Funnel
                </span>
                <h1 className="mt-1 font-serif text-3xl font-bold">
                  Leads Kanban Board ({filteredEnquiries.length})
                </h1>
                <p className="mt-1 text-xs text-stone-500">
                  Move buyer &amp; tenant leads across stages—updates circular
                  analytics automatically
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {["New", "Contacted", "Interested", "Closed"].map((stage) => {
                  const stageItems = filteredEnquiries.filter(
                    (e) => e.status === stage,
                  );
                  return (
                    <div
                      key={stage}
                      className="flex flex-col rounded-3xl border border-stone-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="mb-3 flex items-center justify-between border-b border-stone-100 pb-3">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold ${STATUS_STYLES[stage]}`}
                        >
                          {stage}
                        </span>
                        <span className="text-xs font-extrabold text-stone-500">
                          {stageItems.length}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {stageItems.length === 0 ? (
                          <p className="rounded-2xl border border-dashed border-stone-200 p-6 text-center text-xs text-stone-400">
                            No leads in {stage}
                          </p>
                        ) : (
                          stageItems.map((lead) => (
                            <div
                              key={lead.id}
                              className="rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-4 transition hover:border-[#EA580C] hover:bg-white"
                            >
                              <div className="flex items-center gap-2.5">
                                <div
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${lead.avatarClass}`}
                                >
                                  {lead.initials}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-bold">
                                    {lead.name}
                                  </p>
                                  <p className="text-[11px] text-stone-400">
                                    {lead.date}
                                  </p>
                                </div>
                              </div>
                              <p className="mt-2.5 text-xs font-medium text-stone-700">
                                {lead.project}
                              </p>
                              <div className="mt-3 flex items-center justify-between border-t border-stone-200/70 pt-2.5">
                                <span className="text-[10px] font-bold uppercase text-stone-400">
                                  Move to:
                                </span>
                                <select
                                  value={lead.status}
                                  onChange={(e) =>
                                    handleStatusChange(lead.id, e.target.value)
                                  }
                                  className="cursor-pointer rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-bold"
                                >
                                  <option value="New">New</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Interested">Interested</option>
                                  <option value="Closed">Closed</option>
                                </select>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. ENQUIRIES SPLIT INBOX PAGE */}
          {activeNav === "enquiries" && (
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-2xs lg:col-span-5">
                <h2 className="font-serif text-2xl font-bold">
                  Client Inbox ({filteredEnquiries.length})
                </h2>
                <p className="mt-0.5 text-xs text-stone-500">
                  Select an enquiry to inspect details &amp; update status
                </p>

                <div className="mt-4 divide-y divide-stone-100">
                  {filteredEnquiries.map((item) => {
                    const selected = activeEnquiry?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedEnquiryId(item.id)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition ${
                          selected
                            ? "bg-[#FFF7ED] ring-1 ring-[#EA580C]"
                            : "hover:bg-[#FAF8F4]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${item.avatarClass}`}
                          >
                            {item.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">
                              {item.name}
                            </p>
                            <p className="truncate text-xs text-stone-500">
                              {item.project}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${STATUS_STYLES[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
                {activeEnquiry ? (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-base font-bold ${activeEnquiry.avatarClass}`}
                        >
                          {activeEnquiry.initials}
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl font-bold">
                            {activeEnquiry.name}
                          </h3>
                          <p className="text-xs text-stone-500">
                            Received {activeEnquiry.date}
                          </p>
                        </div>
                      </div>

                      <select
                        value={activeEnquiry.status}
                        onChange={(e) =>
                          handleStatusChange(activeEnquiry.id, e.target.value)
                        }
                        className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold ${STATUS_STYLES[activeEnquiry.status]}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Interested">Interested</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-[#FAF8F4] p-4">
                        <p className="text-[11px] font-bold uppercase text-stone-400">
                          Email Address
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {activeEnquiry.email}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#FAF8F4] p-4">
                        <p className="text-[11px] font-bold uppercase text-stone-400">
                          Phone Number
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {activeEnquiry.phone || "+91 98765 43210"}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-orange-200/80 bg-[#FFF7ED]/60 p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                        Property / Requirement Note
                      </p>
                      <p className="mt-2 text-base font-bold text-[#1C1917]">
                        {activeEnquiry.project}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-stone-500">No enquiry selected.</p>
                )}
              </div>
            </section>
          )}

          {/* 5. OUR TEAM PAGE */}
          {activeNav === "team" && (
            <section className="space-y-8 text-[#1C1917]">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                      Our Team Manager
                    </span>
                    <h1 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
                      {editingTeamId ? "Edit Team Member" : "Add Team Member"} (
                      {syncedTeamList.length})
                    </h1>
                  </div>

                  {editingTeamId && (
                    <button
                      type="button"
                      onClick={resetTeamForm}
                      className="cursor-pointer rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <form
                  onSubmit={handleTeamSubmit}
                  className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F4] p-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newTeamMember.name}
                    onChange={(e) =>
                      setNewTeamMember({ ...newTeamMember, name: e.target.value })
                    }
                    placeholder="Member Name (e.g. Team Member 01)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
                  />

                  <input
                    type="text"
                    required
                    value={newTeamMember.role}
                    onChange={(e) =>
                      setNewTeamMember({ ...newTeamMember, role: e.target.value })
                    }
                    placeholder="Role (e.g. Founder / CEO)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
                  />

                  <select
                    value={newTeamMember.department}
                    onChange={(e) =>
                      setNewTeamMember({
                        ...newTeamMember,
                        department: e.target.value,
                      })
                    }
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
                  >
                    <option value="LEADERSHIP">LEADERSHIP</option>
                    <option value="SALES & ADVISORY">SALES & ADVISORY</option>
                    <option value="LEGAL & OPS">LEGAL & OPS</option>
                  </select>

                  <input
                    type="text"
                    value={newTeamMember.experience}
                    onChange={(e) =>
                      setNewTeamMember({
                        ...newTeamMember,
                        experience: e.target.value,
                      })
                    }
                    placeholder="Experience (e.g. 10+ Years in Real Estate Advisory)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C]"
                  />

                  <input
                    type="text"
                    value={newTeamMember.coreFocus}
                    onChange={(e) =>
                      setNewTeamMember({
                        ...newTeamMember,
                        coreFocus: e.target.value,
                      })
                    }
                    placeholder="Core Focus (e.g. Residential & Commercial Strategy)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] lg:col-span-2"
                  />

                  <input
                    type="url"
                    value={newTeamMember.image}
                    onChange={(e) =>
                      setNewTeamMember({
                        ...newTeamMember,
                        image: e.target.value,
                      })
                    }
                    placeholder="Photo URL (https://...)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] lg:col-span-2"
                  />

                  <textarea
                    rows={2}
                    value={newTeamMember.bio}
                    onChange={(e) =>
                      setNewTeamMember({ ...newTeamMember, bio: e.target.value })
                    }
                    placeholder="Short bio / leadership note..."
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#EA580C] sm:col-span-2 lg:col-span-3"
                  />

                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C2410C]"
                  >
                    {editingTeamId ? "Update Member" : "+ Add Team Member"}
                  </button>
                </form>
              </div>

              {/* SUB-SECTION 1: LEADERSHIP */}
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 md:flex-row md:items-end">
                  <div>
                    <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                      LEADERSHIP
                    </span>
                    <h2 className="mt-2.5 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                      Guided By{" "}
                      <span className="italic text-[#EA580C]">Experience</span>
                    </h2>
                  </div>
                  <p className="max-w-md text-xs leading-6 text-stone-600 sm:text-sm">
                    Our leadership brings hands-on market insight and a
                    commitment to ethical, stress-free real estate advisory.
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
                  {leadershipMembers.map((member, index) => (
                    <div
                      key={member.id}
                      className="flex flex-col overflow-hidden rounded-3xl border border-orange-200/90 bg-[#FAF8F4] shadow-xs sm:flex-row"
                    >
                      <div className="relative h-60 w-full shrink-0 sm:h-auto sm:w-48">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="h-full w-full object-cover object-top"
                        />
                        <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-extrabold text-[#EA580C] shadow-2xs">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[1.6px] text-[#EA580C] ring-1 ring-orange-200">
                              {member.role}
                            </span>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleEditTeamMember(member)}
                                className="cursor-pointer rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTeamMember(member)}
                                className="cursor-pointer rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                                aria-label={`Delete ${member.name}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>

                          <h3 className="mt-3 text-xl font-bold text-[#1C1917]">
                            {member.name}
                          </h3>
                          {member.experience && (
                            <p className="mt-0.5 text-xs font-semibold text-stone-500">
                              {member.experience}
                            </p>
                          )}
                          {member.bio && (
                            <p className="mt-3 text-xs leading-6 text-stone-600 sm:text-sm">
                              {member.bio}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 border-t border-stone-200/80 pt-3">
                          <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-stone-400">
                            CORE FOCUS
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#1C1917]">
                            {member.coreFocus}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SUB-SECTION 2: FILTERABLE TEAM DIRECTORY */}
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs sm:p-8">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {["ALL", "LEADERSHIP", "SALES & ADVISORY", "LEGAL & OPS"].map(
                    (dept) => {
                      const active = teamFilter === dept;
                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => setTeamFilter(dept)}
                          className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[1.4px] transition ${
                            active
                              ? "bg-[#EA580C] text-white shadow-sm"
                              : "border border-stone-200 bg-[#FAF8F4] text-stone-600 hover:border-[#EA580C] hover:text-[#EA580C]"
                          }`}
                        >
                          {dept}
                        </button>
                      );
                    },
                  )}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredTeamMembers.map((member, idx) => {
                    const isHighlighted = idx === 1;
                    return (
                      <div
                        key={member.id}
                        className={`flex flex-col justify-between rounded-3xl p-6 text-center transition ${
                          isHighlighted
                            ? "border-2 border-[#EA580C] bg-[#FFF7ED]/50 shadow-md"
                            : "border border-stone-200/90 bg-[#FAF8F4]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-extrabold tracking-widest">
                            <span className="rounded-md bg-[#FFF7ED] px-2.5 py-1 text-[#EA580C] ring-1 ring-orange-200">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="uppercase text-stone-400">
                              {member.department}
                            </span>
                          </div>

                          <div className="mx-auto mt-4 h-36 w-36 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>

                          <div className="mx-auto mt-4 h-0.5 w-7 bg-[#EA580C]/70" />

                          <h3
                            className={`mt-3 text-lg font-bold ${
                              isHighlighted
                                ? "text-[#EA580C]"
                                : "text-[#1C1917]"
                            }`}
                          >
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-stone-600">
                            {member.role}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-col items-center gap-3">
                          <span className="inline-block rounded-full border border-stone-200 bg-white px-3.5 py-1 text-[11px] font-medium text-stone-600">
                            {member.coreFocus}
                          </span>

                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleEditTeamMember(member)}
                              className="cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteTeamMember(member)}
                              className="cursor-pointer rounded-lg border border-red-200 bg-white px-3 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* 6. TESTIMONIALS EDITORIAL QUOTE PAGE */}
          {activeNav === "testimonials" && (
            <section className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-3">
                  <h1 className="font-serif text-3xl font-bold">
                    Client Testimonials ({testimonials.length})
                  </h1>
                  {editingTestimonialId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTestimonialId(null);
                        setNewTestimonial({
                          client: "",
                          location: "Mohali",
                          quote: "",
                        });
                      }}
                      className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <form
                  onSubmit={handleTestimonialSubmit}
                  className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newTestimonial.client}
                    onChange={(e) =>
                      setNewTestimonial({
                        ...newTestimonial,
                        client: e.target.value,
                      })
                    }
                    placeholder="Client Name"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newTestimonial.location}
                    onChange={(e) =>
                      setNewTestimonial({
                        ...newTestimonial,
                        location: e.target.value,
                      })
                    }
                    placeholder="Sector / Location"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newTestimonial.quote}
                    onChange={(e) =>
                      setNewTestimonial({
                        ...newTestimonial,
                        quote: e.target.value,
                      })
                    }
                    placeholder="Client Experience Quote"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
                  >
                    {editingTestimonialId ? "Update Story" : "+ Add Story"}
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {testimonials.map((t) => {
                  const tId = getEntityId(t);
                  return (
                    <div
                      key={tId}
                      className="flex flex-col justify-between rounded-3xl border border-orange-200/80 bg-white p-7 shadow-2xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <Quote size={24} className="text-[#EA580C]" />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTestimonialId(tId);
                                setNewTestimonial({
                                  client: t.client || "",
                                  location: t.location || "Mohali",
                                  quote: t.quote || "",
                                });
                              }}
                              className="cursor-pointer rounded-lg border border-stone-200 px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteCollectionItem("testimonials", tId);
                                showToast("Client story removed");
                              }}
                              className="cursor-pointer rounded-lg p-1 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                        <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#1C1917]">
                          “{t.quote}”
                        </p>
                      </div>
                      <div className="mt-5 border-t border-stone-100 pt-3">
                        <p className="text-sm font-bold">{t.client}</p>
                        <p className="text-xs text-stone-500">{t.location}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 7. BLOGS MAGAZINE STUDIO PAGE */}
          {activeNav === "blogs" && (
            <section className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-3">
                  <h1 className="font-serif text-3xl font-bold">
                    Editorial &amp; Market Guides ({blogs.length})
                  </h1>
                  {editingBlogId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBlogId(null);
                        setNewBlog({
                          title: "",
                          category: "Mohali Corridors",
                          readTime: "4 min read",
                          excerpt: "",
                          image:
                            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
                        });
                      }}
                      className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <form
                  onSubmit={handleBlogSubmit}
                  className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-2 lg:grid-cols-5"
                >
                  <input
                    type="text"
                    required
                    value={newBlog.title}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, title: e.target.value })
                    }
                    placeholder="Article Headline"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newBlog.category}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, category: e.target.value })
                    }
                    placeholder="Category"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newBlog.excerpt}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, excerpt: e.target.value })
                    }
                    placeholder="Summary"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="url"
                    value={newBlog.image}
                    onChange={(e) =>
                      setNewBlog({ ...newBlog, image: e.target.value })
                    }
                    placeholder="Cover Image URL"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
                  >
                    {editingBlogId ? "Update Guide" : "+ Publish Guide"}
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {blogs.map((b) => {
                  const bId = getEntityId(b);
                  return (
                    <article
                      key={bId}
                      className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs"
                    >
                      <img
                        src={b.image}
                        alt={b.title}
                        className="h-48 w-full object-cover"
                      />
                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#EA580C]">
                            {b.category}
                          </span>
                          <span className="flex items-center gap-1 text-stone-400">
                            <Clock size={12} /> {b.readTime}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-xl font-bold">
                          {b.title}
                        </h3>
                        <p className="mt-2 text-sm text-stone-600">{b.excerpt}</p>
                        <div className="mt-4 flex items-center justify-end gap-3 border-t border-stone-100 pt-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBlogId(bId);
                              setNewBlog({
                                title: b.title || "",
                                category: b.category || "Mohali Corridors",
                                readTime: b.readTime || "4 min read",
                                excerpt: b.excerpt || "",
                                image:
                                  b.image ||
                                  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
                              });
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-stone-700 hover:text-[#EA580C]"
                          >
                            <Edit3 size={13} /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteCollectionItem("blogs", bId);
                              showToast("Article removed");
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-red-600"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 8. SERVICES NUMBERED PILLARS PAGE */}
          {activeNav === "services" && (
            <section className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-3">
                  <h1 className="font-serif text-3xl font-bold">
                    Advisory Services ({services.length})
                  </h1>
                  {editingServiceId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingServiceId(null);
                        setNewService({ title: "", tag: "Advisory", summary: "" });
                      }}
                      className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <form
                  onSubmit={handleServiceSubmit}
                  className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newService.title}
                    onChange={(e) =>
                      setNewService({ ...newService, title: e.target.value })
                    }
                    placeholder="Service Name"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newService.tag}
                    onChange={(e) =>
                      setNewService({ ...newService, tag: e.target.value })
                    }
                    placeholder="Badge (e.g. Buying)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newService.summary}
                    onChange={(e) =>
                      setNewService({ ...newService, summary: e.target.value })
                    }
                    placeholder="Service Summary"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
                  >
                    {editingServiceId ? "Update Pillar" : "+ Add Pillar"}
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {services.map((s, idx) => {
                  const sId = getEntityId(s);
                  return (
                    <div
                      key={sId}
                      className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-3xl font-bold text-[#EA580C]/40">
                            0{idx + 1}
                          </span>
                          <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold text-[#EA580C]">
                            {s.tag}
                          </span>
                        </div>
                        <h3 className="mt-4 font-serif text-xl font-bold">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-stone-600">
                          {s.summary}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-end gap-3 border-t border-stone-100 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingServiceId(sId);
                            setNewService({
                              title: s.title || "",
                              tag: s.tag || "Advisory",
                              summary: s.summary || "",
                            });
                          }}
                          className="cursor-pointer text-xs font-bold text-stone-700 hover:text-[#EA580C]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteCollectionItem("services", sId);
                            showToast("Service removed");
                          }}
                          className="cursor-pointer text-xs font-bold text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 9. MEDIA GALLERY LIGHTBOX STUDIO PAGE */}
          {activeNav === "media" && (
            <section className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="font-serif text-3xl font-bold">
                      Media Gallery Studio ({filteredGallery.length})
                    </h1>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Showing {filteredGallery.length} of {gallery.length} curated showcase items
                    </p>
                  </div>
                  {editingGalleryId && (
                    <button
                      type="button"
                      onClick={resetGalleryForm}
                      className="cursor-pointer rounded-xl border border-stone-200 px-3.5 py-1.5 text-xs font-bold text-stone-600"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Dynamic corridor filter pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {galleryCorridors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setGalleryCorridorFilter(c)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition ${
                        galleryCorridorFilter === c
                          ? "bg-[#EA580C] text-white shadow-2xs"
                          : "bg-[#FAF8F4] text-stone-700 hover:bg-orange-50"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleGallerySubmit}
                  className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-[#FAF8F4] p-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newGalleryItem.title}
                    onChange={(e) =>
                      setNewGalleryItem({
                        ...newGalleryItem,
                        title: e.target.value,
                      })
                    }
                    placeholder="Photo Title"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newGalleryItem.corridor}
                    onChange={(e) =>
                      setNewGalleryItem({
                        ...newGalleryItem,
                        corridor: e.target.value,
                      })
                    }
                    placeholder="Corridor / Sector"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <select
                    value={newGalleryItem.category}
                    onChange={(e) =>
                      setNewGalleryItem({
                        ...newGalleryItem,
                        category: e.target.value,
                      })
                    }
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  >
                    <option value="Villas & Kothis">Villas &amp; Kothis</option>
                    <option value="Apartments">Apartments</option>
                    <option value="Interiors">Interiors</option>
                    <option value="Corridors & Skyline">Corridors &amp; Skyline</option>
                  </select>
                  <input
                    type="url"
                    required
                    value={newGalleryItem.image}
                    onChange={(e) =>
                      setNewGalleryItem({
                        ...newGalleryItem,
                        image: e.target.value,
                      })
                    }
                    placeholder="Image URL"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newGalleryItem.caption}
                    onChange={(e) =>
                      setNewGalleryItem({
                        ...newGalleryItem,
                        caption: e.target.value,
                      })
                    }
                    placeholder="Short caption (optional)"
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm sm:col-span-2 lg:col-span-3"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
                  >
                    {editingGalleryId ? "Update Photo" : "+ Upload Photo"}
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGallery.map((g) => {
                  const gId = getEntityId(g);
                  return (
                    <div
                      key={gId}
                      className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xs"
                    >
                      <div
                        onClick={() => setLightboxItem(g)}
                        className="relative h-56 cursor-pointer overflow-hidden"
                      >
                        <img
                          src={g.image}
                          alt={g.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[11px] font-bold text-white">
                          {g.corridor}
                        </span>
                        {g.category && (
                          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#1C1917]">
                            {g.category}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <span className="block truncate font-serif text-base font-bold">
                            {g.title}
                          </span>
                          {g.tag && (
                            <span className="text-[11px] text-stone-500">
                              {g.tag}
                            </span>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingGalleryId(gId);
                              setNewGalleryItem({
                                title: g.title || "",
                                category: g.category || "Villas & Kothis",
                                corridor: g.corridor || "Aerocity",
                                tag: g.tag || "Showcase",
                                status: g.status || "Ready to Move",
                                image: g.image || "",
                                caption: g.caption || "",
                              });
                            }}
                            className="cursor-pointer rounded-lg border border-stone-200 p-1.5 text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                            title="Edit Photo"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteCollectionItem("gallery", gId);
                              if (editingGalleryId === gId) resetGalleryForm();
                              showToast("Photo removed from gallery");
                            }}
                            className="cursor-pointer rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            title="Delete Photo"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 10. SETTINGS LIVE SITE COPY STUDIO PAGE */}
          {activeNav === "settings" && (
            <section className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-[#EA580C]">
                  <SlidersHorizontal size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Global Website Controls
                  </span>
                </div>
                <h1 className="mt-1 font-serif text-3xl font-bold">
                  Live Page Copy &amp; Office Details
                </h1>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
                    <Globe size={18} />
                    <span>Home Page Hero</span>
                  </h2>
                  <input
                    type="text"
                    value={pages.home?.heroBadge || ""}
                    onChange={(e) =>
                      updatePageSection("home", { heroBadge: e.target.value })
                    }
                    placeholder="Hero Badge"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={pages.home?.heroTitle || ""}
                    onChange={(e) =>
                      updatePageSection("home", { heroTitle: e.target.value })
                    }
                    placeholder="Hero Heading"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={pages.home?.heroHighlight || ""}
                    onChange={(e) =>
                      updatePageSection("home", {
                        heroHighlight: e.target.value,
                      })
                    }
                    placeholder="Highlighted Text"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={pages.home?.heroSubtitle || ""}
                    onChange={(e) =>
                      updatePageSection("home", {
                        heroSubtitle: e.target.value,
                      })
                    }
                    placeholder="Hero Subtitle"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
                    <Layers size={18} />
                    <span>About Us Copy</span>
                  </h2>
                  <input
                    type="text"
                    value={pages.about?.title || ""}
                    onChange={(e) =>
                      updatePageSection("about", { title: e.target.value })
                    }
                    placeholder="About Title"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={5}
                    value={pages.about?.subtitle || ""}
                    onChange={(e) =>
                      updatePageSection("about", { subtitle: e.target.value })
                    }
                    placeholder="About Story"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-2xs">
                  <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#EA580C]">
                    <PhoneCall size={18} />
                    <span>Contact &amp; Office</span>
                  </h2>
                  <input
                    type="text"
                    value={pages.contact?.officeName || ""}
                    onChange={(e) =>
                      updatePageSection("contact", {
                        officeName: e.target.value,
                      })
                    }
                    placeholder="Office Name"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={pages.contact?.phone || ""}
                    onChange={(e) =>
                      updatePageSection("contact", { phone: e.target.value })
                    }
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    value={pages.contact?.email || ""}
                    onChange={(e) =>
                      updatePageSection("contact", { email: e.target.value })
                    }
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={pages.contact?.address || ""}
                    onChange={(e) =>
                      updatePageSection("contact", { address: e.target.value })
                    }
                    placeholder="Mohali Address"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Lightbox Modal for Media Gallery */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="flex items-center justify-between p-4">
              <div>
                <h3 className="font-serif text-lg font-bold">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-stone-500">
                  {lightboxItem.corridor} • {lightboxItem.category || "Showcase"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="cursor-pointer rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Property Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                  {editingPropId ? "Edit Property" : "Add New Property"}
                </h3>
                <p className="text-xs text-stone-500">
                  Publishes alongside existing Mohali listings
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="cursor-pointer rounded-xl p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProperty} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Property Title
                </label>
                <input
                  type="text"
                  required
                  value={newProp.title}
                  onChange={(e) =>
                    setNewProp({ ...newProp, title: e.target.value })
                  }
                  placeholder="e.g. Virsaa Signature Villa"
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Mohali Corridor
                  </label>
                  <select
                    value={newProp.corridor}
                    onChange={(e) =>
                      setNewProp({
                        ...newProp,
                        corridor: e.target.value,
                        location: `${e.target.value}, Mohali`,
                      })
                    }
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
                  >
                    <option value="Sector 66">Sector 66</option>
                    <option value="Aerocity">Aerocity</option>
                    <option value="IT City">IT City</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Price
                  </label>
                  <input
                    type="text"
                    required
                    value={newProp.price}
                    onChange={(e) =>
                      setNewProp({ ...newProp, price: e.target.value })
                    }
                    placeholder="₹1.85 Cr"
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Listing Type
                </label>
                <select
                  value={newProp.type}
                  onChange={(e) =>
                    setNewProp({ ...newProp, type: e.target.value })
                  }
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
                >
                  <option value="For Sale">For Sale</option>
                  <option value="For Rent">For Rent</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Photo URL
                </label>
                <input
                  type="url"
                  value={newProp.image}
                  onChange={(e) =>
                    setNewProp({ ...newProp, image: e.target.value })
                  }
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold text-stone-600 hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:from-[#C2410C] hover:to-[#EA580C]"
                >
                  {editingPropId ? "Update Property" : "Save Property"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
