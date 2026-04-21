import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ProfileService } from "../services/profileApi";

export const useProfileController = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const profilePhoto = user?.username
    ? ProfileService.getProfilePhoto(user.username)
    : "";

  return {
    user,
    handleLogout,
    profilePhoto,
  };
};
