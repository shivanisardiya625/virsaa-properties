import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useSiteData } from "../context/SiteDataContext";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  X,
  CheckCircle2,
} from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=85";

const BASE_CATEGORIES = [
  "All",
  "Buying Guides",
  "Plots & Villas",
  "Commercial",
  "Legal & RERA",
];

const FALLBACK_RICH_BLOGS = [
  {
    id: "buying-residential-plot-checklist",
    title: "Essential Checklist Before Buying A Residential Plot",
    category: "Plots & Villas",
    date: "Nov 18, 2026",
    readTime: "5 min read",
    author: "Virsaa Advisory Desk",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
    excerpt:
      "Key ground checks on road width, land use zoning, frontage, and clear title before you commit to a residential plot.",
    paragraphs: [
      "Buying a residential plot gives you freedom to design a home around your family's lifestyle, yet ground-level verification matters far more than brochure claims. Start by checking road access width, entry/exit turning radius, and whether the approach road is officially recorded.",
      "Next, verify permitted land use and local development approvals so there are no surprises when you plan construction later. Inspect drainage slope, nearby utility lines, and surrounding occupancy to judge how livable the pocket is today versus three to five years ahead.",
      "Finally, compare total all-in cost—including development charges, registry expenses, and maintenance terms—before signing an agreement. A calm, structured checklist protects both your budget and your peace of mind.",
    ],
    takeaways: [
      "Confirm approach road width, connectivity, and surrounding habitability",
      "Verify land-use approvals, layout permissions, and title chain clarity",
      "Calculate total all-in cost beyond base per-sq.-ft. rate",
    ],
  },
  {
    id: "rera-documentation-clarity-guide",
    title: "Understanding RERA & Property Paperwork Without Confusion",
    category: "Legal & RERA",
    date: "Nov 05, 2026",
    readTime: "6 min read",
    author: "Legal & Ops Team",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "A practical walkthrough of key registration details, approval stages, and payment milestones every buyer should review.",
    paragraphs: [
      "Real estate terminology can feel overwhelming for first-time buyers and investors alike. Breaking paperwork into clear stages—pre-booking checks, agreement terms, and possession/handover milestones—makes every step much easier to track.",
      "Always cross-check project registration details, approved layout plans, and promised amenities in writing rather than relying solely on verbal assurances.",
      "Working with an advisor who maintains a clean document checklist helps you ask the right questions early and avoid last-minute delays.",
    ],
    takeaways: [
      "Keep all promised specifications and milestones documented",
      "Review payment schedules against actual construction or development stages",
      "Keep a single organized folder of approvals, receipts, and agreements",
    ],
  },
  {
    id: "evaluating-commercial-spaces",
    title: "How To Evaluate A Commercial Space For Long-Term Value",
    category: "Commercial",
    date: "Oct 22, 2026",
    readTime: "5 min read",
    author: "Commercial Advisory",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Look beyond glossy facades: examine visibility, parking ease, tenant profile, and realistic rental demand.",
    paragraphs: [
      "A strong commercial property succeeds on practical usability. For retail spaces, visibility from main movement corridors, convenient customer parking, and frontage proportion play a major role in tenant attraction.",
      "For office or mixed-use spaces, evaluate lift capacity, common area upkeep, power backup, and nearby residential catchment that supports daily business activity.",
      "Instead of chasing unrealistic return promises, focus on sound location fundamentals and steady long-term demand.",
    ],
    takeaways: [
      "Assess frontage visibility, access convenience, and parking availability",
      "Review maintenance structure and common facility readiness",
      "Focus on sustainable location demand rather than short-term hype",
    ],
  },
  {
    id: "smart-site-visit-guide",
    title: "How To Get The Most Out Of Every Property Site Visit",
    category: "Buying Guides",
    date: "Oct 09, 2026",
    readTime: "4 min read",
    author: "Virsaa Advisory Desk",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Practical tips on timing your visit, observing the neighbourhood, and taking quick notes for side-by-side comparison.",
    paragraphs: [
      "Visiting too many properties in a single day often blurs details together. Limit your shortlist to three or four well-matched options and visit them at realistic hours when traffic and daily activity are visible.",
      "Pay attention to sunlight, ventilation, street noise, approach roads, and distance to schools, markets, and healthcare.",
      "Jot down two quick pros and one concern right after each visit so your final decision stays clear and objective.",
    ],
    takeaways: [
      "Shortlist focused options and inspect at realistic times of day",
      "Observe commute routes, street lighting, and daily conveniences",
      "Record immediate impressions after every walkthrough",
    ],
  },
  {
    id: "villa-vs-apartment-living",
    title: "Independent Villa Or Apartment: Choosing What Fits Your Family",
    category: "Plots & Villas",
    date: "Sep 26, 2026",
    readTime: "5 min read",
    author: "Residential Team",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Compare privacy, maintenance responsibility, security, and lifestyle fit to choose the right home format.",
    paragraphs: [
      "Choosing between an independent villa or floor and a community apartment depends heavily on how your family prefers to live and manage upkeep.",
      "Independent homes offer privacy, open outdoor space, and customization flexibility, while apartments often provide shared amenities, managed security, and simpler day-to-day upkeep.",
      "Match your choice with your current family stage, maintenance comfort, and long-term stay horizon.",
    ],
    takeaways: [
      "Weigh privacy and customization against shared amenities and upkeep",
      "Factor in monthly maintenance and long-term family needs",
      "Pick the format that aligns with your daily routine",
    ],
  },
];

const EXTRA_BLOG_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85",
];

export default function Blogs() {
  const { blogs: contextBlogs, pages } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePostId, setActivePostId] = useState(null);

  const blogPosts = useMemo(() => {
    const rawList = Array.isArray(contextBlogs) ? contextBlogs : [];

    const isOnlyInitialDefaults =
      rawList.length > 0 &&
      rawList.length <= 2 &&
      rawList.every((b) =>
        ["blog-1", "blog-2"].includes(String(b.id || b._id)),
      );

    const sourceItems =
      rawList.length === 0 || isOnlyInitialDefaults
        ? FALLBACK_RICH_BLOGS
        : rawList;

    return sourceItems.map((post, idx) => {
      const richMatch = FALLBACK_RICH_BLOGS.find(
        (f) =>
          f.title.toLowerCase() ===
          String(post.title || "")
            .trim()
            .toLowerCase(),
      );

      const category = (
        post.category ||
        richMatch?.category ||
        "Buying Guides"
      ).trim();

      const excerpt =
        post.excerpt ||
        post.summary ||
        richMatch?.excerpt ||
        "Practical insights and ground-level guidance to help you make confident property decisions.";

      const paragraphs =
        Array.isArray(post.paragraphs) && post.paragraphs.length > 0
          ? post.paragraphs
          : richMatch?.paragraphs || [
              excerpt,
              `When evaluating options under ${category}, always verify location access, neighborhood readiness, and all-in costs before finalizing your shortlist.`,
              "Speak with our advisory team to review practical comparisons and schedule a guided walkthrough.",
            ];

      const takeaways =
        Array.isArray(post.takeaways) && post.takeaways.length > 0
          ? post.takeaways
          : richMatch?.takeaways || [
              `Review key ${category.toLowerCase()} factors before shortlisting`,
              "Verify all costs, approvals, and site details in writing",
              "Compare options side by side with clear notes",
            ];

      return {
        id: post._id || post.id || `blog-${idx + 1}`,
        title: post.title || richMatch?.title || `Guide ${idx + 1}`,
        category,
        date: post.date || richMatch?.date || "Dec 14, 2026",
        readTime: post.readTime || richMatch?.readTime || "4 min read",
        author: post.author || richMatch?.author || "Virsaa Advisory Desk",
        featured: Boolean(post.featured) || idx === 0,
        image:
          post.image ||
          richMatch?.image ||
          EXTRA_BLOG_IMAGES[idx % EXTRA_BLOG_IMAGES.length],
        excerpt,
        paragraphs,
        takeaways,
      };
    });
  }, [contextBlogs]);

  const categories = useMemo(() => {
    const extraCats = blogPosts
      .map((p) => p.category)
      .filter((c) => c && !BASE_CATEGORIES.includes(c));
    return [...BASE_CATEGORIES, ...Array.from(new Set(extraCats))];
  }, [blogPosts]);

  const featuredPost = useMemo(() => {
    return blogPosts.find((post) => post.featured) || blogPosts[0] || null;
  }, [blogPosts]);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [blogPosts, selectedCategory, searchQuery]);

  const activePost = useMemo(() => {
    if (!activePostId) return null;
    return blogPosts.find((p) => String(p.id) === String(activePostId)) || null;
  }, [blogPosts, activePostId]);

  useEffect(() => {
    if (!activePostId) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActivePostId(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePostId]);

  const heroSubtitle =
    pages?.blogs?.subtitle ||
    "Clear, jargon-free notes on buying plots, evaluating commercial spaces, planning site visits, and understanding key paperwork.";

  return (
    <>
      <Navbar />

      <main className="mt-[68px] w-full overflow-x-clip bg-[#FAF8F4] font-sans text-[#1C1917] md:mt-[100px]">
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden bg-[#1C1917] px-4 py-12 text-white sm:px-6 sm:py-20 md:px-10 lg:py-28">
          <img
            src={pages?.blogs?.heroImage || HERO_IMG}
            alt="Virsaa Properties Insights & Blogs"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(28, 25, 23, 0.84) 0%, rgba(28, 25, 23, 0.58) 55%, rgba(234, 88, 12, 0.24) 100%)",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-[#F97316]/15 sm:h-80 sm:w-80 sm:border-[50px]" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#1C1917]/65 px-3 py-1 backdrop-blur-sm sm:gap-2 sm:px-3.5">
              <Sparkles size={13} className="shrink-0 text-[#F97316]" />
              <span className="truncate text-[11px] font-semibold uppercase tracking-[1.4px] text-[#FDBA74] sm:text-xs sm:tracking-[2px]">
                {pages?.blogs?.badge || "Insights & Guides"}
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-1 items-end gap-3.5 sm:mt-4 sm:gap-4 lg:grid-cols-12 lg:gap-5">
              <div className="min-w-0 lg:col-span-7">
                <h1 className="text-3xl font-semibold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Practical Real Estate{" "}
                  <span className="italic text-[#F97316]">Stories</span> &amp;
                  Guides.
                </h1>
              </div>

              <div className="w-full min-w-0 rounded-2xl border border-white/15 bg-[#1C1917]/70 p-4 backdrop-blur-md sm:p-5 lg:col-span-5">
                <p className="text-sm leading-6 text-stone-200 sm:text-base sm:leading-7">
                  {heroSubtitle}
                </p>

                {featuredPost && (
                  <button
                    type="button"
                    onClick={() => setActivePostId(featuredPost.id)}
                    className="mt-3.5 inline-flex cursor-pointer items-center gap-2 border-b-2 border-[#F97316] pb-1 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:text-[#FDBA74] sm:mt-4 sm:pb-1.5 sm:tracking-[1.6px]"
                  >
                    <span>Read Featured Guide</span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#F97316]"
                    />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED LEAD ARTICLE ================= */}
        {featuredPost && (
          <section className="border-b border-stone-200/80 bg-white px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 sm:mb-8">
                <span className="inline-block rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-[#EA580C] ring-1 ring-orange-200">
                  Featured Article
                </span>
                <span className="text-xs font-semibold uppercase tracking-[1.5px] text-stone-400">
                  Editor&apos;s Pick
                </span>
              </div>

              <article className="grid min-w-0 grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FAF8F4] shadow-[0_16px_42px_rgba(28,25,23,0.06)] sm:rounded-3xl lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-auto sm:min-h-[340px] lg:col-span-7 lg:min-h-[420px]">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#1C1917]/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[1.6px] text-[#FDBA74] backdrop-blur-xs sm:left-5 sm:top-5">
                    {featuredPost.category}
                  </span>
                </div>

                <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-500 sm:gap-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar
                          size={14}
                          className="shrink-0 text-[#EA580C]"
                        />
                        {featuredPost.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="shrink-0 text-[#EA580C]" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-3.5 text-sm leading-7 text-stone-600 sm:mt-4 sm:text-base">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-stone-200/80 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={() => setActivePostId(featuredPost.id)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-bold uppercase tracking-[1.5px] text-white transition hover:bg-[#C2410C] sm:w-auto"
                    >
                      <BookOpen size={15} />
                      <span>Read Full Guide</span>
                    </button>

                    <span className="text-center text-xs font-semibold text-stone-500 sm:text-right">
                      {featuredPost.author}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* ================= FILTER + ALL ARTICLES GRID ================= */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            {/* FILTER & SEARCH BAR */}
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-center">
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] transition sm:px-4 sm:text-xs sm:tracking-[1.4px] ${
                        isActive
                          ? "bg-[#EA580C] text-white shadow-xs"
                          : "border border-stone-300 bg-white text-stone-700 hover:border-[#EA580C] hover:text-[#EA580C]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72 lg:shrink-0">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search topics or guides..."
                  aria-label="Search blog articles"
                  className="w-full rounded-full border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#EA580C] focus:outline-none"
                />
              </div>
            </div>

            {/* ARTICLES GRID */}
            {filteredPosts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-8 text-center sm:mt-12 sm:p-10">
                <p className="text-base font-bold text-[#1C1917]">
                  No articles match your current filter.
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  Try clearing your search or switching to All categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:bg-[#EA580C]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:mt-12 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_12px_32px_rgba(28,25,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C] hover:shadow-[0_18px_40px_rgba(234,88,12,0.10)]"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden bg-[#FFF7ED] sm:h-52">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1C1917]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-[1.4px] text-[#FDBA74] backdrop-blur-xs sm:left-4 sm:top-4">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                          <span className="whitespace-nowrap">{post.date}</span>
                          <span className="whitespace-nowrap">
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-bold leading-snug text-[#1C1917] transition-colors group-hover:text-[#EA580C] sm:text-xl">
                          {post.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-7 text-stone-600">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        onClick={() => setActivePostId(post.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-[1.5px] text-[#EA580C] transition hover:text-[#1C1917]"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight size={15} />
                      </button>

                      <span className="truncate text-xs text-stone-400">
                        {post.author}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================= LAYERED BOTTOM CTA ================= */}
        <section className="relative z-10 bg-[#FAF8F4] px-4 pb-12 pt-2 sm:px-6 sm:pb-16 md:px-10 lg:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-[#1C1917] px-5 py-9 text-white shadow-[0_24px_60px_rgba(28,25,23,0.16)] sm:rounded-3xl sm:px-10 md:py-16 lg:px-14">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(234, 88, 12, 0.28) 0%, rgba(28, 25, 23, 0) 70%)",
                }}
              />

              <div className="relative z-10 flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
                <div className="min-w-0 max-w-2xl">
                  <span className="inline-flex max-w-full items-center rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[1.8px] text-[#FDBA74] sm:px-4 sm:text-xs sm:tracking-[2.5px]">
                    <span className="truncate">
                      Have A Specific Property Question?
                    </span>
                  </span>
                  <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-4xl">
                    Turn Reading Into A{" "}
                    <span className="italic text-[#F97316]">Confident</span>{" "}
                    Decision.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-stone-300 sm:text-base">
                    Connect with our advisory team for tailored guidance on
                    plots, homes, or commercial investments.
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] px-6 py-3.5 text-xs font-bold uppercase tracking-[1.6px] text-white shadow-lg transition hover:from-[#F97316] hover:to-[#EA580C] sm:w-auto sm:px-7 sm:py-4"
                >
                  <span>Speak With An Advisor</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ARTICLE READER MODAL ================= */}
        {activePost && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePost.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-3 backdrop-blur-xs sm:p-4"
            onClick={() => setActivePostId(null)}
          >
            <div
              className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 text-[#1C1917] shadow-2xl sm:rounded-3xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4 sm:gap-4">
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[1.5px] text-[#EA580C] ring-1 ring-orange-200">
                    {activePost.category}
                  </span>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-stone-500 sm:gap-3">
                    <span>{activePost.date}</span>
                    <span>•</span>
                    <span>{activePost.readTime}</span>
                    <span>•</span>
                    <span>{activePost.author}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePostId(null)}
                  aria-label="Close article"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-600 transition hover:border-[#EA580C] hover:bg-[#FFF7ED] hover:text-[#EA580C]"
                >
                  <X size={18} />
                </button>
              </div>

              <h2 className="mt-5 text-xl font-bold leading-snug text-[#1C1917] sm:text-3xl">
                {activePost.title}
              </h2>

              <img
                src={activePost.image}
                alt={activePost.title}
                className="mt-5 h-48 w-full rounded-2xl object-cover object-center sm:h-72"
              />

              <div className="mt-6 space-y-4 text-sm leading-7 text-stone-700 sm:text-base">
                {activePost.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {Array.isArray(activePost.takeaways) &&
                activePost.takeaways.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-orange-200/80 bg-[#FFF7ED] p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[1.6px] text-[#EA580C]">
                      Key Takeaways
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#1C1917]">
                      {activePost.takeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#EA580C]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              <div className="mt-7 flex flex-col gap-3 border-t border-stone-100 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <Link
                  to="/contact"
                  onClick={() => setActivePostId(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-bold uppercase tracking-[1.5px] text-white transition hover:bg-[#C2410C] sm:w-auto"
                >
                  <span>Book A Consultation</span>
                  <ArrowUpRight size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() => setActivePostId(null)}
                  className="cursor-pointer text-center text-xs font-bold uppercase tracking-[1.4px] text-stone-500 transition hover:text-[#1C1917] sm:text-left"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
