import React from "react";
import { Mail, FileText, Briefcase, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { DashboardStats as StatsType } from "../../../types/dashboard";

interface DashboardStatsProps {
  stats: StatsType | null;
  loading: boolean;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats, loading }) => {
  const cards = [
    {
      title: "Contact Inquiries",
      value: stats?.totalContactQueries ?? 0,
      subtext: `${stats?.unreadQueries ?? 0} unread queries pending`,
      icon: Mail,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      alert: (stats?.unreadQueries ?? 0) > 0,
    },
    {
      title: "Published Blogs",
      value: stats?.publishedBlogs ?? 0,
      subtext: `Total created: ${stats?.totalBlogs ?? 0}`,
      icon: FileText,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      alert: false,
    },
    {
      title: "Open Careers",
      value: stats?.openPositions ?? 0,
      subtext: `Total jobs list: ${stats?.careerPosts ?? 0}`,
      icon: Briefcase,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      alert: false,
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="bg-white border border-gray-100 p-5 rounded-2xl animate-pulse space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2 w-2/3">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-8 bg-gray-200 rounded w-1/3" />
              </div>
              <div className="h-10 w-10 bg-gray-200 rounded-lg" />
            </div>
            <div className="h-3 bg-gray-200 rounded w-4/5" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-none">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className={`bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden ${
              card.alert ? "border-amber-200 ring-2 ring-amber-50" : "border-gray-100"
            }`}
          >
            {/* Header / Value */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono uppercase text-gray-500 tracking-wider font-semibold">
                  {card.title}
                </p>
                <h4 className="text-3xl font-display font-extrabold text-gray-900 mt-1.5">
                  {card.value}
                </h4>
              </div>
              
              <div className={`p-3 rounded-xl border shrink-0 ${card.iconColor}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            {/* Subtext and alerts */}
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2">
              <span className={`text-xs font-medium ${card.alert ? "text-amber-600 font-semibold" : "text-gray-500"}`}>
                {card.subtext}
              </span>
              {card.alert && (
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardStats;
