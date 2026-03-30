import React, { useContext, useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Target, Calendar, BarChart2, Settings, LogOut, Timer, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const sidebarItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Goals', path: '/goals', icon: Target },
  { name: 'Calendar', path: '/calendar', icon: Calendar },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 },
  { name: 'Pomodoro', path: '/pomodoro', icon: Timer },
];

export default function Layout() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-prime overflow-hidden text-slate-800">
      
      {/* Mobile Header / Hamburger Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2.5 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-800 hover:bg-slate-50 transition-colors"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Premium Sidebar */}
      <aside 
        className={`fixed lg:static top-0 left-0 h-full w-72 bg-white border-r border-slate-200/80 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo / Brand Header */}
        <div className="h-24 flex items-center px-8 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center shadow-md shadow-accent/30">
              <span className="text-white font-black text-xl">S</span>
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">StudySync</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-5 py-8 overflow-y-auto space-y-1.5 custom-scrollbar">
          <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Main Menu</p>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link key={item.name} to={item.path} className="block">
                <div 
                  className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl w-full font-bold transition-all ${
                    isActive 
                      ? 'bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgba(217,78,62,0.1)]' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'text-accent' : 'text-slate-400'} strokeWidth={isActive ? 2.5 : 2} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Area */}
        <div className="p-5 border-t border-slate-100 bg-slate-50/50 shrink-0">
          <Link to="/settings" className="block mb-3">
            <div className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl w-full font-bold transition-all ${
                location.pathname.startsWith('/settings')
                  ? 'bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgba(217,78,62,0.1)]' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Settings size={20} className={location.pathname.startsWith('/settings') ? 'text-accent' : 'text-slate-400'} strokeWidth={location.pathname.startsWith('/settings') ? 2.5 : 2} />
              Settings
            </div>
          </Link>
          
          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold border border-slate-200">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{user?.name || 'User'}</p>
              <p className="text-xs font-medium text-slate-500 truncate">{user?.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2.5 text-slate-400 hover:text-danger hover:bg-danger/10 rounded-xl transition-all"
              title="Logout"
            >
              <LogOut size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main App Content Area */}
      <main className="flex-1 relative overflow-y-auto custom-scrollbar w-full">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-300/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-1/4 w-1/2 h-64 bg-orange-300/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        {/* pt-24 provides spacing for mobile hamburger menu, lg:pt-8 strips it away on desktop */}
        <div className="h-full p-4 pt-24 lg:pt-8 lg:p-10 relative z-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
