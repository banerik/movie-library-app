import { useState, useEffect } from "react";
import "./MovieCard.css";
import type { Movie } from "../types";
import { Link } from "react-router-dom";
import { toggleFavorite } from "../services/movieApi";

interface MovieCardProps {
  movie: Movie;
  onToggleFavorite?: (
    id: number,
    currentStatus: boolean,
  ) => Promise<Movie | null>;
}

function MovieCard({ movie: initialMovie, onToggleFavorite }: MovieCardProps) {
  const [movie, setMovie] = useState(initialMovie);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    setMovie(initialMovie);
  }, [initialMovie]);

  async function onFavoriteClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    try {
      setIsToggling(true);
      if (onToggleFavorite) {
        const updated = await onToggleFavorite(movie.id, movie.is_favorite);
        if (updated) setMovie(updated);
      } else {
        const updated = await toggleFavorite(movie.id, movie.is_favorite);
        if (updated) setMovie(updated);
      }
    } catch (err) {
      console.error("Failed to toggle favorite", err);
    } finally {
      setIsToggling(false);
    }
  }

  return (
    <div className="movie-card">
      <Link to={`/movies/${movie.id}`} className="movie-link">
        <div className="movie-poster">
          <img
            src={`https://placehold.co/500x750?font=playfair-display&text=${movie.title}`}
            alt={movie.title}
          />
          <div className="movie-overlay"></div>
          <button
            className={`favorite-btn ${movie.is_favorite ? "active" : ""} ${isToggling ? "loading" : ""}`}
            onClick={onFavoriteClick}
            disabled={isToggling}
          >
            ♥
          </button>
        </div>
        <div className="movie-info">
          <h3>{movie.title}</h3>

          <p>
            <h5>{movie.genre}</h5>
            {movie.release_date?.split("-")[0]}
          </p>
        </div>
      </Link>
    </div>
  );
}

export default MovieCard;
