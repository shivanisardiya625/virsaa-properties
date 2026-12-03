import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const navItems = [
  { label: "HOME", to: "/" },
  { label: "ABOUT US", to: "/about" },
  { label: "SERVICES", to: "/services" },
  { label: "OUR TEAM", to: "/team" },
  { label: "BLOGS", to: "/blogs" },
  { label: "CONTACT US", to: "/contact" },
];

const socialLinks = [
  { name: "Facebook", href: "#facebook", Icon: FaFacebookF },
  { name: "Instagram", href: "#instagram", Icon: FaInstagram },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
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

  const handleAnchorClick = (e, target) => {
    const hash = target.split("#")[1];
    if (isHomePage && hash) {
      const element = document.getElementById(hash);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
        setMobileOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 font-sans transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-5"
          : "border-b border-stone-200/80 bg-white/95 py-3.5 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LEFT: VIRSAA LOGO */}
        <Link to="/" className="flex shrink-0 items-center">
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
          <Link
            to="/contact"
            onClick={(e) => handleAnchorClick(e, "/#contact")}
            className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[1.2px] transition-all duration-300 active:scale-[0.98] ${
              isTransparent
                ? "bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white shadow-md shadow-orange-600/30 ring-1 ring-white/30 hover:from-[#EA580C] hover:to-[#C2410C] hover:shadow-lg hover:shadow-orange-600/40"
                : "bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white shadow-sm shadow-orange-500/20 ring-1 ring-orange-700/15 hover:from-[#F97316] hover:to-[#EA580C] hover:shadow-md hover:shadow-orange-500/30"
            }`}
          >
            <span>Talk to Consultant</span>
            <span
              aria-hidden="true"
              className="text-sm leading-none transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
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

              <Link
                to="/contact"
                onClick={(e) => {
                  handleAnchorClick(e, "/#contact");
                  setMobileOpen(false);
                }}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-5 py-3 text-xs font-bold uppercase tracking-[1.2px] text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:from-[#F97316] hover:to-[#EA580C] active:scale-[0.99]"
              >
                <span>Talk to Consultant</span>
                <span
                  aria-hidden="true"
                  className="text-sm leading-none transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}