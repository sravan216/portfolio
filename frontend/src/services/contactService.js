import apiClient from './apiClient';

export const contactService = {
  sendMessage: async (data) => {
    return await apiClient.post('/contact', data);
  },

  getMessages: async () => {
    return await apiClient.get('/contact');
  },

  updateMessage: async (id, data) => {
    return await apiClient.patch(`/contact/${id}`, data);
  },

  deleteMessage: async (id) => {
    return await apiClient.delete(`/contact/${id}`);
  }
};
