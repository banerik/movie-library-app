import * as authService from "../services/authService.js";

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await authService.login(username, password);
    res.json(result);
  } catch (err) {
    if (err.message === "Invalid username or password") {
      return res.status(401).json({ message: err.message });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};
