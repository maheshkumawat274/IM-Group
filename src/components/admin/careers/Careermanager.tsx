// components/Admin/CareerManager.tsx
import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Loader2, 
  Search,
  X,
  CheckCircle,
  AlertCircle,
  Info,
  Save,
  ArrowLeft
} from "lucide-react";
import { apiCall } from "@/src/services/apiCall";
import type { Career } from "@/src/services/apiCall";
import { Editor } from '@tinymce/tinymce-react';

export default function CareerManager() {
  // State for listings
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "Open" | "Closed">("all");
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  // State for form
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCareer, setEditingCareer] = useState<Career | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  // Form fields
  const [formData, setFormData] = useState<Partial<Career>>({
    job_title: "",
    department: "",
    location: "",
    employment_type: "Full Time",
    experience: "",
    salary: "",
    short_description: "",
    description: "",
    status: "Open"
  });

  const departments = [
    "Facility Management",
    "Integrated Security",
    "Aviation Services",
    "Port Services",
    "Marine & Logistics",
    "Corporate / Support"
  ];

  const employmentTypes = [
    "Full Time",
    "Part Time",
    "Contract",
    "Internship"
  ];

  useEffect(() => {
    fetchCareers();
  }, []);

 const fetchCareers = async () => {
  setLoading(true);
  try {
    const data = await apiCall.careers.getCareers();
    
    // 🔥 Debug - Kya aa raha hai?
    console.log('📦 Data from API:', data);
    console.log('📦 Is Array?', Array.isArray(data));
    console.log('📦 Length:', data?.length);
    console.log('📦 First item:', data?.[0]);
    
    // ✅ Set state
    if (Array.isArray(data) && data.length > 0) {
      setCareers(data);
      console.log('✅ State updated with', data.length, 'careers');
    } else {
      console.warn('⚠️ No data or empty array');
      setCareers([]);
    }
  } catch (error) {
    console.error('Error fetching careers:', error);
    showToast('error', 'Failed to load careers');
  } finally {
    setLoading(false);
  }
};

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  // Open form for create
  const handleCreate = () => {
    setEditingCareer(null);
    setFormData({
      job_title: "",
      department: "",
      location: "",
      employment_type: "Full Time",
      experience: "",
      salary: "",
      short_description: "",
      description: "",
      status: "Open"
    });
    setIsModalOpen(true);
  };

  // Open form for edit
  const handleEdit = (career: Career) => {
    setEditingCareer(career);
    setFormData({
      job_title: career.job_title,
      department: career.department,
      location: career.location,
      employment_type: career.employment_type,
      experience: career.experience,
      salary: career.salary,
      short_description: career.short_description,
      description: career.description,
      status: career.status
    });
    setIsModalOpen(true);
  };

  // Save career
  const handleSave = async () => {
    // Validate
    if (!formData.job_title?.trim()) {
      showToast('error', 'Job Title is required');
      return;
    }
    if (!formData.department?.trim()) {
      showToast('error', 'Department is required');
      return;
    }
    if (!formData.location?.trim()) {
      showToast('error', 'Location is required');
      return;
    }
   

    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        ...(editingCareer?.id && { id: editingCareer.id })
      };

      const result = await apiCall.careers.saveCareer(payload);
      
      if (result.success) {
        showToast('success', editingCareer ? 'Job updated successfully' : 'Job created successfully');
        setIsModalOpen(false);
        setEditingCareer(null);
        fetchCareers();
      } else {
        showToast('error', result.error || 'Failed to save job');
      }
    } catch (error) {
      console.error('Error saving career:', error);
      showToast('error', 'Failed to save job');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete career
  const handleDelete = async (id: number) => {
    try {
      const result = await apiCall.careers.deleteCareer(id);
      if (result.success) {
        showToast('success', 'Job deleted successfully');
        fetchCareers();
      } else {
        showToast('error', result.error || 'Failed to delete job');
      }
    } catch (error) {
      console.error('Error deleting career:', error);
      showToast('error', 'Failed to delete job');
    } finally {
      setDeleteConfirm(null);
    }
  };

  // Filter careers
  const filteredCareers = careers.filter(career => {
    const matchesSearch = career.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          career.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          career.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || career.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Stats
  const totalOpen = careers.filter(c => c.status === 'Open').length;
  const totalClosed = careers.filter(c => c.status === 'Closed').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-brand-blue-600" />
        <span className="ml-3 text-gray-500">Loading jobs...</span>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center gap-3 ${
          toast.type === 'success'
            ? 'bg-green-50 border border-green-200'
            : toast.type === 'error'
            ? 'bg-red-50 border border-red-200'
            : 'bg-blue-50 border border-blue-200'
        }`}>
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-600" />
          ) : (
            <Info className="w-5 h-5 text-blue-600" />
          )}
          <span className={
            toast.type === 'success' ? 'text-green-800' : toast.type === 'error' ? 'text-red-800' : 'text-blue-800'
          }>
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
          <h2 className="text-2xl font-display font-bold text-brand-blue-800">Career Management</h2>
          <p className="text-sm text-gray-500 mt-1">Create, edit, and manage job listings</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Job
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Total Jobs</p>
          <p className="text-2xl font-bold text-brand-blue-800">{careers.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Open Positions</p>
          <p className="text-2xl font-bold text-emerald-600">{totalOpen}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-brand-charcoal-100">
          <p className="text-sm text-gray-500">Closed Positions</p>
          <p className="text-2xl font-bold text-red-500">{totalClosed}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title, department, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as "all" | "Open" | "Closed")}
          className="px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
        >
          <option value="all">All Status</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* Career List */}
      {filteredCareers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-500">No jobs found</p>
          <button
            onClick={handleCreate}
            className="mt-3 text-sm text-brand-blue-600 hover:underline font-semibold"
          >
            Create your first job listing
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCareers.map((career) => (
            <div
              key={career.id}
              className="bg-white p-4 rounded-lg border border-brand-charcoal-100 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-brand-blue-800">
                      {career.job_title}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      career.status === 'Open' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {career.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
                    <span>Dept: {career.department}</span>
                    <span>•</span>
                    <span>Location: {career.location}</span>
                    <span>•</span>
                    <span>Type: {career.employment_type}</span>
                    <span>•</span>
                    <span>Experience: {career.experience}</span>
                    <span>•</span>
                    <span>Salary: {career.salary}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {career.short_description}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Created: {new Date(career.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(career)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(career.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 text-red-600 mb-4">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold">Delete Job</h3>
            </div>
            <p className="text-sm text-gray-600">
              Are you sure you want to delete this job listing? This action cannot be undone.
              <br /><br />
              <span className="text-red-500 font-medium">Note:</span> All applications for this job will also be deleted.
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
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Modal with Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-brand-blue-800">
                  {editingCareer ? 'Edit Job' : 'Create New Job'}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {editingCareer ? 'Update job listing details' : 'Add a new job position'}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingCareer(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <div className="space-y-6">
              {/* Basic Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Senior Operations Manager"
                    value={formData.job_title || ""}
                    onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.department || ""}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dubai, UAE"
                    value={formData.location || ""}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Employment Type
                  </label>
                  <select
                    value={formData.employment_type || "Full Time"}
                    onChange={(e) => setFormData({ ...formData, employment_type: e.target.value as any })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
                  >
                    {employmentTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Experience Required
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5-8 years"
                    value={formData.experience || ""}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AED 25,000 - 35,000"
                    value={formData.salary || ""}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status || "Open"}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as "Open" | "Closed" })}
                    className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500 bg-white"
                  >
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief description shown in job listings..."
                  value={formData.short_description || ""}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  className="w-full px-4 py-2 border border-brand-charcoal-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue-500"
                />
              </div>

              {/* Full Description - TinyMCE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
  Full Description <span className="text-gray-400 text-xs font-normal">(Optional)</span>
</label>
                <Editor
                  apiKey="1w1vui5p2ncch3jmjniejmn8d4d5xh959ms7njpsy9fgmgu0" // Replace with your key
                  value={formData.description || ""}
                  onEditorChange={(content) => setFormData({ ...formData, description: content })}
                  init={{
                    height: 350,
                    menubar: true,
                    plugins: [
                      'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                      'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                      'insertdatetime', 'media', 'table', 'help', 'wordcount'
                    ],
                    toolbar: 'undo redo | blocks | ' +
                      'bold italic backcolor | alignleft aligncenter ' +
                      'alignright alignjustify | bullist numlist outdent indent | ' +
                      'removeformat | help',
                    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                  }}
                />
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4 border-t border-brand-charcoal-100">
                <button
                  onClick={handleSave}
                  disabled={submitting}
                  className="flex items-center gap-2 px-6 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      {editingCareer ? 'Update Job' : 'Create Job'}
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingCareer(null);
                  }}
                  className="px-6 py-2 border border-brand-charcoal-100 hover:bg-gray-50 rounded-lg text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}