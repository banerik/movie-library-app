import GenreDropdownButton from "./GenreDropdownButton";
import type { Movie } from "../types";

interface FilterProps {
  showFavoritesOnly: boolean;
  onFavoriteToggle: () => void;
  showUpcomingOnly: boolean;
  onUpcomingToggle: () => void;
  releaseDateFilter: string;
  onReleaseDateFilterChange: (date: string) => void;
  selectedGenre: string;
  onGenreSelect: (genre: string) => void;
  movies: Movie[];
}

const Filters = ({
  showFavoritesOnly,
  onFavoriteToggle,
  showUpcomingOnly,
  onUpcomingToggle,
  releaseDateFilter,
  onReleaseDateFilterChange,
  selectedGenre,
  onGenreSelect,
  movies,
}: FilterProps) => {
  return (
    <div className="filter-controls">
      <GenreDropdownButton
        label={selectedGenre || "All Movies"}
        onGenreSelect={onGenreSelect}
        movies={movies}
        showCounts={true}
        showAllMovies={true}
      />
      <button
        className={`favorite-toggle-btn ${showFavoritesOnly ? "active" : ""}`}
        onClick={onFavoriteToggle}
      >
        {showFavoritesOnly ? "Showing Favorites" : "Show Favorites"}
      </button>
      <button
        className={`upcoming-toggle-btn ${showUpcomingOnly ? "active" : ""}`}
        onClick={onUpcomingToggle}
      >
        {showUpcomingOnly ? "Showing Upcoming" : "Show Upcoming"}
      </button>
      <div className="date-filter">
        <input
          type="date"
          value={releaseDateFilter}
          onChange={(e) => onReleaseDateFilterChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Filters;
