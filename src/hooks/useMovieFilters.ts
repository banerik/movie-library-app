import { useState, useMemo } from "react";
import type { Movie, Genre } from "../types";
import { sortMovies } from "../utils/movieUtils";

export const useMovieFilters = (initialMovies: Movie[]) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showUpcomingOnly, setShowUpcomingOnly] = useState(false);
  const [releaseDateFilter, setReleaseDateFilter] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<Genre | "">("");

  const filteredMovies = useMemo(() => {
    let list = [...initialMovies];

    if (showFavoritesOnly) {
      list = list.filter((movie) => movie.is_favorite);
    }

    if (showUpcomingOnly) {
      const today = new Date().toISOString().split("T")[0];
      list = list.filter((movie) => movie.release_date >= today);
      list.sort((a, b) => {
        if (a.release_date > b.release_date) return 1;
        if (a.release_date < b.release_date) return -1;
        return 0;
      });
    } else {
      list = sortMovies(list);
    }

    if (releaseDateFilter) {
      list = list.filter((movie) => movie.release_date >= releaseDateFilter);
    }

    if (selectedGenre) {
      list = list.filter((movie) => movie.genre === selectedGenre);
    }

    if (searchQuery.trim()) {
      list = list.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    return list;
  }, [
    initialMovies,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
    selectedGenre,
    searchQuery,
  ]);

  const handleFavoriteToggle = () => {
    setShowFavoritesOnly((prev) => !prev);
  };

  const handleUpcomingToggle = () => {
    setShowUpcomingOnly((prev) => !prev);
  };

  const handleReleaseDateFilter = (date: string) => {
    setReleaseDateFilter(date);
  };

  const handleGenreSelect = (genre: string) => {
    setSelectedGenre((prev) => (prev === genre ? "" : (genre as Genre)));
  };

  return {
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
  };
};
