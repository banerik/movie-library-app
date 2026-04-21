import "./Profile.css";
import { useProfileController } from "../controllers/useProfileController";

const Profile = () => {
  const { user, handleLogout, profilePhoto } = useProfileController();

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img className="profile-photo" src={profilePhoto} alt="Profile" />
        <div className="profile-info">
          <p className="profile-username">{user?.username}</p>
          <p className="profile-message">{user?.user_type}</p>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
