import "./Movies.css";
import MoviesGrid from "../components/MoviesGrid";
import SearchForm from "../components/SearchForm";
import Filters from "../components/Filters";
import { useMoviesController } from "../controllers/useMoviesController";

const Movies = () => {
  const {
    searchQuery,
    setSearchQuery,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
    filteredMovies,
    isLoading,
    error,
    onToggleFavorite,
    handleFavoriteToggle,
    onToggleUpcoming,
    handleUpcomingToggle,
    handleReleaseDateFilter,
  } = useMoviesController();

  return (
    <div className="home">
      <div className="filtering-header">
        <SearchForm searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <Filters
          showFavoritesOnly={showFavoritesOnly}
          onFavoriteToggle={handleFavoriteToggle}
          showUpcomingOnly={showUpcomingOnly}
          onUpcomingToggle={handleUpcomingToggle}
          releaseDateFilter={releaseDateFilter}
          onReleaseDateFilterChange={handleReleaseDateFilter}
        />
      </div>

      <MoviesGrid
        movies={filteredMovies}
        isLoading={isLoading}
        error={error}
        onToggleFavorite={onToggleFavorite}
        onToggleUpcoming={onToggleUpcoming}
      />
    </div>
  );
};

export default Movies;
