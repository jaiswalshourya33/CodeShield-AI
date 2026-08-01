import React from 'react';
import { useApp } from '../../context/AppContext';
import { ActivePage } from '../../types';
import {
  LayoutDashboard,
  FolderGit2,
  PlusCircle,
  History,
  FileText,
  Sparkles,
  Settings,
  Users,
  Crown,
  Shield,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { motion } from 'motion/react';

interface NavItemProps {
  id: ActivePage;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export const Sidebar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    isMobileDrawerOpen,
    setIsMobileDrawerOpen,
    user,
    addToast
  } = useApp();

  const mainNavItems: NavItemProps[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />
    },
    {
      id: 'repositories',
      label: 'Repositories',
      icon: <FolderGit2 className="w-4 h-4 shrink-0" />
    },
    {
      id: 'new-scan',
      label: 'New Scan',
      icon: <PlusCircle className="w-4 h-4 shrink-0" />
    },
    {
      id: 'scan-history',
      label: 'Scan History',
      icon: <History className="w-4 h-4 shrink-0" />
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: <FileText className="w-4 h-4 shrink-0" />
    },
    {
      id: 'ai-assistant',
      label: 'AI Assistant',
      icon: <Sparkles className="w-4 h-4 shrink-0" />
    }
  ];

  const secondaryNavItems: NavItemProps[] = [
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4 shrink-0" />
    },
    {
      id: 'team',
      label: 'Team',
      icon: <Users className="w-4 h-4 shrink-0" />
    }
  ];

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setIsMobileDrawerOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col sticky top-0 h-screen transition-all duration-300 ease-in-out border-r border-slate-200/80 bg-[#F8F9FD] z-40 select-none ${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 flex items-center justify-between h-20">
          <div
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-3 cursor-pointer group overflow-hidden"
          >
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-tight text-slate-900 leading-none mb-1">
                  CodeShield AI
                </span>
                <span className="text-[10px] text-slate-400 font-medium leading-none">
                  Secure your code. Ship with confidence.
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 px-3 py-2 space-y-6 overflow-y-auto">
          {/* Main Items */}
          <div className="space-y-1">
            {mainNavItems.map(item => {
              const isActive = activePage === item.id || (item.id === 'scan-history' && activePage === 'scan-report');

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-100/70 text-indigo-700 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className={`${isActive ? 'text-indigo-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                    {item.icon}
                  </div>

                  {!isSidebarCollapsed && (
                    <span className="flex-1 text-left tracking-wide">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Secondary Items */}
          <div className="pt-4 border-t border-slate-200/60 space-y-1">
            {secondaryNavItems.map(item => {
              const isActive = activePage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-100/70 text-indigo-700 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className={`${isActive ? 'text-indigo-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                    {item.icon}
                  </div>

                  {!isSidebarCollapsed && (
                    <span className="flex-1 text-left tracking-wide">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Upgrade to Pro Banner */}
        {!isSidebarCollapsed && (
          <div className="p-3 mx-3 my-2">
            <div className="p-4 rounded-2xl bg-gradient-to-b from-indigo-50/90 to-purple-50/70 border border-indigo-100 shadow-2xs space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <Crown className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>Upgrade to Pro</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Unlock advanced scanning, AI recommendations and more.
              </p>
              <button
                onClick={() =>
                  addToast({
                    type: 'info',
                    title: 'Pro Upgrade Requested',
                    message: 'CodeShield Enterprise plan tier activated.'
                  })
                }
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all text-center block mt-1"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        )}

        {/* User Footer Profile */}
        {!isSidebarCollapsed && (
          <div className="p-3 mx-3 mb-3 border-t border-slate-200/60">
            <button
              onClick={() => handleNavClick('profile')}
              className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                  alt="Alex Mercer"
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div className="flex flex-col text-left min-w-0">
                  <span className="font-bold text-xs text-slate-900 truncate">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    {user.email}
                  </span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 shrink-0" />
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs transition-opacity"
          />

          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-72 max-w-[80vw] bg-[#F8F9FD] h-full shadow-2xl flex flex-col p-4 border-r border-indigo-100"
          >
            <div className="flex items-center justify-between pb-4 border-b border-indigo-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900">CodeShield AI</span>
              </div>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-2 flex-1 overflow-y-auto">
              {[...mainNavItems, ...secondaryNavItems].map(item => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

