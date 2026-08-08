import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import InsightsHero from "../../components/ui/what-we-think/InsightsHero";
import InsightsGrid from "../../components/ui/what-we-think/InsightsGrid";
import InsightsDetail from "../../components/ui/what-we-think/InsightsDetail";
import apiCall, { Blog } from "@/src/services/apiCall";

export default function Insights() {
  const [searchParams, setSearchParams] = useSearchParams();
  const slug = searchParams.get("slug");

  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (slug) {
      setLoading(true);
      apiCall.blogs.getPublicBlogBySlug(slug)
        .then(blog => {
          if (blog) setSelectedBlog(blog);
          else setSearchParams({});
        })
        .catch(() => setSearchParams({}))
        .finally(() => setLoading(false));
    } else {
      setSelectedBlog(null);
    }
  }, [slug, setSearchParams]);

  const handleBlogClick = (blog: Blog) => {
    setSearchParams({ slug: blog.slug });
  };

  const handleBackToAll = () => {
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="bg-white font-sans min-h-screen w-full select-none">
      {selectedBlog ? (
        <InsightsDetail blog={selectedBlog} onBack={handleBackToAll} />
      ) : (
        <div className="w-full flex flex-col p-0 m-0">
          <InsightsHero />
          <InsightsGrid onBlogClick={handleBlogClick} />
        </div>
      )}
    </div>
  );
}