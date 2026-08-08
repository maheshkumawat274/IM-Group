import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { apiCall, getImageUrl } from "../../../services/apiCall";
import type { Blog } from "../../../services/apiCall";

export interface InsightArticle {
  id: string;
  title: string;
  summary: string;
  isTextLeft: boolean;
  bg: string;
  textColor: string;
  isGraphic?: boolean;
  graphicType?: "im-multiworks-core" | "im-multiworks-data";
  image?: string;
  category: string;
  date: string;
  author: string;
  content: string;
}

// Fallback graphic renderer (unchanged)
export const renderGraphic = (type: "im-multiworks-core" | "im-multiworks-data") => {
  // ... (same as before, keep the existing code)
  // I'll omit it here for brevity, but you must keep the full function
};

// Background / text color palette
const BG_COLORS = [
  "bg-[#f4f3f7]",
  "bg-white",
  "bg-[#f4f3f7]",
  "bg-white",
  "bg-[#f4f3f7]",
  "bg-white",
];

const TEXT_COLORS = [
  "text-[#1c0c3a]",
  "text-[#2b1c50]",
  "text-[#331b63]",
  "text-[#2b1c50]",
  "text-[#331b63]",
  "text-[#2b1c50]",
];

// Map Blog to InsightArticle (keeps original blog reference)
const mapBlogToArticle = (blog: Blog, index: number): InsightArticle & { blog: Blog } => ({
  id: String(blog.id),
  title: blog.title,
  summary: blog.short_description || blog.meta_description || "",
  isTextLeft: index % 2 === 0,
  bg: BG_COLORS[index % BG_COLORS.length],
  textColor: TEXT_COLORS[index % TEXT_COLORS.length],
  isGraphic: !blog.featured_image,
  graphicType: (index % 2 === 0) ? "im-multiworks-core" : "im-multiworks-data",
  image: blog.featured_image ? getImageUrl(blog.featured_image) : "",
  category: blog.meta_title || "Corporate Insight",
  date: new Date(blog.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }),
  author: blog.author || "IM Group Editorial",
  content: blog.content || "",
  blog: blog, // ✅ keep the original blog
});

interface InsightsGridProps {
  onBlogClick: (blog: Blog) => void; // ✅ now expects the full Blog
}

export default function InsightsGrid({ onBlogClick }: InsightsGridProps) {
  const [items, setItems] = useState<(InsightArticle & { blog: Blog })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const result = await apiCall.blogs.getPublicBlogs(1, 10);
        const mapped = result.blogs.map(mapBlogToArticle);
        setItems(mapped);
      } catch (err) {
        console.error("Failed to fetch blogs for insights grid:", err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="w-full flex flex-col p-0 m-0">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col md:flex-row w-full items-stretch border-b border-gray-100/40 last:border-b-0 min-h-[320px] sm:min-h-[380px] lg:min-h-[440px]">
            <div className="w-full md:w-1/2 bg-gray-200 animate-pulse" />
            <div className="w-full md:w-1/2 bg-gray-100 animate-pulse p-8 sm:p-12 lg:p-16 xl:p-20" />
          </div>
        ))}
      </div>
    );
  }

  if (!loading && items.length === 0) {
    return (
      <div className="w-full text-center py-20 text-gray-500">
        No insights available at the moment.
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col p-0 m-0">
      {items.map((article) => {
        const isTextLeft = article.isTextLeft;

        const textPanel = (
          <div
            key={`text-${article.id}`}
            onClick={() => onBlogClick(article.blog)} // ✅ pass the original blog
            className={`w-full md:w-1/2 ${article.bg} p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center text-left hover:brightness-98 transition-all duration-300 cursor-pointer min-h-[320px] sm:min-h-[380px] lg:min-h-[440px]`}
          >
            <div className="max-w-xl space-y-4">
              <div className="flex items-center gap-2 text-[9px] font-mono font-black uppercase tracking-[0.25em] text-brand-gold-600">
                <span>{article.category}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-brand-blue-950 font-sans leading-snug">
                {article.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-normal">
                {article.summary}
              </p>
              <div className="pt-4">
                <span className="inline-flex items-center text-[10px] uppercase font-mono font-black tracking-widest text-brand-gold-600 group hover:text-brand-gold-700 transition-colors">
                  Read Analysis
                  <ArrowUpRight className="ml-1.5 w-3.5 h-3.5 text-brand-gold-500 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        );

        const visualPanel = (
          <div
            key={`visual-${article.id}`}
            onClick={() => onBlogClick(article.blog)} // ✅ pass the original blog
            className="w-full md:w-1/2 min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] relative overflow-hidden cursor-pointer bg-[#ecebed]"
          >
            {article.isGraphic && article.graphicType ? (
              renderGraphic(article.graphicType)
            ) : (
              <>
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover absolute inset-0 hover:scale-102 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
              </>
            )}
          </div>
        );

        return (
          <div
            key={article.id}
            className={`flex flex-col ${isTextLeft ? "md:flex-row-reverse" : "md:flex-row"} w-full items-stretch p-0 m-0 gap-0 border-b border-gray-100/40 last:border-b-0`}
          >
            {visualPanel}
            {textPanel}
          </div>
        );
      })}
    </div>
  );
}