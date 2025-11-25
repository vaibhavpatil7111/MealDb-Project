import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mealAPI } from '../services/api';

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await mealAPI.getCategories();
      setCategories(response.data.categories || []);
    } catch (err) {
      setError('Failed to load categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${categoryName}`);
  };

  if (loading) return <div className="loading">Loading categories...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1 className="page-title">Browse Categories</h1>
      
      <div className="categories-grid fade-in">
        {categories.map((category) => (
          <div
            key={category.idCategory}
            className="category-card"
            onClick={() => handleCategoryClick(category.strCategory)}
          >
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
              className="category-image"
            />
            <div className="category-info">
              <h3 className="category-title">{category.strCategory}</h3>
              <p className="category-description">
                {category.strCategoryDescription?.substring(0, 100)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesPage;