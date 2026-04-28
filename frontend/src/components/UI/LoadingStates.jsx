import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export function Skeleton({
  width = 'w-full',
  height = 'h-4',
  className = '',
  count = 1,
  ...props
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={clsx(
            'rounded-lg',
            'bg-neutral-200 dark:bg-neutral-700',
            width,
            height,
            i > 0 && 'mt-2',
            className
          )}
          {...props}
        />
      ))}
    </>
  );
}

export function CardSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
      <Skeleton height="h-6" width="w-1/3" className="mb-4" />
      <Skeleton height="h-4" width="w-full" className="mb-2" />
      <Skeleton height="h-4" width="w-2/3" />
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
      <div className="p-6 space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton width="w-12" height="h-4" className="flex-shrink-0" />
            <Skeleton width="w-1/4" height="h-4" />
            <Skeleton width="w-1/4" height="h-4" />
            <Skeleton width="w-1/4" height="h-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 px-6"
    >
      {Icon && (
        <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-900/20 mb-4">
          <Icon size={32} className="text-primary-600 dark:text-primary-400" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-neutral-600 dark:text-neutral-400 text-center max-w-md mb-6">
        {description}
      </p>
      {action && <div>{action}</div>}
    </motion.div>
  );
}

export function LoadingSpinner({ size = 'md', fullScreen = false }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const spinner = (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={clsx(
        'rounded-full border-4',
        'border-primary-200 dark:border-primary-900',
        'border-t-primary-600 dark:border-t-primary-400',
        sizeClasses[size]
      )}
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/20 dark:bg-black/40 z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
}

export function ProgressBar({ value, max = 100, animated = true, label }) {
  const percentage = (value / max) * 100;

  return (
    <div>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-neutral-900 dark:text-white">
            {label}
          </span>
          <span className="text-sm text-neutral-600 dark:text-neutral-400">
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={animated ? { duration: 0.5 } : { duration: 0 }}
          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
        />
      </div>
    </div>
  );
}

export function Toast({
  message,
  type = 'info',
  duration = 3000,
  onClose,
}) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-primary-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={clsx(
        'fixed top-4 right-4 px-6 py-3 rounded-xl text-white shadow-soft-lg',
        typeClasses[type]
      )}
    >
      {message}
    </motion.div>
  );
}
