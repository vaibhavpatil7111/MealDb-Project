import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const mealAPI = {
  searchMeals: (query) => api.get(`/meals?search=${query}`),
  getCategories: () => api.get('/categories'),
  getRandomMeal: () => api.get('/meals/random'),
  getMealById: (id) => api.get(`/meals/${id}`),
  getMealsByCategory: (category) => api.get(`/meals/category/list?category=${category}`)
};

export default api;