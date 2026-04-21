import type { Movie } from "../types";

export const sortMovies = (movies: Movie[]) => {
  return [...movies].sort((a, b) => {
    if (a.is_favorite !== b.is_favorite) {
      return a.is_favorite ? -1 : 1;
    }
    return b.id - a.id;
  });
};
