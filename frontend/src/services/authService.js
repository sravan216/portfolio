import apiClient from './apiClient';

export const authService = {
  login: async (email, password) => {
    return await apiClient.post('/auth/login', { email, password });
  },

  getMe: async () => {
    return await apiClient.get('/auth/me');
  }
};
