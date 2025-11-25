const express = require('express');
const mealController = require('../controllers/mealController');

const router = express.Router();

router.get('/meals', mealController.searchMeals.bind(mealController));
router.get('/categories', mealController.getCategories.bind(mealController));
router.get('/meals/random', mealController.getRandomMeal.bind(mealController));
router.get('/meals/:id', mealController.getMealById.bind(mealController));
router.get('/meals/category/list', mealController.getMealsByCategory.bind(mealController));

module.exports = router;