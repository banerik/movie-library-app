import MovieCard from "./MovieCard";
import type { Movie } from "../types";

interface MoviesGridProps {
  movies: Movie[];
  isLoading: boolean;
  error: string | null;
  onToggleFavorite?: (
    id: number,
    currentStatus: boolean,
  ) => Promise<Movie | null>;
  onToggleUpcoming?: (
    id: number,
    currentStatus: boolean,
  ) => Promise<Movie | null>;
}

const MoviesGrid = ({
  movies,
  isLoading,
  error,
  onToggleFavorite,
}: MoviesGridProps) => {
  if (error) return <div className="error-message">{error}</div>;

  if (isLoading) return <div className="loading">Loading...</div>;

  return (
    <div className="movies-grid">
      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            movie={movie}
            key={movie.id}
            onToggleFavorite={onToggleFavorite}
          />
        ))
      ) : (
        <div className="no-results">No movies found</div>
      )}
    </div>
  );
};

export default MoviesGrid;
