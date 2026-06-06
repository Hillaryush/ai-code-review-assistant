import api from '@/lib/api';
export const projectsService = {
  getAll: async () => (await api.get('/api/projects')).data,
  getOne: async (id: string) => (await api.get(`/api/projects/${id}`)).data,
  create: async (name: string, description?: string) => (await api.post('/api/projects', { name, description })).data,
  delete: async (id: string) => api.delete(`/api/projects/${id}`),
};
