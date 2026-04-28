// Custom error types
export class APIError extends Error {
  constructor(message, status, code, details = {}) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.timestamp = new Date();
  }
}

export class ValidationError extends Error {
  constructor(message, errors = {}) {
    super(message);
    this.name = 'ValidationError';
    this.errors = errors;
  }
}

export class AuthenticationError extends Error {
  constructor(message = 'Authentication failed') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends Error {
  constructor(message = 'You do not have permission to perform this action') {
    super(message);
    this.name = 'AuthorizationError';
  }
}

export class NetworkError extends Error {
  constructor(message = 'Network error occurred') {
    super(message);
    this.name = 'NetworkError';
  }
}

// Error handler utility
export const errorHandler = {
  // Handle API errors
  handleAPIError: (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 400:
          throw new ValidationError(data.message || 'Invalid input', data.errors || {});
        case 401:
          throw new AuthenticationError(data.message);
        case 403:
          throw new AuthorizationError(data.message);
        case 404:
          throw new APIError('Resource not found', status, 'NOT_FOUND');
        case 429:
          throw new APIError('Too many requests. Please try again later.', status, 'RATE_LIMITED');
        case 500:
        case 502:
        case 503:
        case 504:
          throw new APIError('Server error. Please try again later.', status, 'SERVER_ERROR');
        default:
          throw new APIError(data.message || 'An error occurred', status, 'UNKNOWN_ERROR', data);
      }
    } else if (error.request) {
      throw new NetworkError('No response from server. Please check your connection.');
    } else {
      throw error;
    }
  },

  // Get user-friendly error message
  getUserMessage: (error) => {
    if (error instanceof ValidationError) {
      return `Validation error: ${error.message}`;
    }
    if (error instanceof AuthenticationError) {
      return 'Please log in again';
    }
    if (error instanceof AuthorizationError) {
      return error.message;
    }
    if (error instanceof NetworkError) {
      return error.message;
    }
    if (error instanceof APIError) {
      if (error.code === 'RATE_LIMITED') {
        return 'Too many requests. Please wait before trying again.';
      }
      if (error.code === 'SERVER_ERROR') {
        return 'Server error. Please try again later.';
      }
      return error.message;
    }
    return 'An unexpected error occurred. Please try again.';
  },

  // Log error for debugging
  logError: (error, context = {}) => {
    const errorLog = {
      name: error.name,
      message: error.message,
      timestamp: new Date().toISOString(),
      context,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    };

    if (process.env.NODE_ENV === 'development') {
      console.error('[Error Log]', errorLog);
    }

    // In production, you might send this to an error tracking service
    // Example: Sentry, LogRocket, etc.
    if (window.__errorTracker) {
      window.__errorTracker.captureException(error, { extra: errorLog });
    }

    return errorLog;
  },

  // Retry with exponential backoff
  retryWithBackoff: async (fn, maxRetries = 3, delay = 1000) => {
    let lastError;

    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;

        // Don't retry on client errors (4xx)
        if (error.status && error.status >= 400 && error.status < 500) {
          throw error;
        }

        // Wait before retrying
        if (i < maxRetries - 1) {
          const waitTime = delay * Math.pow(2, i); // Exponential backoff
          await new Promise(resolve => setTimeout(resolve, waitTime));
        }
      }
    }

    throw lastError;
  }
};

// Global error handler for unhandled rejections
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    errorHandler.logError(event.reason, { type: 'unhandledRejection' });
    // Prevent the error from crashing the app
    event.preventDefault();
  });

  window.addEventListener('error', (event) => {
    errorHandler.logError(event.error, { type: 'globalError' });
  });
}

export default errorHandler;
