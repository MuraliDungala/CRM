import api from '../utils/secureApi';
import { errorHandler } from '../utils/errorHandler';

export const aiService = {
  scoreLeads: async (leadIds) => {
    try {
      const response = await api.post('/ai/score-leads', { leadIds });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getLeadScore: async (leadId) => {
    try {
      const response = await api.get(`/ai/lead-score/${leadId}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getSuggestions: async (context) => {
    try {
      const response = await api.post('/ai/suggestions', { context });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  getTicketSuggestions: async (ticketId) => {
    try {
      const response = await api.get(`/ai/ticket-suggestions/${ticketId}`);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  chat: async (message) => {
    try {
      const response = await api.post('/ai/chat', { message });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  generateResponse: async (ticketId, context) => {
    try {
      const response = await api.post('/ai/generate-response', { ticketId, context });
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  },

  suggestResponse: async (data) => {
    try {
      const response = await api.post('/ai/suggest', data);
      return response.data;
    } catch (error) {
      throw errorHandler.handleAPIError(error);
    }
  }
};
