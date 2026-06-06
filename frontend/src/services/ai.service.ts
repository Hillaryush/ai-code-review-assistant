import api from '@/lib/api';
import type { AiProvider } from '@/types';
export const aiService = {
  getProviders: async () => (await api.get('/api/ai/providers')).data as AiProvider[],
  createProvider: async (data: Partial<AiProvider>) => (await api.post('/api/ai/providers', data)).data,
  updateProvider: async (id: string, data: Partial<AiProvider>) => (await api.put(`/api/ai/providers/${id}`, data)).data,
  deleteProvider: async (id: string) => api.delete(`/api/ai/providers/${id}`),
};
