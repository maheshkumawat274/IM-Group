// components/Admin/ApplicationsManager.tsx
import React, { useState, useEffect } from "react";
import { 
  Eye, 
  Loader2, 
  Search,
  FileText,
  Download,
  Mail,
  Phone,
  User,
  Calendar,
  Briefcase,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  AlertCircle,
  ExternalLink,
  X,
  Trash2
} from "lucide-react";
import { apiCall } from "@/src/services/apiCall";
import type { JobApplication, Career } from "@/src/services/apiCall";

export default function JobForm() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCareer, setFilterCareer] = useState<string>("all");
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const careersData = await apiCall.careers.getCareers();
      if (Array.isArray(careersData)) {
        setCareers(careersData);
      }

      const result = await apiCall.careers.getApplications({
        page: 1,
        limit: 100
      });
      
      if (result.success && result.data) {
        setApplications(result.data.applications || []);
      } else {
        setApplications([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setApplications([]);
      showToast('error', 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  const getCareerTitle = (careerId: number) => {
    const career = careers.find(c => c.id === careerId);
    return career ? career.job_title : 'Unknown Position';
  };

  const getDepartment = (careerId: number) => {
    const career = careers.find(c => c.id === careerId);
    return career ? career.department : 'N/A';
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      'Pending': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Reviewed': 'bg-blue-100 text-blue-700 border-blue-200',
      'Shortlisted': 'bg-emerald-100 text-emerald-700 border-emerald-200',
      'Rejected': 'bg-red-100 text-red-700 border-red-200'
    };
    const icons: Record<string, React.ReactNode> = {
      'Pending': <Clock className="w-3 h-3" />,
      'Reviewed': <Eye className="w-3 h-3" />,
      'Shortlisted': <CheckCircle className="w-3 h-3" />,
      'Rejected': <XCircle className="w-3 h-3" />
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles['Pending']}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  const handleStatusUpdate = async (id: number, status: string) => {
    try {
      const result = await apiCall.careers.updateApplicationStatus(id, status);
      if (result.success) {
        setApplications(prev => 
          prev.map(app => 
            app.id === id ? { ...app, status: status as JobApplication['status'] } : app
          )
        );
        if (selectedApp && selectedApp.id === id) {
          setSelectedApp({ ...selectedApp, status: status as JobApplication['status'] });
        }
        showToast('success', `Status updated to ${status}`);
      } else {
        showToast('error', 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      showToast('error', 'Failed to update status');
    }
  };

  // ✅ DELETE APPLICATION
  const handleDelete = async (id: number) => {
    try {
      const result = await apiCall.careers.deleteApplication(id);
      if (result.success) {
        setApplications(prev => prev.filter(app => app.id !== id));
        if (selectedApp && selectedApp.id === id) {
          setIsModalOpen(false);
          setSelectedApp(null);
        }
        showToast('success', 'Application deleted successfully');
      } else {
        showToast('error', result.error || 'Failed to delete application');
      }
    } catch (error) {
      console.error('Error deleting application:', error);
      showToast('error', 'Failed to delete application');
    } finally {
      setDeleteConfirm(null);
    }
  };

  // ✅ Bulk Delete
  const handleBulkDelete = async () => {
    const selectedIds = applications
      .filter(app => app.is_read === 1) // Only delete read applications
      .map(app => app.id);
    
    if (selectedIds.length === 0) {
      showToast('error', 'No applications to delete');
      return;
    }

    if (!confirm(`Delete ${selectedIds.length} applications? This action cannot be undone.`)) {
      return;
    }

    try {
      const result = await apiCall.careers.bulkDeleteApplications(selectedIds);
      if (result.success) {
        setApplications(prev => prev.filter(app => !selectedIds.includes(app.id)));
        showToast('success', `${selectedIds.length} applications deleted successfully`);
      } else {
        showToast('error', result.error || 'Failed to delete applications');
      }
    } catch (error) {
      console.error('Error bulk deleting:', error);
      showToast('error', 'Failed to delete applications');
    }
  };

 const getResumeUrl = (resumePath: string) => {
  return `http://localhost:8000/api/uploads/resumes/${resumePath}`;
};
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Filter applications
  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.phone && app.phone.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = filterStatus === "all" || app.status === filterStatus;
    const matchesCareer = filterCareer === "all" || app.career_id === parseInt(filterCareer);
    return matchesSearch && matchesStatus && matchesCareer;
  });

  // Stats
  const totalPending = applications.filter(a => a.status === 'Pending').length;
  const totalReviewed = applications.filter(a => a.status === 'Reviewed').length;
  const totalShortlisted = applications.filter(a => a.status === 'Shortlisted').length;
  const totalRejected = applications.filter(a => a.status === 'Rejected').length;
  const totalRead = applications.filter(a => a.is_read === 1).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-brand-blue-600" />
        <span className="ml-3 text-gray-500">Loading applications...</span>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center gap-3 ${
          toast.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600" />
          )}
          <span className={toast.type === 'success' ? 'text-green-800' : 'text-red-800'}>
            {toast.message}
          </span>
          <button onClick={() => setToast(null)} className="ml-2">
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-display font-bold text-brand-blue-800">Job Applications</h2>
          <p className="text-sm text-gray-500 mt-1">Review and manage candidate applications</p>
        </div>
        <div className="flex items-center gap-3">
          {applications.filter(a => a.is_read === 1).length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm font-semibold transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete Read
            </button>
          )}
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 bg-brand-blue-50 hover:bg-brand-blue-100 text-brand-blue-700 rounded-lg text-sm font-semibold transition-colors"
          >
            <Loader2 className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-2xl font-bold text-brand-blue-800">{applications.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{totalPending}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Shortlisted</p>
          <p className="text-2xl font-bold text-emerald-600">{totalShortlisted}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Reviewed</p>
          <p className="text-2xl font-bold text-blue-600">{totalReviewed}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Read</p>
          <p className="text-2xl font-bold text-purple-600">{totalRead}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
        >
          <option value="all">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Rejected">Rejected</option>
        </select>
        <select
          value={filterCareer}
          onChange={(e) => setFilterCareer(e.target.value)}
          className="px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
        >
          <option value="all">All Positions</option>
          {careers.map(career => (
            <option key={career.id} value={career.id}>
              {career.job_title}
            </option>
          ))}
        </select>
      </div>

      {/* Applications Table */}
      {filteredApps.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <FileText className="w-12 h-12 text-gray-300 mx-auto" />
          <p className="text-gray-500 mt-2">No applications found</p>
          <p className="text-sm text-gray-400">Applications will appear here when candidates apply</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-brand-charcoal-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-brand-charcoal-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Candidate</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Position</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Applied</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal-100">
                {filteredApps.map((app) => (
                  <tr key={app.id} className={`hover:bg-gray-50 transition-colors ${app.is_read === 1 ? 'bg-gray-50/50' : ''}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm ${
                          app.is_read === 1 ? 'bg-gray-400' : 'bg-brand-blue-600'
                        }`}>
                          {app.full_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{app.full_name}</p>
                          <p className="text-xs text-gray-500">#{app.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-gray-900">{getCareerTitle(app.career_id)}</p>
                      <p className="text-xs text-gray-500">{getDepartment(app.career_id)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <a href={`mailto:${app.email}`} className="text-xs text-brand-blue-600 hover:underline flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {app.email}
                        </a>
                        {app.phone && (
                          <a href={`tel:${app.phone}`} className="text-xs text-gray-600 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {app.phone}
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-gray-600">{formatDate(app.created_at)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => {
                            setSelectedApp(app);
                            setIsModalOpen(true);
                          }}
                          className="p-1.5 text-brand-blue-600 hover:bg-brand-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(app.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 text-red-600 mb-4">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold">Delete Application</h3>
            </div>
            <p className="text-sm text-gray-600">
              Are you sure you want to delete this application? This action cannot be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Details Modal */}
      {isModalOpen && selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-brand-blue-800">Application Details</h3>
                <p className="text-sm text-gray-500">ID: #{selectedApp.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setDeleteConfirm(selectedApp.id);
                    setIsModalOpen(false);
                    setSelectedApp(null);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedApp(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {/* Candidate Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name</label>
                  <p className="text-sm font-medium text-gray-900 mt-1">{selectedApp.full_name}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</label>
                  <a href={`mailto:${selectedApp.email}`} className="text-sm text-brand-blue-600 hover:underline block mt-1">
                    {selectedApp.email}
                  </a>
                </div>
                {selectedApp.phone && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</label>
                    <a href={`tel:${selectedApp.phone}`} className="text-sm text-gray-900 block mt-1">
                      {selectedApp.phone}
                    </a>
                  </div>
                )}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedApp.status)}</div>
                </div>
              </div>

              {/* Career Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Applied Position</label>
                <p className="text-sm font-medium text-gray-900 mt-1">{getCareerTitle(selectedApp.career_id)}</p>
                <p className="text-xs text-gray-500">Department: {getDepartment(selectedApp.career_id)}</p>
              </div>

              {/* Cover Letter */}
              {selectedApp.cover_letter && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Cover Letter</label>
                  <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{selectedApp.cover_letter}</p>
                </div>
              )}

              {/* Resume Download */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Resume</label>
                <a
                  href={getResumeUrl(selectedApp.resume_path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-1 px-4 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <p className="text-xs text-gray-400 mt-1">Filename: {selectedApp.resume_path}</p>
              </div>

              {/* Application Date */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Application Date</label>
                <p className="text-sm text-gray-900 mt-1">{formatDate(selectedApp.created_at)}</p>
              </div>

              {/* Status Update */}
              <div className="border-t border-brand-charcoal-100 pt-4">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Update Status</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Pending', 'Reviewed', 'Shortlisted', 'Rejected'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(selectedApp.id, status)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedApp.status === status
                          ? 'bg-brand-blue-900 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}