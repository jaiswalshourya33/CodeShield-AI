import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Shield,
  Bell,
  CheckCircle2,
  Clock,
  Laptop,
  Lock,
  Edit3,
  Save,
  X,
  History,
  Key,
  Smartphone,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, updateUser, addToast } = useApp();

  // Profile Form Edit Mode State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(user.name || 'Shourya Singh');
  const [username, setUsername] = useState('shourya_dev');
  const [email, setEmail] = useState(user.email || 'shourya@example.com');
  const [organization, setOrganization] = useState(user.company || 'Personal Workspace');
  const [timezone, setTimezone] = useState('Asia/Kolkata (GMT +05:30)');
  const [memberSince] = useState('Jan 12, 2026');
  const [bio, setBio] = useState('Building secure software, one scan at a time.');

  // Notification Toggles State
  const [notifications, setNotifications] = useState({
    critical: true,
    scanCompleted: true,
    weeklyReport: true,
    aiRecs: true,
    productUpdates: false
  });

  // Modals / Interactive States
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [showSessionsModal, setShowSessionsModal] = useState(false);

  // Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    addToast({
      type: 'info',
      title: 'Preference Saved',
      message: 'Notification preferences updated.'
    });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: fullName,
      email: email,
      company: organization
    });
    setIsEditingProfile(false);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      addToast({
        type: 'error',
        title: 'Password Mismatch',
        message: 'New password and confirmation do not match.'
      });
      return;
    }
    setShowPasswordModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    addToast({
      type: 'success',
      title: 'Password Updated',
      message: 'Your account password has been updated successfully.'
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* 1. TOP HERO WELCOME BANNER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Avatar & User Info */}
        <div className="flex items-center gap-5">
          <div className="relative shrink-0">
            <img
              src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-indigo-50 border-2 border-white shadow-sm"
            />
            <div className="absolute bottom-1 right-1 p-1 bg-emerald-500 rounded-full ring-2 ring-white" title="Active Now" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Welcome back, {fullName.split(' ')[0]}! 👋
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Manage your profile, security settings and developer integrations.
            </p>

            <div className="flex items-center gap-3 pt-1 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Email Verified
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Account ID: CS-8932184
              </span>
            </div>
          </div>
        </div>

        {/* Right: Profile Completion & System Meta Status */}
        <div className="lg:w-80 p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-100 flex flex-col justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-700">Profile Completion</span>
              <span className="text-base font-extrabold text-indigo-600">92%</span>
            </div>
            <div className="w-full bg-slate-200/70 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 h-full rounded-full w-[92%]" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5 font-medium">Almost there! Keep it up.</p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <div>
                <span className="block text-[10px] text-slate-400 font-medium">Last Login</span>
                <span className="font-semibold text-slate-700">Today • 10:42 AM</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Laptop className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <div>
                <span className="block text-[10px] text-slate-400 font-medium">Current Device</span>
                <span className="font-semibold text-slate-700">Chrome • Windows</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN 2x2 CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CARD 1: PROFILE INFORMATION */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100/80">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Profile Information</h3>
                  <p className="text-xs text-slate-500">Update your personal and organization details</p>
                </div>
              </div>

              {!isEditingProfile && (
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Profile
                </button>
              )}
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-xs">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-xs">Username</label>
                    <input
                      type="text"
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-xs">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 text-xs">Organization</label>
                    <input
                      type="text"
                      value={organization}
                      onChange={e => setOrganization(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold text-slate-700 text-xs">Timezone</label>
                    <input
                      type="text"
                      value={timezone}
                      onChange={e => setTimezone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold text-slate-700 text-xs">Bio</label>
                    <textarea
                      rows={2}
                      value={bio}
                      onChange={e => setBio(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Full Name</span>
                  <span className="font-bold text-slate-900">{fullName}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Username</span>
                  <span className="font-mono text-slate-800 font-semibold">{username}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Email Address</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">{email}</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200/80">
                      Verified
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Organization</span>
                  <span className="font-semibold text-slate-900">{organization}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Timezone</span>
                  <span className="text-slate-700 font-medium">{timezone}</span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                  <span className="text-slate-500 font-medium">Member Since</span>
                  <span className="text-slate-700 font-medium">{memberSince}</span>
                </div>

                <div className="flex items-start justify-between py-1.5">
                  <span className="text-slate-500 font-medium shrink-0">Bio</span>
                  <span className="text-slate-800 text-right font-medium max-w-[220px]">{bio}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CARD 2: ACCOUNT SECURITY */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-5">
              <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100/80">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Account Security</h3>
                <p className="text-xs text-slate-500">Manage your password and security settings</p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">Password</span>
                  <span className="text-slate-400 font-mono text-xs">•••••••••</span>
                </div>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Change
                </button>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">Two Factor Authentication</span>
                  <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold border border-rose-200">
                    Disabled
                  </span>
                </div>
                <button
                  onClick={() => setShowTwoFactorModal(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Enable
                </button>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <span className="font-bold text-slate-800 block">Active Sessions</span>
                  <span className="text-indigo-600 font-bold text-xs">2 sessions</span>
                </div>
                <button
                  onClick={() => setShowSessionsModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Manage
                </button>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="font-bold text-slate-800">Last Password Change</span>
                <span className="text-slate-500 font-medium">15 days ago</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-indigo-50/50 border border-indigo-100/80 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
            <p className="text-[11px] text-slate-600 font-medium">
              Your account is guarded by SOC2 Type II standard encryption and AI behavioral threat analysis.
            </p>
          </div>
        </div>

        {/* CARD 3: NOTIFICATION PREFERENCES */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100/80">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Notification Preferences</h3>
              <p className="text-xs text-slate-500">Choose how you want to be notified</p>
            </div>
          </div>

          <div className="space-y-3.5 text-xs sm:text-sm">
            {/* 1. Critical Vulnerabilities */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="font-bold text-slate-900 block">Critical Vulnerabilities</span>
                <span className="text-slate-400 text-xs">Instant email</span>
              </div>
              <button
                onClick={() => toggleNotification('critical')}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${notifications.critical ? 'bg-indigo-600' : 'bg-slate-200'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${notifications.critical ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* 2. Scan Completed */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="font-bold text-slate-900 block">Scan Completed</span>
                <span className="text-slate-400 text-xs">Email notification</span>
              </div>
              <button
                onClick={() => toggleNotification('scanCompleted')}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${notifications.scanCompleted ? 'bg-indigo-600' : 'bg-slate-200'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${notifications.scanCompleted ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* 3. Weekly Security Report */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="font-bold text-slate-900 block">Weekly Security Report</span>
                <span className="text-slate-400 text-xs">Every Monday</span>
              </div>
              <button
                onClick={() => toggleNotification('weeklyReport')}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${notifications.weeklyReport ? 'bg-indigo-600' : 'bg-slate-200'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${notifications.weeklyReport ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* 4. AI Recommendations */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="font-bold text-slate-900 block">AI Recommendations</span>
                <span className="text-slate-400 text-xs">Instant email</span>
              </div>
              <button
                onClick={() => toggleNotification('aiRecs')}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${notifications.aiRecs ? 'bg-indigo-600' : 'bg-slate-200'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${notifications.aiRecs ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* 5. Product Updates */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="font-bold text-slate-900 block">Product Updates</span>
                <span className="text-slate-400 text-xs">Monthly</span>
              </div>
              <button
                onClick={() => toggleNotification('productUpdates')}
                className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${notifications.productUpdates ? 'bg-indigo-600' : 'bg-slate-200'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${notifications.productUpdates ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* CARD 4: RECENT ACCOUNT ACTIVITY */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-4">
              <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100/80">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Recent Account Activity</h3>
                <p className="text-xs text-slate-500">Latest activity on your account</p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-bold text-slate-800">Generated new API token</span>
                </div>
                <span className="text-slate-400 text-xs font-medium">Today, 10:30 AM</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" />
                  <span className="font-bold text-slate-800">Connected GitHub repository</span>
                </div>
                <span className="text-slate-400 text-xs font-medium">Yesterday, 04:15 PM</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-bold text-slate-800">Changed password</span>
                </div>
                <span className="text-slate-400 text-xs font-medium">2 days ago</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" />
                  <span className="font-bold text-slate-800">Ran security scan on users-service</span>
                </div>
                <span className="text-slate-400 text-xs font-medium">4 days ago</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/60 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-bold text-slate-800">Enabled email notifications</span>
                </div>
                <span className="text-slate-400 text-xs font-medium">1 week ago</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              addToast({
                type: 'info',
                title: 'Activity Log',
                message: 'Viewing full audit trail logs...'
              });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors self-start cursor-pointer pt-2"
          >
            <span>View all activity</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* MODAL: CHANGE PASSWORD */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Change Account Password</h3>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ENABLE 2FA */}
      {showTwoFactorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Two-Factor Authentication</h3>
              <button
                onClick={() => setShowTwoFactorModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs sm:text-sm space-y-3">
              <p className="text-slate-600 font-medium">
                Enhance your account security by requiring an authenticator app code (like Google Authenticator or 1Password) upon login.
              </p>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center space-y-2 text-center">
                <Smartphone className="w-8 h-8 text-indigo-600" />
                <span className="font-bold text-slate-900 text-xs">Scan QR Code with Authenticator</span>
                <div className="w-32 h-32 bg-slate-900 rounded-xl flex items-center justify-center text-white font-mono text-[10px] tracking-widest">
                  [ QR CODE ]
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowTwoFactorModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowTwoFactorModal(false);
                  addToast({
                    type: 'success',
                    title: '2FA Enabled',
                    message: 'Two-factor authentication is now active.'
                  });
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Verify & Enable
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ACTIVE SESSIONS */}
      {showSessionsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Active Login Sessions</h3>
              <button
                onClick={() => setShowSessionsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <span>Chrome on Windows</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px]">Current</span>
                  </div>
                  <span className="text-slate-500 text-[11px]">IP: 103.21.14.92 • India</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">Safari on iPhone 15 Pro</div>
                  <span className="text-slate-500 text-[11px]">Last active 3 hours ago</span>
                </div>
                <button
                  onClick={() => {
                    addToast({
                      type: 'warning',
                      title: 'Session Revoked',
                      message: 'Logged out iPhone 15 Pro session.'
                    });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  Revoke
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowSessionsModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
