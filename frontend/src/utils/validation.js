// Input Validation Utilities
export const validators = {
  // Email validation
  email: (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  // Phone validation
  phone: (phone) => {
    const regex = /^[\d\s\-\+\(\)]{10,}$/;
    return regex.test(phone.replace(/\s/g, ''));
  },

  // Required field
  required: (value) => {
    return value !== null && value !== undefined && value.toString().trim() !== '';
  },

  // Min length
  minLength: (value, min) => {
    return value.toString().length >= min;
  },

  // Max length
  maxLength: (value, max) => {
    return value.toString().length <= max;
  },

  // Number range
  range: (value, min, max) => {
    const num = Number(value);
    return num >= min && num <= max;
  },

  // URL validation
  url: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  // Strong password (min 8 chars, uppercase, lowercase, number, special char)
  strongPassword: (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  },

  // Alphanumeric
  alphanumeric: (value) => {
    const regex = /^[a-zA-Z0-9]+$/;
    return regex.test(value);
  },

  // Only numbers
  numeric: (value) => {
    return /^\d+$/.test(value.toString());
  },

  // Credit card validation (basic Luhn algorithm)
  creditCard: (card) => {
    const sanitized = card.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(sanitized)) return false;

    let sum = 0;
    let isEven = false;

    for (let i = sanitized.length - 1; i >= 0; i--) {
      let digit = parseInt(sanitized[i], 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }
};

// Schema-based validation
export class ValidationSchema {
  constructor(schema) {
    this.schema = schema;
  }

  validate(data) {
    const errors = {};

    for (const field in this.schema) {
      const rules = this.schema[field];
      const value = data[field];

      for (const rule of rules) {
        const error = rule(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
}

// Common validation rules factory
export const createRule = {
  required: (fieldName = 'This field') => {
    return (value) => {
      if (!validators.required(value)) {
        return `${fieldName} is required`;
      }
      return null;
    };
  },

  email: (fieldName = 'Email') => {
    return (value) => {
      if (value && !validators.email(value)) {
        return `${fieldName} is invalid`;
      }
      return null;
    };
  },

  minLength: (min, fieldName = 'This field') => {
    return (value) => {
      if (value && !validators.minLength(value, min)) {
        return `${fieldName} must be at least ${min} characters`;
      }
      return null;
    };
  },

  maxLength: (max, fieldName = 'This field') => {
    return (value) => {
      if (value && !validators.maxLength(value, max)) {
        return `${fieldName} must not exceed ${max} characters`;
      }
      return null;
    };
  },

  phone: (fieldName = 'Phone') => {
    return (value) => {
      if (value && !validators.phone(value)) {
        return `${fieldName} is invalid`;
      }
      return null;
    };
  },

  url: (fieldName = 'URL') => {
    return (value) => {
      if (value && !validators.url(value)) {
        return `${fieldName} is invalid`;
      }
      return null;
    };
  },

  strongPassword: (fieldName = 'Password') => {
    return (value) => {
      if (value && !validators.strongPassword(value)) {
        return `${fieldName} must be at least 8 characters with uppercase, lowercase, number, and special character`;
      }
      return null;
    };
  },

  match: (matchValue, fieldName = 'Field') => {
    return (value) => {
      if (value !== matchValue) {
        return `${fieldName} does not match`;
      }
      return null;
    };
  }
};
