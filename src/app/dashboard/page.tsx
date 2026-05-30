'use client';

import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react';
import { StatCard } from '@/components/Cards';
import {
  LineChartComponent,
  BarChartComponent,
  PieChartComponent,
} from '@/components/Charts';
import { AnalyticsData } from '@/types';

const analyticsData: AnalyticsData[] = [
  {
    month: 'Jan',
    revenue: 4000,
    users: 2400,
    conversions: 24,
  },
  {
    month: 'Feb',
    revenue: 3000,
    users: 1398,
    conversions: 22,
  },
  {
    month: 'Mar',
    revenue: 2000,
    users: 9800,
    conversions: 29,
  },
  {
    month: 'Apr',
    revenue: 2780,
    users: 3908,
    conversions: 20,
  },
  {
    month: 'May',
    revenue: 1890,
    users: 4800,
    conversions: 21,
  },
  {
    month: 'Jun',
    revenue: 2390,
    users: 3800,
    conversions: 25,
  },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value="$16,940"
          change="12.5%"
          trend="up"
          icon={<DollarSign size={32} />}
        />
        <StatCard
          title="Total Users"
          value="12,456"
          change="8.2%"
          trend="up"
          icon={<Users size={32} />}
        />
        <StatCard
          title="Conversion Rate"
          value="3.24%"
          change="2.1%"
          trend="down"
          icon={<TrendingUp size={32} />}
        />
        <StatCard
          title="Monthly Growth"
          value="18.4%"
          change="5.3%"
          trend="up"
          icon={<BarChart3 size={32} />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChartComponent
          data={analyticsData}
          title="Revenue & Users Trend"
        />
        <BarChartComponent
          data={analyticsData}
          title="Conversions & Revenue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PieChartComponent data={analyticsData} title="Distribution" />

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {[
              {
                title: 'New user signup',
                description: 'John Smith joined',
                time: '2 hours ago',
              },
              {
                title: 'Payment received',
                description: '$2,500 from Acme Corp',
                time: '4 hours ago',
              },
              {
                title: 'System update',
                description: 'Dashboard updated',
                time: '1 day ago',
              },
              {
                title: 'New feature',
                description: 'Dark mode released',
                time: '2 days ago',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-start pb-4 border-b border-gray-200 dark:border-gray-800 last:border-0"
              >
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-500">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
