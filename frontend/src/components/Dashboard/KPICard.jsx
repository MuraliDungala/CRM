import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function KPICard({
  title,
  value,
  trend,
  unit = '',
  icon: Icon = null,
  iconBgColor = 'from-primary-500 to-primary-600',
  description,
  animation = true,
}) {
  const isPositive = trend >= 0;

  const CardComponent = animation ? motion.div : 'div';
  const animationProps = animation
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        whileHover: { y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
        transition: { duration: 0.3 },
      }
    : {};

  return (
    <CardComponent
      className={clsx(
        'rounded-2xl p-6 transition-all duration-300',
        'bg-white dark:bg-neutral-800',
        'border border-neutral-200 dark:border-neutral-700',
        'shadow-soft hover:shadow-soft-lg'
      )}
      {...animationProps}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            {title}
          </p>
        </div>
        {Icon && (
          <div
            className={clsx(
              'p-3 rounded-xl bg-gradient-to-br',
              iconBgColor,
              'text-white'
            )}
          >
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
            {value}
          </span>
          {unit && (
            <span className="text-lg text-neutral-600 dark:text-neutral-400">
              {unit}
            </span>
          )}
        </div>

        {description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {description}
          </p>
        )}
      </div>

      {trend !== undefined && (
        <div className={clsx(
          'mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700',
          'flex items-center gap-2'
        )}>
          {isPositive ? (
            <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
          ) : (
            <TrendingDown size={16} className="text-red-600 dark:text-red-400" />
          )}
          <span className={clsx(
            'text-sm font-medium',
            isPositive
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          )}>
            {isPositive ? '+' : ''}{trend}% vs last month
          </span>
        </div>
      )}
    </CardComponent>
  );
}

export function KPIGrid({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {children}
    </div>
  );
}

export function StatBox({
  label,
  value,
  change,
  icon: Icon = null,
  color = 'primary',
}) {
  const colorClasses = {
    primary: 'from-primary-500 to-primary-600 text-primary-600 dark:text-primary-400',
    secondary: 'from-secondary-500 to-secondary-600 text-secondary-600 dark:text-secondary-400',
    success: 'from-green-500 to-green-600 text-green-600 dark:text-green-400',
    warning: 'from-yellow-500 to-yellow-600 text-yellow-600 dark:text-yellow-400',
    danger: 'from-red-500 to-red-600 text-red-600 dark:text-red-400',
  };

  return (
    <div className={clsx(
      'rounded-2xl p-4 bg-gradient-to-br',
      colorClasses[color],
      'text-white shadow-soft hover:shadow-soft-lg transition-all duration-300'
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm opacity-90 mb-1">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
          {change && (
            <p className="text-xs opacity-80 mt-2">{change}</p>
          )}
        </div>
        {Icon && <Icon size={24} className="opacity-80" />}
      </div>
    </div>
  );
}
