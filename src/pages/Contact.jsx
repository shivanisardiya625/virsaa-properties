import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
  Send,
  MoveUpRight,
  Building2,
  CheckCircle2,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
  };

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FAF8F4] pt-24 text-[#1C1917] sm:pt-28">
        {/* ================= HERO SECTION ================= */}
        <section className="relative bg-[#1C1917] px-5 py-20 text-white md:px-10 lg:py-28">
          <img
            src={HERO_IMG}
            alt="Luxury Virsaa Properties"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(28, 25, 23, 0.56) 0%, rgba(28, 25, 23, 0.34) 55%, rgba(234, 88, 12, 0.14) 100%)",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[50px] border-[#F97316]/15" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#FDBA74]">
                Contact Virsaa Properties
              </span>
            </div>

            <div className="mt-10 grid items-end gap-10 lg:grid-cols-2">
              <div>
                <h1 className="font-serif text-5xl font-medium leading-[1.15] md:text-7xl">
                  Let&apos;s Make
                  <br />
                  Your Next Move
                  <br />
                  <span className="italic text-[#F97316]">Meaningful.</span>
                </h1>
              </div>

              <div className="max-w-lg lg:justify-self-end">
                <p className="text-base leading-8 text-stone-100">
                  Finding the right property is more than a decision. It&apos;s
                  the beginning of a new chapter. Let&apos;s talk about what
                  you&apos;re looking for and make it happen together.
                </p>

                <a
                  href="#contact-form"
                  className="mt-8 inline-flex items-center gap-4 border-b border-[#F97316] pb-3 text-sm font-semibold text-white transition hover:text-[#FDBA74]"
                >
                  START A CONVERSATION
                  <ArrowUpRight size={19} className="text-[#F97316]" />
                </a>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 md:grid-cols-4">
              {[
                ["01", "Personalised Guidance"],
                ["02", "Property Consultation"],
                ["03", "Trusted Assistance"],
                ["04", "End-to-End Support"],
              ].map(([number, label]) => (
                <div key={number} className="flex items-center gap-3">
                  <span className="font-serif text-sm text-[#F97316]">
                    {number}
                  </span>
                  <span className="text-xs text-stone-100 md:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INTRO SECTION ================= */}
        <section className="px-5 py-16 md:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                A Conversation Makes It Possible
              </p>

              <h2 className="mt-5 max-w-xl font-serif text-4xl font-medium leading-tight text-[#1C1917] md:text-5xl">
                Great Properties.
                <br />
                <span className="italic text-[#EA580C]">
                  Greater Possibilities.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-stone-600">
                At Virsaa Properties, we believe every property journey deserves
                the right guidance. Whether you&apos;re looking for a home,
                planning to sell or exploring investment opportunities, we&apos;re
                here to make the process easier.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C]">
                  <Building2 size={23} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#1C1917]">
                    Your Property Journey Starts Here
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Let&apos;s find the right opportunity together.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
                alt="Luxury modern property"
                className="h-[330px] w-full object-cover md:h-[440px]"
              />

              <div className="absolute -bottom-5 left-5 bg-[#EA580C] p-5 text-white md:-left-8 md:p-7">
                <p className="font-serif text-2xl italic">Find Your Place.</p>
                <p className="mt-1 text-xs tracking-wider">BUILD YOUR FUTURE.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT + FORM ================= */}
        <section
          id="contact-form"
          className="bg-[#FFF7ED] px-5 py-16 md:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* LEFT INFORMATION */}
            <div className="flex flex-col">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                Get In Touch
              </p>

              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#1C1917] md:text-5xl">
                We&apos;re Just
                <br />A Message
                <br />
                <span className="italic text-[#EA580C]">Away.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-stone-600">
                Have a property in mind? Need expert guidance? Reach out to us
                and our team will be happy to assist you.
              </p>

              {/* SIMPLE ICON + TEXT */}
              <div className="mt-9 space-y-6 text-stone-600">
                <div className="flex items-start gap-4">
                  <Clock3
                    className="mt-0.5 shrink-0 text-[#EA580C]"
                    size={21}
                  />
                  <p className="text-[15px] leading-[22px]">
                    Monday - Saturday,
                    <br />
                    10:00 AM - 6:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="shrink-0 text-[#EA580C]" size={21} />
                  <p className="text-[15px]">+91 XXXXX XXXXX</p>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="shrink-0 text-[#EA580C]" size={21} />
                  <p className="text-[15px]">info@yourcompany.com</p>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 shrink-0 text-[#EA580C]"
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
              </div>

              {/* SOCIAL CONNECT CARD */}
              <div className="relative mt-10 overflow-hidden bg-[#1C1917] p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-[20px] border-[#F97316]/15" />

                <p className="relative text-[10px] font-bold uppercase tracking-[2px] text-[#F97316]">
                  Stay Connected
                </p>

                <h3 className="relative mt-2 font-serif text-2xl text-white">
                  Follow Our Journey.
                </h3>

                <p className="relative mt-2 max-w-sm text-xs leading-6 text-stone-300">
                  Discover property inspiration, updates and opportunities from
                  Virsaa Properties.
                </p>

                <div className="relative mt-5 flex gap-3">
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <FaInstagram size={17} />
                  </a>

                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <FaFacebookF size={16} />
                  </a>

                  <a
                    href="#linkedin"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <FaLinkedinIn size={17} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white p-6 shadow-[0_15px_50px_rgba(28,25,23,0.06)] md:p-10 lg:p-12">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                    Let&apos;s Talk
                  </p>

                  <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1C1917] md:text-4xl">
                    Send Us A Message
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-stone-500">
                    Tell us a little about what you&apos;re looking for.
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center bg-[#FFF7ED] text-[#EA580C] sm:flex">
                  <Send size={21} />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-9 space-y-7">
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#EA580C]"
                  />
                </div>

                {/* EMAIL + PHONE */}
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                {/* ENQUIRY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                    What Are You Looking For? *
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-500 outline-none focus:border-[#EA580C]"
                  >
                    <option value="" disabled>
                      Select your requirement
                    </option>
                    <option value="buy">Buying a Property</option>
                    <option value="sell">Selling a Property</option>
                    <option value="rent">Renting a Property</option>
                    <option value="investment">Property Investment</option>
                    <option value="consultation">Property Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* BUDGET */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                    Preferred Budget
                  </label>

                  <select
                    defaultValue=""
                    className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-500 outline-none focus:border-[#EA580C]"
                  >
                    <option value="" disabled>
                      Select your budget
                    </option>
                    <option value="below-25">Below ₹25 Lakhs</option>
                    <option value="25-50">₹25 – 50 Lakhs</option>
                    <option value="50-1cr">₹50 Lakhs – 1 Crore</option>
                    <option value="1-2cr">₹1 – 2 Crores</option>
                    <option value="above-2cr">Above ₹2 Crores</option>
                    <option value="undecided">Not Decided Yet</option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                    Tell Us More About Your Requirement *
                  </label>

                  <textarea
                    rows="4"
                    required
                    placeholder="Write your message here..."
                    className="w-full resize-none border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 bg-[#EA580C] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#1C1917]"
                >
                  SUBMIT ENQUIRY
                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
                  <CheckCircle2 size={14} className="text-[#EA580C]" />
                  Your information is kept private and confidential.
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* ================= LOCATION SECTION ================= */}
        <section className="px-5 py-16 md:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                  Come Visit Us
                </p>

                <h2 className="mt-4 font-serif text-3xl font-semibold md:text-4xl">
                  A Warm Welcome
                  <br />
                  <span className="italic text-[#EA580C]">Awaits You.</span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
                  We would love to meet you in person. Visit our office and
                  let&apos;s discuss your property goals over a conversation.
                </p>

                <div className="mt-6 flex items-start gap-3">
                  <MapPin
                    className="mt-1 shrink-0 text-[#EA580C]"
                    size={21}
                  />
                  <p className="text-sm leading-6 text-stone-600">
                    Your Office Address,
                    <br />
                    City, State, India
                  </p>
                </div>

                <a
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 border-b border-[#EA580C] pb-2 text-sm font-semibold text-[#1C1917] hover:text-[#EA580C]"
                >
                  GET DIRECTIONS
                  <MoveUpRight size={17} />
                </a>
              </div>

              <div className="relative h-[280px] overflow-hidden bg-[#FFF7ED] md:h-[350px]">
                <iframe
                  title="Office Location"
                  src="https://www.google.com/maps?q=India&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

  
      </main>

      <Footer />
    </>
  );
};

export default Contact;