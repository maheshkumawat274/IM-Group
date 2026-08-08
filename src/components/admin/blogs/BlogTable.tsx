import React from "react";
import { Edit2, Trash2, Eye, FileText, AlertCircle } from "lucide-react";
import { getImageUrl } from "../../../services/apiCall";
import type { Blog } from "../../../services/apiCall";

interface BlogTableProps {
  blogs: Blog[];
  loading: boolean;
  onEdit: (blog: Blog) => void;
  onDelete: (id: number) => void;
}

export const BlogTable: React.FC<BlogTableProps> = ({ blogs, loading, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden select-none">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left border-collapse text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-mono uppercase font-semibold">
              <th className="px-5 py-4 w-20">Media</th>
              <th className="px-5 py-4">Article Title</th>
              <th className="px-5 py-4">SEO Details</th>
              <th className="px-5 py-4">Publish Status</th>
              <th className="px-5 py-4">Last Updated</th>
              <th className="px-5 py-4 text-center w-28">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-gray-700">
            {loading ? (
              [1, 2, 3].map((idx) => (
                <tr key={idx} className="animate-pulse">
                  <td className="p-4">
                    <div className="h-10 w-16 bg-gray-200 rounded-lg" />
                  </td>
                  <td className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </td>
                  <td className="p-4">
                    <div className="h-5 bg-gray-200 rounded-full w-16" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                  </td>
                </tr>
              ))
            ) : blogs.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <AlertCircle className="w-8 h-8 text-gray-300" />
                    <p className="text-xs font-mono uppercase tracking-widest font-semibold">
                      No blog entries recorded
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Click "Create Insight" above to author your first corporate blog post.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              blogs.map((blog) => (
                <tr key={blog.id} className="hover:bg-gray-50/40 transition-colors">
                  {/* Thumbnail Image */}
                  <td className="px-5 py-3">
                    {blog.featured_image ? (
                      <img
                        src={blog.featured_image}
                        alt={blog.title}
                        referrerPolicy="no-referrer"
                        className="h-10 w-16 object-cover rounded-lg border border-gray-100 shadow-xs"
                      />
                    ) : (
                      <div className="h-10 w-16 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
                        <FileText className="w-4 h-4 text-gray-400" />
                      </div>
                    )}
                  </td>

                  {/* Title & Slug */}
                  <td className="px-5 py-3">
                    <div className="flex flex-col max-w-xs md:max-w-md">
                      <span className="font-semibold text-gray-900 text-xs md:text-[13px] line-clamp-1 leading-tight">
                        {blog.title}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400 truncate mt-1">
                        /{blog.slug}
                      </span>
                    </div>
                  </td>

                  {/* SEO Details */}
                  <td className="px-5 py-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-gray-500 font-semibold uppercase">
                        Key: {blog.focus_keyword || "N/A"}
                      </span>
                      <span className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                        {blog.meta_title || "No Meta Title"}
                      </span>
                    </div>
                  </td>

                  {/* Publish Status Badge */}
                  <td className="px-5 py-3">
                    {blog.status === "Published" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-600 border border-gray-100 shrink-0">
                        Draft
                      </span>
                    )}
                  </td>

                  {/* Created/Updated Date */}
                  <td className="px-5 py-3 text-gray-500 font-mono text-[11px]">
                    {new Date(blog.updated_at || blog.created_at).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => onEdit(blog)}
                        className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-blue-900 rounded-lg transition-colors cursor-pointer"
                        title="Edit Article details"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(blog.id)}
                        className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlogTable;