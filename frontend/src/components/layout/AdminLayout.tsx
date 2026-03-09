import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Icon } from '@iconify/react';

const AdminLayout: React.FC = () => {
  const navItems = [
    { to: '/admin', icon: 'lucide:layout-dashboard', label: 'Dashboard' },
    { to: '/admin/clients', icon: 'lucide:users', label: 'Clients' },
    { to: '/admin/queue', icon: 'lucide:list-ordered', label: 'Queue' },
    { to: '/admin/analytics', icon: 'lucide:bar-chart-3', label: 'Analytics' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="w-60 bg-slate-50 border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6">
          <span className="text-primary font-bold text-xl tracking-tight">Precision Cuts</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-slate-200 text-primary font-semibold' 
                    : 'text-slate-800 hover:bg-slate-200'
                }`
              }
            >
              <Icon icon={item.icon} className="text-xl" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
          
          <div className="pt-4 mt-4 border-t border-slate-200">
            <NavLink
              to="/admin/settings"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                  isActive ? 'bg-slate-200 text-primary' : 'text-slate-800 hover:bg-slate-200'
                }`
              }
            >
              <Icon icon="lucide:settings" className="text-xl" />
              <span className="font-medium">Settings</span>
            </NavLink>
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;