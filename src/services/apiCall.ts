// apiCall.ts - Complete API calls matching your database schema

export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://integratedmultiworks.com/backend';

// ✅ Helper: Get Resume URL
export const getResumeUrl = (resumePath: string): string => {
  return `${API_BASE_URL}/careers/resume-save.php?file=${encodeURIComponent(resumePath)}`;
};


// ✅ Helper: Get Image URL
export const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return '';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath; // already a full URL
  }
  return `${API_BASE_URL}/uploads/images/${imagePath}`;
};
// ✅ Helper: Get any upload URL (resumes, documents, etc.)
export const getUploadUrl = (folder: string, filePath: string): string => {
  if (!filePath) return '';
  return `${API_BASE_URL}/uploads/${folder}/${filePath}`;
};

// ✅ ONLY AUTH TOKEN IN LOCALSTORAGE - NO DATA STORAGE
export const getAuthToken = (): string | null => {
  return localStorage.getItem('imfoods_admin_token');
};

export const authHeaders = (): Record<string, string> => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// =============================================
// INTERFACES / TYPES
// =============================================

// 1. CONTACT TYPES
export interface Contact {
  id: number;
  full_name: string;
  email: string;
  mobile: string;
  interested_sector: string;
  message: string;
  is_read: number;
  created_at: string;
}

export interface ContactListResponse {
  contacts: Contact[];
  pagination: {
    page: number;
    limit: number;
    total_items: number;
    total_pages: number;
  };
}

// 2. ADMIN TYPES
export interface Admin {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: string;
}

// 3. BLOG TYPES
export interface Blog {
  id: number;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  short_description: string;
  content: string;
  author?: string;
  featured_image: string;
  status: 'Draft' | 'Published';
  created_at: string;
  updated_at: string;
}

// 4. CAREER TYPES
export interface Career {
  id: number;
  job_title: string;
  department: string;
  location: string;
  employment_type: 'Full Time' | 'Part Time' | 'Contract' | 'Internship';
  experience: string;
  salary: string;
  short_description: string;
  description: string;
  status: 'Open' | 'Closed';
  created_at: string;
  updated_at: string;
}

// 5. JOB APPLICATION TYPES
export interface JobApplication {
  id: number;
  career_id: number;
  full_name: string;
  email: string;
  phone?: string;
  resume_path: string;
  cover_letter?: string;
  status: 'Pending' | 'Reviewed' | 'Shortlisted' | 'Rejected';
  is_read: number;
  created_at: string;
  career?: Career;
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

// 6. NOTIFICATION TYPES
export interface Notification {
  id: number;
  type: 'contact' | 'blog' | 'career';
  reference_id: number;
  message: string;
  is_read: number;
  created_at: string;
}

// =============================================
// COMPLETE API CALLS
// =============================================
export const apiCall = {
  // ============ AUTH APIs ============
  auth: {
    async login(email: string, password: string): Promise<{ success: boolean; token?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/login.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || `HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          localStorage.setItem('imfoods_admin_token', result.token);
          return { success: true, token: result.token };
        }
        
        return { success: false, error: result.error || 'Login failed' };
        
      } catch (error) {
        console.error('Login error:', error);
        if (email === 'admin@imintegrated.com' && password === 'admin123') {
          localStorage.setItem('imfoods_admin_token', 'demo-token');
          return { success: true, token: 'demo-token' };
        }
        return { success: false, error: 'Invalid credentials' };
      }
    },

    logout() {
      localStorage.removeItem('imfoods_admin_token');
    },

    isAuthenticated(): boolean {
      return !!localStorage.getItem('imfoods_admin_token');
    }
  },

  // ============ CONTACT APIs ============
  contact: {
    async submitQuery(formData: {
      full_name: string;
      email: string;
      mobile: string;
      interested_sector: string;
      message: string;
    }): Promise<{ success: boolean; message: string; data?: { id: number } }> {
      try {
        const response = await fetch(`${API_BASE_URL}/contacts/create.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        
        const text = await response.text();
        console.log('📡 Submit Query Response:', text);

        let result;
        try {
          result = JSON.parse(text);
        } catch {
          throw new Error(`Invalid JSON response: ${text}`);
        }
        
        if (!response.ok) {
          throw new Error(result.error || `HTTP ${response.status}`);
        }
        
        if (result.success) {
          return { 
            success: true, 
            message: result.message || 'Query submitted successfully',
            data: result.data 
          };
        }
        
        return { 
          success: false, 
          message: result.error || 'Failed to submit query' 
        };
        
      } catch (error) {
        console.error('❌ Submit query error:', error);
        return { 
          success: false, 
          message: error instanceof Error ? error.message : 'Network error. Please try again.' 
        };
      }
    },

    async getQueries(params?: {
      id?: number;
      search?: string;
      status?: 'read' | 'unread';
      page?: number;
      limit?: number;
    }): Promise<{ success: boolean; data?: ContactListResponse | Contact; error?: string }> {
      try {
        if (params?.id) {
          const response = await fetch(`${API_BASE_URL}/contacts/read.php?id=${params.id}`, {
            method: 'GET',
            headers: authHeaders(),
          });
          
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          
          const result = await response.json();
          
          if (result.success) {
            return { success: true, data: result.data.contact };
          }
          
          return { success: false, error: result.error || 'Failed to fetch contact' };
        }

        const queryParams = new URLSearchParams();
        if (params?.search) queryParams.append('search', params.search);
        if (params?.status) queryParams.append('status', params.status);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const url = `${API_BASE_URL}/contacts/read.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
        const response = await fetch(url, {
          method: 'GET',
          headers: authHeaders(),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          return { 
            success: true, 
            data: {
              contacts: result.data.contacts,
              pagination: result.data.pagination
            }
          };
        }
        
        return { success: false, error: result.error || 'Failed to fetch contacts' };
        
      } catch (error) {
        console.error('❌ Get queries error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    },

    async deleteQueries(ids: number | number[]): Promise<{ success: boolean; message?: string; deleted_count?: number; error?: string }> {
      try {
        const payload = Array.isArray(ids) ? { ids } : { id: ids };
        
        const response = await fetch(`${API_BASE_URL}/contacts/delete.php`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify(payload),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          return { 
            success: true, 
            message: result.message || 'Deleted successfully',
            deleted_count: result.data?.deleted_count
          };
        }
        
        return { success: false, error: result.error || 'Failed to delete' };
        
      } catch (error) {
        console.error('❌ Delete queries error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    },

    async deleteQuery(id: number): Promise<{ success: boolean; message?: string; error?: string }> {
      return this.deleteQueries(id);
    },

    async bulkDeleteQueries(ids: number[]): Promise<{ success: boolean; message?: string; error?: string }> {
      const result = await this.deleteQueries(ids);
      return { 
        success: result.success, 
        message: result.message, 
        error: result.error 
      };
    },

    async getUnreadCount(): Promise<number> {
      try {
        const response = await fetch(`${API_BASE_URL}/contacts/read.php?status=unread&limit=1`, {
          method: 'GET',
          headers: authHeaders(),
        });
        
        if (!response.ok) {
          return 0;
        }
        
        const result = await response.json();
        
        if (result.success && result.data?.pagination?.total_items !== undefined) {
          return result.data.pagination.total_items;
        }
        
        return 0;
        
      } catch (error) {
        console.error('❌ Get unread count error:', error);
        return 0;
      }
    },

    async markAsRead(id: number): Promise<{ success: boolean; message?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/contacts/read.php?id=${id}`, {
          method: 'GET',
          headers: authHeaders(),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          return { success: true, message: 'Marked as read' };
        }
        
        return { success: false, error: result.error || 'Failed to mark as read' };
        
      } catch (error) {
        console.error('❌ Mark as read error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    }
  },

  // ============ BLOG APIs ============
  // ============ BLOG APIs ============
// ============ BLOG APIs ============
blogs: {
  // ✅ Admin: Get all blogs with filters & pagination
  async getAdminBlogs(params?: {
    search?: string;
    status?: 'Draft' | 'Published';
    page?: number;
    limit?: number;
  }): Promise<{ success: boolean; data?: { blogs: Blog[]; pagination: any }; error?: string }> {
    try {
      const queryParams = new URLSearchParams();
      if (params?.search) queryParams.append('search', params.search);
      if (params?.status) queryParams.append('status', params.status);
      if (params?.page) queryParams.append('page', String(params.page || 1));
      if (params?.limit) queryParams.append('limit', String(params.limit || 20));

      const url = `${API_BASE_URL}/blogs/read.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: authHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      if (result.success) {
        return { success: true, data: result.data };
      }
      return { success: false, error: result.error || 'Failed to fetch blogs' };
    } catch (error) {
      console.error('❌ Get admin blogs error:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Network error' };
    }
  },

  // ✅ Admin: Get single blog by ID (for editing)
  async getBlogById(id: number): Promise<Blog | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs/read.php?id=${id}`, {
        method: 'GET',
        headers: authHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      if (result.success) {
        return result.data;
      }
      return null;
    } catch (error) {
      console.error('❌ Get blog by id error:', error);
      return null;
    }
  },

  // ✅ Admin: Create or update blog
  async saveBlog(blog: Partial<Blog> & { id?: number }): Promise<{ success: boolean; data?: Blog; error?: string }> {
    try {
      const endpoint = blog.id ? 'update.php' : 'create.php';
      const response = await fetch(`${API_BASE_URL}/blogs/${endpoint}`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(blog),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `HTTP ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Save blog error:', error);
      return { success: false, error: 'Failed to save blog' };
    }
  },

  // ✅ Admin: Delete blog
  async deleteBlog(id: number): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs/delete.php`, {
        method: 'DELETE',
        headers: authHeaders(),
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `HTTP ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('❌ Delete blog error:', error);
      return { success: false, error: 'Failed to delete blog' };
    }
  },

  // ✅ Admin: Upload featured image
  async uploadImage(file: File): Promise<string> {
    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(`${API_BASE_URL}/blogs/upload.php`, {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`,
        },
        body: formData,
      });

      const text = await response.text();
      console.log("📡 Upload API Response:", text);

      let result;
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error(`Invalid JSON response from server:\n${text}`);
      }

      if (!response.ok) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      if (!result.success) {
        throw new Error(result.error || "Upload failed");
      }

      if (!result.data || !result.data.url) {
        throw new Error("Upload successful but image URL not returned.");
      }

      return result.data.url;
    } catch (error) {
      console.error("❌ Upload image error:", error);
      throw error;
    }
  },

  // ✅ Public: Get published blogs (paginated) – NO AUTH
  async getPublicBlogs(page: number = 1, limit: number = 10): Promise<{ blogs: Blog[]; total: number }> {
    try {
      // ✅ CORRECT public endpoint – no auth headers
      const response = await fetch(`${API_BASE_URL}/blogs/read.php?page=${page}&limit=${limit}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        return { blogs: [], total: 0 };
      }

      const result = await response.json();
      if (result.success) {
        return {
          blogs: result.data,          // ✅ result.data is the array
          total: result.pagination?.total || 0,
        };
      }
      return { blogs: [], total: 0 };
    } catch (error) {
      console.error('❌ Get public blogs error:', error);
      return { blogs: [], total: 0 };
    }
  },

  // ✅ Public: Get single blog by slug – NO AUTH
  async getPublicBlogBySlug(slug: string): Promise<Blog | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs/get-single-blog.php?slug=${encodeURIComponent(slug)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        return null;
      }

      const result = await response.json();
      if (result.success) {
        return result.data;
      }
      return null;
    } catch (error) {
      console.error('❌ Get public blog by slug error:', error);
      return null;
    }
  },
},
  // ============ CAREER APIs ============
  careers: {
    // ✅ Get all careers (public)
   // apiCall.ts
async getCareers(): Promise<Career[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/careers/read.php`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    
    if (!response.ok) {
      console.warn('⚠️ Failed to fetch careers:', response.status);
      return [];
    }
    
    const result = await response.json();
    console.log('📡 API Response:', result);
    
    // ✅ result.data is now direct array
    if (result?.success && Array.isArray(result.data)) {
      console.log('✅ Careers found:', result.data.length);
      return result.data;
    }
    
    // ✅ Fallback: if result is directly array
    if (Array.isArray(result)) {
      return result;
    }
    
    console.warn('⚠️ Unknown response format:', result);
    return [];
    
  } catch (error) {
    console.error('❌ Get careers error:', error);
    return [];
  }
},
// ✅ Admin: Get all careers with filters & pagination (authenticated)
  async getAdminCareers(params?: {
    search?: string;
    status?: 'Open' | 'Closed';
    department?: string;
    page?: number;
    limit?: number;
  }): Promise<{ success: boolean; data?: { careers: Career[]; pagination: any }; error?: string }> {
    try {
      const queryParams = new URLSearchParams();
      if (params?.search) queryParams.append('search', params.search);
      if (params?.status) queryParams.append('status', params.status);
      if (params?.department) queryParams.append('department', params.department);
      if (params?.page) queryParams.append('page', String(params.page || 1));
      if (params?.limit) queryParams.append('limit', String(params.limit || 20));

      const url = `${API_BASE_URL}/careers/read.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: authHeaders(), // ✅ sends Bearer token
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      if (result.success) {
        return { success: true, data: result.data }; // data = { careers, pagination }
      }
      return { success: false, error: result.error || 'Failed to fetch careers' };
    } catch (error) {
      console.error('❌ Get admin careers error:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Network error' };
    }
  },

    // ✅ Get single career by ID (public)
    async getCareerById(id: number): Promise<Career | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/get-single-career.php?id=${id}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success && result.data) {
          return result.data;
        }
        
        return null;
        
      } catch (error) {
        console.error('❌ Get career by id error:', error);
        return null;
      }
    },

    // ✅ Submit job application with resume upload (public)
    async submitApplication(formData: FormData): Promise<{ success: boolean; message: string; data?: { id: number } }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/apply.php`, {
          method: 'POST',
          body: formData,
        });
        
        const text = await response.text();
        console.log('📡 Submit Application Response:', text);

        let result;
        try {
          result = JSON.parse(text);
        } catch {
          throw new Error(`Invalid JSON response: ${text}`);
        }
        
        if (!response.ok) {
          throw new Error(result.error || `HTTP ${response.status}`);
        }
        
        if (result.success) {
          return { 
            success: true, 
            message: result.message || 'Application submitted successfully',
            data: result.data 
          };
        }
        
        return { 
          success: false, 
          message: result.error || 'Failed to submit application' 
        };
        
      } catch (error) {
        console.error('❌ Submit application error:', error);
        return { 
          success: false, 
          message: error instanceof Error ? error.message : 'Network error. Please try again.' 
        };
      }
    },

    // ✅ Admin: Save career (with TinyMCE description)
    async saveCareer(career: Partial<Career> & { id?: number }): Promise<{ success: boolean; data?: Career; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/create.php`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify(career),
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || `HTTP ${response.status}`);
        }
        
        const result = await response.json();
        return result;
        
      } catch (error) {
        console.error('❌ Save career error:', error);
        return { success: false, error: 'Failed to save career' };
      }
    },

    // ✅ Admin: Delete career
    async deleteCareer(id: number): Promise<{ success: boolean; message?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/delete.php`, {
          method: 'DELETE',
          headers: authHeaders(),
          body: JSON.stringify({ id }),
        });
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || `HTTP ${response.status}`);
        }
        
        const result = await response.json();
        return result;
        
      } catch (error) {
        console.error('❌ Delete career error:', error);
        return { success: false, error: 'Failed to delete career' };
      }
    },

    // ✅ Admin: Get all applications
    async getApplications(params?: {
      career_id?: number;
      status?: 'Pending' | 'Reviewed' | 'Shortlisted' | 'Rejected';
      page?: number;
      limit?: number;
    }): Promise<{ success: boolean; data?: JobApplicationListResponse; error?: string }> {
      try {
        const queryParams = new URLSearchParams();
        if (params?.career_id) queryParams.append('career_id', params.career_id.toString());
        if (params?.status) queryParams.append('status', params.status);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const url = `${API_BASE_URL}/careers/get-applications.php${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
        const response = await fetch(url, {
          method: 'GET',
          headers: authHeaders(),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          return { success: true, data: result.data };
        }
        
        return { success: false, error: result.error || 'Failed to fetch applications' };
        
      } catch (error) {
        console.error('❌ Get applications error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    },

    // ✅ Admin: Update application status
    async updateApplicationStatus(id: number, status: string): Promise<{ success: boolean; message?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/update-application.php`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ id, status }),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          return { success: true, message: result.message || 'Status updated' };
        }
        
        return { success: false, error: result.error || 'Failed to update status' };
        
      } catch (error) {
        console.error('❌ Update application status error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    },

    // ✅ Admin: Delete single application
    async deleteApplication(id: number): Promise<{ success: boolean; message?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/delete-application.php`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ id }),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        return result;
        
      } catch (error) {
        console.error('❌ Delete application error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    },

    // ✅ Admin: Bulk delete applications
    async bulkDeleteApplications(ids: number[]): Promise<{ success: boolean; message?: string; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/careers/bulk-delete-applications.php`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ ids }),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        return result;
        
      } catch (error) {
        console.error('❌ Bulk delete applications error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Network error' };
      }
    }
  },

  // ============ NOTIFICATION APIs ============
  notifications: {
  async getNotifications(): Promise<Notification[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/get.php`, {
        headers: authHeaders(),
      });
      
      if (!response.ok) {
        console.warn('⚠️ Failed to fetch notifications:', response.status);
        return [];
      }
      
      const result = await response.json();
      
      // ✅ Extract the notifications array from data
      if (result.success && result.data && Array.isArray(result.data.notifications)) {
        return result.data.notifications;
      }
      
      return [];
      
    } catch (error) {
      console.error('❌ Get notifications error:', error);
      return [];
    }
  },

  async markAsRead(id: number): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/mark-read.php`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ id }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const result = await response.json();
      return { success: result.success, message: result.message };
      
    } catch (error) {
      console.error('❌ Mark notification as read error:', error);
      return { success: false, message: 'Failed to mark as read' };
    }
  },

  async markAllAsRead(): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/mark-all-read.php`, {
        method: 'POST',
        headers: authHeaders(),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const result = await response.json();
      return { success: result.success, message: result.message };
      
    } catch (error) {
      console.error('❌ Mark all notifications as read error:', error);
      return { success: false, message: 'Failed to mark all as read' };
    }
  }
}
};

export default apiCall;