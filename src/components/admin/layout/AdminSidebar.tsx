import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Mail,
  FileText,
  Briefcase,
  Bell,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Home,
  LogOut,
  Settings
} from "lucide-react";

interface AdminSidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  onLogout: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ collapsed, setCollapsed, onLogout }) => {
  const location = useLocation();

  const menuItems = [
    {
      path: "/admin",
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      path: "/admin/contacts",
      name: "Contact Inquiries",
      icon: Mail,
    },
    {
      path: "/admin/blogs",
      name: "Blogs & Insights",
      icon: FileText,
    },
    {
      path:'/admin/job-listings',
      name: 'Job Listings',
      icon: Briefcase,
    },
    
    {
      path: "/admin/job-applications",
      name: "Jobs_Applications",
      icon: Briefcase,
    },
    {
      path: "/admin/notifications",
      name: "Notifications",
      icon: Bell,
    }
  ];

  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      id="admin-sidebar"
      className={`bg-[#0d1527] text-white border-r border-white/10 flex flex-col justify-between transition-all duration-300 relative select-none ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Sidebar Header / Corporate Branding */}
      <div>
        <div className="p-4 border-b border-white/5 flex items-center justify-between h-16 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-brand-gold-500 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-brand-gold-500/20">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <div className="flex flex-col animate-fadeIn">
                <span className="font-display font-extrabold tracking-tight text-sm uppercase text-brand-gold-400">
                  IM INTEGRATED
                </span>
                <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                  Enterprise Admin
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1.5 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative group ${
                  active
                    ? "bg-brand-gold-500 text-white font-medium shadow-md shadow-brand-gold-500/10"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
                {!collapsed && <span className="animate-fadeIn truncate">{item.name}</span>}
                
                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-gray-900 text-xs text-white rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap shadow-xl">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Operations */}
      <div className="p-3 border-t border-white/5 space-y-1">
        {/* Return to Public Website */}
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all group relative"
        >
          <Home className="w-5 h-5 shrink-0 text-gray-400 group-hover:text-white" />
          {!collapsed && <span className="truncate">Public Website</span>}
          {collapsed && (
            <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-gray-900 text-xs text-white rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap">
              Public Website
            </div>
          )}
        </Link>

        {/* Logout Trigger */}
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all group relative"
        >
          <LogOut className="w-5 h-5 shrink-0 text-red-400 group-hover:text-red-300" />
          {!collapsed && <span className="truncate font-medium">Logout</span>}
          {collapsed && (
            <div className="absolute left-full ml-4 px-2.5 py-1.5 bg-gray-900 text-xs text-white rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap">
              Logout
            </div>
          )}
        </button>

        {/* Collapsible toggle trigger button on side */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hidden md:block"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
