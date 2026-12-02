
import React from "react";
import Navbar from "../components/Navbar";

import {
  ArrowRight,
  MapPin,
  Search,
  BedDouble,
  Bath,
  MoveUpRight,
  Building2,
  ShieldCheck,
  KeyRound,
  Headset,
  Contact,
} from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Luxury Modern Villa",
    location: "Indore, Madhya Pradesh",
    price: "₹1.25 Cr",
    beds: 4,
    baths: 3,
    area: "2,400 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Premium Family Apartment",
    location: "Bhopal, Madhya Pradesh",
    price: "₹75 Lac",
    beds: 3,
    baths: 2,
    area: "1,650 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Elegant Independent House",
    location: "Ujjain, Madhya Pradesh",
    price: "₹95 Lac",
    beds: 3,
    baths: 3,
    area: "2,000 Sq.Ft.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    tag: "New Listing",
  },
];

const services = [
  {
    icon: Building2,
    title: "Buy a Property",
    description:
      "Find your ideal home or investment property with our expert guidance.",
  },
  {
    icon: KeyRound,
    title: "Sell a Property",
    description:
      "Get the right value for your property with a smooth selling experience.",
  },
  {
    icon: ShieldCheck,
    title: "Property Consultation",
    description:
      "Make confident real estate decisions with professional assistance.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Our team is here to help you at every step of your property journey.",
  },
];

function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main className="overflow-hidden bg-white">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[720px] items-center bg-[#102D50]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=90"
              alt="Luxury real estate buildings"
              className="h-full w-full object-cover object-[62%_center]"
            />
            {/* <div className="absolute inset-0 bg-gradient-to-r from-[#081B32]/95 via-[#102D50]/75 to-[#102D50]/20"></div> */}
         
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
                <span className="block text-[#D9A441]">
                  Dream Property
                </span>
                With Confidence.
              </h1>

              <p className="mb-9 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
                Discover exceptional properties and find a place that truly
                feels like home. We make your real estate journey simple,
                transparent and rewarding.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#properties"
                  className="inline-flex items-center gap-3 rounded-md bg-[#D9A441] px-7 py-4 font-semibold text-[#102D50] transition hover:bg-white"
                >
                  Explore Properties
                  <ArrowRight size={19} />
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-3 rounded-md border border-white/60 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102D50]"
                >
                  Discover More
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#102D50]/40 to-transparent"></div>
        </section>

        

        {/* PROPERTY SEARCH */}
        <section className="relative z-20 mx-auto -mt-10 max-w-6xl px-5">
          <div className="grid gap-4 rounded-xl bg-white p-5 shadow-2xl md:grid-cols-4 md:items-end md:p-7">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26364A]">
                Location
              </label>
              <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-3">
                <MapPin size={18} className="text-[#D9A441]" />
                <input
                  type="text"
                  placeholder="Enter location"
                  className="w-full text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26364A]">
                Property Type
              </label>
              <select className="w-full rounded-md border border-gray-200 bg-white px-3 py-3 text-sm outline-none">
                <option>All Properties</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Villa</option>
                <option>Apartment</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#26364A]">
                Budget
              </label>
              <select className="w-full rounded-md border border-gray-200 bg-white px-3 py-3 text-sm outline-none">
                <option>Select Budget</option>
                <option>Below ₹50 Lac</option>
                <option>₹50 Lac - ₹1 Cr</option>
                <option>₹1 Cr - ₹2 Cr</option>
                <option>Above ₹2 Cr</option>
              </select>
            </div>

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-md bg-[#102D50] px-5 py-3.5 font-semibold text-white transition hover:bg-[#D9A441] hover:text-[#102D50]"
            >
              <Search size={19} />
              Search Property
            </button>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85"
                alt="Beautiful modern property"
                className="h-[480px] w-full rounded-xl object-cover"
              />

              <div className="absolute -bottom-7 -right-3 rounded-xl bg-[#102D50] p-7 text-white shadow-xl md:-right-7">
                <p className="font-serif text-4xl font-bold text-[#D9A441]">
                  V
                </p>
                <p className="mt-1 text-sm font-medium">
                  Building Better
                  <br />
                  Tomorrow
                </p>
              </div>
            </div>

            <div className="pt-4 md:pl-6">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                About Virsaa Properties
              </span>

              <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#102D50] md:text-5xl">
                More Than Properties,
                <span className="text-[#D9A441]"> We Build Trust.</span>
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                At Virsaa Properties, we believe that finding the right
                property is more than just a transaction. It is about
                discovering a place where your future begins.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Our focus is on providing a transparent and reliable real
                estate experience. From exploring properties to making the
                final decision, we are here to guide you at every step.
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#102D50] px-7 py-4 font-semibold text-white transition hover:bg-[#D9A441] hover:text-[#102D50]"
              >
                Know More About Us
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </section>

        {/* FEATURED PROPERTIES */}
        <section id="properties" className="bg-[#F4F6F9] py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                  Explore Properties
                </span>
                <h2 className="mt-3 font-serif text-4xl font-bold text-[#102D50] md:text-5xl">
                  Featured Properties
                </h2>
                <p className="mt-4 max-w-xl text-gray-600">
                  Explore a selection of properties that bring together
                  comfort, quality and modern living.
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-semibold text-[#102D50] hover:text-[#D9A441]"
              >
                View All Properties
                <ArrowRight size={19} />
              </a>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="group overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 rounded bg-[#D9A441] px-4 py-2 text-xs font-bold text-[#102D50]">
                      {property.tag}
                    </span>
                    <span className="absolute bottom-4 left-4 flex items-center gap-1 text-sm font-medium text-white drop-shadow-lg">
                      <MapPin size={15} />
                      {property.location}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-bold text-[#102D50]">
                      {property.title}
                    </h3>

                    <p className="mt-3 text-2xl font-bold text-[#D9A441]">
                      {property.price}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <BedDouble size={17} />
                        {property.beds} Beds
                      </span>
                      <span className="flex items-center gap-2">
                        <Bath size={17} />
                        {property.baths} Baths
                      </span>
                      <span>{property.area}</span>
                    </div>

                    <a
                      href="#contact"
                      className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5 font-semibold text-[#102D50] transition hover:text-[#D9A441]"
                    >
                      View Details
                      <MoveUpRight size={19} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                Why Choose Us
              </span>
              <h2 className="mt-3 font-serif text-4xl font-bold text-[#102D50] md:text-5xl">
                Your Property Journey, Our Priority
              </h2>
              <p className="mt-4 leading-7 text-gray-600">
                We focus on making every step of your real estate experience
                comfortable, clear and dependable.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={index}
                    className="rounded-xl border border-gray-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:border-[#D9A441] hover:shadow-lg"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EDF4] text-[#102D50]">
                      <Icon size={29} />
                    </div>

                    <h3 className="mt-6 font-serif text-xl font-bold text-[#102D50]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section
          id="contact"
          className="relative bg-[#102D50] py-20"
        >
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 text-center md:flex-row md:px-8 md:text-left">
            <div>
              <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A441]">
                Let's Get Started
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-white md:text-5xl">
                Ready to Find Your Dream Property?
              </h2>
              <p className="mt-4 text-white/70">
                Let us help you take the next step towards your dream property.
              </p>
            </div>

            <a
              href="mailto:info@example.com"
              className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#D9A441] px-8 py-4 font-bold text-[#102D50] transition hover:bg-white"
            >
              Contact Us
              <ArrowRight size={19} />
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#091D34] py-7 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Virsaa Properties. All Rights Reserved.
          <p className="mt-1 text-[#D9A441]">Building Better Tomorrow</p>
        </footer>

      </main>
    </>
  );
}

export default Home;
