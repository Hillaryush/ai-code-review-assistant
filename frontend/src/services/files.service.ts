import api from '@/lib/api';
export const filesService = {
  getAll: async (projectId: string) => (await api.get(`/api/projects/${projectId}/files`)).data,
  getContent: async (projectId: string, fileId: string) => (await api.get(`/api/projects/${projectId}/files/${fileId}/content`)).data,
  uploadFiles: async (projectId: string, files: FileList) => {
    const form = new FormData();
    Array.from(files).forEach((f) => form.append('files', f));
    return (await api.post(`/api/projects/${projectId}/files/upload`, form)).data;
  },
  uploadZip: async (projectId: string, file: File) => {
    const form = new FormData();
    form.append('zip', file);
    return (await api.post(`/api/projects/${projectId}/files/upload-zip`, form)).data;
  },
  delete: async (projectId: string, fileId: string) => api.delete(`/api/projects/${projectId}/files/${fileId}`),
};
