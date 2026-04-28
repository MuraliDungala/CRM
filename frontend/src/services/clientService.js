import api from '../utils/secureApi'
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const clientService = {
  getAll: async (params) => { const r = await api.get(`${BASE}/clients`, { params }); return r.data },
  getById: async (id) => { const r = await api.get(`${BASE}/clients/${id}`); return r.data },
  create: async (data) => { const r = await api.post(`${BASE}/clients`, data); return r.data },
  update: async (id, data) => { const r = await api.put(`${BASE}/clients/${id}`, data); return r.data },
  delete: async (id) => { const r = await api.delete(`${BASE}/clients/${id}`); return r.data },
}
export default clientService
