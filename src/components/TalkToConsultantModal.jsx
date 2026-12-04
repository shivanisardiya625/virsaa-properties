import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  X,
  PhoneCall,
  MessageSquare,
  CheckCircle2,
  User,
  Phone,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function TalkToConsultantModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Residential Plot / Villa",
    location: "Mohali / Chandigarh",
  });

  // Esc key se popup close karne ke liye
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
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

  return (
    <>
      {/* ================= TRIGGER BUTTON ================= */}
      <button
        type="button"
        onClick={handleOpen}
        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] px-7 py-3.5 text-sm font-bold uppercase tracking-[1.2px] text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/45 active:scale-95"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
        <span className="relative z-10">TALK TO CONSULTANT</span>
        <ArrowRight
          size={18}
          className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
        />
      </button>

      {/* ================= UNIQUE POPUP MODAL ================= */}
      {isOpen && (
        <div
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-orange-200/70 bg-[#FAF8F4] text-[#1C1917] shadow-2xl"
          >
            {/* Top Decorative Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#C2410C]" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-sm transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Info Panel */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#1C1917] via-[#292524] to-[#7C2D12] p-6 text-white md:col-span-5 md:p-7">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#FDBA74]">
                    <Sparkles size={13} className="text-[#F97316]" />
                    <span>Virsaa Advisory</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold leading-snug">
                    Speak With a{" "}
                    <span className="italic text-[#F97316]">Property</span>{" "}
                    Advisor.
                  </h3>

                  <p className="mt-2.5 text-xs leading-6 text-stone-300 sm:text-sm">
                    Get honest guidance on pricing, verified locations, and
                    site visits without any pressure.
                  </p>
                </div>

                {/* Quick Direct Connect Pills */}
                <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  <a
                    href="tel:+910000000000"
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <PhoneCall size={15} className="text-[#FDBA74]" />
                    <span>Instant Phone Call</span>
                  </a>

                  <a
                    href="https://wa.me/910000000000"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white transition hover:border-[#F97316] hover:bg-[#EA580C]"
                  >
                    <MessageSquare size={15} className="text-[#FDBA74]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Form / Callback Panel */}
              <div className="p-6 md:col-span-7 md:p-7">
                {submitted ? (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C] ring-1 ring-orange-200">
                      <CheckCircle2 size={30} />
                    </div>
                    <h4 className="mt-4 text-xl font-semibold text-[#1C1917]">
                      Callback Request Received!
                    </h4>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-stone-600">
                      Thank you,{" "}
                      <span className="font-semibold text-[#1C1917]">
                        {formData.name || "there"}
                      </span>
                      . Our property consultant will reach out shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-6 rounded-full bg-[#EA580C] px-6 py-2.5 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:bg-[#F97316]"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[1.8px] text-[#EA580C]">
                        Request a Callback
                      </p>
                      <h4 className="mt-1 text-lg font-semibold text-[#1C1917]">
                        Tell us what you are looking for
                      </h4>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-stone-600">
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
                          className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-stone-600">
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
                          className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Property Type
                        </label>
                        <select
                          value={formData.interest}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              interest: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs font-medium text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                        >
                          <option>Residential Plot / Villa</option>
                          <option>Apartment / Builder Floor</option>
                          <option>Commercial Space</option>
                          <option>Sell / Lease Property</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-stone-600">
                          Preferred Area
                        </label>
                        <div className="relative">
                          <MapPin
                            size={14}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
                          />
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                location: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-8 pr-3 text-xs font-medium text-[#1C1917] outline-none transition focus:border-[#EA580C] focus:ring-2 focus:ring-orange-500/15"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-5 py-3 text-xs font-bold uppercase tracking-[1.5px] text-white shadow-md shadow-orange-600/25 transition hover:from-[#F97316] hover:to-[#EA580C] active:scale-[0.99]"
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
      )}
    </>
  );
}