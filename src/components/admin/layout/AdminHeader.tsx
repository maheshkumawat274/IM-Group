import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Menu, Search, User, Check, Mail, MessageSquare, Briefcase, ChevronDown, LogOut } from "lucide-react";
import { apiCall } from "../../../services/apiCall";
import type { Notification } from "../../../services/apiCall";

interface AdminHeaderProps {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  adminName: string;
  adminEmail: string;
  onLogout: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  sidebarCollapsed,
  setSidebarCollapsed,
  adminName,
  adminEmail,
  onLogout,
}) => {
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isNotifOpen, setIsNotifOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch notifications from API
  const fetchNotifications = async () => {
    try {
      const result = await apiCall.notifications.getNotifications();
      if (Array.isArray(result)) {
        setNotifications(result);
        const unread = result.filter(n => n.is_read === 0).length;
        setUnreadCount(unread);
      } else {
        setNotifications([]);
        setUnreadCount(0);
      }
    } catch (err) {
      console.error("Failed to load notifications:", err);
      setNotifications([]);
      setUnreadCount(0);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Poll every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mark single notification as read
  const handleNotifClick = async (notif: Notification) => {
    setIsNotifOpen(false);
    
    try {
      // Mark as read
      await apiCall.notifications.markAsRead(notif.id);
      await fetchNotifications();
      
      // Navigate based on type
      if (notif.type === "contact") {
        navigate(`/admin/contacts?id=${notif.reference_id}`);
      } else if (notif.type === "blog") {
        navigate(`/admin/blogs`);
      } else if (notif.type === "career") {
        navigate(`/admin/job-applications`);
      }
    } catch (err) {
      console.error("Failed to update notification:", err);
    }
  };

  // Mark all notifications as read
  const handleMarkAllRead = async () => {
    try {
      const result = await apiCall.notifications.markAllAsRead();
      if (result.success) {
        await fetchNotifications();
      }
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  // Get icon based on notification type
  const getNotifIcon = (type: string) => {
    switch(type) {
      case "contact":
        return <Mail className="w-3.5 h-3.5" />;
      case "blog":
        return <MessageSquare className="w-3.5 h-3.5" />;
      case "career":
        return <Briefcase className="w-3.5 h-3.5" />;
      default:
        return <Bell className="w-3.5 h-3.5" />;
    }
  };

  const getNotifColor = (type: string) => {
    switch(type) {
      case "contact":
        return "bg-emerald-50 text-emerald-600";
      case "blog":
        return "bg-blue-50 text-blue-600";
      case "career":
        return "bg-amber-50 text-amber-600";
      default:
        return "bg-gray-50 text-gray-600";
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 h-16 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 select-none">
      
      {/* Left Section */}
      <div className="flex items-center gap-4 flex-grow max-w-lg">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 -ml-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Hub Search */}
        <div className="relative w-full hidden sm:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search contacts, jobs, insights..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 focus:bg-white focus:border-brand-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors focus:outline-none relative"
            aria-label="Notification Center"
          >
            <Bell className="w-5 h-5 text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-4 min-w-4 px-1 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 animate-fadeIn overflow-hidden">
              <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <span className="text-xs font-semibold text-gray-900">
                  Notifications {unreadCount > 0 && `(${unreadCount})`}
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="text-[10px] font-medium text-brand-blue-600 hover:text-brand-blue-700 flex items-center gap-0.5 cursor-pointer"
                  >
                    <Check className="w-3 h-3" /> Mark all read
                  </button>
                )}
              </div>

              {/* Notification List */}
              <div className="max-h-72 overflow-y-auto">
                {loading ? (
                  <div className="p-6 text-center">
                    <div className="w-6 h-6 border-2 border-gray-200 border-t-brand-blue-600 rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-gray-400">
                    <Bell className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    No notifications available
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => handleNotifClick(notif)}
                      className={`px-4 py-3 border-b border-gray-50 flex gap-3 hover:bg-gray-50/70 transition-colors cursor-pointer text-left ${
                        notif.is_read === 0 ? "bg-brand-blue-50/30 font-medium" : ""
                      }`}
                    >
                      <div className={`shrink-0 mt-0.5 p-1.5 rounded-lg ${getNotifColor(notif.type)}`}>
                        {getNotifIcon(notif.type)}
                      </div>
                      <div className="flex-grow">
                        <p className="text-xs text-gray-700 line-clamp-2 leading-relaxed">
                          {notif.message}
                        </p>
                        <span className="text-[9px] text-gray-400 mt-1 block">
                          {new Date(notif.created_at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-gray-100 bg-gray-50/30 text-center">
                <Link
                  to="/admin/notifications"
                  onClick={() => setIsNotifOpen(false)}
                  className="block py-2 text-[11px] font-medium text-gray-500 hover:text-gray-900"
                >
                  View All Notifications
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-6 w-[1px] bg-gray-200" />

        {/* Profile Dropdown */}
        <div className="relative" ref={profileDropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-gray-50 transition-all text-left focus:outline-none"
          >
            <div className="h-8 w-8 bg-brand-gold-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {adminName ? adminName.charAt(0).toUpperCase() : "A"}
            </div>
            <div className="hidden md:block">
              <div className="text-xs font-semibold text-gray-900 leading-none">{adminName || "Admin"}</div>
              <div className="text-[10px] text-gray-500 leading-none mt-1">{adminEmail || "admin@imintegrated.com"}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {/* Profile Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 animate-fadeIn">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-900">{adminName || "Admin"}</p>
                <p className="text-[10px] text-gray-500 truncate">{adminEmail || "admin@imintegrated.com"}</p>
              </div>
              
              <Link
                to="/admin"
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <User className="w-4 h-4 text-gray-400" /> Dashboard
              </Link>

              <Link
                to="/admin/profile"
                onClick={() => setIsProfileOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <User className="w-4 h-4 text-gray-400" /> My Profile
              </Link>

              <div className="border-t border-gray-100 my-1" />

              <button
                onClick={() => {
                  setIsProfileOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default AdminHeader;