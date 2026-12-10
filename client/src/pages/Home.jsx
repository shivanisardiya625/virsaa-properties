import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  ArrowUpRight,
  Sparkles,
  Building2,
  ShieldCheck,
  Phone,
} from "lucide-react";
import Footer from "../components/Footer";

const teamMembers = [
  {
    name: "Team Member 01",
    role: "Founder / CEO",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Team Member 02",
    role: "Founder / Managing Director",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Team Member 03",
    role: "Team Leader - Sales",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Team Member 04",
    role: "Property Consultant",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Team Member 05",
    role: "Senior Property Advisor",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    name: "Team Member 06",
    role: "Sales Executive",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Team Member 07",
    role: "Real Estate Consultant",
    image: "https://randomuser.me/api/portraits/women/23.jpg",
  },
  {
    name: "Team Member 08",
    role: "Investment Advisor",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Team Member 09",
    role: "Client Relationship Manager",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    name: "Team Member 10",
    role: "Property Specialist",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Team Member 11",
    role: "Marketing Executive",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    name: "Team Member 12",
    role: "Sales Consultant",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
  },
];

const SECOND_TESTIMONIAL_BG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85";

const testimonials = [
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

function Home() {
  const videoSlotRef = useRef(null);
  const [isVideoFixed, setIsVideoFixed] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
  };

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    if (isTestimonialPaused) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [isTestimonialPaused]);

  const currentReview = testimonials[activeTestimonial];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };

  {
    /* ================= ABOUT US SECTION ================= */
  }

  const aboutTabs = [
    {
      id: "story",
      label: "Our Story",
      heading: "Rooted In Trust, Guided By Local Insight.",
      body: "Virsaa Properties was built with a simple belief: buying a home, plot, or commercial space should feel transparent, calm, and well-informed. We combine deep neighbourhood knowledge with honest advisory so every family and investor makes confident decisions.",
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

  const [selectedAboutTab, setSelectedAboutTab] = React.useState("story");
  const activeAboutContent =
    aboutTabs.find((tab) => tab.id === selectedAboutTab) || aboutTabs[0];

  const highlights = [
    { value: "450+", label: "Families & Investors Guided" },
    { value: "100%", label: "Transparent Process" },
    { value: "15+", label: "Prime Growth Corridors" },
  ];

  {
    /* ================= SPLIT-SPOTLIGHT TESTIMONIALS SECTION ================= */
  }

  const fallbackReviews = [
    {
      author: "Aarti Pathania",
      role: "Homebuyer • Residential Plot",
      timeAgo: "4 months ago",
      quote:
        "Clear guidance, honest property details, and smooth support throughout our plot purchase.",
      image: "",
    },
    {
      author: "Sandeep Kumar",
      role: "Investor • Commercial Space",
      timeAgo: "6 months ago",
      quote:
        "Good service and quick resolution whenever we needed site visit or documentation clarity.",
      image: "",
    },
    {
      author: "Gautam Kohli",
      role: "Villa Owner • Family Residence",
      timeAgo: "9 months ago",
      quote:
        "Dependable team that understood our budget and family needs without any pressure.",
      image: "",
    },
    {
      author: "Simran Kaur",
      role: "Buyer • Builder Floor",
      timeAgo: "11 months ago",
      quote:
        "Transparent communication from the first call to final handover. Very trustworthy advisory.",
      image: "",
    },
  ];

  const reviewList =
    Array.isArray(typeof testimonials !== "undefined" ? testimonials : null) &&
    testimonials.length > 0
      ? testimonials
      : fallbackReviews;

  const currentIdx =
    typeof activeTestimonial === "number" &&
    activeTestimonial >= 0 &&
    activeTestimonial < reviewList.length
      ? activeTestimonial
      : 0;

  const goPrev = () => {
    if (typeof handlePrevTestimonial === "function") {
      handlePrevTestimonial();
    } else if (typeof setActiveTestimonial === "function") {
      setActiveTestimonial((prev) =>
        prev === 0 ? reviewList.length - 1 : prev - 1,
      );
    }
  };

  const goNext = () => {
    if (typeof handleNextTestimonial === "function") {
      handleNextTestimonial();
    } else if (typeof setActiveTestimonial === "function") {
      setActiveTestimonial((prev) =>
        prev === reviewList.length - 1 ? 0 : prev + 1,
      );
    }
  };

  const selectReview = (idx) => {
    if (typeof setActiveTestimonial === "function") {
      setActiveTestimonial(idx);
    }
  };

  const activeItem = reviewList[currentIdx] || fallbackReviews[0];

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

  return (
    <>
      <Navbar />

      <main className="overflow-x-clip bg-white">
        {/* HERO SECTION */}
        <section className="relative z-10 flex min-h-[720px] items-center bg-[#102D50]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=90"
              alt="Luxury real estate buildings"
              className="h-full w-full object-cover object-[62%_center]"
            />

            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(
                    ellipse 380px 180px at 10% 7%,
                    rgba(249, 115, 22, 0.28),
                    transparent 80%
                  ),
                  linear-gradient(
                    90deg,
                    rgba(16, 45, 80, 0.82) 0%,
                    rgba(16, 45, 80, 0.62) 55%,
                    rgba(16, 45, 80, 0.28) 100%
                  )
                `,
              }}
            ></div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8">
            <div className="max-w-3xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FDBA74] backdrop-blur-md sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-[#F97316]"></span>
                YOUR TRUSTED REAL ESTATE PARTNER
              </span>

              <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">
                Find Your
                <span className="block text-[#F97316]">Dream Property</span>
                With Confidence.
              </h1>

              <p className="mb-9 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
                Discover exceptional properties and find a place that truly
                feels like home. We make your real estate journey simple,
                transparent and rewarding.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {/* Primary Button: Shine Sweep + Arrow Slide + Lift Effect */}
                <a
                  href="/services"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-4 font-semibold text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/45 active:scale-95"
                >
                  {/* Light Shine Sweep Layer */}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

                  <span className="relative z-10">Explore Properties</span>
                  <ArrowRight
                    size={19}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </a>

                {/* Secondary Button: Bottom-to-Top Liquid Fill + Phone Icon Effect */}
                <a
                  href="#about"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/60 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316] hover:shadow-lg hover:shadow-orange-500/25 active:scale-95"
                >
                  {/* Bottom Fill Overlay */}
                  <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-[#EA580C] to-[#F97316] transition-transform duration-300 ease-out group-hover:translate-y-0" />

                  <Phone
                    size={18}
                    className="relative z-10 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                  />
                  <span className="relative z-10">Call us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#102D50]/45 to-transparent"></div>
        </section>

        {/* ABOUT VIRSAA SECTION */}
        <section
          id="about"
          aria-label="About Virsaa Properties"
          className="relative z-10 overflow-hidden bg-white py-16 font-sans text-[#1C1917] md:py-24"
        >
          {/* SUBTLE LEFT CREAM BAND */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] bg-[#FAF8F4] lg:block" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* LEFT COLUMN: FULL-HEIGHT BALANCED COLLAGE (6 COLS) */}
              <div className="flex flex-col lg:col-span-6">
                <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_20px_50px_rgba(28,25,23,0.10)] sm:min-h-[500px]">
                  {/* MAIN BACKGROUND PHOTO */}
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
                    alt="Modern Residence by Virsaa Properties"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/15 to-transparent" />

                  {/* TOP BAR INSIDE LEFT FRAME */}
                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#1C1917]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] text-[#FDBA74] backdrop-blur-xs">
                      <Sparkles size={13} className="text-[#F97316]" />
                      <span>Virsaa Legacy</span>
                    </div>
                  </div>

                  {/* BOTTOM ALIGNED ROW: EXPERIENCE BADGE + INSET INTERIOR PHOTO */}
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

              {/* RIGHT COLUMN: BALANCED EDITORIAL CONTENT (6 COLS) */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2.5px] text-[#EA580C] ring-1 ring-orange-200">
                    About Virsaa Properties
                  </span>

                  <h2 className="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                    Building Confidence In Every{" "}
                    <span className="italic text-[#EA580C]">Property</span>{" "}
                    Move.
                  </h2>

                  {/* INTERACTIVE PILL TABS */}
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

                  {/* DYNAMIC TAB CONTENT */}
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
                  {/* ALIGNED 3-METRIC ROW */}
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

                  {/* BOTTOM ACTION ROW */}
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

        {/* OUR EXPERTISE SECTION */}
        <section
          id="experts"
          className="relative z-10 bg-[#F4F6F9] px-5 py-20 md:px-10 md:py-24"
        >
          <div className="relative z-10 mx-auto max-w-7xl">
            {/* SECTION HEADING */}
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#EA580C]">
                What We Do
              </span>

              <h2 className="mt-3 font-serif text-4xl font-bold text-[#102D50] md:text-5xl">
                Our Expertise
              </h2>

              <p className="mt-5 text-base leading-8 text-[#26364A]/75 md:text-xl">
                At Virsaa Properties, we focus on what matters most — delivering
                reliable real estate solutions built around your needs.
              </p>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#EA580C]"></div>
            </div>

            {/* EXPERTISE CARDS */}
            <div className="grid items-stretch gap-7 md:grid-cols-3">
              {/* CARD 1 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#EA580C] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50] transition group-hover:text-[#EA580C]">
                  <svg
                    width="70"
                    height="70"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 17h12l7 5 8 1 5 5-3 3-10-2-7-5" />
                    <path d="M9 17v15h10V17" />
                    <path d="M19 32l9 8 7-1 5 3-3 5-11 4-13-8" />
                    <path d="M27 40l-5 5" />
                    <path d="M35 49l4 2 5-12-7-3" />
                    <path d="M40 28l7-7 6 5-7 8" />
                    <path d="M44 24l5 4" />
                  </svg>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#102D50]">
                  Buy &amp; Sell Properties
                </h3>

                <p className="mt-5 min-h-[110px] text-base leading-7 text-[#26364A]/75">
                  We assist with buying and selling residential and commercial
                  properties, ensuring a smooth and transparent process from
                  start to finish.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#EA580C]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#EA580C]">→</span>
                </a>
              </div>

              {/* CARD 2 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#EA580C] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50] transition group-hover:text-[#EA580C]">
                  <svg
                    width="76"
                    height="76"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 52V19l15-5v38" />
                    <path d="M23 52V8l13 4v40" />
                    <path d="M36 52V25h9v27" />
                    <path d="M13 22h3M13 28h3M13 34h3M13 40h3" />
                    <path d="M28 17h3M28 23h3M28 29h3M28 35h3" />
                    <path d="M41 31h2M41 37h2" />
                    <path d="M39 18c-5 5-8 10-8 16 0 8 6 13 13 13s13-5 13-13c0-6-6-14-13-20-2 1-4 2-5 4z" />
                    <path d="M44 24v15M47 27c-1-2-6-2-6 1s7 2 7 5-5 4-8 1" />
                  </svg>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#102D50]">
                  Investment Guidance
                </h3>

                <p className="mt-5 min-h-[110px] text-base leading-7 text-[#26364A]/75">
                  Whether you&apos;re a first-time investor or growing your
                  portfolio, we provide expert guidance backed by market
                  research and valuable insights.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#EA580C]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#EA580C]">→</span>
                </a>
              </div>

              {/* CARD 3 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#EA580C] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50] transition group-hover:text-[#EA580C]">
                  <svg
                    width="70"
                    height="70"
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 8h29l8 8v14" />
                    <path d="M39 8v9h8" />
                    <path d="M16 18h17M16 24h15M16 30h11" />
                    <path d="M40 34l13-13 5 5-13 13-7 2z" />
                    <path d="M38 41l-2 5 5-2" />
                    <rect x="8" y="34" width="22" height="22" rx="1" />
                    <rect x="12" y="38" width="14" height="5" />
                    <path d="M13 47h2M19 47h2M24 47h.5M13 51h2M19 51h2M24 51h.5" />
                    <circle cx="48" cy="49" r="8" />
                    <path d="M48 44v10M50 46c-2-2-5-1-5 1s6 1 6 3-3 3-6 1" />
                  </svg>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#102D50]">
                  Property Management
                </h3>

                <p className="mt-5 min-h-[110px] text-base leading-7 text-[#26364A]/75">
                  We offer reliable property management support, including
                  tenant coordination, maintenance and regular updates to make
                  property ownership easier.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#EA580C]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#EA580C]">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO SECTION */}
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
            <img
              src="Chandigarh.png"
              alt="Chandigarh and Mohali skyline"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* MEET OUR TEAM SECTION */}
        {/* <section
          id="team"
          className="relative z-10 bg-[#FAF8F4] py-16 font-sans md:py-20"
        >
          <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-14"> */}
            {/* HEADING */}
            {/* <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#EA580C]">
                The People Behind Virsaa
              </span>

              <h2 className="mt-2 text-3xl font-bold text-[#1C1917] md:text-4xl">
                Meet Our Team
              </h2>

              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#EA580C]" />

              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-stone-600 md:text-base">
                Meet the dedicated professionals who bring expertise, commitment
                and passion to your real estate journey.
              </p>
            </div> */}

            {/* TEAM CARDS GRID */}
            {/* <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-stone-200/90 bg-gradient-to-b from-white via-white to-[#FFF7ED]/70 p-6 text-center shadow-[0_12px_30px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EA580C] hover:shadow-[0_18px_40px_rgba(234,88,12,0.12)]"
                > */}
                  {/* TOP ORANGE ACCENT BAR */}
                  {/* <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] opacity-80 transition-opacity group-hover:opacity-100" /> */}

                  {/* CENTERED PORTRAIT IMAGE WITH WARM ACCENT FRAME */}
                  {/* <div className="relative h-[205px] w-[72%] overflow-hidden rounded-xl border-2 border-orange-100 bg-[#FFF7ED] p-1 transition duration-300 group-hover:border-[#F97316]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full rounded-lg object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div> */}

                  {/* CENTERED DIVIDER */}
                  {/* <div className="mx-auto mt-4 h-[2px] w-8 rounded-full bg-[#EA580C]/70 transition-all duration-300 group-hover:w-14 group-hover:bg-[#EA580C]" /> */}

                  {/* CENTERED DETAILS */}
                  {/* <div className="mt-3">
                    <h3 className="text-base font-bold text-[#1C1917] transition-colors group-hover:text-[#EA580C] md:text-lg">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-stone-600 md:text-sm">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
        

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
          {/* SUBTLE DECORATIVE RING */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-[#EA580C]/10" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            {/* TOP HEADER BAR */}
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

            {/* UNIQUE SPLIT LAYOUT: LEFT FEATURED SPOTLIGHT + RIGHT INTERACTIVE QUEUE */}
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* LEFT SPOTLIGHT CARD (7 COLS) */}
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

              {/* RIGHT INTERACTIVE SELECTOR STACK (5 COLS) */}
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

                {/* BOTTOM TRUST STRIP */}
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

            {/* DOT INDICATORS */}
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
      </main>

      <Footer />
    </>
  );
}

export default Home;
