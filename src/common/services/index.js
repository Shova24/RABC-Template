import apiClient from './apiClient';

export const authService = {
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },

  async register(userData) {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },

  async logout() {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },

  async getCurrentUser() {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  async refreshToken(refreshToken) {
    const response = await apiClient.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  async forgotPassword(email) {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token, password) {
    const response = await apiClient.post('/auth/reset-password', { token, password });
    return response.data;
  },
};

export const productService = {
  async getAll(params) {
    const response = await apiClient.get('/products', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await apiClient.post('/products', data);
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.put(`/products/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/products/${id}`);
    return response.data;
  },
};

export const brandService = {
  async getAll(params) {
    const response = await apiClient.get('/brands', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/brands/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await apiClient.post('/brands', data);
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.put(`/brands/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/brands/${id}`);
    return response.data;
  },
};

export const categoryService = {
  async getAll(params) {
    const response = await apiClient.get('/categories', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/categories/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await apiClient.post('/categories', data);
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.put(`/categories/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/categories/${id}`);
    return response.data;
  },
};

export const userService = {
  async getAll(params) {
    const response = await apiClient.get('/users', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await apiClient.post('/users', data);
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.put(`/users/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/users/${id}`);
    return response.data;
  },
};

export const roleService = {
  async getAll(params) {
    const response = await apiClient.get('/roles', { params });
    return response.data;
  },

  async getById(id) {
    const response = await apiClient.get(`/roles/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await apiClient.post('/roles', data);
    return response.data;
  },

  async update(id, data) {
    const response = await apiClient.put(`/roles/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await apiClient.delete(`/roles/${id}`);
    return response.data;
  },
};
