import { useState } from "react";
import { useMovieContext } from "../context/MovieContext";
import { sortMovies } from "../utils/movieUtils";
import { createMovie } from "../services/movieApi";
import { useAuth } from "../context/AuthContext";
import type { Genre } from "../types";

export const useMovieCreateController = () => {
  const { user } = useAuth();
  const { setMovies } = useMovieContext();
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [overview, setOverview] = useState("");
  const [genre, setGenre] = useState<Genre | "">("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.user_type === "admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !releaseDate || !genre) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const newMovie = await createMovie({
        title,
        release_date: releaseDate,
        overview,
        genre,
      });

      setMovies((prev) => sortMovies([newMovie, ...prev]));

      setTitle("");
      setReleaseDate("");
      setOverview("");
      setGenre("");
      setSuccess("Movie created successfully!");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    title,
    setTitle,
    releaseDate,
    setReleaseDate,
    overview,
    setOverview,
    genre,
    setGenre,
    error,
    success,
    loading,
    isAdmin,
    handleSubmit,
  };
};
