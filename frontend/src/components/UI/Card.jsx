import React from 'react';
import clsx from 'clsx';

export function Card({
  children,
  className = '',
  hover = true,
  gradient = false,
  padding = 'p-6',
  ...props
}) {
  return (
    <div
      className={clsx(
        'rounded-2xl shadow-soft-lg transition-all duration-300',
        'bg-white dark:bg-neutral-800',
        gradient && 'bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-neutral-800 dark:to-neutral-700',
        hover && 'hover:shadow-soft-lg hover:scale-[1.02]',
        padding,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={clsx('flex items-center justify-between mb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '', ...props }) {
  return (
    <h3
      className={clsx(
        'text-lg font-semibold text-neutral-900 dark:text-white',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardContent({ children, className = '', ...props }) {
  return (
    <div className={clsx('space-y-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div
      className={clsx(
        'flex items-center justify-between pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-700',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
