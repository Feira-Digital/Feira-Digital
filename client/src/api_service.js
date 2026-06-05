import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Debug: log the base URL
console.log('API_BASE_URL:', API_BASE_URL);

// Adicionar token JWT às requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// AUTH SERVICES
export const authService = {
  register: (userData) =>
    api.post('/auth/register', userData),
  
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  
  verifyToken: () =>
    api.get('/auth/verify'),
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  
  getToken: () =>
    localStorage.getItem('token'),
  
  setToken: (token) =>
    localStorage.setItem('token', token),
  
  getUser: () =>
    JSON.parse(localStorage.getItem('user') || '{}'),
  
  setUser: (user) =>
    localStorage.setItem('user', JSON.stringify(user)),
};

// PRODUCT SERVICES
export const productService = {
  getAllProducts: () =>
    api.get('/products'),

  getUserProducts: () =>
    api.get('/products/user/my-products'),

  getProductById: (id) =>
    api.get(`/products/${id}`),

  getProductsByCategory: (category) =>
    api.get(`/products/category/${category}`),

  getProductsBySeller: (sellerId) =>
    api.get(`/products/seller/${sellerId}`),

  searchProducts: (query) =>
    api.get(`/products/search/${query}`),

  createProduct: (productData) =>
    api.post('/products', productData),

  updateProduct: (id, productData) =>
    api.put(`/products/${id}`, productData),

  deleteProduct: (id) =>
    api.delete(`/products/${id}`),
};

// USER SERVICES
export const userService = {
  getProfile: () =>
    api.get('/users/profile'),
  
  updateProfile: (userData) =>
    api.put('/users/profile', userData),
  
  getPublicProfile: (userId) =>
    api.get(`/users/${userId}/public`),
  
  getAllSellers: () =>
    api.get('/users'),
};

export default api;
