import { useState, useCallback } from 'react';
import { ValidationSchema, createRule } from '../utils/validation';
import { errorHandler } from '../utils/errorHandler';
import { apiRateLimiter } from '../utils/rateLimiter';

/**
 * Custom hook for form validation and submission
 * @param {Object} validationSchema - Schema defining validation rules
 * @param {Function} onSubmit - Callback when form is valid
 * @returns {Object} Form state and handlers
 */
export const useFormValidation = (validationSchema, onSubmit) => {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Validate field
  const validateField = useCallback((name, value) => {
    if (!validationSchema || !validationSchema.schema[name]) {
      return null;
    }

    const rules = validationSchema.schema[name];
    for (const rule of rules) {
      const error = rule(value);
      if (error) return error;
    }
    return null;
  }, [validationSchema]);

  // Handle field change
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setValues(prev => ({
      ...prev,
      [name]: fieldValue
    }));

    // Clear error on change if field was touched
    if (touched[name]) {
      const error = validateField(name, fieldValue);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  }, [touched, validateField]);

  // Handle field blur
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, values[name]);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, [values, validateField]);

  // Reset form
  const resetForm = useCallback(() => {
    setValues({});
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setSubmitSuccess(false);
  }, []);

  // Set field value
  const setFieldValue = useCallback((name, value) => {
    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // Set field error
  const setFieldError = useCallback((name, error) => {
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    setSubmitError(null);
    setSubmitSuccess(false);

    // Validate all fields
    const newErrors = {};
    if (validationSchema) {
      const validation = validationSchema.validate(values);
      if (!validation.isValid) {
        setErrors(validation.errors);
        setSubmitError('Please fix the errors above');
        return;
      }
    }

    // Check rate limiting
    const rateLimitResult = apiRateLimiter.formSubmit('form');
    if (!rateLimitResult.allowed) {
      setSubmitError(`Too many submissions. Please try again in ${rateLimitResult.retryAfter} seconds.`);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
      setSubmitSuccess(true);
      resetForm();
    } catch (error) {
      const message = errorHandler.getUserMessage(error);
      setSubmitError(message);
      errorHandler.logError(error, { context: 'formSubmit', values });
    } finally {
      setIsSubmitting(false);
    }
  }, [values, validationSchema, onSubmit, resetForm]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFieldValue,
    setFieldError,
    setValues,
    setTouched
  };
};

/**
 * Create validation schema for common CRM forms
 */
export const createCRMSchemas = {
  lead: {
    name: [
      createRule.required('Name'),
      createRule.minLength(2, 'Name'),
      createRule.maxLength(100, 'Name')
    ],
    email: [
      createRule.required('Email'),
      createRule.email('Email')
    ],
    phone: [
      createRule.phone('Phone')
    ],
    company: [
      createRule.required('Company'),
      createRule.maxLength(100, 'Company')
    ]
  },

  ticket: {
    subject: [
      createRule.required('Subject'),
      createRule.minLength(3, 'Subject'),
      createRule.maxLength(200, 'Subject')
    ],
    description: [
      createRule.required('Description'),
      createRule.minLength(5, 'Description'),
      createRule.maxLength(5000, 'Description')
    ]
  },

  password: {
    password: [
      createRule.required('Password'),
      createRule.strongPassword('Password')
    ],
    confirmPassword: [
      createRule.required('Confirm Password')
    ]
  },

  contact: {
    name: [
      createRule.required('Name'),
      createRule.minLength(2, 'Name')
    ],
    email: [
      createRule.required('Email'),
      createRule.email('Email')
    ],
    message: [
      createRule.required('Message'),
      createRule.minLength(10, 'Message')
    ]
  }
};

export default useFormValidation;
