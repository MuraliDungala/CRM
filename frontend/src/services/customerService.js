import api from '../utils/secureApi';
import { errorHandler } from '../utils/errorHandler';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const customerService = {
  /**
   * Get all customers
   * @param {Object} params - Query parameters (page, limit, search, etc.)
   * @returns {Promise<Array>} Array of customers
   */
  getAll: async (params) => {
    try {
      console.log('🔄 Fetching customers...');
      const response = await api.get(`${API_BASE_URL}/customers`, { params });
      console.log('✅ Customers fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching customers:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Get single customer by ID
   * @param {number} id - Customer ID
   * @returns {Promise<Object>} Customer object
   */
  getOne: async (id) => {
    try {
      console.log(`🔄 Fetching customer ${id}...`);
      const response = await api.get(`${API_BASE_URL}/customers/${id}`);
      console.log('✅ Customer fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching customer:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Create new customer
   * @param {Object} data - Customer data (name, email, phone)
   * @returns {Promise<Object>} Created customer object
   */
  create: async (data) => {
    try {
      console.log('🔄 Creating new customer:', data);
      const response = await api.post(`${API_BASE_URL}/customers`, data);
      console.log('✅ Customer created:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error creating customer:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Update existing customer
   * @param {number} id - Customer ID
   * @param {Object} data - Updated customer data
   * @returns {Promise<Object>} Updated customer object
   */
  update: async (id, data) => {
    try {
      console.log(`🔄 Updating customer ${id}:`, data);
      const response = await api.put(`${API_BASE_URL}/customers/${id}`, data);
      console.log('✅ Customer updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating customer:', error);
      throw errorHandler.handleAPIError(error);
    }
  },

  /**
   * Delete customer
   * @param {number} id - Customer ID
   * @returns {Promise<Object>} Deletion response
   */
  delete: async (id) => {
    try {
      console.log(`🔄 Deleting customer ${id}...`);
      const response = await api.delete(`${API_BASE_URL}/customers/${id}`);
      console.log('✅ Customer deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting customer:', error);
      throw errorHandler.handleAPIError(error);
    }
  }
};

export default customerService;
