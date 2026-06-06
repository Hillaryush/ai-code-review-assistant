import api from '@/lib/api';
export const reviewsService = {
  getAll: async (projectId: string, search?: string) => (await api.get(`/api/projects/${projectId}/reviews`, { params: { search } })).data,
  getOne: async (projectId: string, reviewId: string) => (await api.get(`/api/projects/${projectId}/reviews/${reviewId}`)).data,
  create: async (projectId: string, template: string, fileIds: string[], title?: string, providerId?: string) =>
    (await api.post(`/api/projects/${projectId}/reviews`, { template, fileIds, title, providerId })).data,
};
