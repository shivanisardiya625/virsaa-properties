import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Clock3,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Building2,
  ShieldCheck,
  Compass,
  Handshake,
  Sparkles,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85";

const STORY_IMG =
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85";

const pillars = [
  {
    number: "01",
    title: "Transparent Guidance",
    desc: "Clear information on pricing, property details, and process so you can decide with confidence.",
    Icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Curated Properties",
    desc: "Thoughtfully selected homes, plots, villas, and commercial spaces suited to genuine needs.",
    Icon: Building2,
  },
  {
    number: "03",
    title: "Local Market Insight",
    desc: "Practical understanding of developing areas, connectivity, and long-term value.",
    Icon: Compass,
  },
  {
    number: "04",
    title: "Dedicated Support",
    desc: "Personalised assistance from your first enquiry and site visit through to possession.",
    Icon: Handshake,
  },
];

const highlights = [
  "Residential Plots & Villas",
  "Apartments & Builder Floors",
  "Commercial & Investment Spaces",
  "Site Visit & Buying Assistance",
];

export default function About() {
  return (
    <>
      <Navbar />

      <main className="mt-[68px] overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
        {/* ================= HERO SECTION (STARTS EXACTLY AT NAVBAR BOTTOM) ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
  <img
    src={HERO_IMG}
    alt="Virsaa Properties Architecture"
    className="absolute inset-0 h-full w-full object-cover object-center opacity-65"
  />

  <div
    className="absolute inset-0"
    style={{
      background:
        "linear-gradient(90deg, rgba(28, 25, 23, 0.72) 0%, rgba(28, 25, 23, 0.48) 55%, rgba(234, 88, 12, 0.18) 100%)",
    }}
  />

  <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

  <div className="relative z-10 mx-auto max-w-7xl">
    <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
      <Sparkles size={14} className="shrink-0 text-[#F97316]" />
      <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
        About Virsaa Properties
      </span>
    </div>

    <div className="mt-6 grid grid-cols-1 items-end gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl">
          Building Trust
          <br />
          In Every{" "}
          <span className="italic text-[#F97316]">Property</span>
          <br />
          Decision.
        </h1>
      </div>

      <div className="w-full rounded-2xl border border-white/15 bg-[#1C1917]/65 p-5 backdrop-blur-md sm:p-6 md:p-7 lg:col-span-5 lg:max-w-lg lg:justify-self-end">
        <p className="text-sm leading-7 text-stone-100 sm:text-base sm:leading-8">
          We help families, homebuyers, and investors find spaces that
          match their lifestyle, goals, and future plans with honesty
          and clarity.
        </p>

        <Link
          to="/contact"
          className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
        >
          <span>Start a Conversation</span>
          <ArrowUpRight size={17} className="text-[#F97316]" />
        </Link>
      </div>
    </div>

    <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/20 pt-6 sm:mt-14 sm:gap-6 sm:pt-8 lg:grid-cols-4">
      {[
        ["01", "Personalised Guidance"],
        ["02", "Property Consultation"],
        ["03", "Trusted Assistance"],
        ["04", "End-to-End Support"],
      ].map(([number, label]) => (
        <div key={number} className="flex items-center gap-2.5">
          <span className="shrink-0 text-sm font-bold text-[#F97316]">
            {number}
          </span>
          <span className="text-xs font-medium text-stone-100 sm:text-sm">
            {label}
          </span>
        </div>
      ))}
    </div>
  </div>
</section>
        {/* ================= OUR STORY SECTION ================= */}
        <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative pb-2 sm:pb-6 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-xl shadow-stone-900/10">
                <img
                  src={STORY_IMG}
                  alt="Modern residential property"
                  className="h-[260px] w-full object-cover object-center transition duration-500 hover:scale-105 sm:h-[380px] md:h-[450px]"
                />
              </div>

              <div className="mt-4 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] p-4 text-white shadow-lg shadow-orange-600/25 sm:absolute sm:bottom-0 sm:left-4 sm:mt-0 sm:p-6 md:-left-4 md:p-7">
                <p className="text-xl font-semibold italic sm:text-2xl">
                  Find Your Place.
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-[2px] text-orange-100 sm:text-xs">
                  BUILD YOUR FUTURE.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Who We Are
              </span>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                A Thoughtful Approach to{" "}
                <span className="italic text-[#EA580C]">Real Estate.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-stone-600 sm:mt-6 sm:leading-8">
                At Virsaa Properties, we believe every property journey deserves
                the right guidance. Whether you&apos;re looking for a home,
                planning to sell, or exploring investment opportunities,
                we&apos;re here to make the process clear and dependable.
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:leading-8">
                Instead of rushing decisions, we take time to understand your
                preferences, budget, and timeline so you can choose a property
                that feels right today and holds value over time.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-3.5">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-stone-200/90 bg-white px-4 py-3.5 text-sm font-medium text-[#1C1917] shadow-2xs transition hover:border-[#EA580C]"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#EA580C]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CORE PILLARS SECTION ================= */}
        <section className="bg-gradient-to-b from-[#FFF7ED] to-[#FAF8F4] px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Why Virsaa Properties
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                What Sets Our{" "}
                <span className="italic text-[#EA580C]">Guidance Apart.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-stone-600">
                From your first enquiry to site visits and final paperwork, we
                focus on straightforward communication and reliable support.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {pillars.map(({ number, title, desc, Icon }) => (
                <div
                  key={number}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_14px_35px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] sm:p-6"
                >
                  <div>
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold tracking-wider text-[#EA580C]">
                        {number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold text-[#1C1917] sm:mt-6">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= COMMITMENT & OFFICE INFO ================= */}
        <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Our Promise
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
                Supporting You With{" "}
                <span className="italic text-[#EA580C]">Honest Advice.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:leading-8">
                Whether you are taking your first step into real estate or
                expanding your portfolio, our team is ready to listen, guide,
                and help you move forward with confidence.
              </p>

              <div className="mt-6 sm:mt-7">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-7 py-3.5 text-xs font-bold uppercase tracking-[1.5px] text-white shadow-md shadow-orange-500/20 transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto"
                >
                  <span>Book a Site Visit</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* SIMPLE ICON + TEXT CARD */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_15px_40px_rgba(28,25,23,0.06)] sm:p-6 md:p-8 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                Visit Or Reach Out
              </p>

              <div className="mt-5 space-y-4 text-stone-600 sm:mt-6 sm:space-y-5">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <Clock3
                    className="mt-0.5 shrink-0 text-[#EA580C]"
                    size={20}
                  />
                  <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
                    Monday - Saturday,
                    <br />
                    10:00 AM - 6:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-3.5 sm:gap-4">
                  <Phone className="shrink-0 text-[#EA580C]" size={20} />
                  <p className="text-sm sm:text-[15px]">+91 XXXXX XXXXX</p>
                </div>

                <div className="flex items-center gap-3.5 sm:gap-4">
                  <Mail className="shrink-0 text-[#EA580C]" size={20} />
                  <p className="break-all text-sm sm:break-normal sm:text-[15px]">
                    info@yourcompany.com
                  </p>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <MapPin
                    className="mt-0.5 shrink-0 text-[#EA580C]"
                    size={20}
                  />
                  <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
                    Your Office Address,
                    <br />
                    City, State,
                    <br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}