# 🎬 Movie Card App

A simple React app that displays popular movies as cards using the TMDB (The Movie Database) API.

## Features

- ✨ Displays popular movies with beautiful card layout
- ⭐ Shows movie ratings
- 🖼️ Movie posters
- 📅 Release dates
- 📝 Movie overviews
- 🎨 Responsive grid design
- ❌ Error handling & loading states

## Technologies Used

- **React** - JavaScript library for UI
- **Vite** - Fast build tool
- **TMDB API** - Movie data source
- **CSS3** - Styling and animations

## Setup Instructions

### 1. Get a TMDB API Key

1. Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Sign up for a free account if you don't have one
3. Create an API key (v3 auth - token)
4. Copy your API key

### 2. Add Your API Key

Open `src/App.jsx` and replace `YOUR_TMDB_API_KEY_HERE` with your actual TMDB API key:

```javascript
const API_KEY = "your_actual_api_key_here";
```

### 3. Install Dependencies

```bash
cd vite-project
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Hooks Used

- **useState** - Manages movies data, loading state, and error state
- **useEffect** - Fetches movies from TMDB API on component mount

## Project Structure

```
src/
├── App.jsx              # Main app component with fetch logic
├── App.css              # App styling & layout
├── components/
│   ├── MovieCard.jsx    # Individual movie card component
│   └── MovieCard.css    # Movie card styling
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## How It Works

1. **useEffect Hook** - Runs once on component mount to fetch movies from TMDB
2. **useState Hooks** - Manages:
   - `movies` - Array of movie objects
   - `loading` - Loading state
   - `error` - Error message if fetch fails
3. **MovieCard Component** - Displays individual movie details
4. **Responsive Grid** - Movies automatically arrange in columns based on screen size

## Customization

### Change Movie Category

Replace the API endpoint in `App.jsx`:

```javascript
// Popular movies (current)
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}...`;

// Top-rated movies
const API_URL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}...`;

// Upcoming movies
const API_URL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}...`;
```

### Adjust Number of Items Per Row

Modify the `grid-template-columns` in `App.css`:

```css
/* Original: 280px minimum width cards */
grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

/* Smaller cards: 200px minimum width */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

/* Larger cards: 350px minimum width */
grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
```

## API Response Example

The TMDB API returns data like:

```json
{
  "results": [
    {
      "id": 123,
      "title": "Movie Title",
      "poster_path": "/path/to/poster.jpg",
      "vote_average": 8.5,
      "release_date": "2024-01-01",
      "overview": "Movie description..."
    }
  ]
}
```

## Troubleshooting

- **"No movies found"** - Check your API key is correct and has available requests
- **CORS errors** - TMDB API should work from browser, if issues persist, check API key permissions
- **Images not loading** - Ensure poster_path is valid; some movies may not have posters

## License

This project is open source and free to use.

## Resources

- [TMDB API Documentation](https://developers.themoviedb.org/3)
- [React Hooks Documentation](https://react.dev/reference/react)
- [Vite Documentation](https://vitejs.dev/)
