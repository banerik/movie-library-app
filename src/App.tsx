import "./App.css";
import "./index.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MovieCreate from "./pages/MovieCreate";
import Movies from "./pages/Movies";
import MovieInfo from "./pages/MovieInfo";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import NavBar from "./components/NavBar";
import { AuthProvider } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import { AuthGuard } from "./components/guards/AuthGuard";

function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/create" element={<MovieCreate />} />
            <Route
              path="/profile"
              element={
                <AuthGuard>
                  <Profile />
                </AuthGuard>
              }
            />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/:id" element={<MovieInfo />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;
