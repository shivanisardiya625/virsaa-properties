import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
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
  MapPin,
  TrendingUp,
  Trash2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const INITIAL_PROPERTIES = [
  {
    _id: "1",
    title: "Luxury Villa",
    location: "Sector 66, Mohali",
    price: "₹2.50 Cr",
    type: "For Sale",
    views: 124,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
  },
  {
    _id: "2",
    title: "Premium Apartment",
    location: "Aerocity, Mohali",
    price: "₹45,000 /month",
    type: "For Rent",
    views: 98,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
  },
  {
    _id: "3",
    title: "Residential Plot",
    location: "IT City, Mohali",
    price: "₹85 Lakh",
    type: "For Sale",
    views: 76,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
];

const INITIAL_ENQUIRIES = [
  {
    id: 1,
    initials: "PS",
    name: "Priya Sharma",
    email: "priya@gmail.com",
    property: "Luxury Villa • Sector 66",
    status: "New",
    avatarClass: "bg-amber-100 text-amber-800",
    date: "Dec 10",
  },
  {
    id: 2,
    initials: "RM",
    name: "Rohan Mehta",
    email: "rohan@gmail.com",
    property: "Premium Apartment • Aerocity",
    status: "Contacted",
    avatarClass: "bg-orange-100 text-orange-800",
    date: "Dec 09",
  },
  {
    id: 3,
    initials: "AS",
    name: "Amit Singh",
    email: "amit@gmail.com",
    property: "Residential Plot • IT City",
    status: "Interested",
    avatarClass: "bg-emerald-100 text-emerald-800",
    date: "Dec 08",
  },
  {
    id: 4,
    initials: "NK",
    name: "Neha Kapoor",
    email: "neha@gmail.com",
    property: "Luxury Villa • Sector 66",
    status: "Closed",
    avatarClass: "bg-purple-100 text-purple-800",
    date: "Dec 07",
  },
];

const STATUS_STYLES = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-orange-50 text-orange-700 border-orange-200",
  Interested: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Closed: "bg-purple-50 text-purple-700 border-purple-200",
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

const CHART_DATA = {
  "7 Days": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    props: [76, 54, 58, 46, 34, 38, 30],
    leads: [92, 78, 84, 72, 66, 62, 58],
  },
  "30 Days": {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    props: [82, 68, 60, 48, 42, 35, 28],
    leads: [95, 85, 76, 70, 61, 55, 49],
  },
  "90 Days": {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    props: [88, 74, 62, 55, 40, 32, 24],
    leads: [98, 86, 78, 68, 59, 50, 44],
  },
  "1 Year": {
    labels: ["Q1", "Q2", "Q3", "Q4", "H1", "H2", "Now"],
    props: [90, 72, 58, 44, 36, 28, 22],
    leads: [96, 84, 74, 62, 54, 46, 38],
  },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("7 Days");
  const [searchQuery, setSearchQuery] = useState("");
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);
  const [toast, setToast] = useState("");

  // Add Property Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProp, setNewProp] = useState({
    title: "",
    location: "Sector 66, Mohali",
    price: "",
    type: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    const token = localStorage.getItem("virsaa_admin_token");
    fetch("http://localhost:5000/api/properties", {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProperties(data);
        } else if (data?.properties?.length > 0) {
          setProperties(data.properties);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("virsaa_admin_token");
    navigate("/admin/login");
  };

  const handleCreateProperty = async (e) => {
    e.preventDefault();
    if (!newProp.title.trim() || !newProp.price.trim()) return;

    const createdItem = {
      _id: Date.now().toString(),
      ...newProp,
      views: 15,
    };

    try {
      const token = localStorage.getItem("virsaa_admin_token");
      const res = await fetch("http://localhost:5000/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(createdItem),
      });
      if (res.ok) {
        const saved = await res.json();
        setProperties((prev) => [saved.property || saved || createdItem, ...prev]);
      } else {
        setProperties((prev) => [createdItem, ...prev]);
      }
    } catch {
      setProperties((prev) => [createdItem, ...prev]);
    }

    setNewProp({
      title: "",
      location: "Sector 66, Mohali",
      price: "",
      type: "For Sale",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    });
    setIsModalOpen(false);
    showToast("Property added to Virsaa Mohali portfolio!");
  };

  const handleDeleteProperty = (id) => {
    setProperties((prev) => prev.filter((item) => item._id !== id));
    showToast("Property removed from list.");
  };

  const handleStatusChange = (id, nextStatus) => {
    setEnquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
    showToast(`Lead status updated to "${nextStatus}"`);
  };

  // Live Lead Status Percentages
  const leadStats = useMemo(() => {
    const total = enquiries.length || 1;
    const countBy = (st) => enquiries.filter((e) => e.status === st).length;
    const newPct = Math.round((countBy("New") / total) * 100);
    const contPct = Math.round((countBy("Contacted") / total) * 100);
    const intPct = Math.round((countBy("Interested") / total) * 100);
    const closedPct = Math.max(0, 100 - newPct - contPct - intPct);
    return {
      total: enquiries.length,
      newPct,
      contPct,
      intPct,
      closedPct,
    };
  }, [enquiries]);

  const filteredProperties = properties.filter(
    (p) =>
      p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentChart = CHART_DATA[timeframe] || CHART_DATA["7 Days"];

  return (
    <div className="min-h-screen bg-[#fff8f1] text-[#17263B] flex font-sans selection:bg-orange-500 selection:text-white">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#17263B] text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl border border-orange-400/40">
          <CheckCircle2 size={16} className="text-orange-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      {/* =========================================================
          LEFT SUNSET-ORANGE SIDEBAR
         ========================================================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-gradient-to-b from-[#f97316] via-[#ea580c] to-[#c2410c] text-white flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top Brand Block */}
        <div className="px-4 pt-4 pb-2">
          <div className="bg-white/95 text-[#17263B] rounded-2xl p-3 shadow-md flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 48 36" className="w-10 h-8 shrink-0" fill="none">
                <path
                  d="M4 28 L24 6 L44 28"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M12 28 L24 14 L36 28"
                  stroke="#17263B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <rect
                  x="20"
                  y="20"
                  width="8"
                  height="8"
                  rx="1"
                  fill="#f97316"
                />
              </svg>
              <div>
                <p className="font-serif text-lg font-bold leading-none">
                  <span className="text-orange-500">V</span>irsaa
                </p>
                <p className="font-serif text-xs font-semibold text-orange-600 leading-tight">
                  Properties
                </p>
                <p className="text-[9px] italic text-gray-500 leading-none mt-0.5">
                  Build Better. Live Better.
                </p>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-800 p-1"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#17263B] font-bold shadow-md"
                    : "text-white/90 hover:bg-white/15 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    size={18}
                    className={isActive ? "text-orange-500" : "text-white/90"}
                  />
                  {item.label}
                </span>
                {item.expandable && (
                  <ChevronRight
                    size={15}
                    className={isActive ? "text-orange-500" : "text-white/70"}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Skyline & Admin Profile */}
        <div className="relative pt-8 px-4 pb-4 mt-auto overflow-hidden">
          <svg
            viewBox="0 0 260 60"
            className="absolute bottom-20 left-0 w-full h-12 text-black/20 pointer-events-none"
            fill="currentColor"
            preserveAspectRatio="none"
          >
            <path d="M0,60 L0,38 L20,38 L20,24 L36,24 L36,42 L54,42 L54,14 L78,14 L78,36 L96,36 L96,20 L120,20 L120,44 L142,44 L142,10 L166,10 L166,34 L188,34 L188,22 L212,22 L212,42 L234,42 L234,28 L260,28 L260,60 Z" />
          </svg>

          <div className="relative z-10 flex items-center gap-2.5 bg-black/20 backdrop-blur-sm rounded-2xl p-2.5 border border-white/15 mb-2.5">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
              alt="Admin Avatar"
              className="w-9 h-9 rounded-full object-cover border-2 border-white"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                Admin Account
              </p>
              <p className="text-[11px] text-orange-100 truncate">
                Mohali Hub
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="relative z-10 w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm font-medium text-white/95 hover:bg-black/20 transition cursor-pointer"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* =========================================================
          MAIN CONTENT AREA
         ========================================================= */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP SEARCH & COMMAND BAR */}
        <header className="sticky top-0 z-20 bg-[#fff8f1]/95 backdrop-blur-md border-b border-orange-200/70 px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white border border-orange-200 text-[#17263B]"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="flex items-center gap-2.5 bg-white border border-orange-200/80 rounded-xl px-3.5 py-2 w-full shadow-2xs focus-within:border-orange-500 transition">
              <Search size={17} className="text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search properties, sectors in Mohali..."
                className="w-full text-sm outline-none bg-transparent text-[#17263B] placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm transition cursor-pointer"
            >
              <Plus size={15} /> Add Property
            </button>

            <button
              type="button"
              className="relative p-2.5 rounded-xl bg-white border border-orange-200/80 text-[#17263B] hover:border-orange-400 transition shadow-2xs cursor-pointer"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center">
                {enquiries.filter((e) => e.status === "New").length}
              </span>
            </button>

            <div className="hidden md:flex items-center gap-2 bg-white border border-orange-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17263B] shadow-2xs">
              <Calendar size={15} className="text-orange-500" />
              <span>Dec 10, 2026</span>
            </div>
          </div>
        </header>

        {/* DASHBOARD BODY */}
        <main className="p-4 sm:p-7 space-y-6 max-w-[1440px] w-full mx-auto">
          {/* =======================================================
              HERO GREETING BANNER + MOHALI CORRIDOR TAGS
             ======================================================= */}
          <section className="relative rounded-3xl overflow-hidden bg-white border border-orange-200/80 shadow-sm min-h-[180px] flex items-center">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85"
              alt="Virsaa Mohali Luxury Estate"
              className="w-full h-52 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#fff8f1] via-[#fff8f1]/92 to-transparent" />

            <div className="relative z-10 px-6 sm:px-9 py-6 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700 bg-orange-100/90 px-3 py-1 rounded-full mb-2.5">
                <Sparkles size={13} /> Mohali Command Center • Live Overview
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-[#17263B] tracking-tight">
                Welcome Back, <span className="text-orange-500">Admin!</span> 👋
              </h1>
              <p className="text-gray-600 text-sm sm:text-base mt-1">
                Manage{" "}
                <span className="font-semibold text-[#17263B]">
                  Virsaa Properties
                </span>{" "}
                listings across Aerocity, Sector 66 &amp; IT City in one place.
              </p>
            </div>

            <div className="hidden md:block absolute right-7 bottom-5 z-10 text-right">
              <p className="font-serif italic text-2xl font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Dream Big...
              </p>
              <p className="font-serif italic text-xl font-bold text-orange-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Live Better...
              </p>
            </div>
          </section>

          {/* =======================================================
              4 KPI STAT CARDS ROW
             ======================================================= */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="relative bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs overflow-hidden hover:border-orange-400 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25 shrink-0">
                  <Home size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Total Properties
                  </p>
                  <p className="text-2xl font-extrabold text-[#17263B] mt-0.5">
                    {properties.length}
                  </p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">
                    ↑ 12%
                  </p>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-12 bg-orange-100/70 rounded-tl-full pointer-events-none" />
            </div>

            <div className="relative bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs overflow-hidden hover:border-orange-400 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25 shrink-0">
                  <Users size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Total Leads
                  </p>
                  <p className="text-2xl font-extrabold text-[#17263B] mt-0.5">
                    {92 + enquiries.length}
                  </p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">
                    ↑ 18%
                  </p>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-12 bg-amber-100/70 rounded-tl-full pointer-events-none" />
            </div>

            <div className="relative bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs overflow-hidden hover:border-orange-400 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25 shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    New Enquiries
                  </p>
                  <p className="text-2xl font-extrabold text-[#17263B] mt-0.5">
                    {enquiries.filter((e) => e.status === "New").length + 23}
                  </p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">
                    ↑ 20%
                  </p>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-12 bg-orange-100/70 rounded-tl-full pointer-events-none" />
            </div>

            <div className="relative bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs overflow-hidden hover:border-orange-400 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/25 shrink-0">
                  <Eye size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Website Views
                  </p>
                  <p className="text-2xl font-extrabold text-[#17263B] mt-0.5">
                    1,250
                  </p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">
                    ↑ 15%
                  </p>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-12 bg-amber-100/70 rounded-tl-full pointer-events-none" />
            </div>
          </section>

          {/* =======================================================
              MIDDLE ROW: ANALYTICS OVERVIEW + LEAD STATUS + CTA CARD
             ======================================================= */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Analytics Overview Line Chart (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#17263B] flex items-center gap-2">
                      <TrendingUp size={18} className="text-orange-500" />
                      Analytics Overview
                    </h2>
                    <p className="text-[11px] text-gray-400">
                      Listing activity vs. buyer leads
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-semibold">
                    {Object.keys(CHART_DATA).map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTimeframe(tf)}
                        className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                          timeframe === tf
                            ? "bg-orange-500 text-white font-bold"
                            : "text-gray-500 hover:bg-orange-50"
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-medium text-gray-600 mb-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    Properties
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    Leads
                  </span>
                </div>
              </div>

              <div className="relative pt-2">
                <svg viewBox="0 0 360 130" className="w-full h-36 overflow-visible">
                  {[20, 50, 80, 110].map((y) => (
                    <line
                      key={y}
                      x1="28"
                      y1={y}
                      x2="350"
                      y2={y}
                      stroke="#fed7aa"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                  ))}

                  <text x="4" y="24" fontSize="9" fill="#9ca3af">
                    100
                  </text>
                  <text x="8" y="54" fontSize="9" fill="#9ca3af">
                    75
                  </text>
                  <text x="8" y="84" fontSize="9" fill="#9ca3af">
                    50
                  </text>
                  <text x="8" y="114" fontSize="9" fill="#9ca3af">
                    25
                  </text>

                  {/* Leads Curve */}
                  <polyline
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={currentChart.leads
                      .map((val, idx) => `${35 + idx * 50.8},${120 - val * 0.9}`)
                      .join(" ")}
                  />

                  {/* Properties Curve */}
                  <polyline
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={currentChart.props
                      .map((val, idx) => `${35 + idx * 50.8},${120 - val * 0.9}`)
                      .join(" ")}
                  />

                  {currentChart.props.map((val, idx) => {
                    const cx = 35 + idx * 50.8;
                    const cy = 120 - val * 0.9;
                    return (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r="3.5"
                        fill="#ffffff"
                        stroke="#f97316"
                        strokeWidth="2"
                      />
                    );
                  })}

                  {currentChart.labels.map((day, i) => (
                    <text
                      key={day}
                      x={35 + i * 50.8}
                      y="126"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#6b7280"
                    >
                      {day}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* Lead Status Donut Card (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-[#17263B] flex items-center gap-2">
                  <Users size={18} className="text-orange-500" />
                  Lead Status
                </h2>
                <p className="text-[11px] text-gray-400">
                  Updates live when you change enquiry status below
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 my-auto pt-2">
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#ffedd5"
                      strokeWidth="12"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="12"
                      strokeDasharray={`${(leadStats.newPct / 100) * 226.2} 226.2`}
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="12"
                      strokeDasharray={`${(leadStats.contPct / 100) * 226.2} 226.2`}
                      strokeDashoffset={`-${(leadStats.newPct / 100) * 226.2}`}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="12"
                      strokeDasharray={`${(leadStats.intPct / 100) * 226.2} 226.2`}
                      strokeDashoffset={`-${
                        ((leadStats.newPct + leadStats.contPct) / 100) * 226.2
                      }`}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="12"
                      strokeDasharray={`${(leadStats.closedPct / 100) * 226.2} 226.2`}
                      strokeDashoffset={`-${
                        ((leadStats.newPct + leadStats.contPct + leadStats.intPct) /
                          100) *
                        226.2
                      }`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-extrabold text-[#17263B] leading-none">
                      {leadStats.total}
                    </span>
                    <span className="text-[10px] font-medium text-gray-500 mt-1">
                      Active Leads
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-gray-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                      New
                    </span>
                    <span className="font-bold text-[#17263B]">
                      {leadStats.newPct}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-gray-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                      Contacted
                    </span>
                    <span className="font-bold text-[#17263B]">
                      {leadStats.contPct}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-gray-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Interested
                    </span>
                    <span className="font-bold text-[#17263B]">
                      {leadStats.intPct}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-gray-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                      Closed
                    </span>
                    <span className="font-bold text-[#17263B]">
                      {leadStats.closedPct}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Manage Properties Banner Card (3 Cols) */}
            <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-md border border-orange-200 flex flex-col justify-between p-5 text-white min-h-[215px]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                alt="Manage Properties"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#17263B]/88 via-[#17263B]/70 to-orange-950/85" />

              <div className="relative z-10">
                <h3 className="text-xl font-bold leading-snug">
                  Manage Your Properties Easily
                </h3>
                <p className="text-xs text-gray-200 mt-1.5 leading-relaxed">
                  Add, edit and keep your Mohali listings up to date.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="relative z-10 mt-4 inline-flex items-center justify-center gap-2 bg-white hover:bg-orange-500 text-[#17263B] hover:text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer w-fit"
              >
                <Plus size={15} />
                Add New Property
                <ArrowRight size={14} />
              </button>
            </div>
          </section>

          {/* =======================================================
              BOTTOM ROW: RECENT PROPERTIES (8 Cols) + RECENT ENQUIRIES (4 Cols)
             ======================================================= */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Recent Properties (8 Cols) */}
            <div className="xl:col-span-8 bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#17263B] flex items-center gap-2">
                    <Home size={18} className="text-orange-500" />
                    Recent Properties (Mohali)
                  </h2>
                  <p className="text-[11px] text-gray-400">
                    Active villas, apartments &amp; plots in your portfolio
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  + Add Property <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredProperties.slice(0, 6).map((prop) => (
                  <div
                    key={prop._id}
                    className="group rounded-2xl border border-orange-100 bg-[#fffcf8] overflow-hidden hover:border-orange-400 hover:shadow-md transition-all"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={prop.image}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white bg-orange-600 shadow">
                        {prop.type || "For Sale"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteProperty(prop._id)}
                        title="Remove property"
                        className="opacity-0 group-hover:opacity-100 absolute top-2.5 left-2.5 p-1.5 rounded-lg bg-white/90 text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    <div className="p-3.5">
                      <h3 className="text-sm font-bold text-[#17263B] truncate">
                        {prop.title}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
                        <MapPin size={12} className="text-orange-500 shrink-0" />
                        {prop.location}
                      </p>

                      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-orange-100/80">
                        <span className="text-sm font-extrabold text-[#17263B]">
                          {prop.price}
                        </span>
                        <span className="text-[11px] text-gray-400 flex items-center gap-1">
                          <Eye size={12} /> {prop.views ?? 100}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Enquiries with Live Status Selector (4 Cols) */}
            <div className="xl:col-span-4 bg-white rounded-2xl p-5 border border-orange-200/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-[#17263B] flex items-center gap-2">
                      <Mail size={18} className="text-orange-500" />
                      Recent Enquiries
                    </h2>
                    <p className="text-[11px] text-gray-400">
                      Click badge to update lead stage
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${enq.avatarClass}`}
                        >
                          {enq.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#17263B] truncate">
                            {enq.name}
                          </p>
                          <p className="text-[11px] text-gray-400 truncate">
                            {enq.property}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <select
                          aria-label={`Status for ${enq.name}`}
                          value={enq.status}
                          onChange={(e) =>
                            handleStatusChange(enq.id, e.target.value)
                          }
                          className={`text-[10px] font-bold px-2 py-1 rounded-full border outline-none cursor-pointer ${
                            STATUS_STYLES[enq.status] ||
                            "bg-gray-50 text-gray-700 border-gray-200"
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Interested">Interested</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <span className="text-[10px] text-gray-400">
                          {enq.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* =========================================================
          ADD NEW PROPERTY MODAL
         ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-orange-100">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-xl font-bold text-[#17263B]">
                  Add New Property
                </h3>
                <p className="text-xs text-gray-500">
                  Publish a new listing for Virsaa Properties Mohali
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateProperty} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-orange-500 outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Mohali Sector / Area
                  </label>
                  <input
                    type="text"
                    required
                    value={newProp.location}
                    onChange={(e) =>
                      setNewProp({ ...newProp, location: e.target.value })
                    }
                    placeholder="Aerocity, Mohali"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-orange-500 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-orange-500 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Listing Type
                </label>
                <select
                  value={newProp.type}
                  onChange={(e) =>
                    setNewProp({ ...newProp, type: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-orange-500 outline-none text-sm bg-white"
                >
                  <option value="For Sale">For Sale</option>
                  <option value="For Rent">For Rent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Photo URL
                </label>
                <input
                  type="url"
                  value={newProp.image}
                  onChange={(e) =>
                    setNewProp({ ...newProp, image: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-orange-500 outline-none text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-md cursor-pointer"
                >
                  Save Property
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
