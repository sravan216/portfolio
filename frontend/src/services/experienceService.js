import apiClient from './apiClient';

export const experienceService = {
  getExperiences: async () => {
    return await apiClient.get('/experience');
  },

  createExperience: async (data) => {
    return await apiClient.post('/experience', data);
  },

  updateExperience: async (id, data) => {
    return await apiClient.put(`/experience/${id}`, data);
  },

  deleteExperience: async (id) => {
    return await apiClient.delete(`/experience/${id}`);
  }
};
