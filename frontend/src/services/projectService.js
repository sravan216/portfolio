import apiClient from './apiClient';

export const projectService = {
  getProjects: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return await apiClient.get(`/projects${query ? '?' + query : ''}`);
  },

  getProject: async (id) => {
    return await apiClient.get(`/projects/${id}`);
  },

  createProject: async (data) => {
    return await apiClient.post('/projects', data);
  },

  updateProject: async (id, data) => {
    return await apiClient.put(`/projects/${id}`, data);
  },

  deleteProject: async (id) => {
    return await apiClient.delete(`/projects/${id}`);
  }
};
