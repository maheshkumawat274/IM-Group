import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { apiCall, Blog } from "../../../services/apiCall";

interface InsightsSectionProps {
  setCurrentPage: (page: string) => void;
}

// Config for solid background blocks and overlay pairings
const BLOCKS_STYLES = [
  {
    bgColor: "bg-[#2b92ad]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM INTEGRATED MULTIWORKS | GLOBAL",
    overlayColor: "bg-[#2b92ad]/45",
    dotPattern: false,
  },
  {
    bgColor: "bg-[#00a293]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM LOGISTICS | COLD CHAIN",
    overlayColor: "bg-[#2A1E5C]/85",
    dotPattern: true,
  },
  {
    bgColor: "bg-[#1d325f]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM DESTINATIONS | TOURISM",
    overlayColor: "bg-[#1d325f]/45",
    dotPattern: false,
  },
  {
    bgColor: "bg-[#3f2b96]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM CSC | CORPORATE ADVISORY",
    overlayColor: "bg-[#3f2b96]/85",
    dotPattern: true,
  },
  {
    bgColor: "bg-[#1d1f23]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM INSPECTION | AUDIT SERVICES",
    overlayColor: "bg-[#1d1f23]/45",
    dotPattern: false,
  },
  {
    bgColor: "bg-[#0b3b44]",
    textColor: "text-white",
    descColor: "text-white/85",
    logoText: "IM FOODS | GLOBAL SOURCE",
    overlayColor: "bg-[#0b3b44]/85",
    dotPattern: true,
  },
];

// Helper to map a blog to the shape expected by the grid
const mapBlogToArticle = (blog: Blog, index: number) => ({
  id: blog.id,
  slug: blog.slug,                     // ✅ added slug for navigation
  title: blog.title,
  summary: blog.short_description || "",
  image: blog.featured_image || "",
  category: blog.meta_title || "Corporate Insight",
  date: new Date(blog.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
});

export default function InsightsSection({ setCurrentPage }: InsightsSectionProps) {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const result = await apiCall.blogs.getPublicBlogs(1, 4);
        setBlogs(result.blogs);
      } catch (err) {
        console.error("Failed to load blogs:", err);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleNavigate = () => {
    setCurrentPage("insights");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ New handler for card clicks – navigates to the blog detail page
  const handleCardClick = (slug: string) => {
    navigate(`/insights?slug=${slug}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Loading skeleton
  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-white border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-brand-charcoal-100 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-500 font-bold block">
                Corporate Intelligence
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-800 mt-2">
                Insights & Strategic Thinking
              </h2>
            </div>
            <button
              onClick={handleNavigate}
              className="mt-4 md:mt-0 px-5 py-2.5 bg-brand-blue-900 text-white font-semibold text-xs uppercase tracking-wider rounded flex items-center gap-2 hover:bg-brand-blue-800 transition-colors cursor-pointer group"
            >
              Access Press Newsroom <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-brand-gold-400" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden rounded-2xl border border-brand-charcoal-100 shadow-2xl">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-72 sm:h-80 md:h-[380px] lg:h-[400px] bg-gray-200 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (!loading && blogs.length === 0) {
    return (
      <section className="py-24 bg-white border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500">No insights available at the moment.</p>
        </div>
      </section>
    );
  }

  // Prepare articles (max 4)
  const articles = blogs.slice(0, 4).map(mapBlogToArticle);

  return (
    <section className="py-24 bg-white border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-brand-charcoal-100 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-500 font-bold block">
              Corporate Intelligence
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-800 mt-2">
              Insights & Strategic Thinking
            </h2>
          </div>
          <button
            onClick={handleNavigate}
            className="mt-4 md:mt-0 px-5 py-2.5 bg-brand-blue-900 text-white font-semibold text-xs uppercase tracking-wider rounded flex items-center gap-2 hover:bg-brand-blue-800 transition-colors cursor-pointer group"
          >
            Access Press Newsroom <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-brand-gold-400" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden rounded-2xl border border-brand-charcoal-100 shadow-2xl">
          {articles.map((article, idx) => {
            const style = BLOCKS_STYLES[idx] || BLOCKS_STYLES[0];
            return (
              <React.Fragment key={article.id}>
                {/* Image Block */}
                <div
                  onClick={() => handleCardClick(article.slug)} // ✅ navigates to detail
                  className="relative h-72 sm:h-80 md:h-[380px] lg:h-[400px] w-full overflow-hidden cursor-pointer group"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${article.image})` }}
                  />
                  <div className={`absolute inset-0 ${style.overlayColor} mix-blend-multiply transition-colors duration-300`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />

                  {style.dotPattern && (
                    <div
                      className="absolute inset-0 opacity-45 pointer-events-none"
                      style={{
                        backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.25) 1.5px, transparent 1.5px)",
                        backgroundSize: "16px 16px",
                      }}
                    />
                  )}

                  {style.dotPattern ? (
                    <div className="absolute inset-x-4 bottom-8 flex justify-center">
                      <div className="flex items-center justify-center gap-3 border border-white/20 px-4 py-2 bg-black/45 backdrop-blur-md rounded-md shadow-xl">
                        <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.25em] text-white uppercase">
                          {style.logoText.split("|")[0].trim()}
                        </span>
                        <div className="h-3.5 w-[1px] bg-white/30" />
                        <span className="text-[9px] sm:text-[10px] font-display text-brand-gold-300 font-bold tracking-widest uppercase">
                          {style.logoText.split("|")[1]?.trim() || "ENTERPRISE"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute top-6 left-6">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-brand-gold-300 text-[9px] font-mono tracking-widest uppercase font-bold rounded border border-white/10 shadow-md">
                        {article.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Text Block */}
                <div
                  onClick={() => handleCardClick(article.slug)} // ✅ navigates to detail
                  className={`relative h-auto py-8 px-6 sm:py-9 sm:px-8 md:h-[380px] lg:h-[400px] w-full ${style.bgColor} flex flex-col justify-between cursor-pointer group transition-all duration-300 overflow-hidden`}
                >
                  <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                      backgroundImage: "radial-gradient(white 1.5px, transparent 1.5px)",
                      backgroundSize: "12px 12px",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="space-y-3 relative z-10">
                    <span className="text-[10px] tracking-[0.2em] font-mono text-brand-gold-300 font-bold block uppercase">
                      {article.category} • {article.date}
                    </span>
                    <h3 className="font-display font-black uppercase text-base sm:text-lg md:text-xl lg:text-[17px] xl:text-xl text-white leading-tight tracking-tight group-hover:text-brand-gold-200 transition-colors duration-200 line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 font-light font-sans leading-relaxed line-clamp-3 sm:line-clamp-4 lg:line-clamp-2 xl:line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mt-4 group-hover:text-brand-gold-300 transition-colors relative z-10">
                    READ MORE <span className="text-[10px] translate-x-0 group-hover:translate-x-2 transition-transform duration-300">▶</span>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}