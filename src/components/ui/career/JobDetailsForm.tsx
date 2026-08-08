import React, { useState, useRef } from "react";
import { CheckCircle, ShieldCheck, Send, Upload, X, FileText } from "lucide-react";
import { apiCall } from "@/src/services/apiCall";
import type { Career } from "@/src/services/apiCall";

interface JobDetailsFormProps {
  job: Career;
  onBack: () => void;
}

export default function JobDetailsForm({ job, onBack }: JobDetailsFormProps) {
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    cover_letter: ""
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (!allowedTypes.includes(file.type)) {
      setResumeError('Please upload a PDF or Word document (DOC/DOCX)');
      setResumeFile(null);
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setResumeError('File size must be less than 5MB');
      setResumeFile(null);
      return;
    }

    setResumeError(null);
    setResumeFile(file);
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.full_name || !formData.email) {
      alert("Please fill in all required fields");
      return;
    }

    if (!resumeFile) {
      alert("Please upload your resume (PDF or Word document)");
      return;
    }

    setIsLoading(true);

    try {
      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append('career_id', job.id.toString());
      submitData.append('full_name', formData.full_name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('cover_letter', formData.cover_letter);
      submitData.append('resume', resumeFile);

      const response = await apiCall.careers.submitApplication(submitData);

      if (response.success) {
        setApplySubmitted(true);

        setTimeout(() => {
          setApplySubmitted(false);
          onBack();
          setFormData({
            full_name: "",
            email: "",
            phone: "",
            cover_letter: ""
          });
          setResumeFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        }, 5000);
      } else {
        alert(response.message || "Failed to submit application. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Safely render HTML description with TinyMCE content
 const renderDescription = (html: string) => {
  if (!html) return null;
  return <div className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />;
};

  return (
    <div className="bg-white p-8 rounded-2xl border border-brand-charcoal-100 shadow-xl space-y-6">
      <button
        onClick={onBack}
        className="text-xs font-mono text-brand-blue-600 hover:underline hover:text-brand-gold-500 font-bold block cursor-pointer"
      >
        &larr; Back to Vacancies
      </button>

      <div>
        <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold-500 font-bold block">
          Active Posting
        </span>
        <h2 className="text-2xl font-display font-bold text-brand-blue-800 mt-1">
          {job.job_title}
        </h2>
        <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400 mt-2">
          <span>Dept: {job.department}</span>
          <span>•</span>
          <span>Loc: {job.location}</span>
          <span>•</span>
          <span>Type: {job.employment_type}</span>
          <span>•</span>
          <span>Exp: {job.experience}</span>
          <span>•</span>
          <span>Salary: {job.salary}</span>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-mono uppercase tracking-wider text-brand-blue-800 font-bold border-b border-brand-charcoal-100 pb-1">
          Job Mission & Scope
        </h4>
        <div className="text-sm text-gray-500 leading-relaxed font-light prose prose-sm max-w-none">
          {renderDescription(job.description)}
        </div>
      </div>

      {/* 
        ✅ Removed "Required Candidate Requisites" section because job.requirements does not exist.
        The requirements are already included in the job.description HTML (TinyMCE).
        If you later add a separate 'requirements' field to the database, you can reintroduce
        that section with proper null checks.
      */}

      {/* Candidate Submission Form */}
      <div className="border-t border-brand-charcoal-100 pt-6 space-y-4">
        <h4 className="text-sm font-display font-bold text-brand-blue-800">
          Secure Candidate Application
        </h4>

        {applySubmitted ? (
          <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-xl text-center space-y-2">
            <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto" />
            <h4 className="text-sm font-semibold text-emerald-800">
              Application Lodged Successfully
            </h4>
            <p className="text-xs text-emerald-600 font-mono">
              Your resume data has been saved inside our Candidate Registry. A
              human recruiter will verify your parameters within 48 business
              hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                  Full Legal Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="James Sterling"
                  value={formData.full_name}
                  onChange={(e) =>
                    setFormData({ ...formData, full_name: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-brand-charcoal-50 border border-brand-charcoal-100 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                  E-mail Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="james@sterling.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-brand-charcoal-50 border border-brand-charcoal-100 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                Dial Line (with area code)
              </label>
              <input
                type="tel"
                placeholder="+44 7911 123456"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-2 bg-brand-charcoal-50 border border-brand-charcoal-100 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                disabled={isLoading}
              />
            </div>

            {/* Resume Upload - REQUIRED */}
            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                Upload Resume <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                  disabled={isLoading}
                />
                <label
                  htmlFor="resume-upload"
                  className={`flex-1 px-4 py-3 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors ${
                    resumeFile
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-brand-charcoal-200 hover:border-brand-blue-400'
                  } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {resumeFile ? (
                    <div className="flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs text-emerald-600 font-medium">
                        {resumeFile.name}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        ({(resumeFile.size / 1024).toFixed(1)} KB)
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        Click to upload your resume
                      </span>
                      <span className="text-[10px] text-gray-400">
                        (PDF, DOC, DOCX up to 5MB)
                      </span>
                    </div>
                  )}
                </label>
                {resumeFile && (
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    disabled={isLoading}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {resumeError && (
                <p className="text-xs text-red-500 mt-1">{resumeError}</p>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                Brief Statement of Intent
              </label>
              <textarea
                rows={3}
                placeholder="Outline why you are uniquely suited for this position."
                value={formData.cover_letter}
                onChange={(e) =>
                  setFormData({ ...formData, cover_letter: e.target.value })
                }
                className="w-full px-4 py-2 bg-brand-charcoal-50 border border-brand-charcoal-100 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !resumeFile}
              className="w-full py-2.5 bg-brand-blue-900 hover:bg-brand-blue-800 text-white font-semibold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}