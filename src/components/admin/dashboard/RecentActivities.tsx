import React from "react";
import { Link } from "react-router-dom";
import { PlusCircle, UserPlus, FileText, ArrowRight, Mail } from "lucide-react";
import { ActivityLog } from "../../../types/dashboard";

interface RecentActivitiesProps {
  activities: ActivityLog[];
  loading: boolean;
}

export const RecentActivities: React.FC<RecentActivitiesProps> = ({ activities, loading }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "blog":
        return <FileText className="w-4 h-4 text-blue-600" />;
      case "contact":
        return <Mail className="w-4 h-4 text-emerald-600" />;
      case "career":
        return <PlusCircle className="w-4 h-4 text-amber-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case "blog":
        return "bg-blue-50 border-blue-100";
      case "contact":
        return "bg-emerald-50 border-emerald-100";
      case "career":
        return "bg-amber-50 border-amber-100";
      default:
        return "bg-gray-50 border-gray-100";
    }
  };

  if (loading) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4 animate-pulse">
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4" />
        {[1, 2, 3, 4].map((idx) => (
          <div key={idx} className="flex gap-3 py-3 border-b border-gray-50">
            <div className="h-8 w-8 bg-gray-200 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 rounded w-1/3" />
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide font-mono">
            Recent System Activities
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Real-time feed of events across active system resources.
          </p>
        </div>
      </div>

      <div className="divide-y divide-gray-50">
        {activities.length === 0 ? (
          <p className="text-xs text-gray-400 py-6 text-center">
            No system logs recorded.
          </p>
        ) : (
          activities.map((activity) => (
            <div key={activity.id + "-" + activity.type} className="flex gap-4 py-3.5 first:pt-0 last:pb-0 items-start">
              <div className={`p-2 rounded-xl border shrink-0 ${getBgColor(activity.type)}`}>
                {getIcon(activity.type)}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start gap-4">
                  <span className="text-xs font-semibold text-gray-900 leading-tight">
                    {activity.action}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 shrink-0">
                    {new Date(activity.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {activity.details}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-gray-50 pt-4 mt-4 flex justify-between items-center text-xs">
        <span className="text-gray-400 font-mono text-[10px] uppercase">
          Live Operational Logs
        </span>
        <div className="flex gap-3 text-brand-blue-600 font-semibold">
          <Link to="/admin/contacts" className="hover:underline flex items-center gap-0.5">
            Queries <ArrowRight className="w-3 h-3" />
          </Link>
          <Link to="/admin/blogs" className="hover:underline flex items-center gap-0.5">
            Blogs <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecentActivities;
