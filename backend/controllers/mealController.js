const mealService = require('../services/mealService');

class MealController {
  async searchMeals(req, res) {
    try {
      const { search } = req.query;
      
      if (!search) {
        return res.status(400).json({ error: 'Search parameter is required' });
      }

      const result = await mealService.searchMeals(search);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to search meals' });
    }
  }

  async getCategories(req, res) {
    try {
      const result = await mealService.getCategories();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  }

  async getRandomMeal(req, res) {
    try {
      const result = await mealService.getRandomMeal();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch random meal' });
    }
  }

  async getMealById(req, res) {
    try {
      const { id } = req.params;
      const result = await mealService.getMealById(id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch meal details' });
    }
  }

  async getMealsByCategory(req, res) {
    try {
      const { category } = req.query;
      
      if (!category) {
        return res.status(400).json({ error: 'Category parameter is required' });
      }

      const result = await mealService.getMealsByCategory(category);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch meals by category' });
    }
  }
}

module.exports = new MealController();