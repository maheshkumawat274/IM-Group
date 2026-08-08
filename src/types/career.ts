export interface Career {
  id: number;
  job_title: string;
  department: string;
  location: string;
  employment_type: 'Full Time' | 'Part Time' | 'Contract' | 'Internship';
  experience: string;
  salary: string;
  short_description: string;
  description: string; // ✅ TinyMCE HTML content
  status: 'Open' | 'Closed';
  created_at: string;
  updated_at: string;
}

// =============================================
// 5. JOB APPLICATION TYPES
// =============================================
export interface JobApplication {
  id: number;
  career_id: number;
  full_name: string;
  email: string;
  phone?: string; // ✅ Optional
  resume_path: string; // ✅ Resume file path
  cover_letter?: string; // ✅ Optional
  status: 'Pending' | 'Reviewed' | 'Shortlisted' | 'Rejected';
  is_read: number;
  created_at: string;
  // Optional joined data
  career?: Career;
}

export interface JobApplicationFormData {
  full_name: string;
  email: string;
  phone?: string;
  cover_letter?: string;
  resume: File; // ✅ File upload
}

export interface JobApplicationListResponse {
  applications: JobApplication[];
  pagination: {
    page: number;
    limit: number;
    total_items: number;
    total_pages: number;
  };
}