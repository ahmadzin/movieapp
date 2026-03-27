import "./MovieCard.css";

function MovieCard({ title, poster, rating, releaseDate, overview }) {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={poster} alt={title} />
        <div className="rating-badge">{rating.toFixed(1)}</div>
      </div>
      <div className="movie-info">
        <h3>{title}</h3>
        <p className="release-date">📅 {releaseDate}</p>
        <p className="overview">{overview.substring(0, 100)}...</p>
      </div>
    </div>
  );
}

export default MovieCard;
