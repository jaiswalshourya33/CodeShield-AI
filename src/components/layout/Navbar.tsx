import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Search,
  Plus,
  Menu,
  Bot,
  User,
  LogOut,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const {
    setActivePage,
    user,
    openAiAssistant,
    setIsMobileDrawerOpen,
    addToast
  } = useApp();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Section: Mobile Menu Toggle + Global Search Bar */}
        <div className="flex items-center gap-3 flex-1 max-w-xl">
          <button
            onClick={() => setIsMobileDrawerOpen(true)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Input Box */}
          <div className="relative w-full hidden sm:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search repositories, files, scans..."
              className="w-full pl-10 pr-20 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
            <span className="absolute right-3 top-2 px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono text-slate-400 shadow-2xs">
              Ctrl + K
            </span>
          </div>
        </div>

        {/* Right Section: Header Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* New Scan Primary Button */}
          <button
            onClick={() => setActivePage('new-scan')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Scan</span>
          </button>

          {/* Ask AI Secondary Button */}
          <button
            onClick={() => openAiAssistant()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50/80 text-indigo-900 border border-slate-200/80 transition-all text-xs font-bold"
            title="Open AI Security Assistant"
          >
            <Bot className="w-4 h-4 text-indigo-600" />
            <span>Ask AI</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-600 transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                3
              </span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Notifications
                  </h4>
                  <span className="text-[10px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold">
                    3 Active Alerts
                  </span>
                </div>
                <div className="py-2 space-y-2">
                  <div className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 transition-colors text-xs border border-slate-100">
                    <p className="font-bold text-slate-900">Critical vulnerability detected</p>
                    <p className="text-slate-500 text-[11px]">Hardcoded secret found in auth_middleware.ts</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">15 mins ago</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 transition-colors text-xs border border-slate-100">
                    <p className="font-bold text-slate-900">SQL Injection Threat</p>
                    <p className="text-slate-500 text-[11px]">user_repository.js has unsanitized query parameters.</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">1 hour ago</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 transition-colors text-xs border border-slate-100">
                    <p className="font-bold text-slate-900">Compliance Audit Passed</p>
                    <p className="text-slate-500 text-[11px]">SOC2 Type II rule compliance verified.</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">3 hours ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-1.5 p-1 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <img
                src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-200"
              />
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 text-xs">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="font-bold text-slate-900">{user.name}</p>
                  <p className="text-slate-500 text-[11px] truncate">{user.email}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setActivePage('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-indigo-50 hover:text-indigo-900 flex items-center gap-2 transition-colors font-medium"
                  >
                    <User className="w-4 h-4 text-slate-400" /> Account Settings
                  </button>
                  <button
                    onClick={() => {
                      addToast({
                        type: 'info',
                        title: 'Signed Out',
                        message: 'You have been logged out of CodeShield AI.'
                      });
                      setShowUserMenu(false);
                      if (onLogout) {
                        onLogout();
                      }
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-slate-700 hover:bg-rose-50 hover:text-rose-900 flex items-center gap-2 transition-colors font-medium"
                  >
                    <LogOut className="w-4 h-4 text-slate-400" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
