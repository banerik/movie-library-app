export interface Movie {
  id: number;
  title: string;
  release_date: string;
  formatted_release_date: string;
  overview?: string;
  is_favorite: boolean;
  is_upcoming?: boolean;
  created_at?: string;
}

export type UserType = "admin" | "manager";

export interface User {
  id: string;
  username: string;
  user_type: UserType;
  token?: string;
}
