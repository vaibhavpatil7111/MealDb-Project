import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mealAPI } from '../services/api';

function CategoryMealsPage() {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategoryMeals();
  }, [category]);

  const fetchCategoryMeals = async () => {
    try {
      const response = await mealAPI.getMealsByCategory(category);
      setMeals(response.data.meals || []);
    } catch (err) {
      setError('Failed to load meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMealClick = (mealId) => {
    navigate(`/meal/${mealId}`);
  };

  if (loading) return <div className="loading">Loading meals...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1 className="page-title">{category} Meals</h1>
      
      <div className="meals-grid fade-in">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="meal-card"
            onClick={() => handleMealClick(meal.idMeal)}
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="meal-image"
            />
            <div className="meal-info">
              <h3 className="meal-title">{meal.strMeal}</h3>
            </div>
          </div>
        ))}
      </div>
      
      {meals.length === 0 && (
        <div className="loading">No meals found in this category.</div>
      )}
    </div>
  );
}

export default CategoryMealsPage;