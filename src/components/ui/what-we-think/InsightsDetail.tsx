import React from "react";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";
import { apiCall, Blog, getImageUrl } from "../../../services/apiCall";

interface InsightsDetailProps {
  blog: Blog;                   // ✅ Now expects a real Blog object
  onBack: () => void;
}

export default function InsightsDetail({ blog, onBack }: InsightsDetailProps) {
  // Helper to format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Generate a safe HTML display for the content
const renderContent = () => {
  if (!blog.content) return <p className="text-gray-400 italic">No content available.</p>;
  return (
    <div 
      className="blog-content"
      dangerouslySetInnerHTML={{ __html: blog.content }} 
    />
  );
};

  // Estimate reading time (approx 200 words per minute)
  const getReadingTime = () => {
    const wordCount = blog.content?.split(/\s+/).length || 0;
    const minutes = Math.ceil(wordCount / 200);
    return `${minutes} Min Read`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-left">
      <button
        onClick={onBack}
        className="px-5 py-2.5 bg-brand-blue-950 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg flex items-center gap-2 hover:bg-brand-blue-900 transition-all cursor-pointer shadow-md"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Publications
      </button>

      <article className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xl">
        {/* Featured Image */}
        {blog.featured_image ? (
          <div className="h-64 sm:h-96 w-full relative">
            <img
              src={getImageUrl(blog.featured_image)}
              alt={blog.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ) : (
          <div className="h-64 sm:h-96 w-full bg-gray-100 flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        <div className="p-8 sm:p-12 space-y-6">
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-gray-400 border-b border-gray-100 pb-4">
            <span className="text-brand-gold-600 font-bold uppercase tracking-widest">
              {blog.meta_title || blog.title || "Corporate Insight"}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {formatDate(blog.created_at)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> IM Group Editorial
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {getReadingTime()}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-display font-black text-brand-blue-950 leading-tight">
            {blog.title}
          </h2>

          <p className="text-base sm:text-lg text-gray-500 leading-relaxed font-semibold italic">
            {blog.short_description || blog.meta_description || "Read our latest insight."}
          </p>

          {/* Main Content (HTML) */}
          <div className="text-sm text-gray-600 leading-relaxed font-normal space-y-5 pt-6 border-t border-gray-100">
            {renderContent()}
          </div>

          {/* Footer */}
          <div className="pt-8 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-mono">
            <span>Published by IM Group Communications</span>
            <button
              className="flex items-center gap-1.5 hover:text-brand-gold-600 font-bold cursor-pointer transition-colors"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: blog.title,
                    text: blog.short_description || "",
                    url: window.location.href,
                  });
                }
              }}
            >
              <Share2 className="w-4 h-4" /> Share Article
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}