import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  getPopularMovies,
  toggleFavorite,
  toggleUpcoming,
} from "../services/movieApi";
import type { Movie } from "../types";
import { sortMovies } from "../utils/movieUtils";

interface MovieContextType {
  movies: Movie[];
  setMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
  isLoading: boolean;
  error: string | null;
  onToggleFavorite: (
    id: number,
    currentStatus: boolean,
  ) => Promise<Movie | null>;
  onToggleUpcoming: (
    id: number,
    currentStatus: boolean,
  ) => Promise<Movie | null>;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const MovieProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;

    const fetchInitial = async () => {
      try {
        const data = await getPopularMovies();
        if (isMounted.current) {
          setMovies(sortMovies(data));
          setError(null);
        }
      } catch {
        if (isMounted.current) setError("Failed to fetch movies...");
      } finally {
        if (isMounted.current) setIsLoading(false);
      }
    };

    fetchInitial();

    return () => {
      isMounted.current = false;
    };
  }, []);

  const onToggleFavorite = async (id: number, currentStatus: boolean) => {
    const updated = await toggleFavorite(id, currentStatus);
    if (updated && isMounted.current) {
      setMovies((prev) => {
        const updatedList = prev.map((m) => (m.id === id ? updated : m));
        return sortMovies(updatedList);
      });
    }
    return updated;
  };

  const onToggleUpcoming = async (id: number, currentStatus: boolean) => {
    const updated = await toggleUpcoming(id, currentStatus);
    if (updated && isMounted.current) {
      setMovies((prev) => {
        const updatedList = prev.map((m) => (m.id === id ? updated : m));
        return sortMovies(updatedList);
      });
    }
    return updated;
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        setMovies,
        isLoading,
        error,
        onToggleFavorite,
        onToggleUpcoming,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error("useMovieContext must be within a MovieProvider");
  }
  return context;
};
