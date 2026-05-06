import useMovies from "../hooks/useMovies";
import { useMovieFilters } from "../hooks/useMovieFilters";

export const useMoviesController = () => {
  const { movies, isLoading, error, onToggleFavorite, onToggleUpcoming } = useMovies();

  const {
    searchQuery,
    setSearchQuery,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
    selectedGenre,
    filteredMovies,
    handleFavoriteToggle,
    handleUpcomingToggle,
    handleReleaseDateFilter,
    handleGenreSelect,
  } = useMovieFilters(movies);

  return {
    searchQuery,
    setSearchQuery,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
    selectedGenre,
    baseMovies: movies,
    filteredMovies,
    isLoading,
    error,
    onToggleFavorite,
    onToggleUpcoming,
    handleFavoriteToggle,
    handleUpcomingToggle,
    handleReleaseDateFilter,
    handleGenreSelect,
  };
};
