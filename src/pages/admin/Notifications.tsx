import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Check, Mail, MessageSquare, Briefcase, ChevronRight, RefreshCw, AlertCircle } from "lucide-react";
import { apiCall } from "../../services/apiCall";
import type { Notification } from "../../services/apiCall";

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = async () => {
    try {
      // ✅ Use apiCall.notifications.getNotifications()
      const data = await apiCall.notifications.getNotifications();
      // data is already the array of notifications
      setNotifications(data || []);
      
      // ✅ Compute unread count from the array
      const unread = data.filter((n) => n.is_read === 0).length;
      setUnreadCount(unread);
    } catch (err) {
      console.error("Failed to fetch notifications list:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const handleMarkAllRead = async () => {
    try {
      // ✅ Use apiCall.notifications.markAllAsRead()
      const result = await apiCall.notifications.markAllAsRead();
      if (result.success) {
        // Update local state
        setNotifications((prev) =>
          prev.map((n) => ({ ...n, is_read: 1 }))
        );
        setUnreadCount(0);
      }
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const handleNotificationClick = async (notif: Notification) => {
    try {
      // ✅ Mark as read if unread using apiCall
      if (notif.is_read === 0) {
        await apiCall.notifications.markAsRead(notif.id);
        // Update local state optimistically
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notif.id ? { ...n, is_read: 1 } : n
          )
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
      
      // ✅ Navigate based on type
      if (notif.type === "contact") {
        navigate(`/admin/contacts?id=${notif.reference_id}`);
      } else if (notif.type === "blog") {
        navigate(`/admin/blogs`);
      } else if (notif.type === "career") {
        navigate(`/admin/careers`);
      }
    } catch (err) {
      console.error("Failed to process notification click:", err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "contact":
        return <Mail className="w-4 h-4 text-emerald-600" />;
      case "blog":
        return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case "career":
        return <Briefcase className="w-4 h-4 text-amber-600" />;
      default:
        return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case "contact":
        return "bg-emerald-50 border-emerald-100";
      case "blog":
        return "bg-blue-50 border-blue-100";
      case "career":
        return "bg-amber-50 border-amber-100";
      default:
        return "bg-gray-50 border-gray-100";
    }
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-gold-50 border border-brand-gold-100 flex items-center justify-center shrink-0 text-brand-gold-600">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Notification & Logs Center
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Review and audit all automatic background system triggers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-xl transition-all cursor-pointer flex items-center justify-center"
            title="Refresh Feed Logs"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-brand-gold-500" : ""}`} />
          </button>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-1.5 px-4.5 py-2.5 border border-brand-blue-100 bg-brand-blue-50/50 hover:bg-brand-blue-50 text-brand-blue-900 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" /> Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Main List Box */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-50 bg-gray-50/20">
          <span className="text-xs font-semibold text-gray-900">
            Unresolved Logs Pending ({unreadCount})
          </span>
        </div>

        <div className="divide-y divide-gray-100">
          {loading ? (
            [1, 2, 3, 4].map((idx) => (
              <div key={idx} className="p-5 flex gap-4 animate-pulse">
                <div className="h-9 w-9 bg-gray-200 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))
          ) : notifications.length === 0 ? (
            <div className="py-16 text-center text-gray-400">
              <div className="flex flex-col items-center gap-2">
                <AlertCircle className="w-8 h-8 text-gray-300" />
                <p className="text-xs font-mono uppercase tracking-widest font-semibold">
                  No log records available
                </p>
                <p className="text-[11px] text-gray-400">
                  Your enterprise system is currently fully caught up.
                </p>
              </div>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                className={`p-4 md:p-5 flex gap-4 items-center hover:bg-gray-50/50 cursor-pointer transition-colors text-left ${
                  notif.is_read === 0 ? "bg-brand-blue-50/10" : ""
                }`}
              >
                {/* Icon wrapper */}
                <div className={`p-2 rounded-xl border shrink-0 ${getBgColor(notif.type)}`}>
                  {getIcon(notif.type)}
                </div>

                {/* Message body */}
                <div className="flex-grow select-none">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className={`text-xs md:text-[13px] text-gray-800 ${notif.is_read === 0 ? "font-semibold text-gray-900" : ""}`}>
                      {notif.message}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400 shrink-0">
                      {new Date(notif.created_at).toLocaleString([], {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  
                  <p className="text-[10px] font-mono text-brand-gold-600 font-bold uppercase mt-1">
                    Resource Class: {notif.type}
                  </p>
                </div>

                {/* Arrow indicator */}
                <ChevronRight className="w-4 h-4 text-gray-300 shrink-0 hidden sm:block" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;