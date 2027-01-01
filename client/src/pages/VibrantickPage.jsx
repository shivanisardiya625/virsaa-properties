import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const TARGET_TIME = Date.now() + (2 * 86400 + 23 * 3600 + 27 * 60 + 7) * 1000;

const OFFICES = [
  {
    id: "mohali",
    tab: "Mohali (HQ)",
    badge: "Headquarters",
    address:
      "Office No. 36, 2nd Floor, D-185, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307",
    hours: "Mon–Fri, 10:00 AM–6:30 PM",
  },
  {
    id: "jalandhar",
    tab: "Jalandhar",
    badge: "Regional Hub",
    address:
      "BP-46, Shop No. 2, Phase 8B, Sector 74, Mithapur Chowk area, Punjab 144003",
    hours: "Mon–Fri, 10:00 AM–6:30 PM",
  },
  {
    id: "noida",
    tab: "Noida & Global",
    badge: "NCR & International",
    address:
      "Sector 132, Urbtech Trade Centre (D 626), 201304 · Branches in New Jersey (USA), Poland & Australia",
    hours: "Mon–Fri, 10:00 AM–6:30 PM",
  },
];

function getRemainingTime() {
  const diff = Math.max(0, TARGET_TIME - Date.now());
  return [
    { value: String(Math.floor(diff / 86400000)).padStart(2, "0"), label: "DAYS" },
    { value: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"), label: "HRS" },
    { value: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"), label: "MIN" },
    { value: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"), label: "SEC" },
  ];
}

export default function VibrantickPage() {
  const [countdown, setCountdown] = useState(getRemainingTime);
  const [activeOfficeId, setActiveOfficeId] = useState("mohali");
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setCountdown(getRemainingTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const activeOffice =
    OFFICES.find((office) => office.id === activeOfficeId) || OFFICES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail("");
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060B14] text-white selection:bg-[#00A3E0] selection:text-white">
      {/* Subtle Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient Blue/Cyan Glows */}
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#0374AB]/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[#00A3E0]/20 blur-[150px]" />

      {/* Toast */}
      {toast && (
        <div className="fixed right-5 top-5 z-50 flex items-center gap-3 rounded-2xl border border-[#38BDF8]/40 bg-[#0A1128]/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00A3E0]" />
          <div className="text-sm">
            <p className="font-semibold text-white">Launch Alert Activated</p>
            <p className="text-xs text-slate-300">
              We&apos;ll notify you as soon as the platform goes live.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToast(false)}
            aria-label="Close"
            className="ml-1 cursor-pointer text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00A3E0] to-[#0374AB] text-sm font-black text-white shadow-lg shadow-[#00A3E0]/30">
            V
          </span>
          <div>
            <p className="text-sm font-extrabold tracking-[0.2em]">
              VIBRAN<span className="text-[#00A3E0]">TICK</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-slate-400">
              Infotech Solutions
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-white/5 px-4 py-2 text-xs font-semibold text-[#7DD3FC] transition hover:border-[#00A3E0] hover:bg-[#0374AB]/20 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Virsaa Properties
        </Link>
      </header>

      {/* Main Asymmetric Split */}
      <main className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-14 pt-4 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        {/* Left Editorial Column */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00A3E0]/35 bg-[#0374AB]/20 px-4 py-1.5 text-xs font-semibold text-[#7DD3FC]">
            <Sparkles className="h-3.5 w-3.5 text-[#00A3E0]" />
            Launching in 3 Days · Next-Gen Platform
          </div>

          <h1 className="mt-6 font-sans text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            Building the Future of{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#00A3E0] to-[#60A5FA] bg-clip-text text-transparent">
              Digital Innovation
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            We&apos;re upgrading our platform to deliver next-generation web
            development, cloud, DevSecOps, and digital solutions. Leave your
            email to be notified when we go live.
          </p>

          {/* Countdown Strip */}
          <div className="mt-8 grid max-w-xl grid-cols-4 gap-3">
            {countdown.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#38BDF8]/20 bg-[#0D1526]/90 p-4 text-center shadow-inner"
              >
                <p className="text-3xl font-bold text-white sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.22em] text-[#38BDF8]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Offices Switcher */}
          <div className="mt-9 rounded-3xl border border-white/10 bg-[#0B1220]/90 p-5 backdrop-blur-sm">
            <div className="flex flex-wrap gap-2">
              {OFFICES.map((office) => {
                const active = office.id === activeOfficeId;
                return (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setActiveOfficeId(office.id)}
                    className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#0374AB] to-[#00A3E0] text-white shadow-md shadow-[#00A3E0]/25"
                        : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {office.tab}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00A3E0]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                  {activeOffice.badge}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-200">
                  {activeOffice.address}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {activeOffice.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Notify Card */}
        <div className="rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-b from-[#0E172A] to-[#090F1D] p-6 shadow-[0_24px_80px_rgba(0,163,224,0.14)] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#00A3E0]">
            Early Access
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Get notified at launch.
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            One update when our new suite goes live—no spam.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-white/15 bg-[#060B14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#00A3E0]"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0374AB] to-[#00A3E0] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#00A3E0]/25 transition hover:brightness-110"
            >
              <span>Notify Me</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </form>

          <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-xs text-slate-300">
            <a
              href="mailto:sales@vibrantick.in"
              className="flex items-center gap-2.5 transition hover:text-[#00A3E0]"
            >
              <Mail className="h-4 w-4 text-[#00A3E0]" />
              sales@vibrantick.in
            </a>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#00A3E0]" />
                +91-9870443528
              </span>
              <span>086997 92040</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="h-3.5 w-3.5 text-[#00A3E0]" />
                +1 (862) 803-4148
              </span>
            </div>
          </div>

          <p className="mt-6 text-[11px] text-slate-500">
            © 2027 Vibrantick Infotech Solutions · Built for Virsaa Properties
          </p>
        </div>
      </main>
    </div>
  );
}
