import api from '../utils/secureApi';
import { errorHandler } from '../utils/errorHandler';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const analyticsService = {
  // ============ NEW API METHODS ============
  
  /**
   * Get main analytics metrics with date range filtering
   * @param {string} range - 'week', 'month', 'quarter', or 'year'
   */
  getMetrics: async (range = 'month') => {
    try {
      console.log(`🔄 Fetching analytics metrics for ${range}...`);
      const response = await api.get(`${API_BASE_URL}/analytics`, {
        params: { range }
      });
      console.log('✅ Analytics metrics fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching analytics metrics:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Get top performers with date range filtering
   * @param {string} range - 'week', 'month', 'quarter', or 'year'
   */
  getTopPerformers: async (range = 'month') => {
    try {
      console.log(`🔄 Fetching top performers for ${range}...`);
      const response = await api.get(`${API_BASE_URL}/analytics/top-performers`, {
        params: { range }
      });
      console.log('✅ Top performers fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching top performers:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Get pipeline analytics with date range filtering
   * @param {string} range - 'week', 'month', 'quarter', or 'year'
   */
  getPipeline: async (range = 'month') => {
    try {
      console.log(`🔄 Fetching pipeline analytics for ${range}...`);
      const response = await api.get(`${API_BASE_URL}/analytics/pipeline`, {
        params: { range }
      });
      console.log('✅ Pipeline analytics fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching pipeline analytics:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  // ============ LEGACY API METHODS ============

  getSalesPerformance: async (period = 'month') => {
    try {
      const response = await api.get(`/analytics/sales-performance?period=${period}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getConversionRate: async (period = 'month') => {
    try {
      const response = await api.get(`/analytics/conversion-rate?period=${period}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getTicketMetrics: async (period = 'month') => {
    try {
      const response = await api.get(`/analytics/ticket-metrics?period=${period}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getAIInsights: async () => {
    try {
      const response = await api.get('/analytics/ai-insights');
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getDashboardOverview: async () => {
    try {
      const response = await api.get('/analytics/overview');
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getLeadConversion: async () => {
    try {
      const response = await api.get('/analytics/lead-conversion');
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getTicketResolution: async () => {
    try {
      const response = await api.get('/analytics/ticket-resolution');
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  }
};
