import { useState, useMemo } from "react";
import { GENRES } from "../types";
import type { Movie } from "../types";
import { useMovieContext } from "../context/MovieContext";

interface GenreDropdownButtonProps {
  label: string;
  onGenreSelect?: (genre: string) => void;
  movies?: Movie[];
  showCounts?: boolean;
  showAllMovies?: boolean;
}

const GenreDropdownButton = ({
  label,
  onGenreSelect,
  movies,
  showCounts = false,
  showAllMovies = false,
}: GenreDropdownButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const context = useMovieContext();

  const movieSource = movies || context.movies || [];

  /* to show the movie counts */
  const genreCounts = useMemo(() => {
    if (!showCounts) return {};
    const counts: Record<string, number> = {};
    GENRES.forEach((genre) => {
      counts[genre] = movieSource.filter(
        (movie) => movie.genre === genre,
      ).length;
    });
    return counts;
  }, [movieSource, showCounts]);

  return (
    <div className="dropdown">
      <button
        className="dropdown-toggle"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
      </button>
      {isOpen && (
        <ul className="dropdown-menu">
          {/* Genre Dropdown list item for showing "All Movies */}
          {showAllMovies && (
            <li key="all">
              <button
                className="dropdown-item"
                type="button"
                onClick={() => {
                  if (onGenreSelect) {
                    onGenreSelect("");
                  }
                  setIsOpen(false);
                }}
              >
                Show All ({movieSource.length})
              </button>
            </li>
          )}

          {/* the rest of Genre Dropdown list genres */}
          {GENRES.map((genre) => (
            <li key={genre}>
              <button
                className="dropdown-item"
                type="button"
                onClick={() => {
                  if (onGenreSelect) {
                    onGenreSelect(genre);
                  }
                  setIsOpen(false);
                }}
              >
                {genre} {showCounts && `(${genreCounts[genre] || 0})`}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GenreDropdownButton;
