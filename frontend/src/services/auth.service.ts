import api from '@/lib/api';
import Cookies from 'js-cookie';

export const authService = {
  async register(name: string, email: string, password: string) {
    const { data } = await api.post('/api/auth/register', { name, email, password });
    Cookies.set('accessToken', data.accessToken, { expires: 1 });
    Cookies.set('refreshToken', data.refreshToken, { expires: 7 });
    return data;
  },
  async login(email: string, password: string) {
    const { data } = await api.post('/api/auth/login', { email, password });
    Cookies.set('accessToken', data.accessToken, { expires: 1 });
    Cookies.set('refreshToken', data.refreshToken, { expires: 7 });
    return data;
  },
  async logout() {
    await api.post('/api/auth/logout');
    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
  },
  async me() { const { data } = await api.get('/api/users/me'); return data; },
};
