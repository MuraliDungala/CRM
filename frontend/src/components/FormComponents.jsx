import React from 'react';
import { AlertCircle, CheckCircle, X } from 'lucide-react';

/**
 * Form Error Alert Component
 */
export const FormAlert = ({ type = 'error', message, onClose }) => {
  if (!message) return null;

  const bgColor = type === 'error' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200';
  const textColor = type === 'error' ? 'text-red-800' : 'text-green-800';
  const iconColor = type === 'error' ? 'text-red-600' : 'text-green-600';
  const Icon = type === 'error' ? AlertCircle : CheckCircle;

  return (
    <div className={`border rounded-lg p-4 ${bgColor} flex items-start gap-3`}>
      <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
      <div className="flex-1">
        <p className={`text-sm font-medium ${textColor}`}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`p-1 hover:bg-gray-200 rounded ${textColor}`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

/**
 * Field Error Message Component
 */
export const FieldError = ({ error, touched }) => {
  if (!error || !touched) return null;

  return (
    <p className="text-red-600 text-xs font-medium mt-1">{error}</p>
  );
};

/**
 * Form Field Wrapper Component
 */
export const FormField = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  error,
  touched,
  onChange,
  onBlur,
  disabled = false,
  required = false,
  children,
  helperText,
  ...props
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value || ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error && touched ? 'border-red-500' : 'border-gray-300'
          }`}
          {...props}
        />
      ) : type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error && touched ? 'border-red-500' : 'border-gray-300'
          }`}
          {...props}
        >
          {children}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value || ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error && touched ? 'border-red-500' : 'border-gray-300'
          }`}
          {...props}
        />
      )}

      {error && touched && <FieldError error={error} touched={true} />}
      {helperText && !error && <p className="text-gray-600 text-xs mt-1">{helperText}</p>}
    </div>
  );
};

/**
 * Secure Form Wrapper Component
 */
export const SecureForm = ({
  onSubmit,
  isSubmitting = false,
  submitError,
  submitSuccess,
  onSubmitErrorDismiss,
  children,
  className = ''
}) => {
  return (
    <form onSubmit={onSubmit} className={`space-y-4 ${className}`}>
      {submitError && (
        <FormAlert
          type="error"
          message={submitError}
          onClose={onSubmitErrorDismiss}
        />
      )}

      {submitSuccess && (
        <FormAlert
          type="success"
          message="Form submitted successfully!"
        />
      )}

      <fieldset disabled={isSubmitting} className="space-y-4">
        {children}
      </fieldset>
    </form>
  );
};

/**
 * Rate Limit Warning Component
 */
export const RateLimitWarning = ({ remaining, total }) => {
  const percentage = (remaining / total) * 100;
  const showWarning = percentage < 25;

  if (!showWarning) return null;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded p-3 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
      <div>
        <p className="text-sm font-medium text-yellow-800">
          Rate limit warning
        </p>
        <p className="text-xs text-yellow-700 mt-1">
          You have {remaining} requests remaining. Please slow down to avoid temporary suspension.
        </p>
      </div>
    </div>
  );
};

export default FormAlert;
