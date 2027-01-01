// import React, { useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import {
//   MapPin,
//   Phone,
//   Mail,
//   Clock3,
//   ArrowUpRight,
//   Send,
//   MoveUpRight,
//   CheckCircle2,
// } from "lucide-react";
// import { FaFacebookF, FaInstagram } from "react-icons/fa";

// const HERO_IMG =
//   "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85";

// const Contact = () => {
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Thank you! Your enquiry has been submitted.");
//   };

//   const { hash } = useLocation();

//   useEffect(() => {
//     if (hash) {
//       const element = document.querySelector(hash);
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth", block: "start" });
//       }
//     }
//   }, [hash]);

//   return (
//     <>
//       <Navbar />

//       <main className="w-full overflow-x-clip bg-[#FAF8F4] pt-20 text-[#1C1917] sm:pt-28">
//         {/* ================= HERO SECTION ================= */}
//         <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
//           <img
//             src={HERO_IMG}
//             alt="Luxury Virsaa Properties"
//             className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
//           />

//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 "linear-gradient(90deg, rgba(28, 25, 23, 0.72) 0%, rgba(28, 25, 23, 0.48) 55%, rgba(234, 88, 12, 0.18) 100%)",
//             }}
//           />

//           <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

//           <div className="relative z-10 mx-auto max-w-7xl">
//             <div className="flex items-center gap-3">
//               <span className="h-[2px] w-8 shrink-0 bg-[#F97316] sm:w-10" />
//               <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[3px]">
//                 Contact Virsaa Properties
//               </span>
//             </div>

//             <div className="mt-7 grid grid-cols-1 items-end gap-8 sm:mt-10 lg:grid-cols-2 lg:gap-10">
//               <div className="min-w-0">
//                 <h1 className="font-serif text-4xl font-medium leading-[1.12] sm:text-5xl md:text-7xl">
//                   Let&apos;s Make
//                   <br />
//                   Your Next Move
//                   <br />
//                   <span className="italic text-[#F97316]">Meaningful.</span>
//                 </h1>
//               </div>

//               <div className="min-w-0 max-w-lg lg:justify-self-end">
//                 <p className="text-sm leading-7 text-stone-100 sm:text-base sm:leading-8">
//                   Finding the right property is more than a decision. It&apos;s
//                   the beginning of a new chapter. Let&apos;s talk about what
//                   you&apos;re looking for and make it happen together.
//                 </p>

//                 <a
//                   href="#contact-form"
//                   className="mt-6 inline-flex items-center gap-3 border-b border-[#F97316] pb-2.5 text-xs font-semibold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-8 sm:gap-4 sm:pb-3 sm:text-sm"
//                 >
//                   <span>Start a Conversation</span>
//                   <ArrowUpRight size={19} className="shrink-0 text-[#F97316]" />
//                 </a>
//               </div>
//             </div>

//             <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 min-[420px]:grid-cols-2 sm:mt-16 sm:gap-6 sm:pt-8 md:grid-cols-4">
//               {[
//                 ["01", "Personalised Guidance"],
//                 ["02", "Property Consultation"],
//                 ["03", "Trusted Assistance"],
//                 ["04", "End-to-End Support"],
//               ].map(([number, label]) => (
//                 <div key={number} className="flex min-w-0 items-center gap-3">
//                   <span className="shrink-0 font-serif text-sm text-[#F97316]">
//                     {number}
//                   </span>
//                   <span className="text-xs text-stone-100 md:text-sm">
//                     {label}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= CONTACT + FORM ================= */}
//         <section
//           id="contact-form"
//           className="scroll-mt-24 bg-[#FFF7ED] px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24"
//         >
//           <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
//             {/* LEFT INFORMATION */}
//             <div className="flex min-w-0 flex-col">
//               <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
//                 Get In Touch
//               </p>

//               <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] sm:mt-4 sm:text-4xl md:text-5xl">
//                 We&apos;re Just
//                 <br />A Message
//                 <br />
//                 <span className="italic text-[#EA580C]">Away.</span>
//               </h2>

//               <p className="mt-4 max-w-md text-sm leading-7 text-stone-600 sm:mt-5">
//                 Have a property in mind? Need expert guidance? Reach out to us
//                 and our team will be happy to assist you.
//               </p>

//               {/* SIMPLE ICON + TEXT */}
//               <div className="mt-7 space-y-5 text-stone-600 sm:mt-9 sm:space-y-6">
//                 <div className="flex items-start gap-3.5 sm:gap-4">
//                   <Clock3
//                     className="mt-0.5 shrink-0 text-[#EA580C]"
//                     size={21}
//                   />
//                   <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
//                     Monday - Saturday,
//                     <br />
//                     10:00 AM - 6:00 PM
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-3.5 sm:gap-4">
//                   <Phone className="shrink-0 text-[#EA580C]" size={21} />
//                   <p className="text-sm sm:text-[15px]">+91 9876543210</p>
//                 </div>

//                 <div className="flex items-center gap-3.5 sm:gap-4">
//                   <Mail className="shrink-0 text-[#EA580C]" size={21} />
//                   <p className="break-all text-sm sm:break-normal sm:text-[15px]">
//                     info@virsaaproperties.com
//                   </p>
//                 </div>

//                 <div className="flex items-start gap-3.5 sm:gap-4">
//                   <MapPin
//                     className="mt-0.5 shrink-0 text-[#EA580C]"
//                     size={21}
//                   />
//                   <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
//                     Mohali, Punjab,
//                     <br />
//                     India
//                   </p>
//                 </div>
//               </div>

//               {/* SOCIAL CONNECT CARD */}
//               <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#1C1917] p-5 sm:mt-10 sm:p-6">
//                 <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-[20px] border-[#F97316]/15" />

//                 <p className="relative text-[10px] font-bold uppercase tracking-[2px] text-[#F97316]">
//                   Stay Connected
//                 </p>

//                 <h3 className="relative mt-2 font-serif text-xl text-white sm:text-2xl">
//                   Follow Our Journey.
//                 </h3>

//                 <p className="relative mt-2 max-w-sm text-xs leading-6 text-stone-300">
//                   Discover property inspiration, updates and opportunities from
//                   Virsaa Properties.
//                 </p>

//                 <div className="relative mt-4 flex gap-3 sm:mt-5">
//                   <a
//                     href="#instagram"
//                     aria-label="Instagram"
//                     className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
//                   >
//                     <FaInstagram size={17} />
//                   </a>

//                   <a
//                     href="#facebook"
//                     aria-label="Facebook"
//                     className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
//                   >
//                     <FaFacebookF size={16} />
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT FORM */}
//             <div className="min-w-0 rounded-2xl bg-white p-5 shadow-[0_15px_50px_rgba(28,25,23,0.06)] sm:rounded-3xl sm:p-8 md:p-10 lg:p-12">
//               <div className="flex items-start justify-between gap-4">
//                 <div className="min-w-0">
//                   <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
//                     Let&apos;s Talk
//                   </p>

//                   <h2 className="mt-2.5 font-serif text-2xl font-semibold text-[#1C1917] sm:mt-3 sm:text-3xl md:text-4xl">
//                     Send Us A Message
//                   </h2>

//                   <p className="mt-2 text-sm leading-6 text-stone-500 sm:mt-3">
//                     Tell us a little about what you&apos;re looking for.
//                   </p>
//                 </div>

//                 <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] sm:flex">
//                   <Send size={21} />
//                 </div>
//               </div>

//               <form onSubmit={handleSubmit} className="mt-7 space-y-6 sm:mt-9 sm:space-y-7">
//                 {/* NAME */}
//                 <div>
//                   <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                     Full Name *
//                   </label>

//                   <input
//                     type="text"
//                     placeholder="Enter your full name"
//                     required
//                     className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#EA580C]"
//                   />
//                 </div>

//                 {/* EMAIL + PHONE */}
//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
//                   <div className="min-w-0">
//                     <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                       Email Address *
//                     </label>

//                     <input
//                       type="email"
//                       placeholder="Enter your email"
//                       required
//                       className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
//                     />
//                   </div>

//                   <div className="min-w-0">
//                     <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                       Phone Number *
//                     </label>

//                     <input
//                       type="tel"
//                       placeholder="+91 XXXXX XXXXX"
//                       required
//                       className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
//                     />
//                   </div>
//                 </div>

//                 {/* ENQUIRY */}
//                 <div>
//                   <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                     What Are You Looking For? *
//                   </label>

//                   <select
//                     required
//                     defaultValue=""
//                     className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-600 outline-none focus:border-[#EA580C]"
//                   >
//                     <option value="" disabled>
//                       Select your requirement
//                     </option>
//                     <option value="buy">Buying a Property</option>
//                     <option value="sell">Selling a Property</option>
//                     <option value="rent">Renting a Property</option>
//                     <option value="investment">Property Investment</option>
//                     <option value="consultation">Property Consultation</option>
//                     <option value="other">Other</option>
//                   </select>
//                 </div>

//                 {/* BUDGET */}
//                 <div>
//                   <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                     Preferred Budget
//                   </label>

//                   <select
//                     defaultValue=""
//                     className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-600 outline-none focus:border-[#EA580C]"
//                   >
//                     <option value="" disabled>
//                       Select your budget
//                     </option>
//                     <option value="below-25">Below ₹25 Lakhs</option>
//                     <option value="25-50">₹25 – 50 Lakhs</option>
//                     <option value="50-1cr">₹50 Lakhs – 1 Crore</option>
//                     <option value="1-2cr">₹1 – 2 Crores</option>
//                     <option value="above-2cr">Above ₹2 Crores</option>
//                     <option value="undecided">Not Decided Yet</option>
//                   </select>
//                 </div>

//                 {/* MESSAGE */}
//                 <div>
//                   <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
//                     Tell Us More About Your Requirement *
//                   </label>

//                   <textarea
//                     rows="4"
//                     required
//                     placeholder="Write your message here..."
//                     className="w-full resize-none border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
//                   />
//                 </div>

//                 {/* SUBMIT */}
//                 <button
//                   type="submit"
//                   className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#EA580C] px-6 py-4 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:bg-[#1C1917] sm:px-7 sm:text-sm"
//                 >
//                   <span>SUBMIT ENQUIRY</span>
//                   <ArrowUpRight
//                     size={19}
//                     className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
//                   />
//                 </button>

//                 <div className="flex items-center justify-center gap-2 text-center text-xs text-stone-400">
//                   <CheckCircle2 size={14} className="shrink-0 text-[#EA580C]" />
//                   <span>Your information is kept private and confidential.</span>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </section>

//         {/* ================= LOCATION SECTION ================= */}
//         <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
//               <div className="min-w-0">
//                 <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
//                   Come Visit Us
//                 </p>

//                 <h2 className="mt-3 font-serif text-3xl font-semibold sm:mt-4 md:text-4xl">
//                   A Warm Welcome
//                   <br />
//                   <span className="italic text-[#EA580C]">Awaits You.</span>
//                 </h2>

//                 <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
//                   We would love to meet you in person. Visit our office and
//                   let&apos;s discuss your property goals over a conversation.
//                 </p>

//                 <div className="mt-6 flex items-start gap-3">
//                   <MapPin className="mt-1 shrink-0 text-[#EA580C]" size={21} />
//                   <p className="text-sm leading-6 text-stone-600">
//                     Mohali, Punjab, India
//                   </p>
//                 </div>

//                 <a
//                   href="https://www.google.com/maps/search/?api=1&query=Mohali,Punjab,India"
//                   target="_blank"
//                   rel="noreferrer"
//                   className="mt-6 inline-flex items-center gap-2 border-b border-[#EA580C] pb-2 text-xs font-semibold uppercase tracking-[1.4px] text-[#1C1917] transition hover:text-[#EA580C] sm:mt-7 sm:text-sm"
//                 >
//                   <span>GET DIRECTIONS</span>
//                   <MoveUpRight size={17} />
//                 </a>
//               </div>

//               <div className="relative h-[260px] w-full overflow-hidden rounded-2xl bg-[#FFF7ED] shadow-sm sm:h-[320px] md:h-[350px]">
//                 <iframe
//                   title="Office Location - Mohali, Punjab"
//                   src="https://www.google.com/maps?q=Mohali,Punjab,India&output=embed"
//                   width="100%"
//                   height="100%"
//                   style={{ border: 0 }}
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default Contact;




import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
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
  CheckCircle2,
  X,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  requirement: "",
  budget: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form ki saari details reset karne ke liye
    setFormData(initialFormState);

    // Toast notification show karne ke liye (4 sec baad auto hide)
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [hash]);

  return (
    <>
      <Navbar />

      {/* TOAST NOTIFICATION */}
      {showToast && (
        <div className="fixed right-5 top-24 z-50 flex items-center gap-3 rounded-xl border border-stone-200 bg-[#1C1917] px-5 py-3.5 text-white shadow-xl">
          <CheckCircle2 size={20} className="shrink-0 text-[#EA580C]" />
          <div className="text-sm">
            <p className="font-semibold">Enquiry Submitted!</p>
            <p className="text-xs text-stone-300">
              Thank you! Our team will contact you shortly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            className="ml-2 cursor-pointer text-stone-400 transition hover:text-white"
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <main className="w-full overflow-x-clip bg-[#FAF8F4] pt-20 text-[#1C1917] sm:pt-28">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-14 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
          <img
            src={HERO_IMG}
            alt="Luxury Virsaa Properties"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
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
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 shrink-0 bg-[#F97316] sm:w-10" />
              <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#FDBA74] sm:text-xs sm:tracking-[3px]">
                Contact Virsaa Properties
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 items-end gap-8 sm:mt-10 lg:grid-cols-2 lg:gap-10">
              <div className="min-w-0">
                <h1 className="font-serif text-4xl font-medium leading-[1.12] sm:text-5xl md:text-7xl">
                  Let&apos;s Make
                  <br />
                  Your Next Move
                  <br />
                  <span className="italic text-[#F97316]">Meaningful.</span>
                </h1>
              </div>

              <div className="min-w-0 max-w-lg lg:justify-self-end">
                <p className="text-sm leading-7 text-stone-100 sm:text-base sm:leading-8">
                  Finding the right property is more than a decision. It&apos;s
                  the beginning of a new chapter. Let&apos;s talk about what
                  you&apos;re looking for and make it happen together.
                </p>

                <a
                  href="#contact-form"
                  className="mt-6 inline-flex items-center gap-3 border-b border-[#F97316] pb-2.5 text-xs font-semibold uppercase tracking-[1.6px] text-white transition hover:text-[#FDBA74] sm:mt-8 sm:gap-4 sm:pb-3 sm:text-sm"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={19} className="shrink-0 text-[#F97316]" />
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 min-[420px]:grid-cols-2 sm:mt-16 sm:gap-6 sm:pt-8 md:grid-cols-4">
              {[
                ["01", "Personalised Guidance"],
                ["02", "Property Consultation"],
                ["03", "Trusted Assistance"],
                ["04", "End-to-End Support"],
              ].map(([number, label]) => (
                <div key={number} className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 font-serif text-sm text-[#F97316]">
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

        {/* ================= CONTACT + FORM ================= */}
        <section
          id="contact-form"
          className="scroll-mt-24 bg-[#FFF7ED] px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* LEFT INFORMATION */}
            <div className="flex min-w-0 flex-col">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                Get In Touch
              </p>

              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] sm:mt-4 sm:text-4xl md:text-5xl">
                We&apos;re Just
                <br />A Message
                <br />
                <span className="italic text-[#EA580C]">Away.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-stone-600 sm:mt-5">
                Have a property in mind? Need expert guidance? Reach out to us
                and our team will be happy to assist you.
              </p>

              {/* SIMPLE ICON + TEXT */}
              <div className="mt-7 space-y-5 text-stone-600 sm:mt-9 sm:space-y-6">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <Clock3
                    className="mt-0.5 shrink-0 text-[#EA580C]"
                    size={21}
                  />
                  <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
                    Monday - Saturday,
                    <br />
                    10:00 AM - 6:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-3.5 sm:gap-4">
                  <Phone className="shrink-0 text-[#EA580C]" size={21} />
                  <p className="text-sm sm:text-[15px]">+91 9876543210</p>
                </div>

                <div className="flex items-center gap-3.5 sm:gap-4">
                  <Mail className="shrink-0 text-[#EA580C]" size={21} />
                  <p className="break-all text-sm sm:break-normal sm:text-[15px]">
                    info@virsaaproperties.com
                  </p>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <MapPin
                    className="mt-0.5 shrink-0 text-[#EA580C]"
                    size={21}
                  />
                  <p className="text-sm leading-6 sm:text-[15px] sm:leading-[22px]">
                    Mohali, Punjab,
                    <br />
                    India
                  </p>
                </div>
              </div>

              {/* SOCIAL CONNECT CARD */}
              <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#1C1917] p-5 sm:mt-10 sm:p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-[20px] border-[#F97316]/15" />

                <p className="relative text-[10px] font-bold uppercase tracking-[2px] text-[#F97316]">
                  Stay Connected
                </p>

                <h3 className="relative mt-2 font-serif text-xl text-white sm:text-2xl">
                  Follow Our Journey.
                </h3>

                <p className="relative mt-2 max-w-sm text-xs leading-6 text-stone-300">
                  Discover property inspiration, updates and opportunities from
                  Virsaa Properties.
                </p>

                <div className="relative mt-4 flex gap-3 sm:mt-5">
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <FaInstagram size={17} />
                  </a>

                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <FaFacebookF size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-[0_15px_50px_rgba(28,25,23,0.06)] sm:rounded-3xl sm:p-8 md:p-10 lg:p-12">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                    Let&apos;s Talk
                  </p>

                  <h2 className="mt-2.5 font-serif text-2xl font-semibold text-[#1C1917] sm:mt-3 sm:text-3xl md:text-4xl">
                    Send Us A Message
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-stone-500 sm:mt-3">
                    Tell us a little about what you&apos;re looking for.
                  </p>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] sm:flex">
                  <Send size={21} />
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-6 sm:mt-9 sm:space-y-7"
              >
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#EA580C]"
                  />
                </div>

                {/* EMAIL + PHONE */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
                  <div className="min-w-0">
                    <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label className="mb-2 block text-sm font-semibold text-[#1C1917]">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your number"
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
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    required
                    className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-600 outline-none focus:border-[#EA580C]"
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
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full cursor-pointer border-b border-stone-200 bg-white py-3 text-sm text-stone-600 outline-none focus:border-[#EA580C]"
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
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    required
                    placeholder="Write your message here..."
                    className="w-full resize-none border-b border-stone-200 bg-transparent py-3 text-sm outline-none placeholder:text-stone-400 focus:border-[#EA580C]"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#EA580C] px-6 py-4 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:bg-[#1C1917] sm:px-7 sm:text-sm"
                >
                  <span>SUBMIT ENQUIRY</span>
                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                <div className="flex items-center justify-center gap-2 text-center text-xs text-stone-400">
                  <CheckCircle2 size={14} className="shrink-0 text-[#EA580C]" />
                  <span>Your information is kept private and confidential.</span>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* ================= LOCATION SECTION ================= */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#EA580C]">
                  Come Visit Us
                </p>

                <h2 className="mt-3 font-serif text-3xl font-semibold sm:mt-4 md:text-4xl">
                  A Warm Welcome
                  <br />
                  <span className="italic text-[#EA580C]">Awaits You.</span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
                  We would love to meet you in person. Visit our office and
                  let&apos;s discuss your property goals over a conversation.
                </p>

                <div className="mt-6 flex items-start gap-3">
                  <MapPin className="mt-1 shrink-0 text-[#EA580C]" size={21} />
                  <p className="text-sm leading-6 text-stone-600">
                    Mohali, Punjab, India
                  </p>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Mohali,Punjab,India"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-b border-[#EA580C] pb-2 text-xs font-semibold uppercase tracking-[1.4px] text-[#1C1917] transition hover:text-[#EA580C] sm:mt-7 sm:text-sm"
                >
                  <span>GET DIRECTIONS</span>
                  <MoveUpRight size={17} />
                </a>
              </div>

              <div className="relative h-[260px] w-full overflow-hidden rounded-2xl bg-[#FFF7ED] shadow-sm sm:h-[320px] md:h-[350px]">
                <iframe
                  title="Office Location - Mohali, Punjab"
                  src="https://www.google.com/maps?q=Mohali,Punjab,India&output=embed"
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

