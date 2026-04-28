import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Lock, User, Bell, Palette, Shield, Eye, EyeOff, Save, Check } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '../context/ThemeContext';

function Settings() {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  // Profile form
  const [profileForm, setProfileForm] = useState({
    firstName: 'Murali',
    lastName: 'Admin',
    email: 'murali@example.com',
    phone: '+91 98765 43210',
    company: 'CRM System',
  });

  // Password form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailLeads: true,
    emailTickets: true,
    emailDeals: false,
    pushLeads: true,
    pushTickets: false,
    pushDeals: true,
  });

  const handleProfileSave = () => {
    console.log('💾 Saving profile settings:', profileForm);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    console.log('🔑 Changing password...');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile Info', icon: User },
    { id: 'password', label: 'Change Password', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-primary-600" />
          Settings
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 mt-1">
          Manage your account settings, security, and preferences
        </p>
      </div>

      {/* Success Toast */}
      {saved && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2 px-4 py-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl text-emerald-700 dark:text-emerald-300"
        >
          <Check className="w-5 h-5" />
          <span className="font-medium">Settings saved successfully!</span>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft border border-neutral-200 dark:border-neutral-700 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                id={`settings-tab-${tab.id}`}
                className={clsx(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-700'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft border border-neutral-200 dark:border-neutral-700 p-6 lg:p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Update Profile Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'First Name', key: 'firstName' },
                    { label: 'Last Name', key: 'lastName' },
                    { label: 'Email Address', key: 'email', type: 'email', span: true },
                    { label: 'Phone Number', key: 'phone' },
                    { label: 'Company', key: 'company' },
                  ].map((field) => (
                    <div key={field.key} className={field.span ? 'sm:col-span-2' : ''}>
                      <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type || 'text'}
                        value={profileForm[field.key]}
                        onChange={(e) => setProfileForm({ ...profileForm, [field.key]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleProfileSave}
                    id="save-profile-btn"
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-500 shadow-lg shadow-primary-500/25 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Change Password</h2>
                <div className="max-w-md space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        placeholder="Enter current password"
                        className="w-full px-4 py-3 pr-11 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        placeholder="Enter new password"
                        className="w-full px-4 py-3 pr-11 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      placeholder="Confirm new password"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <button
                    onClick={handlePasswordChange}
                    id="change-password-btn"
                    className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-500 shadow-lg shadow-primary-500/25 transition-all"
                  >
                    <Lock className="w-4 h-4" />
                    Update Password
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Email — New Leads', key: 'emailLeads', desc: 'Get notified when a new lead is assigned' },
                    { label: 'Email — Support Tickets', key: 'emailTickets', desc: 'Updates on ticket status changes' },
                    { label: 'Email — Deal Updates', key: 'emailDeals', desc: 'Notify when deals move through pipeline' },
                    { label: 'Push — New Leads', key: 'pushLeads', desc: 'Browser notification for new leads' },
                    { label: 'Push — Support Tickets', key: 'pushTickets', desc: 'Browser notification for ticket updates' },
                    { label: 'Push — Deal Updates', key: 'pushDeals', desc: 'Browser notification for deal changes' },
                  ].map((pref) => (
                    <div key={pref.key} className="flex items-center justify-between py-3 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-white text-sm">{pref.label}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{pref.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications({ ...notifications, [pref.key]: !notifications[pref.key] })}
                        className={clsx(
                          'w-11 h-6 rounded-full transition-colors duration-200 relative',
                          notifications[pref.key] ? 'bg-primary-600' : 'bg-neutral-300 dark:bg-neutral-600'
                        )}
                      >
                        <div className={clsx(
                          'w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-200',
                          notifications[pref.key] ? 'translate-x-6' : 'translate-x-1'
                        )} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Appearance</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => { if (isDark) toggleTheme(); }}
                    className={clsx(
                      'p-6 rounded-xl border-2 text-left transition-all',
                      !isDark
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
                    )}
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-3">
                      <span className="text-2xl">☀️</span>
                    </div>
                    <p className="font-bold text-neutral-900 dark:text-white">Light Mode</p>
                    <p className="text-sm text-neutral-500 mt-1">Clean, bright interface</p>
                  </button>
                  <button
                    onClick={() => { if (!isDark) toggleTheme(); }}
                    className={clsx(
                      'p-6 rounded-xl border-2 text-left transition-all',
                      isDark
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
                    )}
                  >
                    <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center mb-3">
                      <span className="text-2xl">🌙</span>
                    </div>
                    <p className="font-bold text-neutral-900 dark:text-white">Dark Mode</p>
                    <p className="text-sm text-neutral-500 mt-1">Easy on the eyes</p>
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Security Settings</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account', status: 'Disabled', statusColor: 'text-amber-600' },
                    { label: 'Login History', desc: 'View recent login activity', status: 'View', statusColor: 'text-primary-600' },
                    { label: 'Active Sessions', desc: 'Manage your active sessions', status: '1 Active', statusColor: 'text-emerald-600' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-700/30 rounded-xl">
                      <div>
                        <p className="font-semibold text-neutral-900 dark:text-white text-sm">{item.label}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{item.desc}</p>
                      </div>
                      <span className={`text-sm font-semibold ${item.statusColor}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Settings;
