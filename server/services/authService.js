import { sha1 } from "js-sha1";
import { SignJWT } from "jose";
import { supabase, SECRET } from "../config/supabase.js";

export const login = async (username, password) => {
  const passwordHash = sha1(password);
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("username", username)
    .eq("password", passwordHash)
    .maybeSingle();

  if (error || !data) {
    throw new Error("Invalid username or password");
  }

  const token = await new SignJWT({
    username: data.username,
    user_type: data.user_type,
    id: data.id,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(SECRET);

  return {
    id: data.id,
    username: data.username,
    user_type: data.user_type,
    token: token,
  };
};
