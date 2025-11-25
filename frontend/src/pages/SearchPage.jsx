import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mealAPI } from '../services/api';

function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      setSearchTerm(searchQuery);
      performSearch(searchQuery);
    }
  }, [searchParams]);

  const performSearch = async (query) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await mealAPI.searchMeals(query);
      setMeals(response.data.meals || []);
    } catch (err) {
      setError('Failed to search meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    performSearch(searchTerm);
  };

  const handleMealClick = (mealId) => {
    navigate(`/meal/${mealId}`);
  };

  return (
    <div>
      <h1 className="page-title">Search Recipes</h1>
      
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="🔍 Search for delicious meals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </form>
      </div>

      {error && <div className="error">{error}</div>}
      
      {loading && <div className="loading">Searching...</div>}
      
      {meals.length > 0 && (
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
                <span className="meal-category">{meal.strCategory}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {meals.length === 0 && searchTerm && !loading && (
        <div className="loading">No meals found. Try a different search term.</div>
      )}
    </div>
  );
}

export default SearchPage;