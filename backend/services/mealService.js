const axios = require('axios');
const cache = require('../cache/cache');

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

class MealService {
  async searchMeals(query) {
    const cacheKey = `search_${query}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await axios.get(`${BASE_URL}/search.php?s=${query}`);
    const result = response.data;
    
    cache.set(cacheKey, result);
    return result;
  }

  async getCategories() {
    const cacheKey = 'categories';
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await axios.get(`${BASE_URL}/categories.php`);
    const result = response.data;
    
    cache.set(cacheKey, result);
    return result;
  }

  async getRandomMeal() {
    const response = await axios.get(`${BASE_URL}/random.php`);
    return response.data;
  }

  async getMealById(id) {
    const cacheKey = `meal_${id}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);
    const result = response.data;
    
    cache.set(cacheKey, result);
    return result;
  }

  async getMealsByCategory(category) {
    const cacheKey = `category_${category}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    const response = await axios.get(`${BASE_URL}/filter.php?c=${category}`);
    const result = response.data;
    
    cache.set(cacheKey, result);
    return result;
  }
}

module.exports = new MealService();