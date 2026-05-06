import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieById, updateMovie, deleteMovie } from "../services/movieApi";
import type { Movie, Genre } from "../types";
import { useMovieContext } from "../context/MovieContext";
import { sortMovies } from "../utils/movieUtils";
import { useAuth } from "../context/AuthContext";

export const useMovieInfoController = () => {
  const { user } = useAuth();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setMovies, movies, isLoading: contextLoading } = useMovieContext();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [editTitle, setEditTitle] = useState("");
  const [editReleaseDate, setEditReleaseDate] = useState("");
  const [editOverview, setEditOverview] = useState("");
  const [editGenre, setEditGenre] = useState<Genre | "">("");

  const isAdmin = user?.user_type === "admin";

  useEffect(() => {
    if (contextLoading) {
      setLoading(true);
      return;
    }

    if (!id) return;

    const foundMovie = movies.find((m) => m.id === Number(id));
    console.log("Found movie in context:", foundMovie);

    if (foundMovie && foundMovie.formatted_release_date) {
      setMovie(foundMovie);
      setEditTitle(foundMovie.title);
      setEditReleaseDate(foundMovie.release_date);
      setEditOverview(foundMovie.overview || "");
      setEditGenre(foundMovie.genre);
      setError(null);
      setLoading(false);
    } else {
      const fetchMovie = async () => {
        try {
          const freshMovie = await getMovieById(Number(id));
          console.log("Freshly fetched movie:", freshMovie);
          setMovie(freshMovie);
          setEditTitle(freshMovie.title);
          setEditReleaseDate(freshMovie.release_date);
          setEditOverview(freshMovie.overview || "");
          setEditGenre(freshMovie.genre);
          setError(null);
        } catch (err) {
          setError("Movie not found");
        } finally {
          setLoading(false);
        }
      };
      fetchMovie();
    }
  }, [id, movies, contextLoading]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !movie || !editGenre) return;
    setIsSaving(true);
    try {
      const updatedMovie = await updateMovie(Number(id), {
        title: editTitle,
        release_date: editReleaseDate,
        overview: editOverview,
        genre: editGenre,
      });
      setMovie(updatedMovie);
      setIsEditing(false);
      setMovies((prev) =>
        sortMovies(prev.map((m) => (m.id === Number(id) ? updatedMovie : m))),
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !window.confirm("Are you sure you want to delete this movie?"))
      return;
    try {
      await deleteMovie(Number(id));
      setMovies((prev) => prev.filter((m) => m.id !== Number(id)));
      navigate("/");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
    }
  };

  const handleForceRefresh = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const updatedData = await getMovieById(Number(id));
      setMovie(updatedData);
      setEditTitle(updatedData.title);
      setEditReleaseDate(updatedData.release_date);
      setEditOverview(updatedData.overview || "");
      setEditGenre(updatedData.genre);
      setMovies((prev) =>
        sortMovies(prev.map((m) => (m.id === Number(id) ? updatedData : m))),
      );
      setError(null);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to refresh movie";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const startEditing = () => setIsEditing(true);
  const stopEditing = () => setIsEditing(false);
  const goBack = () => navigate(-1);

  return {
    movie,
    loading,
    error,
    isEditing,
    isSaving,
    editTitle,
    setEditTitle,
    editReleaseDate,
    setEditReleaseDate,
    editOverview,
    setEditOverview,
    editGenre,
    setEditGenre,
    isAdmin,
    handleUpdate,
    handleDelete,
    handleForceRefresh,
    startEditing,
    stopEditing,
    goBack,
  };
};
