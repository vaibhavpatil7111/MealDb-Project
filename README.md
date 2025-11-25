# TheMealDB Explorer

A full-stack web application that allows users to explore recipes using TheMealDB API. Built with Node.js/Express backend and React frontend.

## 🚀 Features

### Backend Features
- RESTful API endpoints
- Caching layer with 5-minute expiry
- Error handling and proper HTTP status codes
- Clean architecture with controllers, services, and routes

### Frontend Features
- Recipe search functionality
- Category browser
- Random meal generator
- Detailed meal view with ingredients and instructions
- Embedded YouTube video tutorials
- Responsive design for mobile and desktop

## 📁 Project Structure

```
/
├── backend/
│   ├── controllers/
│   │   └── mealController.js
│   ├── services/
│   │   └── mealService.js
│   ├── routes/
│   │   └── mealRoutes.js
│   ├── cache/
│   │   └── cache.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── SearchPage.jsx
│   │   │   ├── CategoriesPage.jsx
│   │   │   ├── RandomMealPage.jsx
│   │   │   ├── MealDetailsPage.jsx
│   │   │   └── CategoryMealsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Base URL: `http://localhost:3001/api`

| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| GET | `/meals` | Search meals by name | `search` (query parameter) |
| GET | `/categories` | Get all meal categories | None |
| GET | `/meals/random` | Get a random meal | None |
| GET | `/meals/:id` | Get meal details by ID | `id` (path parameter) |
| GET | `/meals/category/list` | Get meals by category | `category` (query parameter) |

### Example API Calls

```bash
# Search for meals
curl "http://localhost:3001/api/meals?search=chicken"

# Get categories
curl "http://localhost:3001/api/categories"

# Get random meal
curl "http://localhost:3001/api/meals/random"

# Get meal by ID
curl "http://localhost:3001/api/meals/52874"

# Get meals by category
curl "http://localhost:3001/api/meals/category/list?category=Seafood"
```

## 🎯 Usage

1. **Search Recipes**: Use the search bar on the home page to find meals by name
2. **Browse Categories**: Navigate to the Categories page to explore different meal types
3. **Random Meal**: Click "I'm Feeling Hungry!" to get a surprise recipe
4. **View Details**: Click on any meal card to see full recipe details, ingredients, and video tutorial

## 🔧 Environment Variables

No environment variables are required for basic setup. The application uses:
- Backend port: `3001` (configurable via `PORT` environment variable)
- Frontend port: `3000`
- TheMealDB API: Uses test key `1` (no authentication required)

## 🏗️ Architecture

### Backend Architecture
- **Controllers**: Handle HTTP requests and responses
- **Services**: Business logic and external API calls
- **Routes**: Define API endpoints
- **Cache**: In-memory caching with NodeCache (5-minute TTL, 1000 key limit)

### Frontend Architecture
- **Pages**: React components for different routes
- **Services**: API communication layer
- **Components**: Reusable UI components
- **Routing**: React Router for navigation

## 🚀 Production Deployment

### Backend
```bash
cd backend
npm install --production
NODE_ENV=production npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with your preferred web server
```

## 🧪 Development

### Backend Development
```bash
cd backend
npm install
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev  # Vite development server with hot reload
```

## 📝 API Response Examples

### Search Meals Response
```json
{
  "meals": [
    {
      "idMeal": "52874",
      "strMeal": "Beef and Mustard Pie",
      "strMealThumb": "https://www.themealdb.com/images/media/meals/sytuqu1511553755.jpg",
      "strCategory": "Beef"
    }
  ]
}
```

### Categories Response
```json
{
  "categories": [
    {
      "idCategory": "1",
      "strCategory": "Beef",
      "strCategoryThumb": "https://www.themealdb.com/images/category/beef.png",
      "strCategoryDescription": "Beef is the culinary name for meat from cattle..."
    }
  ]
}
```

## 🔍 Caching Strategy

- **Cache Duration**: 5 minutes
- **Cache Size**: Maximum 1000 keys
- **Cache Keys**: 
  - `search_{query}` for meal searches
  - `categories` for category list
  - `meal_{id}` for individual meals
  - `category_{name}` for category meals
- **Cache Type**: In-memory (NodeCache)

## 🛡️ Error Handling

- Proper HTTP status codes (400, 404, 500)
- User-friendly error messages
- Graceful fallbacks for API failures
- Loading states in the frontend

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.