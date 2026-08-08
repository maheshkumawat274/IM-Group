import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../services/apiCall";
import JobForm from "../../../components/admin/careers/JobForm";

export const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [jobData, setJobData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      const loadJob = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/careers/read?id=${id}`);
          if (res.success && res.job) {
            setJobData(res.job);
          } else {
            alert("Job posting not found.");
            navigate("/admin/careers");
          }
        } catch (err) {
          console.error("Failed to load job posting data:", err);
          navigate("/admin/careers");
        } finally {
          setLoading(false);
        }
      };
      loadJob();
    }
  }, [id, navigate]);

  const handleFormSubmit = async (payload: any) => {
    setSubmitting(true);
    try {
      if (id) {
        // Edit existing position
        const res = await api.post("/careers/update", payload);
        if (res.success) {
          navigate("/admin/careers");
        }
      } else {
        // Create new position
        const res = await api.post("/careers/create", payload);
        if (res.success) {
          navigate("/admin/careers");
        }
      }
    } catch (err: any) {
      alert(err.message || "An error occurred while saving the job posting.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fadeIn">
        <div className="animate-spin h-8 w-8 rounded-full border-b-2 border-brand-gold-500" />
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
          Loading Job Details...
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gray-50/50 min-h-screen">
      <JobForm
        initialData={jobData}
        onSubmit={handleFormSubmit}
        submitting={submitting}
        titleText={id ? "Edit Position parameters" : "Open New Hiring Position"}
      />
    </div>
  );
};

export default CreateJobPage;
