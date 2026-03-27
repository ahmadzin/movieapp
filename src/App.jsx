import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "1ea5c00879c3bd937d77570cea1545c4";
  const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const movieResp = await fetch(API_URL);
        const movieData = await movieResp.json();
        setMovies(movieData.results || []);
      } catch (err) {
        console.error("Error fetching movies:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [API_URL]);

  return (
    <div className="app">
      <header className="app-header">
        <h1> Popular Movies</h1>
        <p>Discover the most popular movies</p>
      </header>

      {loading ? (
        <div className="loading">Loading movies...</div>
      ) : (
        <div className="movies-container">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                poster={`${IMAGE_BASE_URL}${movie.poster_path}`}
                rating={movie.vote_average}
                releaseDate={movie.release_date}
                overview={movie.overview}
              />
            ))
          ) : (
            <p className="no-movies">No movies found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
