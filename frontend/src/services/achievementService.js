import apiClient from './apiClient';

export const achievementService = {
  getAchievements: async () => {
    return await apiClient.get('/achievements');
  },

  createAchievement: async (data) => {
    return await apiClient.post('/achievements', data);
  },

  updateAchievement: async (id, data) => {
    return await apiClient.put(`/achievements/${id}`, data);
  },

  deleteAchievement: async (id) => {
    return await apiClient.delete(`/achievements/${id}`);
  }
};
