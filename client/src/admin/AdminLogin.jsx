// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   ArrowUpRight,
//   ShieldCheck,
//   Sparkles,
//   AlertCircle,
//   Compass,
//   CheckCircle2,
//   MapPin,
// } from "lucide-react";

// const FULL_BG_IMAGE =
//   "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=88";

// const AdminLogin = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!email || !password) {
//       setError("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/auth/login`, {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ email, password }),
// });


//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Invalid email or password.");
//       }

//       if (rememberMe) {
//         localStorage.setItem("virsaa_admin_token", data.token);
//       } else {
//         sessionStorage.setItem("virsaa_admin_token", data.token);
//         localStorage.setItem("virsaa_admin_token", data.token);
//       }

//       navigate("/admin/dashboard");
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDemoFill = () => {
//     setEmail("admin@virsaaproperties.com");
//     setPassword("Admin@123");
//     setError("");
//   };

//   return (
//     <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1C1410] p-5 font-sans text-[#1C1917] selection:bg-[#EA580C] selection:text-white sm:p-8 lg:p-10">
//       {/* FULL BACKGROUND ARCHITECTURAL IMAGE */}
//       <img
//         src={FULL_BG_IMAGE}
//         alt="Virsaa Properties architectural residence background"
//         className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center"
//       />

//       {/* WARM DARK OVERLAY FOR HIGH CONTRAST & DEPTH */}
//       <div
//         className="pointer-events-none fixed inset-0"
//         style={{
//           background: `
//             radial-gradient(
//               ellipse 560px 280px at 16% 16%,
//               rgba(249, 115, 22, 0.28),
//               transparent 80%
//             ),
//             linear-gradient(
//               115deg,
//               rgba(20, 13, 9, 0.88) 0%,
//               rgba(20, 13, 9, 0.72) 52%,
//               rgba(20, 13, 9, 0.82) 100%
//             )
//           `,
//         }}
//       />

//       {/* MAIN CONTAINER OVER FULL BG */}
//       <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
//         {/* LEFT BRAND & EDITORIAL SHOWCASE */}
//         <div className="flex flex-col justify-between text-white lg:col-span-7">
//           <div className="flex items-center justify-between gap-4">
//             <Link to="/" className="flex items-center gap-3">
//               <div className="flex h-11 w-11 flex-col items-center justify-center rounded-2xl border border-orange-300/35 bg-gradient-to-br from-[#EA580C] to-[#F97316] shadow-lg shadow-orange-600/30">
//                 <svg viewBox="0 0 36 12" className="-mb-0.5 h-2 w-6" fill="none">
//                   <path
//                     d="M3 10 L18 2 L33 10"
//                     stroke="#ffffff"
//                     strokeWidth="2.5"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//                 <span className="font-serif text-xl font-bold leading-none text-white">
//                   V
//                 </span>
//               </div>

//               <div>
//                 <span className="block font-serif text-xl font-bold leading-none tracking-tight text-white">
//                   <span className="text-[#F97316]">V</span>irsaa Properties
//                 </span>
//                 <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[2.4px] text-[#FDBA74]/90">
//                   Build Better • Live Better
//                 </span>
//               </div>
//             </Link>

//             <Link
//               to="/"
//               className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-md transition hover:border-[#F97316] hover:text-[#FDBA74]"
//             >
//               <span>View Site</span>
//               <ArrowUpRight size={14} />
//             </Link>
//           </div>

//           <div className="my-8 max-w-xl lg:my-12">
//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDBA74] backdrop-blur-md">
//               <Compass size={14} className="text-[#F97316]" />
//               <span>Admin Control Studio</span>
//             </div>

//             <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
//               Every address{" "}
//               <span className="italic font-normal text-[#F97316]">
//                 tells a story.
//               </span>
//             </h1>

//             <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
//               Publish signature properties, curate corridor highlights, and track
//               incoming buyer enquiries with clarity and speed.
//             </p>

//             <div className="mt-7 flex flex-wrap gap-2.5">
//               <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
//                 <CheckCircle2 size={14} className="shrink-0 text-[#F97316]" />
//                 <span>Instant Listing Sync</span>
//               </div>
//               <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
//                 <CheckCircle2 size={14} className="shrink-0 text-[#F97316]" />
//                 <span>Real-Time Lead Tracking</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/75">
//             <div className="flex items-center gap-2 text-orange-200/95">
//               <MapPin size={14} className="shrink-0 text-[#F97316]" />
//               <span>Mohali • Aerocity • Sector 66 • IT City</span>
//             </div>
//             <span>© 2026 Virsaa Properties</span>
//           </div>
//         </div>

//         {/* RIGHT ELEVATED LOGIN CARD */}
//         <div className="w-full lg:col-span-5">
//           <div className="relative overflow-hidden rounded-3xl border border-orange-200/80 bg-white/95 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
//             <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-amber-500" />

//             {/* Top Badge Row */}
//             <div className="mb-7 flex items-center justify-between gap-2 pt-1">
//               <div className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-[#FFF7ED] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
//                 <ShieldCheck size={15} />
//                 <span>Admin Portal</span>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleDemoFill}
//                 className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-orange-200 bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
//               >
//                 <Sparkles size={13} />
//                 <span>Fill Demo</span>
//               </button>
//             </div>

//             {/* Heading */}
//             <div className="mb-6">
//               <h2 className="font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-[34px]">
//                 Welcome <span className="italic text-[#EA580C]">Back</span>
//               </h2>
//               <p className="mt-1.5 text-sm text-stone-600">
//                 Sign in with your administrator account to continue.
//               </p>
//             </div>

//             {/* Error Alert */}
//             {error && (
//               <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
//                 <AlertCircle size={16} className="shrink-0 text-red-500" />
//                 <span>{error}</span>
//               </div>
//             )}

//             {/* Login Form */}
//             <form onSubmit={handleLogin} className="space-y-5">
//               <div>
//                 <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1C1917]">
//                   Email Address
//                 </label>
//                 <div className="group flex items-center rounded-2xl border border-stone-200 bg-[#FAF8F4] px-3.5 transition-all focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#EA580C]/10">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white transition-colors group-focus-within:border-orange-200 group-focus-within:bg-[#FFF7ED]">
//                     <Mail
//                       size={15}
//                       className="text-stone-400 transition-colors group-focus-within:text-[#EA580C]"
//                     />
//                   </div>
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="admin@virsaaproperties.com"
//                     className="w-full bg-transparent px-3 py-3.5 text-sm font-medium text-[#1C1917] outline-none placeholder:text-stone-400"
//                     required
//                   />
//                 </div>
//               </div>

//               <div>
//                 <div className="mb-2 flex items-center justify-between">
//                   <label className="block text-xs font-bold uppercase tracking-wider text-[#1C1917]">
//                     Password
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setError("Update admin credentials inside server/.env")
//                     }
//                     className="cursor-pointer text-xs font-semibold text-[#EA580C] hover:underline"
//                   >
//                     Need help?
//                   </button>
//                 </div>

//                 <div className="group flex items-center rounded-2xl border border-stone-200 bg-[#FAF8F4] px-3.5 transition-all focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#EA580C]/10">
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white transition-colors group-focus-within:border-orange-200 group-focus-within:bg-[#FFF7ED]">
//                     <Lock
//                       size={15}
//                       className="text-stone-400 transition-colors group-focus-within:text-[#EA580C]"
//                     />
//                   </div>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••"
//                     className="w-full bg-transparent px-3 py-3.5 text-sm font-medium text-[#1C1917] outline-none placeholder:text-stone-400"
//                     required
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="cursor-pointer p-1 text-stone-400 transition hover:text-[#1C1917]"
//                     aria-label="Toggle password visibility"
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between pt-0.5">
//                 <label className="flex cursor-pointer select-none items-center gap-2 text-xs font-medium text-stone-600">
//                   <input
//                     type="checkbox"
//                     checked={rememberMe}
//                     onChange={(e) => setRememberMe(e.target.checked)}
//                     className="h-4 w-4 cursor-pointer rounded accent-[#EA580C]"
//                   />
//                   <span>Keep me signed in</span>
//                 </label>

//                 <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
//                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
//                   <span>JWT Protected</span>
//                 </span>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#F97316] py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C2410C] hover:to-[#EA580C] hover:shadow-xl active:translate-y-0 disabled:opacity-60"
//               >
//                 {loading ? (
//                   <>
//                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                     <span>Signing In...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Continue to Dashboard</span>
//                     <ArrowRight
//                       size={18}
//                       className="transition-transform group-hover:translate-x-1"
//                     />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Footer Security Note */}
//             <div className="mt-7 flex items-center justify-between border-t border-stone-100 pt-5 text-[11px] text-stone-500">
//               <span>Authorized Virsaa Personnel Only</span>
//               <span className="font-semibold text-[#1C1917]">v2.0</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;





import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Compass,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_URL || "https://virsaa-properties.onrender.com/api";

const FULL_BG_IMAGE =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=88";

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
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (rememberMe) {
        localStorage.setItem("virsaa_admin_token", data.token);
      } else {
        sessionStorage.setItem("virsaa_admin_token", data.token);
        localStorage.setItem("virsaa_admin_token", data.token);
      }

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
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1C1410] p-5 font-sans text-[#1C1917] selection:bg-[#EA580C] selection:text-white sm:p-8 lg:p-10">
      {/* FULL BACKGROUND ARCHITECTURAL IMAGE */}
      <img
        src={FULL_BG_IMAGE}
        alt="Virsaa Properties architectural residence background"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center"
      />

      {/* WARM DARK OVERLAY FOR HIGH CONTRAST & DEPTH */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 560px 280px at 16% 16%,
              rgba(249, 115, 22, 0.28),
              transparent 80%
            ),
            linear-gradient(
              115deg,
              rgba(20, 13, 9, 0.88) 0%,
              rgba(20, 13, 9, 0.72) 52%,
              rgba(20, 13, 9, 0.82) 100%
            )
          `,
        }}
      />

      {/* MAIN CONTAINER OVER FULL BG */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT BRAND & EDITORIAL SHOWCASE */}
        <div className="flex flex-col justify-between text-white lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 flex-col items-center justify-center rounded-2xl border border-orange-300/35 bg-gradient-to-br from-[#EA580C] to-[#F97316] shadow-lg shadow-orange-600/30">
                <svg viewBox="0 0 36 12" className="-mb-0.5 h-2 w-6" fill="none">
                  <path
                    d="M3 10 L18 2 L33 10"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-serif text-xl font-bold leading-none text-white">
                  V
                </span>
              </div>

              <div>
                <span className="block font-serif text-xl font-bold leading-none tracking-tight text-white">
                  <span className="text-[#F97316]">V</span>irsaa Properties
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[2.4px] text-[#FDBA74]/90">
                  Build Better • Live Better
                </span>
              </div>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-md transition hover:border-[#F97316] hover:text-[#FDBA74]"
            >
              <span>View Site</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="my-8 max-w-xl lg:my-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-300/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDBA74] backdrop-blur-md">
              <Compass size={14} className="text-[#F97316]" />
              <span>Admin Control Studio</span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
              Every address{" "}
              <span className="italic font-normal text-[#F97316]">
                tells a story.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
              Publish signature properties, curate corridor highlights, and track
              incoming buyer enquiries with clarity and speed.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
                <CheckCircle2 size={14} className="shrink-0 text-[#F97316]" />
                <span>Instant Listing Sync</span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
                <CheckCircle2 size={14} className="shrink-0 text-[#F97316]" />
                <span>Real-Time Lead Tracking</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/75">
            <div className="flex items-center gap-2 text-orange-200/95">
              <MapPin size={14} className="shrink-0 text-[#F97316]" />
              <span>Mohali • Aerocity • Sector 66 • IT City</span>
            </div>
            <span>© 2026 Virsaa Properties</span>
          </div>
        </div>

        {/* RIGHT ELEVATED LOGIN CARD */}
        <div className="w-full lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-orange-200/80 bg-white/95 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-amber-500" />

            {/* Top Badge Row */}
            <div className="mb-7 flex items-center justify-between gap-2 pt-1">
              <div className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-[#FFF7ED] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                <ShieldCheck size={15} />
                <span>Admin Portal</span>
              </div>

              <button
                type="button"
                onClick={handleDemoFill}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-orange-200 bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
              >
                <Sparkles size={13} />
                <span>Fill Demo</span>
              </button>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#1C1917] sm:text-[34px]">
                Welcome <span className="italic text-[#EA580C]">Back</span>
              </h2>
              <p className="mt-1.5 text-sm text-stone-600">
                Sign in with your administrator account to continue.
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                <AlertCircle size={16} className="shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                  Email Address
                </label>
                <div className="group flex items-center rounded-2xl border border-stone-200 bg-[#FAF8F4] px-3.5 transition-all focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#EA580C]/10">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white transition-colors group-focus-within:border-orange-200 group-focus-within:bg-[#FFF7ED]">
                    <Mail
                      size={15}
                      className="text-stone-400 transition-colors group-focus-within:text-[#EA580C]"
                    />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@virsaaproperties.com"
                    className="w-full bg-transparent px-3 py-3.5 text-sm font-medium text-[#1C1917] outline-none placeholder:text-stone-400"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setError("Update admin credentials inside server/.env")
                    }
                    className="cursor-pointer text-xs font-semibold text-[#EA580C] hover:underline"
                  >
                    Need help?
                  </button>
                </div>

                <div className="group flex items-center rounded-2xl border border-stone-200 bg-[#FAF8F4] px-3.5 transition-all focus-within:border-[#EA580C] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#EA580C]/10">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200/80 bg-white transition-colors group-focus-within:border-orange-200 group-focus-within:bg-[#FFF7ED]">
                    <Lock
                      size={15}
                      className="text-stone-400 transition-colors group-focus-within:text-[#EA580C]"
                    />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-transparent px-3 py-3.5 text-sm font-medium text-[#1C1917] outline-none placeholder:text-stone-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer p-1 text-stone-400 transition hover:text-[#1C1917]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="flex cursor-pointer select-none items-center gap-2 text-xs font-medium text-stone-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded accent-[#EA580C]"
                  />
                  <span>Keep me signed in</span>
                </label>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  <span>JWT Protected</span>
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#F97316] py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C2410C] hover:to-[#EA580C] hover:shadow-xl active:translate-y-0 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Continue to Dashboard</span>
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Footer Security Note */}
            <div className="mt-7 flex items-center justify-between border-t border-stone-100 pt-5 text-[11px] text-stone-500">
              <span>Authorized Virsaa Personnel Only</span>
              <span className="font-semibold text-[#1C1917]">v2.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
