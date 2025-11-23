import apiClient from './apiClient';

export const skillService = {
  getSkills: async (category) => {
    return await apiClient.get(`/skills${category ? '?category=' + category : ''}`);
  },

  createSkill: async (data) => {
    return await apiClient.post('/skills', data);
  },

  updateSkill: async (id, data) => {
    return await apiClient.put(`/skills/${id}`, data);
  },

  deleteSkill: async (id) => {
    return await apiClient.delete(`/skills/${id}`);
  }
};
