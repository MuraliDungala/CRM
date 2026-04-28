import api from '../utils/secureApi'
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const communicationService = {
  getByClient: async (clientId) => { const r = await api.get(`${BASE}/communications/client/${clientId}`); return r.data },
  create: async (data) => { const r = await api.post(`${BASE}/communications`, data); return r.data },
  delete: async (id) => { const r = await api.delete(`${BASE}/communications/${id}`); return r.data },
}
export default communicationService
