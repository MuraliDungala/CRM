import axios from 'axios';
import { errorHandler } from './errorHandler';
import { apiRateLimiter } from './rateLimiter';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  // Add security headers
  timeout: 30000, // 30 second timeout
  withCredentials: true, // Include credentials in requests
});

// Request interceptor - Add auth token and security headers
api.interceptors.request.use(
  (config) => {
    // Add auth token (check both keys for compatibility)
    const token = localStorage.getItem('token') || localStorage.getItem('crm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add security headers
    config.headers['X-Requested-With'] = 'XMLHttpRequest';
    config.headers['X-Client-Version'] = import.meta.env.VITE_APP_VERSION || '1.0.0';

    // Add CSRF token if available
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }

    // Rate limiting check
    const endpoint = config.url?.split('/').pop() || 'general';
    const rateLimitResult = apiRateLimiter.general(endpoint);
    
    if (!rateLimitResult.allowed) {
      const error = new Error(`Rate limited. Retry after ${rateLimitResult.retryAfter} seconds`);
      error.code = 'RATE_LIMITED';
      return Promise.reject(error);
    }

    // Add request ID for tracking
    config.headers['X-Request-ID'] = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors and successful responses
api.interceptors.response.use(
  (response) => {
    // Log successful requests in development
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[API Success] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data
      });
    }

    return response;
  },
  (error) => {
    // Handle 401 - redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('crm_token');
      localStorage.removeItem('user');
      localStorage.removeItem('crm_user');
      console.log('⛔ 401 Unauthorized — cleared tokens, redirecting to login');
      window.location.href = '/login';
      return Promise.reject(error);
    }

    // Log errors
    errorHandler.logError(error, {
      type: 'APIError',
      method: error.config?.method,
      url: error.config?.url,
      status: error.response?.status
    });

    // Handle the error
    try {
      errorHandler.handleAPIError(error);
    } catch (handledError) {
      return Promise.reject(handledError);
    }

    return Promise.reject(error);
  }
);

export default api;
