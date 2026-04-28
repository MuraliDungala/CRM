import api from '../utils/secureApi';
import { errorHandler } from '../utils/errorHandler';

export const ticketService = {
  getAll: async (params) => {
    try {
      const response = await api.get('/tickets', { params });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },
  
  getOne: async (id) => {
    try {
      const response = await api.get(`/tickets/${id}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/tickets', data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/tickets/${id}`, data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  close: async (id) => {
    try {
      const response = await api.put(`/tickets/${id}`, { status: 'Closed' });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  reopen: async (id) => {
    try {
      const response = await api.put(`/tickets/${id}`, { status: 'Open' });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  addMessage: async (ticketId, data) => {
    try {
      const response = await api.post(`/tickets/${ticketId}/messages`, data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getMessages: async (ticketId) => {
    try {
      const response = await api.get(`/tickets/${ticketId}/messages`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/tickets/${id}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  }
};
