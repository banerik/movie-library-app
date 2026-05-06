export interface Movie {
  id: number;
  title: string;
  release_date: string;
  formatted_release_date: string;
  overview?: string;
  is_favorite: boolean;
  is_upcoming?: boolean;
  created_at?: string;
  genre: Genre;
}

export type UserType = "admin" | "manager";

export const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "Horror",
  "Musical",
  "Thriller",
] as const;

export type Genre = (typeof GENRES)[number];

export interface User {
  id: string;
  username: string;
  user_type: UserType;
  token?: string;
}
