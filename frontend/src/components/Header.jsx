import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?search=${searchTerm}`);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🍽️ MealDB Explorer
        </Link>
        <nav className="nav-menu">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/search" className="nav-item">Search</Link>
          <Link to="/categories" className="nav-item">Categories</Link>
          <Link to="/random" className="nav-item">Random</Link>
        </nav>
        <form onSubmit={handleSearch} className="header-search">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input-header"
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>
      </div>
    </header>
  );
}

export default Header;