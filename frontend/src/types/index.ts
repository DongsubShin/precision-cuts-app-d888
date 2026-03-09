export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  lastVisit?: string;
  totalSpent: number;
}

export interface QueueEntry {
  id: string;
  clientName: string;
  serviceName: string;
  estimatedWaitMinutes: number;
  status: 'waiting' | 'in-progress' | 'completed';
  joinedAt: string;
}

export interface DashboardStats {
  todayRevenue: number;
  activeQueueCount: number;
  pendingAppointments: number;
  clientRetentionRate: number;
}