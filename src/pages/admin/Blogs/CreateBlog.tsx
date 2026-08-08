import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiCall } from "../../../services/apiCall";
import BlogForm from "../../../components/admin/blogs/BlogForm";

export const CreateBlogPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Holds ID if editing an article

  const [blogData, setBlogData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Load blog data if editing
  useEffect(() => {
    if (id) {
      const loadBlog = async () => {
        setLoading(true);
        try {
          // ✅ Use apiCall.blogs.getBlogById
          const blog = await apiCall.blogs.getBlogById(parseInt(id));
          if (blog) {
            setBlogData(blog);
          } else {
            alert("Blog article not found.");
            navigate("/admin/blogs");
          }
        } catch (err) {
          console.error("Failed to load blog details:", err);
          alert("Failed to load blog data.");
          navigate("/admin/blogs");
        } finally {
          setLoading(false);
        }
      };
      loadBlog();
    }
  }, [id, navigate]);

  const handleFormSubmit = async (payload: any) => {
    setSubmitting(true);
    try {
      // ✅ apiCall.blogs.saveBlog handles both create and update
      const result = await apiCall.blogs.saveBlog(payload);
      if (result.success) {
        navigate("/admin/blogs");
      } else {
        alert(result.error || "Failed to save blog.");
      }
    } catch (err: any) {
      alert(err.message || "An error occurred while saving the article.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fadeIn">
        <div className="animate-spin h-8 w-8 rounded-full border-b-2 border-brand-gold-500" />
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
          Loading Article Data...
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/50 min-h-screen">
      <BlogForm
        initialData={blogData}
        onSubmit={handleFormSubmit}
        submitting={submitting}
        titleText={id ? "Edit Corporate Insight" : "Author New Insight"}
      />
    </div>
  );
};

export default CreateBlogPage;