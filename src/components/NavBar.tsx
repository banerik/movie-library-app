import "./NavBar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const auth = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/movies" className="nav-link">
          Movies
        </Link>
        {auth.isAuthenticated ? (
          <>
            {auth.user?.user_type === "admin" && (
              <Link to="/create" className="nav-link">
                Create
              </Link>
            )}
            <Link to="/profile" className="nav-link">
              Profile
            </Link>
          </>
        ) : (
          <Link to="/login" className="nav-link">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
