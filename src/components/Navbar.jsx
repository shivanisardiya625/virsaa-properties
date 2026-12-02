import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

const navItems = [
  { label: "HOME", type: "route", to: "/" },
  { label: "SERVICES", type: "anchor", to: "/#experts" },
  { label: "ABOUT US", type: "anchor", to: "/#about" },
  { label: "OUR TEAM", type: "anchor", to: "/#team" },
  { label: "CONTACT US", type: "anchor", to: "/#contact" },
  { label: "BLOGS", type: "route", to: "/blogs" },
];

const socialLinks = [
  { name: "Facebook", href: "#facebook", Icon: FaFacebookF },
  { name: "Instagram", href: "#instagram", Icon: FaInstagram },
  { name: "LinkedIn", href: "#linkedin", Icon: FaLinkedinIn },
  { name: "YouTube", href: "#youtube", Icon: FaYoutube },
  { name: "Twitter", href: "#twitter", Icon: FaTwitter },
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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-5"
          : "border-b border-[#102D50]/10 bg-white/95 py-3.5 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
       {/* LEFT: VIRSAA LOGO (Slightly larger size) */}
<Link to="/" className="flex shrink-0 items-center">
  <img
    src="/virsaa-logo.png"
    alt="Virsaa Properties"
    className="h-16 w-auto max-w-[260px] object-contain transition-all duration-300 sm:h-20 sm:max-w-[320px] md:h-[84px]"
  />
</Link>

        {/* RIGHT SIDE: NAV LINKS + RIGHT SIDE SOCIAL ICONS */}
        <div className="ml-auto hidden items-center gap-6 lg:flex">
          <nav className="flex items-center gap-6 xl:gap-7">
            {navItems.map((item) =>
              item.type === "route" ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative text-xs font-semibold uppercase tracking-[1.4px] transition-colors duration-200 ${
                      isActive
                        ? "text-[#D9A441]"
                        : isTransparent
                        ? "text-white hover:text-[#D9A441]"
                        : "text-[#102D50] hover:text-[#D9A441]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-[#D9A441]" />
                      )}
                    </>
                  )}
                </NavLink>
              ) : (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleAnchorClick(e, item.to)}
                  className={`text-xs font-semibold uppercase tracking-[1.4px] transition-colors duration-200 ${
                    isTransparent
                      ? "text-white hover:text-[#D9A441]"
                      : "text-[#102D50] hover:text-[#D9A441]"
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* DIVIDER BETWEEN LINKS AND ICONS */}
          <span
            aria-hidden="true"
            className={`h-4 w-[1px] transition-colors duration-300 ${
              isTransparent ? "bg-white/40" : "bg-[#102D50]/25"
            }`}
          />

          {/* SOCIAL MEDIA ICONS ON THE RIGHT OF LINKS */}
          <div className="flex items-center gap-3.5">
            {socialLinks.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className={`text-sm transition-colors duration-200 ${
                  isTransparent
                    ? "text-white hover:text-[#D9A441]"
                    : "text-[#102D50] hover:text-[#D9A441]"
                }`}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition lg:hidden ${
            isTransparent
              ? "border-white/35 bg-white/10 text-white hover:border-[#D9A441] hover:text-[#D9A441]"
              : "border-[#102D50]/20 bg-white text-[#102D50] hover:border-[#D9A441] hover:text-[#D9A441]"
          }`}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <div className="border-t border-[#102D50]/10 bg-white px-6 py-6 shadow-xl lg:hidden">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) =>
              item.type === "route" ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-xs font-semibold uppercase tracking-[1.4px] transition ${
                      isActive
                        ? "text-[#D9A441]"
                        : "text-[#102D50] hover:text-[#D9A441]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => handleAnchorClick(e, item.to)}
                  className="text-xs font-semibold uppercase tracking-[1.4px] text-[#102D50] transition hover:text-[#D9A441]"
                >
                  {item.label}
                </a>
              )
            )}

            {/* MOBILE SOCIAL ICONS */}
            <div className="flex items-center gap-3 border-t border-[#102D50]/10 pt-4">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#102D50]/15 text-sm text-[#102D50] transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}