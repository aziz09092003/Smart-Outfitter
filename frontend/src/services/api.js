import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Wardrobe API
export const wardrobeAPI = {
  // Upload item to wardrobe
  uploadItem: async (itemData) => {
    const response = await api.post('/wardrobe/upload', itemData);
    return response.data;
  },

  // Get user's wardrobe
  getWardrobe: async (userId) => {
    const response = await api.get(`/wardrobe/${userId}`);
    return response.data;
  },

  // Delete item from wardrobe
  deleteItem: async (itemId) => {
    const response = await api.delete(`/wardrobe/${itemId}`);
    return response.data;
  },
};

// User Context API
export const userAPI = {
  // Get user context
  getContext: async (userId) => {
    const response = await api.get(`/user/${userId}/context`);
    return response.data;
  },

  // Update user context
  updateContext: async (userId, contextData) => {
    const response = await api.post(`/user/${userId}/context`, contextData);
    return response.data;
  },
};

// Recommendation API
export const recommendationAPI = {
  // Get outfit recommendation
  getRecommendation: async (userId, preferences) => {
    const response = await api.post('/recommend', {
      userId,
      ...preferences,
    });
    return response.data;
  },
};

// History API
export const historyAPI = {
  // Save outfit to history
  saveToHistory: async (userId, outfitData) => {
    const response = await api.post('/history/save', {
      userId,
      ...outfitData,
    });
    return response.data;
  },

  // Get user's history
  getHistory: async (userId) => {
    const response = await api.get(`/history/${userId}`);
    return response.data;
  },
};

export default api;
