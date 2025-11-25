import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mealAPI } from '../services/api';

function RandomMealPage() {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchRandomMeal = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await mealAPI.getRandomMeal();
      setMeal(response.data.meals[0]);
    } catch (err) {
      setError('Failed to fetch random meal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMealClick = () => {
    if (meal) {
      navigate(`/meal/${meal.idMeal}`);
    }
  };

  return (
    <div>
      <h1 className="page-title">I'm Feeling Hungry!</h1>
      
      <button onClick={fetchRandomMeal} className="random-button">
        🎲 I'm Feeling Hungry!
      </button>

      {error && <div className="error">{error}</div>}
      
      {loading && <div className="loading">Finding a delicious meal...</div>}
      
      {meal && (
        <div className="meals-grid fade-in">
          <div className="meal-card" onClick={handleMealClick}>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="meal-image"
            />
            <div className="meal-info">
              <h3 className="meal-title">{meal.strMeal}</h3>
              <div className="meal-meta">
                <span className="meal-tag category">{meal.strCategory}</span>
                <span className="meal-tag area">{meal.strArea}</span>
              </div>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                👆 Click to view full recipe
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RandomMealPage;