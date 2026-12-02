import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Calendar, Clock } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  "All Posts",
  "Neighbourhood Guides",
  "Lifestyle",
  "Property Guides",
  "Real Estate Insights",
];

const blogPosts = [
  {
    id: 1,
    category: "Property Guides",
    date: "Nov 14",
    readTime: "4 min read",
    title: "How to Sell Property When You Have a Mortgage or Tenant",
    excerpt:
      "You can sell property while you're still paying off a mortgage or while a tenant is occupying the unit. Here is the step-by-step legal and financial process...",
    content:
      "Selling a property with an active mortgage or existing lease requires clear coordination between buyer, seller, bank, and tenant. Start by requesting a liability letter from your lender, reviewing notice period clauses in the tenancy contract, and aligning handover dates so both parties close smoothly without penalties.",
    image:
      "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    category: "Property Guides",
    date: "Nov 11",
    readTime: "4 min read",
    title: "Off-Plan Payment Plans: From Booking to Handover",
    excerpt:
      "See how off-plan payment plans work, what 40/60 and 80/20 structures mean for your cash flow, and how milestone-linked installments protect buyers...",
    content:
      "Off-plan developments allow buyers to spread payments across construction milestones rather than paying everything upfront. In a 40/60 plan, 40% is paid during construction and 60% upon handover—helping investors manage liquidity while capturing early-stage capital appreciation.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    category: "Real Estate Insights",
    date: "Nov 2",
    readTime: "5 min read",
    title: "Real Estate Transactions Reach Record Highs in Q3 2026: What Comes Next?",
    excerpt:
      "Residential and commercial property transactions hit new quarterly milestones in Q3 2026. Discover rental yields, top-performing corridors, and buyer trends...",
    content:
      "Strong end-user demand, infrastructure upgrades, and sustained investor confidence drove record transaction volumes in Q3 2026. Mid-luxury apartments and gated villa communities led absorption rates, with rental yields remaining steady across prime transit-connected hubs.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    category: "Neighbourhood Guides",
    date: "Oct 26",
    readTime: "6 min read",
    title: "Top Emerging Residential Neighbourhoods for Families in 2026",
    excerpt:
      "Explore master-planned communities offering green parks, reputable schools, quick highway connectivity, and strong long-term resale value...",
    content:
      "Modern homebuyers prioritize walkability, green open spaces, and proximity to schools and healthcare. Master-planned suburban corridors are seeing faster price appreciation because they combine peaceful living with seamless arterial road access.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    category: "Lifestyle",
    date: "Oct 19",
    readTime: "3 min read",
    title: "Smart Home Upgrades That Instantly Boost Property Appeal",
    excerpt:
      "From automated climate control to keyless entry and energy-efficient lighting, discover simple upgrades tenants and buyers actively look for...",
    content:
      "Integrated smart thermostats, video doorbells, and automated blinds not only elevate everyday comfort but also lower utility bills—making your property stand out immediately during viewings and rental listings.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    category: "Real Estate Insights",
    date: "Oct 12",
    readTime: "5 min read",
    title: "Ready-to-Move vs. Under-Construction: Which Suits Your Goals?",
    excerpt:
      "Compare immediate rental income against lower entry prices and flexible payment schedules to decide which strategy matches your timeline...",
    content:
      "Ready properties generate immediate rental cash flow and eliminate construction wait times, whereas under-construction projects offer lower entry prices and customizable payment plans. Your ideal choice depends on whether you prioritize immediate yield or medium-term capital growth.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    category: "Neighbourhood Guides",
    date: "Oct 4",
    readTime: "4 min read",
    title: "Waterfront & Skyline Living: What Buyers Should Check Before Booking",
    excerpt:
      "High-rise views come with unique maintenance, service charge, and orientation factors. Use this checklist before finalizing your apartment...",
    content:
      "Before purchasing a high-floor or waterfront residence, evaluate sun orientation, balcony wind exposure, annual service charges per square foot, and elevator-to-unit ratios to ensure long-term comfort and net ROI.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    category: "Lifestyle",
    date: "Sep 27",
    readTime: "4 min read",
    title: "Designing a Calm, Clutter-Free Modern Home Interior",
    excerpt:
      "Warm neutral palettes, natural textures, and layered lighting can transform any apartment into a serene sanctuary...",
    content:
      "Minimalist architectural lines paired with warm wood tones, linen fabrics, and concealed storage create spacious, timeless interiors that appeal to both homeowners and premium tenants.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    category: "Property Guides",
    date: "Sep 18",
    readTime: "5 min read",
    title: "First-Time Homebuyer Checklist: Documents, Fees & Registration",
    excerpt:
      "Avoid last-minute surprises with a complete breakdown of down payments, registration charges, valuation fees, and handover inspections...",
    content:
      "Beyond the property price, buyers should budget 6% to 8% for registration fees, trustee charges, mortgage processing, and initial utility deposits. Conducting a professional snagging inspection prior to final handover ensures every finish meets developer standards.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85",
  },
];

const POSTS_PER_PAGE = 3;

function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts =
    selectedCategory === "All Posts"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const visiblePosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    document
      .getElementById("blogs")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Navbar />

     <section
  id="blogs"
  className="relative z-10 min-h-screen bg-white pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
>
        <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
          {/* CATEGORY FILTER BAR */}
          <div className="flex flex-nowrap items-center gap-x-8 overflow-x-auto border-b border-gray-200 pb-4 sm:flex-wrap sm:gap-x-7 sm:gap-y-3 sm:overflow-x-visible sm:pb-5">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative shrink-0 pb-1 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    isActive
                      ? "font-semibold text-[#D9A441]"
                      : "text-[#102D50]/75 hover:text-[#102D50]"
                  }`}
                >
                  {category}
                  {isActive && (
                    <span className="absolute -bottom-[17px] left-0 h-[2px] w-full bg-[#D9A441] sm:-bottom-[21px]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* ACTIVE CATEGORY HEADING */}
          <div className="mb-7 mt-8 flex flex-col gap-2 sm:mb-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#102D50] sm:text-3xl md:text-4xl">
                {selectedCategory}
              </h2>
              <div className="mt-2.5 h-1 w-14 rounded-full bg-[#D9A441]" />
            </div>

            <span className="text-xs font-medium text-gray-500">
              Showing {visiblePosts.length} of {filteredPosts.length} articles
            </span>
          </div>

          {/* BLOG CARDS GRID */}
          <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-gray-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-[#D9A441] hover:shadow-xl"
              >
                {/* CARD IMAGE */}
                <div className="relative h-48 w-full overflow-hidden bg-[#E8EDF4] sm:h-56 md:h-[225px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-[#102D50]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E6B95C] sm:text-[11px]">
                    {post.category}
                  </span>
                </div>

                {/* CARD BODY */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-lg font-bold leading-snug text-[#102D50] transition group-hover:text-[#D9A441] sm:mt-3 sm:text-xl">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-gray-600 sm:mt-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102D50] transition group-hover:text-[#D9A441]">
                      Read Article <span>→</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:mt-12 sm:gap-2">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#102D50] transition hover:bg-[#F4F6F9] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-sm font-semibold transition ${
                    isCurrent
                      ? "bg-[#102D50] text-[#D9A441]"
                      : "text-[#102D50]/75 hover:bg-[#F4F6F9] hover:text-[#102D50]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#102D50] transition hover:bg-[#F4F6F9] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ARTICLE READER MODAL */}
        {selectedPost && (
          <div
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#102D50]/70 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#102D50] text-white transition hover:bg-[#D9A441] hover:text-[#102D50] sm:right-4 sm:top-4"
              >
                <X size={18} />
              </button>

              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="h-48 w-full object-cover sm:h-64"
              />

              <div className="p-5 sm:p-8">
                <span className="inline-block bg-[#102D50] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D9A441] sm:text-xs">
                  {selectedPost.category}
                </span>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} className="text-[#D9A441]" />
                    {selectedPost.date}, 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} className="text-[#D9A441]" />
                    {selectedPost.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#102D50] sm:text-2xl md:text-3xl">
                  {selectedPost.title}
                </h3>

                <div className="mt-4 h-1 w-14 rounded-full bg-[#D9A441]" />

                <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                  {selectedPost.excerpt}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                  {selectedPost.content}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Blogs;