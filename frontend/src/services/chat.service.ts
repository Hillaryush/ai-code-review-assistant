import api from '@/lib/api';
export const chatService = {
  getSessions: async (projectId: string) => (await api.get(`/api/projects/${projectId}/chat/sessions`)).data,
  createSession: async (projectId: string) => (await api.post(`/api/projects/${projectId}/chat/sessions`)).data,
  getMessages: async (projectId: string, sessionId: string) => (await api.get(`/api/projects/${projectId}/chat/sessions/${sessionId}`)).data,
  sendMessage: async (projectId: string, sessionId: string, message: string, providerId?: string) =>
    (await api.post(`/api/projects/${projectId}/chat/sessions/${sessionId}/messages`, { message, providerId })).data,
};
