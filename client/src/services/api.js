import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const resolveAssetUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads')) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
};

export const portfolioApi = {
  getAll: () => api.get('/portfolio').then((res) => res.data),
  getHealth: () => api.get('/health').then((res) => res.data),
  updateProfile: (payload) => api.put('/profile', payload).then((res) => res.data),

  // Projects
  getProjects: () => api.get('/projects').then((res) => res.data),
  createProject: (payload) => api.post('/projects', payload).then((res) => res.data),
  updateProject: (id, payload) => api.put(`/projects/${id}`, payload).then((res) => res.data),
  deleteProject: (id) => api.delete(`/projects/${id}`).then((res) => res.data),

  // Services
  getServices: () => api.get('/services').then((res) => res.data),
  createService: (payload) => api.post('/services', payload).then((res) => res.data),
  updateService: (id, payload) => api.put(`/services/${id}`, payload).then((res) => res.data),
  deleteService: (id) => api.delete(`/services/${id}`).then((res) => res.data),

  // Skills
  getSkills: () => api.get('/skills').then((res) => res.data),
  createSkill: (payload) => api.post('/skills', payload).then((res) => res.data),
  updateSkill: (id, payload) => api.put(`/skills/${id}`, payload).then((res) => res.data),
  deleteSkill: (id) => api.delete(`/skills/${id}`).then((res) => res.data),

  // Certifications
  getCertifications: () => api.get('/certifications').then((res) => res.data),
  createCertification: (payload) => api.post('/certifications', payload).then((res) => res.data),
  updateCertification: (id, payload) => api.put(`/certifications/${id}`, payload).then((res) => res.data),
  deleteCertification: (id) => api.delete(`/certifications/${id}`).then((res) => res.data),

  // Contact
  submitContact: (payload) => api.post('/contact', payload).then((res) => res.data),
  getMessages: () => api.get('/contact').then((res) => res.data),
  updateMessageStatus: (id, status) => api.patch(`/contact/${id}`, { status }).then((res) => res.data),
  deleteMessage: (id) => api.delete(`/contact/${id}`).then((res) => res.data),

  // Feedback & Ratings
  getFeedback: () => api.get('/feedback').then((res) => res.data),
  submitFeedback: (payload) => api.post('/feedback', payload).then((res) => res.data),
  getAdminFeedback: () => api.get('/feedback/admin').then((res) => res.data),
  toggleFeedbackApproval: (id, isApproved) =>
    api.patch(`/feedback/${id}`, { isApproved }).then((res) => res.data),
  deleteFeedback: (id) => api.delete(`/feedback/${id}`).then((res) => res.data),

  // Auth
  login: (credentials) => api.post('/auth/login', credentials).then((res) => res.data),
  getMe: () => api.get('/auth/me').then((res) => res.data),
  updatePassword: (payload) => api.put('/auth/password', payload).then((res) => res.data),

  // File Upload
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api
      .post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((res) => res.data);
  },
};

export default api;
