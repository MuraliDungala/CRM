// Rate Limiting Utility
class RateLimiter {
  constructor() {
    this.requests = new Map();
  }

  // Check if request is allowed
  isAllowed(key, maxRequests = 10, windowMs = 60000) {
    const now = Date.now();
    const window = now - windowMs;

    if (!this.requests.has(key)) {
      this.requests.set(key, []);
    }

    const timestamps = this.requests.get(key).filter(ts => ts > window);
    this.requests.set(key, timestamps);

    if (timestamps.length >= maxRequests) {
      return {
        allowed: false,
        retryAfter: Math.ceil((Math.min(...timestamps) + windowMs - now) / 1000),
        remaining: 0
      };
    }

    timestamps.push(now);
    this.requests.set(key, timestamps);

    return {
      allowed: true,
      remaining: maxRequests - timestamps.length,
      resetAt: Math.max(...timestamps) + windowMs
    };
  }

  // Reset specific key
  reset(key) {
    this.requests.delete(key);
  }

  // Clear all
  clear() {
    this.requests.clear();
  }

  // Get stats for a key
  getStats(key) {
    if (!this.requests.has(key)) {
      return null;
    }
    return {
      requestCount: this.requests.get(key).length,
      oldestRequest: Math.min(...this.requests.get(key))
    };
  }
}

// Create singleton instance
const rateLimiter = new RateLimiter();

// API-specific rate limiters
export const apiRateLimiter = {
  // General API calls: 60 requests per minute
  general: (endpoint) => {
    return rateLimiter.isAllowed(`api:${endpoint}`, 60, 60000);
  },

  // Auth requests: 5 attempts per 15 minutes
  auth: (action) => {
    return rateLimiter.isAllowed(`auth:${action}`, 5, 900000);
  },

  // Uploads: 10 per 5 minutes
  upload: (userId) => {
    return rateLimiter.isAllowed(`upload:${userId}`, 10, 300000);
  },

  // Form submissions: 20 per 5 minutes
  formSubmit: (formId) => {
    return rateLimiter.isAllowed(`form:${formId}`, 20, 300000);
  },

  // Search: 30 per minute
  search: (userId) => {
    return rateLimiter.isAllowed(`search:${userId}`, 30, 60000);
  },

  // Reset
  reset: (key) => {
    rateLimiter.reset(key);
  },

  // Clear all
  clear: () => {
    rateLimiter.clear();
  }
};

// Hook-based rate limiter for React
export const useRateLimit = (action, maxRequests = 10, windowMs = 60000) => {
  const [isLimited, setIsLimited] = React.useState(false);
  const [retryAfter, setRetryAfter] = React.useState(0);

  const check = React.useCallback(() => {
    const result = rateLimiter.isAllowed(`hook:${action}`, maxRequests, windowMs);
    setIsLimited(!result.allowed);
    if (!result.allowed) {
      setRetryAfter(result.retryAfter);
    }
    return result;
  }, [action, maxRequests, windowMs]);

  return { isLimited, retryAfter, check };
};

export default rateLimiter;
