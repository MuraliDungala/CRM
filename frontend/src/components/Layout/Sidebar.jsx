import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BarChart3,
  Zap,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Building2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Sales Leads', path: '/dashboard/leads', icon: Briefcase },
  { label: 'Support Tickets', path: '/dashboard/tickets', icon: MessageSquare },
  { label: 'Customers', path: '/dashboard/customers', icon: Users },
  { label: 'Clients', path: '/dashboard/clients', icon: Building2 },
  { label: 'Tasks', path: '/dashboard/tasks', icon: CheckSquare },
  { label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  { label: 'AI Features', path: '/dashboard/ai', icon: Zap },
];

export function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: isOpen ? 280 : 80 }}
        transition={{ duration: 0.3 }}
        className={clsx(
          'hidden md:flex flex-col h-screen',
          'bg-gradient-to-br from-primary-600 to-secondary-600',
          'border-r border-primary-700',
          'fixed left-0 top-0 z-40',
          'shadow-soft-lg'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="text-white font-bold text-lg">CRM</span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? (
              <ChevronLeft size={20} className="text-white" />
            ) : (
              <ChevronRight size={20} className="text-white" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <motion.div key={item.path} whileHover={{ x: isOpen ? 4 : 0 }}>
                <Link
                  to={item.path}
                  className={clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-xl',
                    'transition-all duration-300',
                    active
                      ? 'bg-white/20 text-white shadow-soft'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  )}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="text-sm font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {active && (
                    <motion.div
                      layoutId="active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-lg"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <div className={clsx(
            'flex items-center gap-3 p-3 rounded-xl',
            'bg-white/10 text-white/70 hover:text-white hover:bg-white/20',
            'transition-all duration-300 cursor-pointer'
          )}>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              U
            </div>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium"
                >
                  User Menu
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </>
  );
}
