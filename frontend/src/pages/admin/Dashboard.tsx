import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Icon } from '@iconify/react';
import apiClient from '../../services/api/api-client';
import { DashboardStats } from '../../types';

const Dashboard: React.FC = () => {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const { data } = await apiClient.get('/admin/stats');
      return data;
    }
  });

  if (isLoading) return <div className="animate-pulse">Loading dashboard...</div>;

  const cards = [
    { label: "Today's Revenue", value: `$${stats?.todayRevenue || 0}`, icon: 'lucide:dollar-sign', color: 'text-green-600' },
    { label: 'Active Queue', value: stats?.activeQueueCount || 0, icon: 'lucide:users', color: 'text-blue-600' },
    { label: 'Appointments', value: stats?.pendingAppointments || 0, icon: 'lucide:calendar', color: 'text-purple-600' },
    { label: 'Retention', value: `${stats?.clientRetentionRate || 0}%`, icon: 'lucide:trending-up', color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-slate-50 ${card.color}`}>
                <Icon icon={card.icon} className="text-2xl" />
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">{card.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Placeholder for charts or lists as seen in design */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
          <h3 className="font-bold text-slate-900 mb-4">Recent Activity</h3>
          <div className="text-slate-400 text-center mt-20">Activity data will appear here</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
          <h3 className="font-bold text-slate-900 mb-4">Upcoming Appointments</h3>
          <div className="text-slate-400 text-center mt-20">No upcoming appointments</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;