import React from 'react';
import clsx from 'clsx';

export function Input({
  label,
  error,
  icon: Icon = null,
  size = 'md',
  className = '',
  fullWidth = false,
  ...props
}) {
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-4 py-3 text-base',
  };

  return (
    <div className={clsx(fullWidth && 'w-full')}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500" size={18} />
        )}
        <input
          className={clsx(
            'w-full rounded-xl border-2 transition-all duration-300',
            'bg-white dark:bg-neutral-800',
            'text-neutral-900 dark:text-white',
            'placeholder-neutral-400 dark:placeholder-neutral-500',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 dark:focus:ring-primary-400',
            'disabled:bg-neutral-100 dark:disabled:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-neutral-200 dark:border-neutral-700 focus:border-primary-500',
            Icon && 'pl-10',
            sizes[size],
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}

export function Textarea({
  label,
  error,
  rows = 4,
  className = '',
  fullWidth = false,
  ...props
}) {
  return (
    <div className={clsx(fullWidth && 'w-full')}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={clsx(
          'w-full rounded-xl border-2 transition-all duration-300',
          'bg-white dark:bg-neutral-800',
          'text-neutral-900 dark:text-white',
          'placeholder-neutral-400 dark:placeholder-neutral-500',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 dark:focus:ring-primary-400',
          'disabled:bg-neutral-100 dark:disabled:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-neutral-200 dark:border-neutral-700 focus:border-primary-500',
          'px-4 py-2.5 text-base',
          'resize-vertical',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}

export function Select({
  label,
  error,
  options = [],
  className = '',
  fullWidth = false,
  ...props
}) {
  return (
    <div className={clsx(fullWidth && 'w-full')}>
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          {label}
        </label>
      )}
      <select
        className={clsx(
          'w-full rounded-xl border-2 transition-all duration-300',
          'bg-white dark:bg-neutral-800',
          'text-neutral-900 dark:text-white',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 dark:focus:ring-primary-400',
          'disabled:bg-neutral-100 dark:disabled:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-neutral-200 dark:border-neutral-700 focus:border-primary-500',
          'px-4 py-2.5 text-base',
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}
