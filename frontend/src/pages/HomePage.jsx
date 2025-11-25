import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?search=${searchTerm}`);
    }
  };

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            🍽️ MealDB Explorer
          </div>
          <nav className="nav-menu">
            <Link to="/" className="nav-item">Home</Link>
            <Link to="/about" className="nav-item">About Us</Link>
            <Link to="/categories" className="nav-item">Services</Link>
            <Link to="/contact" className="nav-item">Contact</Link>
            <Link to="/blog" className="nav-item">Blog</Link>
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

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
          <h1 className="hero-title">Discover <span>Amazing Recipes</span> from Around the World</h1>
          <p className="hero-subtitle">
            Explore thousands of delicious meals and bring authentic global flavors to your kitchen. From quick weeknight dinners to special occasion dishes.
          </p>
          <div className="hero-buttons">
            <Link to="/categories" className="btn-primary">Get Started</Link>
            <Link to="/random" className="btn-secondary">Surprise Me</Link>
          </div>
        </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=500&fit=crop" alt="Delicious food" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-inner">
          <div className="about-content">
            <div className="about-text">
              <h2>Why Choose MealDB Explorer?</h2>
              <p>
                We make cooking simple and enjoyable. Whether you're a beginner or an experienced cook, our platform helps you discover new recipes and improve your culinary skills.
              </p>
              <p>
                With detailed instructions, video tutorials, and recipes from around the world, you'll never run out of inspiration for your next meal.
              </p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop" alt="Cooking" />
            </div>
          </div>
        </div>
      </section>

      {/* Services/Features */}
      <section className="features">
        <div className="features-inner">
          <h2 className="section-title">What We Offer</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Recipe Search</h3>
              <p>Find recipes by ingredients, cuisine type, or dish name. Our search makes it easy to discover exactly what you're looking for.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Global Cuisines</h3>
              <p>Explore authentic recipes from different countries. From Italian classics to Asian favorites, discover new flavors.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📹</div>
              <h3>Video Tutorials</h3>
              <p>Learn with step-by-step video guides. Perfect for visual learners who want to see each cooking technique.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎲</div>
              <h3>Random Discovery</h3>
              <p>Feeling adventurous? Try our random recipe feature to discover something new and exciting for your next meal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="testimonials-inner">
          <h2 className="section-title">What Our Users Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                "I love how easy it is to find new recipes. The search feature works great and I've discovered so many dishes I never would have tried before."
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face" alt="Sarah" />
                <div>
                  <div className="author-name">Sarah Johnson</div>
                  <div className="author-title">Home Cook</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                "The video tutorials are really helpful. As someone new to cooking, being able to see each step makes a huge difference."
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" alt="Mike" />
                <div>
                  <div className="author-name">Mike Chen</div>
                  <div className="author-title">Beginner Cook</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                "The random recipe feature is my favorite. It's helped me break out of my usual cooking routine and try cuisines from around the world."
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face" alt="Emma" />
                <div>
                  <div className="author-name">Emma Davis</div>
                  <div className="author-title">Food Enthusiast</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-content">
            <div className="footer-section">
              <h3>MealDB Explorer</h3>
              <p>Bringing the world's cuisines to your kitchen.</p>
              <div className="social-links">
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">📷</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms of Service</Link></li>
                <li><Link to="/sitemap">Sitemap</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>📧 hello@mealdbexplorer.com</p>
              <p>📞 +1 (555) 123-4567</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 MealDB Explorer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;