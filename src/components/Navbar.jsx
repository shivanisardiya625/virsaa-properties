import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  PhoneCall,
  MessageSquare,
  CheckCircle2,
  User,
  Phone,
  MapPin,
  Sparkles,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const navItems = [
  { label: "HOME", to: "/" },
  { label: "ABOUT US", to: "/about" },
  { label: "SERVICES", to: "/services" },
  { label: "OUR TEAM", to: "/team" },
  { label: "OUR BLOGS", to: "/blogs" },
  { label: "CONTACT US", to: "/contact" },
];

const socialLinks = [
  { name: "Facebook", href: "#facebook", Icon: FaFacebookF },
  { name: "Instagram", href: "#instagram", Icon: FaInstagram },
];

const budgetOptions = ["₹40L – ₹75L", "₹75L – ₹1.5Cr", "₹1.5Cr+"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Residential Plot / Villa",
    location: "Mohali / Chandigarh",
    budget: "₹75L – ₹1.5Cr",
  });

  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setConsultOpen(false);
      }
    };

    if (consultOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [consultOpen]);

  const openConsultModal = () => {
    setMobileOpen(false);
    setSubmitted(false);
    setConsultOpen(true);
  };

  const closeConsultModal = () => {
    setConsultOpen(false);
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 font-sans transition-all duration-300 ${
          isTransparent
            ? "bg-transparent py-5"
            : "border-b border-stone-200/80 bg-white/95 py-3.5 shadow-sm backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* LEFT: VIRSAA LOGO (MOVED SLIGHTLY RIGHT) */}
          <Link
            to="/"
            className="ml-3 flex shrink-0 items-center transition-transform duration-300 sm:ml-6 lg:ml-10"
          >
            <img
              src="/virsaa-logo.png"
              alt="Virsaa Properties"
              className="h-16 w-auto max-w-[260px] object-contain transition-all duration-300 sm:h-20 sm:max-w-[320px] md:h-[84px]"
            />
          </Link>

          {/* RIGHT SIDE: NAV LINKS + SOCIAL ICONS + TALK TO CONSULTANT BUTTON */}
          <div className="ml-auto hidden items-center gap-4 lg:flex xl:gap-5">
            <nav className="flex items-center gap-4 xl:gap-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap text-xs font-semibold uppercase tracking-[1.4px] transition-colors duration-200 ${
                      isActive
                        ? "font-bold text-[#EA580C]"
                        : isTransparent
                        ? "text-white hover:text-[#F97316]"
                        : "text-[#1C1917] hover:text-[#EA580C]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full bg-[#EA580C]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* DIVIDER BETWEEN LINKS AND ICONS */}
            <span
              aria-hidden="true"
              className={`h-4 w-[1px] transition-colors duration-300 ${
                isTransparent ? "bg-white/40" : "bg-stone-300"
              }`}
            />

            {/* SOCIAL MEDIA ICONS */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className={`text-sm transition-colors duration-200 ${
                    isTransparent
                      ? "text-white hover:text-[#F97316]"
                      : "text-[#1C1917] hover:text-[#EA580C]"
                  }`}
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/* UNIQUE ROUNDED TALK TO CONSULTANT BUTTON */}
            <button
              type="button"
              onClick={openConsultModal}
              className={`group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[1.2px] text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
                isTransparent
                  ? "bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] shadow-lg shadow-orange-600/35 ring-1 ring-white/35 hover:shadow-xl hover:shadow-orange-500/45"
                  : "bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#C2410C] shadow-md shadow-orange-500/25 ring-1 ring-orange-700/15 hover:shadow-lg hover:shadow-orange-500/35"
              }`}
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="relative z-10">Talk to Consultant</span>
              <span
                aria-hidden="true"
                className="relative z-10 text-sm leading-none transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition lg:hidden ${
              isTransparent
                ? "border-white/35 bg-white/10 text-white hover:border-[#F97316] hover:text-[#F97316]"
                : "border-stone-300 bg-white text-[#1C1917] hover:border-[#EA580C] hover:text-[#EA580C]"
            }`}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE DRAWER */}
        {mobileOpen && (
          <div className="border-t border-stone-200 bg-white px-6 py-6 shadow-xl lg:hidden">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.4px] transition ${
                      isActive
                        ? "font-bold text-[#EA580C]"
                        : "text-[#1C1917] hover:text-[#EA580C]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                      )}
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}

              {/* MOBILE SOCIAL ICONS + TALK TO CONSULTANT */}
              <div className="flex flex-col gap-4 border-t border-stone-200 pt-4">
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      aria-label={name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-sm text-[#1C1917] transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openConsultModal}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-5 py-3 text-xs font-bold uppercase tracking-[1.2px] text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:from-[#F97316] hover:to-[#EA580C] active:scale-[0.99]"
                >
                  <span>Talk to Consultant</span>
                  <span
                    aria-hidden="true"
                    className="text-sm leading-none transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ================= ATTRACTIVE CONSULTANT POPUP MODAL ================= */}
      {consultOpen && (
        <div
          onClick={closeConsultModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/80 p-3.5 backdrop-blur-md sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-orange-300/40 bg-[#FAF8F4] text-[#1C1917] shadow-[0_28px_90px_rgba(0,0,0,0.45)] transition-all duration-300"
          >
            {/* Top Gradient Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#C2410C] via-[#F97316] to-[#FDBA74]" />

            {/* Close Button */}
            <button
              type="button"
              onClick={closeConsultModal}
              aria-label="Close popup"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200/90 bg-white/95 text-stone-600 shadow-sm transition duration-200 hover:rotate-90 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
            >
              <X size={17} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* LEFT LUXURY PANEL */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1C1917] via-[#261D18] to-[#7C2D12] p-6 text-white md:col-span-5 md:p-7">
                {/* Ambient Decorative Glow Ring */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border-[24px] border-[#F97316]/15" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/45 bg-[#F97316]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[1.6px] text-[#FDBA74]">
                    <Sparkles size={12} className="text-[#F97316]" />
                    <span>Virsaa Priority Desk</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-[26px]">
                    Smart Guidance for{" "}
                    <span className="italic text-[#F97316]">Your Next</span>{" "}
                    Property.
                  </h3>

                  <p className="mt-2.5 text-xs leading-6 text-stone-300 sm:text-sm">
                    Explore verified plots, homes &amp; investments across
                    Mohali &amp; Chandigarh with clear, honest advice.
                  </p>

                  {/* Trust Highlights */}
                  <div className="mt-5 space-y-2 text-xs text-stone-200">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck
                        size={15}
                        className="shrink-0 text-[#F97316]"
                      />
                      <span>Transparent pricing &amp; verified options</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CalendarCheck
                        size={15}
                        className="shrink-0 text-[#F97316]"
                      />
                      <span>Easy guided site visits at your pace</span>
                    </div>
                  </div>
                </div>

                {/* Direct Instant Action Buttons */}
                <div className="relative z-10 mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  <a
                    href="tel:+910000000000"
                    className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition duration-200 hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <span className="flex items-center gap-2.5">
                      <PhoneCall size={15} className="text-[#FDBA74]" />
                      <span>Call Advisor Now</span>
                    </span>
                    <ArrowRight
                      size={14}
                      className="opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>

                  <a
                    href="https://wa.me/910000000000"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition duration-200 hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageSquare size={15} className="text-[#FDBA74]" />
                      <span>WhatsApp Consultation</span>
                    </span>
                    <ArrowRight
                      size={14}
                      className="opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </div>
              </div>

              {/* RIGHT INTERACTIVE FORM PANEL */}
              <div className="p-6 md:col-span-7 md:p-7">
                {submitted ? (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF7ED] to-orange-100 text-[#EA580C] shadow-inner ring-1 ring-orange-200">
                      <CheckCircle2 size={34} />
                    </div>
                    <h4 className="mt-4 text-xl font-semibold text-[#1C1917]">
                      Consultation Request Confirmed!
                    </h4>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-stone-600">
                      Thank you,{" "}
                      <span className="font-semibold text-[#1C1917]">
                        {formData.name || "there"}
                      </span>
                      . Our advisor will call you shortly regarding{" "}
                      <span className="font-medium text-[#EA580C]">
                        {formData.interest}
                      </span>{" "}
                      ({formData.budget}).
                    </p>
                    <button
                      type="button"
                      onClick={closeConsultModal}
                      className="mt-6 rounded-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-7 py-2.5 text-xs font-bold uppercase tracking-[1.4px] text-white shadow-md shadow-orange-600/25 transition hover:from-[#F97316] hover:to-[#EA580C]"
                    >
                      Back to Website
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConsultSubmit} className="space-y-3.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#EA580C]">
                        Free Property Consultation
                      </p>
                      <h4 className="mt-1 text-lg font-semibold text-[#1C1917] sm:text-xl">
                        Request a Personalised Callback
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Your Name
                        </label>
                        <div className="relative">
                          <User
                            size={15}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Full name"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone
                            size={15}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="+91 XXXXX XXXXX"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-3 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Property Type
                        </label>
                        <select
                          value={formData.interest}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              interest: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs font-medium text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                        >
                          <option>Residential Plot / Villa</option>
                          <option>Apartment / Builder Floor</option>
                          <option>Commercial Space</option>
                          <option>Sell / Lease Property</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Preferred Location
                        </label>
                        <div className="relative">
                          <MapPin
                            size={14}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                          />
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                location: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-8 pr-3 text-xs font-medium text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Quick Budget Selector Pills */}
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-stone-600">
                        Estimated Budget Range
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {budgetOptions.map((range) => {
                          const active = formData.budget === range;
                          return (
                            <button
                              key={range}
                              type="button"
                              onClick={() =>
                                setFormData({ ...formData, budget: range })
                              }
                              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                                active
                                  ? "border-[#EA580C] bg-[#FFF7ED] text-[#EA580C] ring-1 ring-[#EA580C]/30"
                                  : "border-stone-200 bg-white text-stone-600 hover:border-orange-300"
                              }`}
                            >
                              {range}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#C2410C] px-5 py-3 text-xs font-bold uppercase tracking-[1.5px] text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/35 active:scale-[0.99]"
                    >
                      <span>Book Free Consultation</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}