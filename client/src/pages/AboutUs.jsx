import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Building2,
  ShieldCheck,
  Compass,
  Handshake,
  Sparkles,
  ChevronDown,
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

const faqs = [
  {
    question: "What types of properties does Virsaa Properties deal in?",
    answer:
      "We assist clients with residential plots, independent villas, builder floors, modern apartments, and high-potential commercial or investment properties tailored to their budget and goals.",
  },
  {
    question: "How can I schedule a property site visit?",
    answer:
      "You can book a personalised site visit by clicking the 'Book a Site Visit' button on our website, filling out the contact form, or calling our team directly during working hours.",
  },
  {
    question: "Do you provide assistance with documentation and registry?",
    answer:
      "Yes, we offer end-to-end support—from shortlisting properties and price negotiation to verifying paperwork, bank loan guidance, and smooth final possession.",
  },
  {
    question: "Are the listed properties verified for clear titles?",
    answer:
      "Transparency is our core priority. We carefully review project approvals, ownership details, and locality insights before recommending any property to our clients.",
  },
  {
    question: "Can you help me sell or lease my existing property?",
    answer:
      "Absolutely. We help property owners connect with genuine buyers and tenants through accurate market valuation, property showcasing, and dedicated deal coordination.",
  },
];

export default function AboutUs() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main className="mt-[68px] w-full overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-12 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
          <img
            src={HERO_IMG}
            alt="Virsaa Properties Architecture"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-65"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(28, 25, 23, 0.78) 0%, rgba(28, 25, 23, 0.54) 55%, rgba(234, 88, 12, 0.2) 100%)",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3.5 py-1.5 backdrop-blur-sm sm:gap-2.5 sm:px-4">
              <Sparkles size={14} className="shrink-0 text-[#F97316]" />
              <span className="truncate text-[11px] font-semibold uppercase tracking-[1.8px] text-[#FDBA74] sm:text-xs sm:tracking-[2.5px]">
                About Virsaa Properties
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-end gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl">
                  Building Trust
                  <br />
                  In Every{" "}
                  <span className="italic text-[#F97316]">Property</span>
                  <br />
                  Decision.
                </h1>
              </div>

              <div className="w-full min-w-0 rounded-2xl border border-white/15 bg-[#1C1917]/70 p-5 backdrop-blur-md sm:p-6 md:p-7 lg:col-span-5 lg:max-w-lg lg:justify-self-end">
                <p className="text-sm leading-7 text-stone-100 sm:text-base sm:leading-8">
                  We help families, homebuyers, and investors find spaces that
                  match their lifestyle, goals, and future plans with honesty
                  and clarity.
                </p>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-[#F97316] pb-1.5 text-xs font-bold uppercase tracking-[1.5px] text-white transition hover:text-[#FDBA74] sm:mt-6 sm:pb-2 sm:tracking-[1.8px]"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={17} className="shrink-0 text-[#F97316]" />
                </Link>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3.5 border-t border-white/20 pt-6 min-[420px]:grid-cols-2 sm:mt-14 sm:gap-6 sm:pt-8 lg:grid-cols-4">
              {[
                ["01", "Personalised Guidance"],
                ["02", "Property Consultation"],
                ["03", "Trusted Assistance"],
                ["04", "End-to-End Support"],
              ].map(([number, label]) => (
                <div key={number} className="flex min-w-0 items-center gap-2.5">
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
        <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative min-w-0 pb-2 sm:pb-6 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-xl shadow-stone-900/10">
                <img
                  src={STORY_IMG}
                  alt="Modern residential property"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105 sm:aspect-auto sm:h-[380px] md:h-[450px]"
                />
              </div>

              <div className="mt-4 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] p-4 text-white shadow-lg shadow-orange-600/25 sm:absolute sm:bottom-0 sm:left-4 sm:mt-0 sm:rounded-xl sm:p-6 md:-left-4 md:p-7">
                <p className="text-lg font-semibold italic sm:text-2xl">
                  Find Your Place.
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-[2px] text-orange-100 sm:text-xs">
                  BUILD YOUR FUTURE.
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Who We Are
              </span>

              <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                A Thoughtful Approach to{" "}
                <span className="italic text-[#EA580C]">Real Estate.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:mt-6 sm:text-base sm:leading-8">
                At Virsaa Properties, we believe every property journey deserves
                the right guidance. Whether you&apos;re looking for a home,
                planning to sell, or exploring investment opportunities,
                we&apos;re here to make the process clear and dependable.
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                Instead of rushing decisions, we take time to understand your
                preferences, budget, and timeline so you can choose a property
                that feels right today and holds value over time.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-3.5">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-stone-200/90 bg-white px-4 py-3.5 text-sm font-medium text-[#1C1917] shadow-2xs transition hover:border-[#EA580C]"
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
        <section className="bg-gradient-to-b from-[#FFF7ED] to-[#FAF8F4] px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                Why Virsaa Properties
              </span>

              <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#1C1917] sm:text-4xl md:text-5xl">
                What Sets Our{" "}
                <span className="italic text-[#EA580C]">Guidance Apart.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                From your first enquiry to site visits and final paperwork, we
                focus on straightforward communication and reliable support.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {pillars.map(({ number, title, desc, Icon }) => (
                <div
                  key={number}
                  className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_14px_35px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] sm:p-6"
                >
                  <div>
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#EA580C] to-[#F97316] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap text-sm font-bold tracking-wider text-[#EA580C]">
                        {number}
                      </span>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200/80 transition group-hover:bg-[#EA580C] group-hover:text-white">
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-[#1C1917] sm:mt-6 sm:text-xl">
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

        {/* ================= FAQ SECTION ================= */}
        <section className="border-t border-stone-200/80 bg-gradient-to-b from-[#FFF7ED]/70 to-[#FAF8F4] px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Side */}
            <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_14px_35px_rgba(28,25,23,0.05)] sm:p-8 lg:p-10">
              <div>
                <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                  Common Questions
                </span>

                <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
                  Frequently Asked{" "}
                  <span className="italic text-[#EA580C]">Questions.</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                  Have questions about buying, selling, or scheduling a property
                  visit? Here are quick answers to help you get started with
                  clarity.
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-orange-200/80 bg-[#FFF7ED]/60 p-4 sm:mt-8 sm:p-6">
                <p className="text-base font-semibold text-[#1C1917]">
                  Still have a specific query?
                </p>
                <p className="mt-1.5 text-sm leading-6 text-stone-600">
                  Our property advisors are happy to discuss your requirements
                  one-on-one.
                </p>
                <Link
                  to="/contact#contact-form"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-5 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-white shadow-sm transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto"
                >
                  <span>Ask Our Team</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Side Accordion Items */}
            <div className="flex h-full min-w-0 flex-col justify-between gap-3 sm:gap-3.5">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? "border-[#EA580C] shadow-[0_12px_30px_rgba(234,88,12,0.08)]"
                        : "border-stone-200/90 hover:border-orange-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <span className="min-w-0 text-sm font-semibold text-[#1C1917] sm:text-base">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-[#EA580C] text-white"
                            : "bg-[#FFF7ED] text-[#EA580C]"
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-stone-100 px-4 pb-4 pt-3 text-sm leading-7 text-stone-600 sm:px-6 sm:pb-5 sm:pt-3.5">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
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
