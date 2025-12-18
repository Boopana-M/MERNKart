// API Client - Centralized API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiClient = {
  // Make API calls with error handling
  async call(endpoint, options = {}) {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || `API Error: ${response.status}`);
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // GET request
  get(endpoint) {
    return this.call(endpoint, { method: 'GET' });
  },

  // POST request
  post(endpoint, body) {
    return this.call(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  // PUT request (Update)
  put(endpoint, body) {
    return this.call(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  // DELETE request
  delete(endpoint) {
    return this.call(endpoint, { method: 'DELETE' });
  },
};

/* ===================== PRODUCT OPERATIONS ===================== */

export const productAPI = {
  // CREATE - Add new product
  async addProduct(productData) {
    return apiClient.post('/products', productData);
  },

  // READ - Get all products
  async getAll() {
    return apiClient.get('/products');
  },

  // READ - Get single product by ID
  async getById(productId) {
    return apiClient.get(`/products/${productId}`);
  },

  // UPDATE - Update product
  async updateProduct(productId, productData) {
    return apiClient.put(`/products/${productId}`, productData);
  },

  // DELETE - Delete product
  async deleteProduct(productId) {
    return apiClient.delete(`/products/${productId}`);
  },
};

/* ===================== USER OPERATIONS ===================== */

export const userAPI = {
  // Sign up
  async signup(userData) {
    return apiClient.post('/signup', userData);
  },

  // Sign in
  async signin(credentials) {
    return apiClient.post('/signin', credentials);
  },

  // Get all users (Admin only)
  async getAllUsers() {
    return apiClient.get('/users');
  },

  // Delete user (Admin only)
  async deleteUser(userId) {
    return apiClient.delete(`/users/${userId}`);
  },
};
