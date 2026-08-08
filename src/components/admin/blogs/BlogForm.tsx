import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Save, Sparkles, Upload, Trash2, HelpCircle } from "lucide-react";
import BlogEditor from "./BlogEditor";
import { apiCall, getImageUrl } from "../../../services/apiCall";

interface BlogFormProps {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
  submitting: boolean;
  titleText: string;
}

export const BlogForm: React.FC<BlogFormProps> = ({
  initialData,
  onSubmit,
  submitting,
  titleText,
}) => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [content, setContent] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [status, setStatus] = useState("Draft");
  
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Populate data when editing
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setSlug(initialData.slug || "");
      setMetaTitle(initialData.meta_title || "");
      setMetaDescription(initialData.meta_description || "");
      setFocusKeyword(initialData.focus_keyword || "");
      setShortDescription(initialData.short_description || "");
      setContent(initialData.content || "");
      // ✅ Store only the filename (not full URL)
      const image = initialData.featured_image || "";
      setFeaturedImage(image);
      setStatus(initialData.status || "Draft");
    }
  }, [initialData]);

  // Handle auto-slug formatting
  const handleGenerateSlug = () => {
    if (!title) return;
    const formatted = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
    setSlug(formatted);
    
    if (!metaTitle) {
      setMetaTitle(`${title} | IM Integrated MultiWorks`);
    }
  };

const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    setErrorMsg("Featured image exceeds 5 MB file size limit.");
    return;
  }

  setUploadingImage(true);
  setErrorMsg("");

  try {
    // ✅ uploadImage now returns the full URL
    const imageUrl = await apiCall.blogs.uploadImage(file);
    setFeaturedImage(imageUrl); // store full URL
  } catch (err: any) {
    setErrorMsg(err.message || "Failed to upload thumbnail image");
  } finally {
    setUploadingImage(false);
    e.target.value = ""; // clear the input
  }
};

  const handleRemoveImage = () => {
    setFeaturedImage("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("Article title is required.");
      return;
    }
    if (!shortDescription.trim()) {
      setErrorMsg("Short description is required for index layouts.");
      return;
    }

    const payload = {
      id: initialData?.id,
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
      meta_title: metaTitle || title,
      meta_description: metaDescription || shortDescription,
      focus_keyword: focusKeyword,
      short_description: shortDescription,
      content: content || "",
      featured_image: featuredImage,
      status,
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6 select-none animate-fadeIn">
      {/* Form Header Control Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/blogs"
            className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-gray-900">{titleText}</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Draft or publish search-optimized corporate insights articles.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Status Select Toggle */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-2.5 py-2 bg-white shrink-0">
            <span className="text-[10px] font-mono text-gray-400 uppercase font-semibold">
              Status:
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="text-xs font-semibold focus:outline-none bg-transparent text-gray-800 cursor-pointer"
            >
              <option value="Draft">Draft (Hidden)</option>
              <option value="Published">Published (Public)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting || uploadingImage}
            className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-1.5 px-4.5 py-2 bg-brand-gold-500 hover:bg-brand-gold-600 disabled:opacity-55 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" /> {submitting ? "Saving..." : "Save Article"}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-medium">
          {errorMsg}
        </div>
      )}

      {/* Main Workspace (Grid layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Title, Short Desc, Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Title Card */}
          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-xs space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Article Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter rich, compelling article title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs md:text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 focus:border-brand-blue-500 bg-white text-gray-900 font-semibold"
              />
            </div>

            {/* Slug Editor Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end pt-1">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                  SEO Slug (Permanent URL Link)
                </label>
                <div className="flex rounded-xl border border-gray-200 overflow-hidden bg-gray-50 text-xs">
                  <span className="px-3 py-2 bg-gray-100 border-r border-gray-200 text-gray-400 shrink-0 flex items-center select-none font-mono">
                    /blog/
                  </span>
                  <input
                    type="text"
                    placeholder="custom-slug-link"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                    className="w-full px-3 py-2 focus:outline-none bg-transparent text-gray-700 font-mono"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerateSlug}
                className="w-full py-2 border border-brand-blue-100 bg-brand-blue-50/50 hover:bg-brand-blue-50 text-brand-blue-900 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" /> Suggest Link
              </button>
            </div>
          </div>

          {/* Editor Card */}
          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-xs space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Short Abstract Description <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="A high-fidelity intro summary shown on search results card layouts (max 200 chars)..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 focus:border-brand-blue-500 bg-white text-xs leading-relaxed"
                maxLength={250}
              />
              <span className="text-[10px] text-gray-400 font-mono flex justify-end">
                {shortDescription.length}/250 characters
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                Article Body Content <span className="text-gray-400 text-[9px] font-normal">(Optional)</span>
              </label>
              <BlogEditor value={content} onChange={setContent} />
            </div>
          </div>
        </div>

        {/* Right Column: Featured Image & SEO Tools */}
        <div className="space-y-5">
          {/* Featured Image Thumbnail Card */}
          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-xs space-y-3.5">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block">
              Featured Thumbnail Image
            </label>

            {featuredImage ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-100 group">
                <img
                  src={featuredImage}
                  alt="Thumbnail Preview"
                  className="w-full h-36 object-cover"
                />
                {/* ✅ Overlay with both "Change" and "Delete" buttons */}
                <div className="absolute inset-0 bg-gray-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity">
                  {/* ✅ Change Image – triggers hidden file input */}
                  <label
                    htmlFor="image-upload"
                    className="px-3 py-1.5 bg-brand-blue-600 hover:bg-brand-blue-700 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
                  >
                    Change
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer"
                    title="Remove Image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center bg-gray-50/50 hover:bg-gray-50 transition-colors relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={uploadingImage}
                />
                <Upload className="w-7 h-7 text-gray-300 mx-auto mb-2" />
                <span className="text-xs font-medium text-gray-600 block">
                  {uploadingImage ? "Uploading..." : "Click or Drag to Upload"}
                </span>
                <span className="text-[10px] text-gray-400 mt-1 block">
                  JPG, PNG, WEBP up to 5 MB
                </span>
              </div>
            )}

            {/* ✅ Hidden file input – used by both the drop zone and the Change button */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
              className="hidden"
              id="image-upload"
              disabled={uploadingImage}
            />

            {/* Direct Image URL input backup */}
            <div className="space-y-1 pt-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                Or enter absolute Image URL path
              </label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                className="w-full px-3 py-2 text-[11px] rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-white"
              />
            </div>
          </div>

          {/* Enterprise SEO Optimization Card */}
          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-50 pb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold-500" /> SEO Metadata Optimizer
            </h4>

            {/* Focus keyword */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wide flex items-center gap-1">
                Focus Target Keyword
                <HelpCircle className="w-3 h-3 text-gray-300" title="The primary topic/search term for search optimization" />
              </label>
              <input
                type="text"
                placeholder="e.g. Facility Management"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-white text-gray-800"
              />
            </div>

            {/* Meta Title */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">
                SEO Meta Title
              </label>
              <input
                type="text"
                placeholder="Meta title used on Google results listing..."
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-white text-gray-800"
              />
              <span className="text-[9px] text-gray-400 font-mono block text-right">
                {metaTitle.length}/60 recommended
              </span>
            </div>

            {/* Meta Description */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">
                SEO Meta Description
              </label>
              <textarea
                rows={3}
                placeholder="Meta summary snippet shown on search results layouts..."
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-white text-gray-800 leading-relaxed"
                maxLength={160}
              />
              <span className="text-[9px] text-gray-400 font-mono flex justify-end">
                {metaDescription.length}/160 recommended
              </span>
            </div>
          </div>

        </div>

      </div>
    </form>
  );
};

export default BlogForm;