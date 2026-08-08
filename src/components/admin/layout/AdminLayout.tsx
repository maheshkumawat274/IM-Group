import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { apiCall } from "../../../services/apiCall";

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Authenticate user state before rendering admin area
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      
      const token = localStorage.getItem("imfoods_admin_token");
      
      if (!token) {
        setIsAuthenticated(false);
        setLoading(false);
        navigate("/admin/login");
        return;
      }

      try {
        // ✅ Use apiCall to verify session
        // For now, just check if token exists
        // In production, you can add a verify endpoint
        const isValid = await verifyToken(token);
        
        if (isValid) {
          setIsAuthenticated(true);
          // Get user data from localStorage or API
          const userStr = localStorage.getItem("admin_user");
          if (userStr) {
            try {
              setAdminUser(JSON.parse(userStr));
            } catch {
              setAdminUser({ name: "Admin", email: "admin@imintegrated.com" });
            }
          } else {
            setAdminUser({ name: "Admin", email: "admin@imintegrated.com" });
          }
        } else {
          setIsAuthenticated(false);
          localStorage.removeItem("imfoods_admin_token");
          localStorage.removeItem("admin_user");
          navigate("/admin/login");
        }
      } catch (err) {
        console.error("Auth check error:", err);
        // ✅ NO FALLBACK - Only redirect to login
        setIsAuthenticated(false);
        localStorage.removeItem("imfoods_admin_token");
        localStorage.removeItem("admin_user");
        navigate("/admin/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate, location.pathname]);

  // Verify token with API (optional)
  const verifyToken = async (token: string): Promise<boolean> => {
    try {
      // You can add a verify endpoint in your API
      // For now, assume token is valid if it exists
      // In production, call: apiCall.auth.verifyToken(token)
      return true;
    } catch {
      return false;
    }
  };

  const handleLogout = async () => {
    try {
      // ✅ Call logout API if needed
      // await apiCall.auth.logout();
      console.log("Logging out...");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      // ✅ Clear only token
      localStorage.removeItem("imfoods_admin_token");
      localStorage.removeItem("admin_user");
      setIsAuthenticated(false);
      navigate("/admin/login");
    }
  };

  // Prevent UI flickering while loading
  if (loading || isAuthenticated === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-gold-500" />
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">
            Authenticating Session...
          </p>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render layout (redirect handled in useEffect)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900 font-sans">
      {/* 1. Admin Collapsible Sidebar */}
      <AdminSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        onLogout={handleLogout}
      />

      {/* 2. Main Content Frame */}
      <div className="flex flex-col flex-grow overflow-hidden relative">
        {/* Sticky Header */}
        <AdminHeader
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          adminName={adminUser?.name || "Admin"}
          adminEmail={adminUser?.email || "admin@imintegrated.com"}
          onLogout={handleLogout}
        />

        {/* Scrollable Workspace Wrapper */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50/70">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Child routes render here */}
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;