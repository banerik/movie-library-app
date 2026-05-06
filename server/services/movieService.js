import { supabase } from "../config/supabase.js";
import { transformMovie } from "../utils/movieUtils.js";

export const getAllMovies = async () => {
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, release_date, overview, is_favorite, genre")
    .order("is_favorite", { ascending: false })
    .order("id", { ascending: false });

  if (error) throw error;
  return data.map(transformMovie);
};

export const getUpcomingMovies = async () => {
  const today = new Date().toISOString().split("T")[0];
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, release_date, is_favorite, genre")
    .gte("release_date", today)
    .order("release_date", { ascending: true });

  if (error) throw error;
  return data.map(transformMovie);
};

export const getMovieById = async (id) => {
  const { data, error } = await supabase
    .from("movies")
    .select("id, title, release_date, overview, is_favorite, genre")
    .eq("id", id)
    .single();

  if (error) throw error;
  return transformMovie(data);
};

export const createMovie = async (movieData) => {
  const { data, error } = await supabase
    .from("movies")
    .insert([movieData])
    .select("id, title, release_date, overview, is_favorite, genre")
    .single();

  if (error) throw error;
  return transformMovie(data);
};

export const updateMovie = async (id, movieData) => {
  const { data, error } = await supabase
    .from("movies")
    .update(movieData)
    .eq("id", id)
    .select("id, title, release_date, overview, is_favorite, genre")
    .single();

  if (error) throw error;
  return transformMovie(data);
};

export const deleteMovie = async (id) => {
  const { data, error } = await supabase
    .from("movies")
    .delete()
    .eq("id", id)
    .select("id, title, release_date, overview, is_favorite, genre")
    .single();

  if (error) throw error;
  return transformMovie(data);
};
