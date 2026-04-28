import api from '../utils/secureApi';
import { errorHandler } from '../utils/errorHandler';

export const leadService = {
  getAll: async (params) => {
    try {
      const response = await api.get('/leads', { params });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },
  
  getOne: async (id) => {
    try {
      const response = await api.get(`/leads/${id}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/leads', data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/leads/${id}`, data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/leads/${id}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  importLeads: async (formData) => {
    try {
      const response = await api.post('/leads/import', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getScore: async (id) => {
    try {
      const response = await api.get(`/leads/${id}/score`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  updateStage: async (id, status) => {
    try {
      const response = await api.patch(`/leads/${id}/stage`, { status });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  convert: async (id) => {
    try {
      const response = await api.post(`/leads/${id}/convert`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  }
};

export const dashboardService = {
  getStats: async () => {
    try {
      const response = await api.get('/leads/pipeline/stats');
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  }
};
