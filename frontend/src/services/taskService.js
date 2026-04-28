import api from '../utils/secureApi'
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const taskService = {
  getAll: async (params) => { const r = await api.get(`${BASE}/tasks`, { params }); return r.data },
  getMyTasks: async () => { const r = await api.get(`${BASE}/tasks/my`); return r.data },
  create: async (data) => { const r = await api.post(`${BASE}/tasks`, data); return r.data },
  update: async (id, data) => { const r = await api.put(`${BASE}/tasks/${id}`, data); return r.data },
  delete: async (id) => { const r = await api.delete(`${BASE}/tasks/${id}`); return r.data },
}
export default taskService
