import type { Movie } from "../types";

export const getPopularMovies = async () => {
  const response = await fetch("/api/movies");
  if (!response.ok) throw new Error("Failed to fetch movies");
  return response.json() as Promise<Movie[]>;
};

export const getUpcomingMovies = async () => {
  const response = await fetch("/api/movies/upcoming");
  if (!response.ok) throw new Error("Failed to fetch upcoming movies");
  return response.json() as Promise<Movie[]>;
};

export const getMovieById = async (id: number) => {
  const response = await fetch(`/api/movies/${id}`);
  if (!response.ok) throw new Error("Failed to fetch movie");
  return response.json() as Promise<Movie>;
};

export const createMovie = async (movie: {
  title: string;
  release_date: string;
  overview?: string;
  genre: string;
}) => {
  const response = await fetch("/api/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  if (!response.ok) throw new Error("Failed to create movie");
  return response.json() as Promise<Movie>;
};

export const updateMovie = async (id: number, movieData: Partial<Movie>) => {
  const response = await fetch(`/api/movies/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movieData),
  });
  if (!response.ok) throw new Error("Failed to update movie");
  return response.json() as Promise<Movie>;
};

export const deleteMovie = async (id: number) => {
  const response = await fetch(`/api/movies/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete movie");
  return response.json() as Promise<Movie>;
};

export const toggleFavorite = async (id: number, currentStatus: boolean) => {
  return updateMovie(id, { is_favorite: !currentStatus });
};

export const toggleUpcoming = async (id: number, currentStatus: boolean) => {
  return updateMovie(id, { is_upcoming: !currentStatus });
};
