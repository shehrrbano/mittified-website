import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mittified-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401 && typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/admin') && path !== '/admin/login') {
        localStorage.removeItem('mittified-token');
        localStorage.removeItem('mittified-user');
        window.location.replace('/admin/login');
      }
    }
    return Promise.reject(err);
  }
);

export default api;

// Public
export const fetchArticles = (params = {}) => api.get('/articles', { params }).then((r) => r.data);
export const fetchArticleBySlug = (slug) => api.get(`/articles/slug/${slug}`).then((r) => r.data);
export const fetchArticleById = (id) => api.get(`/articles/${id}`).then((r) => r.data);
export const fetchCategories = () => api.get('/categories').then((r) => r.data);
export const fetchCategory = (slug) => api.get(`/categories/${slug}`).then((r) => r.data);
export const subscribe = (email) => api.post('/subscribers', { email }).then((r) => r.data);

// Auth
export const login = (email, password) =>
  api.post('/auth/login', { email, password }).then((r) => r.data);

// Admin
export const adminOverview = () => api.get('/admin/overview').then((r) => r.data);
export const adminArticles = (params = {}) => api.get('/admin/articles', { params }).then((r) => r.data);
export const adminCreateArticle = (data) => api.post('/admin/articles', data).then((r) => r.data);
export const adminUpdateArticle = (id, data) => api.put(`/admin/articles/${id}`, data).then((r) => r.data);
export const adminDeleteArticle = (id) => api.delete(`/admin/articles/${id}`).then((r) => r.data);
