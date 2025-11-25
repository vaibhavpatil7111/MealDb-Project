import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import CategoriesPage from './pages/CategoriesPage';
import RandomMealPage from './pages/RandomMealPage';
import MealDetailsPage from './pages/MealDetailsPage';
import CategoryMealsPage from './pages/CategoryMealsPage';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';
import './styles/homepage.css';

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className={`app ${isHomePage ? 'homepage' : ''}`}>
      {!isHomePage && <Header />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/random" element={<RandomMealPage />} />
          <Route path="/meal/:id" element={<MealDetailsPage />} />
          <Route path="/category/:category" element={<CategoryMealsPage />} />
        </Routes>
      </main>
      {!isHomePage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;