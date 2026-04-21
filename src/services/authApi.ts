import type { User } from "../types";

export const AuthService = {
  async authenticate(username: string, password: string): Promise<User> {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error("Invalid username or password");
    }

    return response.json() as Promise<User>;
  },

  logout(): void {
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_token");
  },
};
