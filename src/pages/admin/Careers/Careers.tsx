import React, { useState, useEffect } from "react";
import { RefreshCw, Users, FileText, Eye, Download, X } from "lucide-react";
import { apiCall, getResumeUrl } from "../../../services/apiCall";
import type { JobApplication } from "../../../services/apiCall";

export const CareersPage: React.FC = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<"Pending" | "Reviewed" | "Shortlisted" | "Rejected" | "">("");

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // ─── Fetch Applications ───
  const fetchApplications = async () => {
    setLoading(true);
    try {
      const result = await apiCall.careers.getApplications({
        status: selectedStatus as any || undefined,
        limit: 100,
      });
      if (result.success && result.data) {
        setApplications(result.data.applications || []);
      } else {
        setApplications([]);
      }
    } catch (err) {
      console.error("Failed to load applications:", err);
      setApplications([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [selectedStatus]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchApplications();
  };

  const openResumePreview = (path: string) => {
    setPreviewUrl(getResumeUrl(path));
  };

  const closePreview = () => setPreviewUrl(null);

  const handleStatusChange = async (appId: number, newStatus: string) => {
    try {
      const result = await apiCall.careers.updateApplicationStatus(appId, newStatus);
      if (result.success) {
        setApplications((prev) =>
          prev.map((app) =>
            app.id === appId ? { ...app, status: newStatus as JobApplication['status'] } : app
          )
        );
      } else {
        alert(result.error || "Failed to update status.");
      }
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const statusOptions = ["Pending", "Reviewed", "Shortlisted", "Rejected"];

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Pending: "bg-yellow-100 text-yellow-800",
      Reviewed: "bg-blue-100 text-blue-800",
      Shortlisted: "bg-green-100 text-green-800",
      Rejected: "bg-red-100 text-red-800",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[status] || "bg-gray-100 text-gray-800"}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-gold-50 border border-brand-gold-100 flex items-center justify-center shrink-0 text-brand-gold-600">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Candidate Applications
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Review all submitted applications.
            </p>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-xl transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-brand-gold-500" : ""}`} />
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-wrap items-center gap-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold uppercase text-gray-400">Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as typeof selectedStatus)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none cursor-pointer"
          >
            <option value="">All</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <span className="text-xs text-gray-400 ml-auto">
          {applications.length} application{applications.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-gold-500"></div>
        </div>
      ) : applications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center text-gray-400">
          <FileText className="w-12 h-12 mx-auto text-gray-300 mb-3" />
          <p className="text-sm font-medium text-gray-500">No applications found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Candidate</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Job</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Email</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Phone</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Submitted</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-600">Resume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-gray-900">{app.full_name}</td>
                    <td className="px-4 py-3 text-gray-700">{app.job_title || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{app.email}</td>
                    <td className="px-4 py-3 text-gray-500">{app.phone || "—"}</td>
                    <td className="px-4 py-3">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <span className="ml-2">{getStatusBadge(app.status)}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(app.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openResumePreview(app.resume_path)}
                          className="p-1.5 text-brand-blue-600 hover:bg-brand-blue-50 rounded-lg"
                          title="Preview"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <a
                          href={getResumeUrl(app.resume_path)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Resume Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Resume Preview</h3>
              <button onClick={closePreview} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              <iframe
                src={previewUrl}
                className="w-full h-[70vh] border-0 rounded-lg"
                title="Resume"
              />
            </div>
            <div className="p-4 border-t border-gray-100 text-right">
              <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-blue-600 hover:underline">
                Open in new tab
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;