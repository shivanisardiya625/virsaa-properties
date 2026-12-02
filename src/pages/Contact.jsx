
import React from "react";
import { Clock3, Phone, Mail, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-white px-5 pb-20 pt-36 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="border-b border-gray-200 pb-12 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-16">
            <h1 className="font-serif text-4xl font-semibold text-[#102D50]">
              Get in Touch
            </h1>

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
                <Clock3 className="mt-0.5 shrink-0 text-[#D9A441]" size={21} />
                <p className="text-[15px] leading-[22px]">
                  Monday - Saturday,
                  <br />
                  10:00 AM - 6:00 PM
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="shrink-0 text-[#D9A441]" size={21} />
                <p className="text-[15px]">
                  +91 XXXXX XXXXX
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="shrink-0 text-[#D9A441]" size={21} />
                <p className="text-[15px]">
                  info@yourcompany.com
                </p>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 shrink-0 text-[#D9A441]" size={21} />
                <p className="text-[15px] leading-[22px]">
                  Your Office Address,
                  <br />
                  City, State,
                  <br />
                  India
                </p>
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

              {/* SUBMIT */}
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
    </>
  );
}

export default Contact;
