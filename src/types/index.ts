export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

export interface AnalyticsData {
  month: string;
  revenue: number;
  users: number;
  conversions: number;
}

export interface DashboardStats {
  totalRevenue: string;
  totalUsers: string;
  conversionRate: string;
  monthlyGrowth: string;
}
