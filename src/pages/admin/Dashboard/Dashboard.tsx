import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, ShieldCheck, RefreshCw } from "lucide-react";
import { apiCall } from "../../../services/apiCall";
import type { Contact, Career, JobApplication, Blog, Notification } from "../../../services/apiCall";
import DashboardStats from "../../../components/admin/dashboard/DashboardStats";
import DashboardCharts from "../../../components/admin/dashboard/DashboardCharts";
import RecentActivities from "../../../components/admin/dashboard/RecentActivities";

interface DashboardStatsType {
  totalContacts: number;
  unreadContacts: number;
  totalCareers: number;
  openCareers: number;
  totalApplications: number;
  pendingApplications: number;
  totalBlogs: number;
  publishedBlogs: number;
  totalNotifications: number;
  unreadNotifications: number;
}

interface Activity {
  id: number;
  type: string;
  message: string;
  timestamp: string;
  is_read: number;
}

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStatsType | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      // ✅ Use admin endpoints for careers and blogs
      const results = await Promise.allSettled([
        apiCall.contact.getQueries({ limit: 1000 }),                // Contacts
        apiCall.careers.getAdminCareers({ limit: 1000 }),           // All careers (admin)
        apiCall.careers.getApplications({ limit: 1000 }),           // Applications
        apiCall.blogs.getAdminBlogs({ limit: 1000 }),               // All blogs (admin)
        apiCall.notifications.getNotifications()                    // Notifications
      ]);

      // Extract results
      const contactsResult = results[0];
      const careersResult = results[1];
      const applicationsResult = results[2];
      const blogsResult = results[3];
      const notificationsResult = results[4];

      // Default empty arrays
      let contactList: Contact[] = [];
      let careerList: Career[] = [];
      let appList: JobApplication[] = [];
      let blogList: Blog[] = [];
      let notifList: Notification[] = [];

      // 1. Contacts
      if (contactsResult.status === 'fulfilled' && contactsResult.value.success && contactsResult.value.data) {
        const data = contactsResult.value.data;
        if ('contacts' in data) {
          contactList = data.contacts || [];
        }
      }

      // 2. Careers – admin endpoint returns { success, data: { careers, pagination } }
      if (careersResult.status === 'fulfilled' && careersResult.value.success && careersResult.value.data) {
        const data = careersResult.value.data;
        if (data.careers && Array.isArray(data.careers)) {
          careerList = data.careers;
        }
      }

      // 3. Applications
      if (applicationsResult.status === 'fulfilled' && applicationsResult.value.success && applicationsResult.value.data) {
        appList = applicationsResult.value.data.applications || [];
      }

      // 4. Blogs – admin endpoint returns { success, data: { blogs, pagination } }
      if (blogsResult.status === 'fulfilled' && blogsResult.value.success && blogsResult.value.data) {
        const data = blogsResult.value.data;
        if (data.blogs && Array.isArray(data.blogs)) {
          blogList = data.blogs;
        }
      }

      // 5. Notifications
      if (notificationsResult.status === 'fulfilled' && Array.isArray(notificationsResult.value)) {
        notifList = notificationsResult.value;
      }

      // Compute stats
      const statsData: DashboardStatsType = {
        totalContacts: contactList.length,
        unreadContacts: contactList.filter((c) => c.is_read === 0).length,
        totalCareers: careerList.length,
        openCareers: careerList.filter((c) => c.status === 'Open').length,
        totalApplications: appList.length,
        pendingApplications: appList.filter((a) => a.status === 'Pending').length,
        totalBlogs: blogList.length,
        publishedBlogs: blogList.filter((b) => b.status === 'Published').length,
        totalNotifications: notifList.length,
        unreadNotifications: notifList.filter((n) => n.is_read === 0).length,
      };

      setStats(statsData);

      // Map notifications to activities
      const activityList: Activity[] = notifList.map((n) => ({
        id: n.id,
        type: n.type,
        message: n.message,
        timestamp: n.created_at,
        is_read: n.is_read,
      }));
      setActivities(activityList);

    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white border border-gray-100 p-5 rounded-2xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-gold-50 border border-brand-gold-100 flex items-center justify-center shrink-0 text-brand-gold-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-1.5">
              {getGreeting()}, Admin <Sparkles className="w-4 h-4 text-brand-gold-500 animate-pulse" />
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Welcome back to the IM Integrated MultiWorks control hub.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 text-xs font-mono text-gray-600 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="grow sm:grow-0 p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-xl transition-all cursor-pointer flex items-center justify-center"
            title="Refresh statistics"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-brand-gold-500" : ""}`} />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <DashboardStats stats={stats} loading={loading} />

      {/* Charts & Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCharts data={[]} loading={loading} />
        </div>
        <div>
          <RecentActivities activities={activities} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;