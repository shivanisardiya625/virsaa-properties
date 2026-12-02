import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import {
  ArrowRight,
  Clock3,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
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
    image: SECOND_TESTIMONIAL_BG,
  },
  {
    quote:
      "Finding a home that fits both lifestyle and long-term value can be overwhelming, but the team made the entire process effortless. From site visits to paperwork, every detail was handled with honesty, clarity, and prompt follow-ups.",
    author: "Ananya Sharma",
    image: SECOND_TESTIMONIAL_BG,
  },
  {
    quote:
      "Transparent advice, zero pressure, and deep market knowledge. Whether you are buying your first apartment or planning a commercial investment, their guidance gives you complete confidence at every stage.",
    author: "Vikramaditya Nair",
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

      // Jab video slot screen ke andar aaye aur uska bottom screen ke neeche/top boundary tak ho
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

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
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

  return (
    <>
      <Navbar />

      {/* overflow-hidden hata kar overflow-x-clip rakha hai taaki sticky/fixed position block na ho */}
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
                    rgba(225, 235, 245, 0.75),
                    transparent 80%
                  ),
                  linear-gradient(
                    90deg,
                    rgba(16, 45, 80, 0.78) 0%,
                    rgba(16, 45, 80, 0.58) 55%,
                    rgba(16, 45, 80, 0.25) 100%
                  )
                `,
              }}
            ></div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8">
            <div className="max-w-3xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-[#E6B95C] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#D9A441]"></span>
                YOUR TRUSTED REAL ESTATE PARTNER
              </span>

              <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-white md:text-7xl">
                Find Your
                <span className="block text-[#D9A441]">Dream Property</span>
                With Confidence.
              </h1>

              <p className="mb-9 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
                Discover exceptional properties and find a place that truly
                feels like home. We make your real estate journey simple,
                transparent and rewarding.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-md bg-[#D9A441] px-7 py-4 font-semibold text-[#102D50] transition hover:bg-white"
                >
                  Explore Properties
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-md border border-white/60 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102D50]"
                >
                  Discover More
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#102D50]/40 to-transparent"></div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="relative z-10 bg-white px-5 py-20 md:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
            {/* LEFT CONTENT */}
            <div className="border-b border-gray-200 pb-12 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-16">
              <h2 className="font-serif text-4xl font-semibold text-[#102D50]">
                Get in Touch
              </h2>

              <div className="mt-5 max-w-md space-y-3 text-[15px] leading-[21px] text-gray-500">
                <p>
                  At Virsaa Properties, we are more than just a real estate
                  company. We are committed to helping you find the right
                  property with trust, transparency and care.
                </p>

                <p>
                  Whether you're searching for a new home or exploring
                  investment opportunities, we're here to guide you through
                  every step of your property journey.
                </p>
              </div>

              {/* CONTACT DETAILS */}
              <div className="mt-7 space-y-6 text-gray-500">
                <div className="flex items-start gap-4">
                  <Clock3
                    className="mt-0.5 shrink-0 text-[#D9A441]"
                    size={21}
                  />
                  <p className="text-[15px] leading-[22px]">
                    Monday - Saturday,
                    <br />
                    10:00 AM - 6:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="shrink-0 text-[#D9A441]" size={21} />
                  <p className="text-[15px]">+91 XXXXX XXXXX</p>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="shrink-0 text-[#D9A441]" size={21} />
                  <p className="text-[15px]">info@yourcompany.com</p>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 shrink-0 text-[#D9A441]"
                    size={21}
                  />
                  <p className="text-[15px] leading-[22px]">
                    Your Office Address,
                    <br />
                    City, State,
                    <br />
                    India
                  </p>
                </div>

                {/* COMPACT CTA SECTION */}
                <div className="mt-7 bg-[#102D50] px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D9A441]">
                    Virsaa Properties
                  </p>

                  <h3 className="mt-2 font-serif text-lg font-semibold text-white">
                    Let's Find Your Dream Home.
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-gray-300">
                    Connect with us and take the first step towards your perfect
                    property.
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <Phone size={16} className="text-[#D9A441]" />
                    <span className="text-xs font-medium text-white">
                      Connect With Our Team
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#102D50]">
                Contact Us
              </h2>

              <p className="mt-4 text-[15px] leading-[22px] text-gray-500">
                Have a question or ready to get started?
                <br />
                Fill out the form below and our team will be in touch shortly.
              </p>

              <form onSubmit={handleSubmit} className="mt-8">
                {/* NAME */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Name *
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#D9A441]"
                  />
                </div>

                {/* EMAIL AND PHONE */}
                <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-800">
                      Email *
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#D9A441]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-800">
                      Phone *
                    </label>

                    <div className="flex items-center gap-2 border-b border-gray-300 py-3 focus-within:border-[#D9A441]">
                      <select
                        aria-label="Country code"
                        className="w-[95px] bg-transparent text-sm outline-none"
                      >
                        <option value="+91">🇮🇳 +91</option>
                        <option value="+971">🇦🇪 +971</option>
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                      </select>

                      <input
                        type="tel"
                        placeholder="Phone number"
                        required
                        className="min-w-0 w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* REQUIREMENT */}
                <div className="mb-7">
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    What is your requirement? *
                  </label>

                  <textarea
                    rows="3"
                    placeholder="Write your requirement here..."
                    required
                    className="w-full resize-none border-b border-gray-300 bg-transparent py-3 text-sm outline-none transition focus:border-[#D9A441]"
                  ></textarea>
                </div>

                {/* ENQUIRY TYPE */}
                <div className="mb-7">
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Enquiry type *
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="w-full cursor-pointer border-b border-gray-300 bg-white py-3 text-sm text-gray-600 outline-none focus:border-[#D9A441]"
                  >
                    <option value="" disabled>
                      Select enquiry type
                    </option>
                    <option value="buy">Buy a Property</option>
                    <option value="sell">Sell a Property</option>
                    <option value="rent">Rent a Property</option>
                    <option value="investment">Property Investment</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="bg-[#D9A441] px-10 py-3 text-sm font-bold text-[#102D50] transition hover:bg-[#102D50] hover:text-white"
                >
                  SUBMIT
                </button>
              </form>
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
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                What We Do
              </span>

              <h2 className="mt-3 font-serif text-4xl font-bold text-[#102D50] md:text-5xl">
                Our Expertise
              </h2>

              <p className="mt-5 text-base leading-8 text-[#26364A]/75 md:text-xl">
                At Virsaa Properties, we focus on what matters most — delivering
                reliable real estate solutions built around your needs.
              </p>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#D9A441]"></div>
            </div>

            {/* EXPERTISE CARDS */}
            <div className="grid items-stretch gap-7 md:grid-cols-3">
              {/* CARD 1 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D9A441] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50]">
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
                  Buy & Sell Properties
                </h3>

                <p className="mt-5 min-h-[110px] text-base leading-7 text-[#26364A]/75">
                  We assist with buying and selling residential and commercial
                  properties, ensuring a smooth and transparent process from
                  start to finish.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#D9A441]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#D9A441]">→</span>
                </a>
              </div>

              {/* CARD 2 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D9A441] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50]">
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
                  Whether you're a first-time investor or growing your
                  portfolio, we provide expert guidance backed by market
                  research and valuable insights.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#D9A441]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#D9A441]">→</span>
                </a>
              </div>

              {/* CARD 3 */}
              <div className="group rounded-xl border border-[#E8EDF4] bg-white px-7 py-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D9A441] hover:shadow-xl">
                <div className="mb-7 flex justify-center text-[#102D50]">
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
                  className="mt-7 inline-flex items-center gap-3 font-semibold text-[#102D50] transition hover:text-[#D9A441]"
                >
                  LEARN MORE
                  <span className="text-xl text-[#D9A441]">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT VIRSAA SECTION */}
        <section
          id="about"
          className="relative z-10 bg-white px-5 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* LEFT IMAGE */}
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="relative h-[480px] overflow-hidden rounded-sm md:h-[560px]">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85"
                  alt="Virsaa Properties"
                  className="h-full w-full object-cover"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-[#102D50]/10"></div>

                {/* PLAY BUTTON */}
                <a
                  href="#contact"
                  aria-label="Contact Virsaa Properties"
                  className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/40 text-[#102D50] shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-[#D9A441]"
                >
                  <svg
                    width="35"
                    height="35"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </a>
              </div>

              {/* GOLD DECORATIVE LINE */}
              <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full border-b-2 border-l-2 border-[#D9A441]"></div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="lg:py-5">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                Who We Are
              </span>

              <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#102D50] md:text-5xl">
                About Virsaa Properties
              </h2>

              <div className="mt-5 h-1 w-20 rounded-full bg-[#D9A441]"></div>

              <div className="mt-6 space-y-4 text-base leading-[1.9] text-[#26364A]/75 md:text-lg">
                <p>
                  Welcome to Virsaa Properties, your trusted partner in real
                  estate. We are dedicated to helping you discover the right
                  property opportunities with confidence, clarity and
                  convenience.
                </p>

                <p>
                  From finding your dream home to exploring residential and
                  commercial investment opportunities, we aim to make every step
                  of your property journey simple and transparent.
                </p>

                <p>
                  Our approach is built on trust, personalized guidance and a
                  commitment to understanding your needs. We work towards
                  providing a smooth property experience with support at every
                  step.
                </p>
              </div>

              {/* MEET OUR TEAM BUTTON */}
              <a
                href="#team"
                className="mt-8 inline-flex items-center gap-3 bg-[#D9A441] px-7 py-4 text-sm font-bold text-[#102D50] transition duration-300 hover:bg-[#102D50] hover:text-white"
              >
                MEET OUR TEAM
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* VIDEO SECTION (Sirf is section ke dauran video screen par fix/lock rahega) */}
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
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            >
              <source src="/videos/dubai-skyline.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* MEET OUR TEAM SECTION */}
        <section
          id="team"
          className="relative z-10 bg-[#F4F6F9] py-16 md:py-20"
        >
          <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-14">
            {/* HEADING */}
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#D9A441]">
                The People Behind Virsaa
              </span>

              <h2 className="mt-2 font-serif text-3xl font-bold text-[#102D50] md:text-4xl">
                Meet Our Team
              </h2>

              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D9A441]"></div>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#26364A]/75 md:text-base">
                Meet the dedicated professionals who bring expertise, commitment
                and passion to your real estate journey.
              </p>
            </div>

            {/* TEAM CARDS GRID */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group flex flex-col justify-between rounded-sm border border-[#E8EDF4] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D9A441] hover:shadow-lg"
                >
                  {/* TOP AREA: PORTRAIT IMAGE + RIGHT ACCENT */}
                  <div className="flex items-start gap-4">
                    <div className="h-[190px] w-[62%] shrink-0 overflow-hidden rounded-sm bg-[#E8EDF4]">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex-1 pt-2">
                      <div className="h-[2px] w-6 bg-[#D9A441]/70 transition-all duration-300 group-hover:w-12 group-hover:bg-[#D9A441]"></div>
                    </div>
                  </div>

                  {/* BOTTOM DETAILS */}
                  <div className="mt-4 pt-1">
                    <h3 className="font-serif text-base font-bold text-[#102D50] transition group-hover:text-[#D9A441] md:text-lg">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#26364A]/80 md:text-sm">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION: 100% AUTO-CHANGING */}
        <section
          aria-label="What People Say About Us"
          style={{
            backgroundImage: `url("${SECOND_TESTIMONIAL_BG}")`,
          }}
          className="relative z-10 flex min-h-[540px] w-full items-center overflow-hidden bg-[#102D50] bg-cover bg-fixed bg-center py-20 text-white md:min-h-[600px]"
        >
          {/* DARK OVERLAY */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(16, 45, 80, 0.78) 0%, rgba(16, 45, 80, 0.62) 55%, rgba(16, 45, 80, 0.50) 100%)",
            }}
          ></div>

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={handlePrevTestimonial}
            aria-label="Previous testimonial"
            className="group absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#102D50]/55 text-white/85 backdrop-blur-sm transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50] md:left-7"
          >
            <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={handleNextTestimonial}
            aria-label="Next testimonial"
            className="group absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#102D50]/55 text-white/85 backdrop-blur-sm transition hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-[#102D50] md:right-7"
          >
            <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* AUTO-CHANGING CONTENT */}
          <div className="relative z-10 mx-auto w-full max-w-4xl px-14 text-center md:px-16">
            <h2 className="font-serif text-3xl font-semibold tracking-wide text-white md:text-4xl">
              What People Say About Us
            </h2>

            {/* QUOTE BADGE */}
            <div className="mx-auto mt-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#D9A441] text-lg font-bold text-[#102D50] shadow-md">
              ”
            </div>

            {/* REVIEW TEXT */}
            <p
              key={activeTestimonial}
              className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/95 sm:text-base md:text-[17px] md:leading-8"
            >
              {testimonials[activeTestimonial].quote}
            </p>

            {/* AUTHOR */}
            <p className="mt-6 text-sm font-semibold tracking-wide text-[#E6B95C] md:text-base">
              {testimonials[activeTestimonial].author}
            </p>

            {/* DOTS */}
            <div className="mt-7 flex items-center justify-center gap-2.5">
              {testimonials.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeTestimonial
                      ? "w-6 bg-[#D9A441]"
                      : "w-2.5 border border-white/70 bg-transparent hover:border-[#D9A441]"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
