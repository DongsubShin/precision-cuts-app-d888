import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const UserLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 w-full bg-white border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-primary font-bold text-xl">Precision Cuts</Link>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#home" className="text-slate-600 hover:text-primary transition-colors">Home</a>
              <a href="#services" className="text-slate-600 hover:text-primary transition-colors">Services</a>
              <a href="#queue" className="text-slate-600 hover:text-primary transition-colors">Live Queue</a>
              <Link to="/book" className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-red-700 transition-colors">
                Book Now
              </Link>
            </div>
            <div className="md:hidden flex items-center">
              <Icon icon="lucide:menu" className="text-2xl text-primary" />
            </div>
          </div>
        </div>
      </nav>
      <main className="pt-16">
        {children}
      </main>
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400">© 2024 Precision Cuts. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default UserLayout;