import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { ChartData } from "../../../types/dashboard";

interface DashboardChartsProps {
  data: ChartData[];
  loading: boolean;
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-6 h-[400px] flex items-center justify-center animate-pulse">
        <div className="text-center space-y-2">
          <div className="h-6 w-32 bg-gray-200 rounded mx-auto" />
          <div className="h-4 w-48 bg-gray-200 rounded mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide font-mono">
            Monthly Operational Metrics
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Visualizes trends across incoming customer queries, insight publishing, and active hiring.
          </p>
        </div>
      </div>

      {/* Recharts Area Plotting */}
      <div className="h-80 w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f7941d" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f7941d" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorBlogs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0a2540" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#0a2540" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorCareers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="#9ca3af" />
            <YAxis tickLine={false} axisLine={false} stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #f3f4f6",
                borderRadius: "12px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
              }}
            />
            <Legend verticalAlign="top" height={36} iconType="circle" />
            
            <Area
              name="Inquiries"
              type="monotone"
              dataKey="queries"
              stroke="#f7941d"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorQueries)"
            />
            <Area
              name="Blogs"
              type="monotone"
              dataKey="blogs"
              stroke="#0a2540"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorBlogs)"
            />
            <Area
              name="Careers"
              type="monotone"
              dataKey="careers"
              stroke="#10b981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCareers)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardCharts;
