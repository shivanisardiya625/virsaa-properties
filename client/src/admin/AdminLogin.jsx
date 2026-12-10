import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Compass,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      localStorage.setItem("virsaa_admin_token", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = () => {
    setEmail("admin@virsaaproperties.com");
    setPassword("Admin@123");
    setError("");
  };

  return (
    <div className="min-h-screen w-full bg-[#fffaf5] text-[#17263B] flex flex-col lg:flex-row selection:bg-orange-500 selection:text-white">
      {/* =========================================================
          LEFT PANEL — ARCHITECTURAL POSTER WITH ORANGE ACCENT & MOHALI
         ========================================================= */}
      <div className="relative w-full lg:w-[48%] min-h-[450px] lg:min-h-screen bg-gradient-to-br from-[#17263B] via-[#1c2f4a] to-[#0d1624] text-white p-8 sm:p-12 xl:p-16 flex flex-col justify-between overflow-hidden">
        {/* Background Villa Photo */}
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85"
          alt="Virsaa Architecture Mohali"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity scale-105"
        />

        {/* Dual-Layer Sunset Orange Diagonal Architectural Ribbon */}
        <div className="hidden lg:block absolute -right-32 top-1/2 -translate-y-1/2 w-84 h-[135%] bg-orange-400/25 rotate-12 rounded-[90px] blur-sm pointer-events-none" />
        <div className="hidden lg:block absolute -right-28 top-1/2 -translate-y-1/2 w-80 h-[130%] bg-gradient-to-b from-orange-400 via-orange-500 to-amber-600 rotate-12 opacity-95 rounded-[80px] shadow-[0_0_80px_rgba(249,115,22,0.45)] pointer-events-none" />

        {/* Subtle Architectural Louver Stripes */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 2px, transparent 2px, transparent 36px)",
          }}
        />

        {/* Top Brand Header with Roof Crest */}
        <div className="relative z-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex flex-col items-center justify-center shadow-lg shadow-orange-500/35 border border-orange-300/30">
              <svg viewBox="0 0 36 12" className="w-6 h-2 -mb-0.5" fill="none">
                <path
                  d="M3 10 L18 2 L33 10"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-serif text-2xl font-bold text-white leading-none">
                V
              </span>
            </div>

            <div>
              <span className="font-serif text-2xl font-bold tracking-tight block leading-none">
                <span className="text-orange-400">V</span>irsaa Properties
              </span>
              <span className="text-[11px] tracking-[2.5px] uppercase text-orange-200/85 block mt-1">
                Build Better • Live Better
              </span>
            </div>
          </div>

          <a
            href="/"
            className="text-xs font-semibold text-white/90 hover:text-orange-300 bg-white/10 hover:bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 transition"
          >
            View Site ↗
          </a>
        </div>

        {/* Center Editorial Headline */}
        <div className="relative z-20 my-auto py-10 max-w-md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-orange-300 text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm">
            <Compass size={14} className="text-orange-400" />
            Admin Control Studio
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-serif font-bold leading-[1.08] tracking-tight">
            Every address{" "}
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-orange-400 to-amber-200">
              tells a story.
            </span>
          </h1>

          <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed mt-5">
            Publish signature properties, highlight top listings, and manage
            incoming buyer leads with clarity and speed.
          </p>

          {/* Capability Pills */}
          <div className="flex flex-wrap gap-3 mt-8">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-2xl text-xs font-medium text-white shadow-sm">
              <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
              Instant Listing Sync
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-2xl text-xs font-medium text-white shadow-sm">
              <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
              Real-Time Lead Tracking
            </div>
          </div>

          {/* Mohali Prime Locations Strip */}
          <div className="mt-7 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-orange-200/95">
            <MapPin size={14} className="text-orange-400 shrink-0" />
            <span>Mohali • Aerocity • Sector 66 • IT City</span>
          </div>
        </div>

        {/* Bottom Footer Note */}
        <div className="relative z-20 text-xs text-slate-300/80 flex items-center justify-between">
          <span>© 2026 Virsaa Properties</span>
          <span className="text-orange-300 font-semibold">Mohali Real Estate</span>
        </div>
      </div>

      {/* =========================================================
          RIGHT PANEL — WARM SUNSET BACKDROP + ELEVATED LOGIN CARD
         ========================================================= */}
      <div className="relative flex-1 min-h-screen flex items-center justify-center p-5 sm:p-10 bg-gradient-to-br from-[#fff3e4] via-[#fff9f2] to-[#fde6cf] overflow-hidden">
        {/* Subtle Architectural Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(249,115,22,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(249,115,22,0.11) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Rich Warm Sun-Glow Orbs */}
        <div className="absolute -top-20 right-10 w-96 h-96 bg-orange-300/35 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 left-12 w-96 h-96 bg-amber-300/40 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/45 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle Decorative Rings in Background */}
        <div className="hidden sm:block absolute -right-24 -top-24 w-72 h-72 rounded-full border-[28px] border-orange-400/10 pointer-events-none" />
        <div className="hidden sm:block absolute -left-20 -bottom-20 w-80 h-80 rounded-full border-[32px] border-orange-500/10 pointer-events-none" />

        {/* Login Card Container */}
        <div className="relative z-10 w-full max-w-[445px]">
          <div className="hidden sm:block absolute -inset-3 rounded-[36px] bg-gradient-to-br from-orange-400/20 via-amber-200/30 to-orange-500/15 blur-md -z-10" />

          <div className="relative bg-white/95 backdrop-blur-xl rounded-[28px] border border-orange-200/70 shadow-[0_28px_75px_rgba(23,38,59,0.12)] p-7 sm:p-10 overflow-hidden">
            {/* Top Gradient Crown Accent Line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500" />

            {/* Top Badge Row */}
            <div className="flex items-center justify-between mb-7 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={16} />
                Admin Portal
              </div>

              <button
                type="button"
                onClick={handleDemoFill}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17263B] bg-[#fff4eb] hover:bg-orange-500 hover:text-white border border-orange-200 px-3.5 py-1.5 rounded-full shadow-2xs transition-all duration-200 cursor-pointer"
              >
                <Sparkles size={13} />
                Fill Demo
              </button>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-3xl sm:text-[34px] font-serif font-bold text-[#17263B] leading-tight">
                Welcome <span className="text-orange-500">Back</span>
              </h2>
              <p className="text-gray-500 text-sm mt-1.5">
                Sign in with your administrator account to continue.
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs font-medium">
                <AlertCircle size={16} className="shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#17263B] mb-2">
                  Email Address
                </label>
                <div className="group flex items-center border-2 border-gray-100 rounded-2xl px-3.5 bg-[#faf9f7] focus-within:bg-white focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 transition-all">
                  <div className="w-8 h-8 rounded-xl bg-white group-focus-within:bg-orange-50 flex items-center justify-center border border-gray-100 group-focus-within:border-orange-200 transition-colors shrink-0">
                    <Mail
                      size={16}
                      className="text-gray-400 group-focus-within:text-orange-500 transition-colors"
                    />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@virsaaproperties.com"
                    className="w-full py-3.5 px-3 outline-none bg-transparent text-[#17263B] text-sm font-medium placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#17263B]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setError("Update admin credentials inside server/.env")
                    }
                    className="text-xs font-semibold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
                  >
                    Need help?
                  </button>
                </div>

                <div className="group flex items-center border-2 border-gray-100 rounded-2xl px-3.5 bg-[#faf9f7] focus-within:bg-white focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 transition-all">
                  <div className="w-8 h-8 rounded-xl bg-white group-focus-within:bg-orange-50 flex items-center justify-center border border-gray-100 group-focus-within:border-orange-200 transition-colors shrink-0">
                    <Lock
                      size={16}
                      className="text-gray-400 group-focus-within:text-orange-500 transition-colors"
                    />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full py-3.5 px-3 outline-none bg-transparent text-[#17263B] text-sm font-medium placeholder:text-gray-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-[#17263B] transition p-1 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-orange-500 w-4 h-4 rounded cursor-pointer"
                  />
                  Keep me signed in
                </label>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  JWT Protected
                </span>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={loading}
                className="group w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 hover:from-[#17263B] hover:to-[#0f1928] text-white font-semibold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(249,115,22,0.3)] hover:shadow-[0_14px_32px_rgba(23,38,59,0.25)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Continue to Dashboard
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Footer Security Note */}
            <div className="mt-7 pt-5 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
              <span>Authorized Virsaa Personnel Only</span>
              <span className="font-semibold text-gray-500">v2.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
