export interface DashboardStats {
  totalContactQueries: number;
  unreadQueries: number;
  totalBlogs: number;
  publishedBlogs: number;
  careerPosts: number;
  openPositions: number;
}

export interface ActivityLog {
  id: number;
  type: "blog" | "contact" | "career";
  action: string;
  details: string;
  timestamp: string;
}

export interface ChartData {
  month: string;
  queries: number;
  blogs: number;
  careers: number;
}
