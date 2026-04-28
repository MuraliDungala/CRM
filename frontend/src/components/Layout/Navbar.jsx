import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Menu, LogOut, Settings, User, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../UI/Button';
import api from '../../utils/secureApi';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000); // Polling every minute
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get(`${API_BASE}/notifications`);
      setNotifications(res.data);
    } catch (e) {
      console.error('Notify fetch error:', e);
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch(`${API_BASE}/notifications/read-all`);
      fetchNotifications();
    } catch (e) {
      console.error('Mark read error:', e);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={clsx(
        'sticky top-0 z-30',
        'bg-white/70 dark:bg-neutral-800/70 backdrop-blur-xl',
        'border-b border-neutral-200 dark:border-neutral-700',
        'shadow-soft'
      )}
    >
      <div className="px-4 md:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <button onClick={onMenuClick} className="md:hidden p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg">
            <Menu size={20} className="text-neutral-600 dark:text-neutral-400" />
          </button>
          <div className="hidden sm:block">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Welcome back</p>
            <p className="text-base font-semibold text-neutral-900 dark:text-white">{user?.firstName || 'Murali'}!</p>
          </div>
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-xl border-2 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-white border-neutral-200 dark:border-neutral-600 focus:ring-2 focus:ring-primary-500 transition-all outline-none" />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-all">
            {isDark ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-neutral-600" />}
          </button>

          <div className="relative">
            <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-all relative">
              <Bell size={20} className="text-neutral-600 dark:text-neutral-400" />
              {unreadCount > 0 && <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />}
            </button>
            {showNotifications && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 mt-2 w-80 rounded-2xl shadow-soft-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <div className="p-4 border-b border-neutral-200 dark:border-neutral-700 flex justify-between items-center">
                  <h3 className="font-semibold text-neutral-900 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && <button onClick={markAllRead} className="text-xs text-primary-600 hover:underline">Mark all read</button>}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={clsx('p-4 border-b border-neutral-100 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors', !n.isRead && 'bg-primary-50/30 dark:bg-primary-900/10')}>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">{n.title}</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">{n.message}</p>
                      <p className="text-[10px] text-neutral-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                    </div>
                  ))}
                  {notifications.length === 0 && <div className="p-8 text-center text-neutral-500 text-sm">No notifications</div>}
                </div>
              </motion.div>
            )}
          </div>

          <div className="relative">
            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-all">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">{user?.firstName?.charAt(0) || 'M'}</div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-neutral-900 dark:text-white">{user?.firstName || 'Murali'}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{typeof user?.role === 'object' ? user.role.name : (user?.role || 'Admin')}</p>
              </div>
            </button>
            {showProfileMenu && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 mt-2 w-56 rounded-2xl shadow-soft-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
                  <p className="font-semibold text-neutral-900 dark:text-white">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{user?.email}</p>
                </div>
                <div className="p-2 space-y-1">
                  <ProfileMenuItem icon={User} label="Profile" onClick={() => { setShowProfileMenu(false); navigate('/dashboard/profile'); }} />
                  <ProfileMenuItem icon={Settings} label="Settings" onClick={() => { setShowProfileMenu(false); navigate('/dashboard/settings'); }} />
                  <div className="h-px bg-neutral-200 dark:bg-neutral-700 my-2" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <LogOut size={16} /><span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function ProfileMenuItem({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
      <Icon size={16} /><span className="text-sm font-medium">{label}</span>
    </button>
  );
}
