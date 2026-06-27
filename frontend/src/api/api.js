import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export const getDashboard   = ()        => api.get('/api/dashboard');
export const getStudents    = ()        => api.get('/api/students');
export const getAnalytics   = ()        => api.get('/api/analytics');
export const getTopStudents = ()        => api.get('/api/top-students');
export const getAtRisk      = ()        => api.get('/api/at-risk');
export const getModels      = ()        => api.get('/api/models');
export const predict        = (payload) => api.post('/api/predict', payload);

export default api;
