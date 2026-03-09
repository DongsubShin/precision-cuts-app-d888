import React from 'react';
import UserLayout from '../../components/layout/UserLayout';

const LandingPage: React.FC = () => {
  return (
    <UserLayout>
      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Sharp Looks for the <span className="text-primary">Modern Professional.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                Experience the art of precision grooming. From classic fades to modern styling, our master barbers ensure you leave looking your absolute best.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#book" className="bg-slate-900 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-slate-800 transition-all">
                  Schedule Appointment
                </a>
                <a href="#queue" className="border-2 border-slate-200 text-slate-900 px-8 py-3 rounded-md text-lg font-medium hover:border-primary transition-all">
                  Join Live Queue
                </a>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 relative">
              <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" 
                  alt="Barber Shop" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </UserLayout>
  );
};

export default LandingPage;