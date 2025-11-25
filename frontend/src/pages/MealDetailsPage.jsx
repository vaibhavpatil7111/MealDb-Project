import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { mealAPI } from '../services/api';

function MealDetailsPage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMealDetails();
  }, [id]);

  const fetchMealDetails = async () => {
    try {
      const response = await mealAPI.getMealById(id);
      setMeal(response.data.meals[0]);
    } catch (err) {
      setError('Failed to load meal details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure?.trim()} ${ingredient.trim()}`);
      }
    }
    return ingredients;
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const videoId = url.split('v=')[1]?.split('&')[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  if (loading) return <div className="loading">Loading meal details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!meal) return <div className="error">Meal not found</div>;

  const ingredients = getIngredients(meal);
  const embedUrl = getYouTubeEmbedUrl(meal.strYoutube);

  return (
    <div className="meal-details fade-in">
      <div className="meal-details-header">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="meal-details-image"
        />
        
        <div className="meal-details-info">
          <h1 className="meal-details-title">{meal.strMeal}</h1>
          
          <div className="meal-meta">
            <span className="meal-tag category">{meal.strCategory}</span>
            <span className="meal-tag area">{meal.strArea}</span>
          </div>
        </div>
      </div>
      
      <div className="ingredients-section">
        <h2 className="ingredients-title">Ingredients</h2>
        <ul className="ingredients-list">
          {ingredients.map((ingredient, index) => (
            <li key={index} className="ingredient-item">
              {ingredient}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="instructions-section">
        <h2 className="instructions-title">Instructions</h2>
        <p className="instructions-text">{meal.strInstructions}</p>
      </div>
      
      {embedUrl && (
        <div className="video-section">
          <h2 className="video-title">Video Tutorial</h2>
          <div className="video-container">
            <iframe
              src={embedUrl}
              title="Recipe Video"
              className="video-iframe"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MealDetailsPage;