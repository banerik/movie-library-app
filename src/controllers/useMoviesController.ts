import { useState, useMemo, useEffect } from "react";
import useMovies from "../hooks/useMovies";
import { getUpcomingMovies } from "../services/movieApi";
import type { Movie } from "../types";

export const useMoviesController = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showUpcomingOnly, setShowUpcomingOnly] = useState(false);
  const [releaseDateFilter, setReleaseDateFilter] = useState("");
  const { movies, setMovies, isLoading, error, onToggleFavorite, onToggleUpcoming } =
    useMovies();
  
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [isUpcomingLoading, setIsUpcomingLoading] = useState(false);

  useEffect(() => {
    if (showUpcomingOnly) {
      const fetchUpcoming = async () => {
        setIsUpcomingLoading(true);
        try {
          const data = await getUpcomingMovies();
          setUpcomingMovies(data);
        } catch (err) {
          console.error(err);
        } finally {
          setIsUpcomingLoading(false);
        }
      };
      fetchUpcoming();
    }
  }, [showUpcomingOnly]);

  const filteredMovies = useMemo(() => {
    let list = showUpcomingOnly ? upcomingMovies : movies;

    if (showFavoritesOnly) {
      list = list.filter((movie) => movie.is_favorite);
    }

    if (releaseDateFilter) {
      list = list.filter((movie) => movie.release_date >= releaseDateFilter);
    }

    if (!searchQuery.trim()) return list;

    return list.filter((movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [
    searchQuery,
    movies,
    upcomingMovies,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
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

  return {
    searchQuery,
    setSearchQuery,
    showFavoritesOnly,
    showUpcomingOnly,
    releaseDateFilter,
    filteredMovies,
    isLoading: isLoading || (showUpcomingOnly && isUpcomingLoading),
    error,
    onToggleFavorite,
    onToggleUpcoming,
    handleFavoriteToggle,
    handleUpcomingToggle,
    handleReleaseDateFilter,
  };
};
