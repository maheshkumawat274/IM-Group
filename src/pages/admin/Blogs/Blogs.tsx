import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Plus, RefreshCw, Search } from "lucide-react";
import { apiCall } from "../../../services/apiCall";
import type { Blog } from "../../../services/apiCall";
import BlogTable from "../../../components/admin/blogs/BlogTable";

export const BlogsPage: React.FC = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"Draft" | "Published" | "">("");
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 10;

 const fetchBlogs = async () => {
  setLoading(true);
  try {
    const result = await apiCall.blogs.getAdminBlogs({
      search: search || undefined,
      status: status || undefined,
      page,
      limit,
    });

    if (result.success && result.data) {
      let blogsArray: Blog[] = [];
      let paginationData = { total_pages: 1, total_items: 0 };

      // ✅ Check if data is a direct array or an object with 'blogs'
      if (Array.isArray(result.data)) {
        // Case 1: Direct array (like your live API returns)
        blogsArray = result.data;
      } else if (result.data.blogs && Array.isArray(result.data.blogs)) {
        // Case 2: Object with { blogs: [], pagination: {} } (expected format)
        blogsArray = result.data.blogs;
        paginationData = result.data.pagination || paginationData;
      }

      setBlogs(blogsArray);
      setTotalPages(paginationData.total_pages || 1);
      setTotalItems(paginationData.total_items || 0);
    } else {
      setBlogs([]);
      setTotalPages(1);
      setTotalItems(0);
    }
  } catch (err) {
    console.error('Failed to load blogs list:', err);
    setBlogs([]);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};

  useEffect(() => {
    fetchBlogs();
  }, [search, status, page]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchBlogs();
  };

  const handleEditBlog = (blog: Blog) => {
    navigate(`/admin/blogs/edit/${blog.id}`);
  };

  const handleDeleteBlog = async (id: number) => {
    if (
      !window.confirm(
        "Are you sure you want to permanently delete this corporate article? Any uploaded thumbnail file will also be deleted from the server."
      )
    ) {
      return;
    }

    try {
      const result = await apiCall.blogs.deleteBlog(id);
      if (result.success) {
        setBlogs((prev) => prev.filter((b) => b.id !== id));
      } else {
        alert(result.error || "Failed to delete blog post.");
      }
    } catch (err) {
      alert("Failed to delete blog post.");
    }
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-gold-50 border border-brand-gold-100 flex items-center justify-center shrink-0 text-brand-gold-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Blogs & Corporate Insights
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Draft, edit, upload graphics, and publish search-optimized industry articles.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex-grow sm:flex-grow-0 p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-xl transition-all cursor-pointer flex items-center justify-center"
            title="Refresh Blogs Feed"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-brand-gold-500" : ""}`} />
          </button>

          <Link
            to="/admin/blogs/create"
            className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-1.5 px-4.5 py-2.5 bg-[#0a2540] hover:bg-[#12365a] text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer shadow-lg shadow-brand-blue-900/10"
          >
            <Plus className="w-4 h-4" /> Create Insight
          </Link>
        </div>
      </div>

      {/* Filter and search parameters */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Filter articles by title or keyword..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-gray-50/20"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-auto justify-end">
          <span className="text-[10px] font-mono font-bold uppercase text-gray-400">
            Publish Status:
          </span>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as "Draft" | "Published" | "");
              setPage(1);
            }}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none font-mono cursor-pointer"
          >
            <option value="">All Articles</option>
            <option value="Published">Published only</option>
            <option value="Draft">Drafts only</option>
          </select>
        </div>
      </div>

      {/* Blog Table Listing */}
      <BlogTable
        blogs={blogs}
        loading={loading}
        onEdit={handleEditBlog}
        onDelete={handleDeleteBlog}
      />
    </div>
  );
};

export default BlogsPage;