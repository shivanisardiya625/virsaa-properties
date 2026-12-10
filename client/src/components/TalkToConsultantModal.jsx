import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  X,
  PhoneCall,
  MessageSquare,
  CheckCircle2,
  User,
  Phone,
  MapPin,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
} from "lucide-react";

export default function TalkToConsultantModal({ showTriggerButton = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Residential Plot / Villa",
    location: "Mohali / Chandigarh",
  });

  useEffect(() => {
    const handleOpenEvent = () => {
      setSubmitted(false);
      setIsOpen(true);
    };
    window.addEventListener("open-consultant-modal", handleOpenEvent);
    return () =>
      window.removeEventListener("open-consultant-modal", handleOpenEvent);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleOpen = () => {
    setSubmitted(false);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const modalUI = isOpen ? (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[99999] flex h-dvh w-screen items-stretch justify-center bg-[#1C1917]/80 md:items-center md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full flex-col overflow-y-auto bg-[#FAF8F4] text-[#1C1917] md:h-auto md:max-h-[90dvh] md:max-w-3xl md:rounded-3xl md:border md:border-orange-200 md:shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="fixed right-4 top-4 z-[100000] flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1C1917] shadow-md transition hover:bg-[#EA580C] hover:text-white md:absolute"
        >
          <X size={18} />
        </button>

        <div className="flex flex-1 flex-col md:grid md:grid-cols-12">
          {/* Left Panel */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#231712] via-[#3A1D12] to-[#7C2D12] px-5 pt-16 pb-5 text-white md:col-span-5 md:p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FDBA74]">
                <Sparkles size={12} className="text-[#F97316]" />
                Virsaa Advisory
              </span>

              <h3 className="mt-3 text-xl font-semibold leading-snug md:text-2xl">
                Speak With a{" "}
                <span className="italic text-[#F97316]">Property</span> Advisor.
              </h3>

              <p className="mt-2 text-xs leading-5 text-stone-200 md:text-sm">
                Mohali &amp; Chandigarh properties ke liye clear guidance, site
                visit aur pricing details.
              </p>

              <div className="mt-4 space-y-2 text-xs text-stone-200">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={15} className="shrink-0 text-[#F97316]" />
                  <span>Transparent pricing &amp; verified options</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CalendarCheck
                    size={15}
                    className="shrink-0 text-[#F97316]"
                  />
                  <span>Easy guided site visits at your pace</span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 pt-2 md:mt-6 md:grid-cols-1">
              <a
                href="tel:+910000000000"
                className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#EA580C] md:justify-start md:px-4"
              >
                <PhoneCall size={15} className="shrink-0 text-[#FDBA74]" />
                <span>Call Now</span>
              </a>

              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#EA580C] md:justify-start md:px-4"
              >
                <MessageSquare size={15} className="shrink-0 text-[#FDBA74]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="flex flex-1 flex-col justify-center bg-[#FAF8F4] px-5 py-6 pb-10 md:col-span-7 md:p-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 size={36} className="text-[#EA580C]" />
                <h4 className="mt-3 text-lg font-semibold text-[#1C1917]">
                  Callback Request Received!
                </h4>
                <p className="mt-1.5 max-w-xs text-sm text-stone-600">
                  Thank you,{" "}
                  <span className="font-semibold">{formData.name}</span>. Hamari
                  team jald hi aapse contact karegi.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-5 rounded-full bg-[#EA580C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#EA580C]">
                    Free Consultation
                  </p>
                  <h4 className="mt-0.5 text-lg font-semibold text-[#1C1917]">
                    Request a Callback
                  </h4>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-700">
                    Your Name
                  </label>
                  <div className="relative">
                    <User
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Enter full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-700">
                    Property Type
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) =>
                      setFormData({ ...formData, interest: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C]"
                  >
                    <option>Residential Plot / Villa</option>
                    <option>Apartment / Builder Floor</option>
                    <option>Commercial Space</option>
                    <option>Sell / Lease Property</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-700">
                    Preferred Location
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:opacity-95"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      {showTriggerButton && (
        <button
          type="button"
          onClick={handleOpen}
          className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-5 py-3 text-xs font-bold uppercase tracking-[1.2px] text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/45 active:scale-95 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-sm"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
          <span className="relative z-10 whitespace-nowrap">
            TALK TO CONSULTANT
          </span>
          <ArrowRight
            size={17}
            className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </button>
      )}

      {typeof document !== "undefined" && createPortal(modalUI, document.body)}
    </>
  );
}