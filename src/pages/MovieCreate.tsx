import "./MovieCreate.css";
import { useMovieCreateController } from "../controllers/useMovieCreateController";
import MovieForm from "../components/MovieForm";

const MovieCreate = () => {
  const {
    title,
    setTitle,
    releaseDate,
    setReleaseDate,
    overview,
    setOverview,
    genre,
    setGenre,
    error,
    success,
    loading,
    isAdmin,
    handleSubmit,
  } = useMovieCreateController();

  if (!isAdmin) {
    return (
      <div className="movie-func">
        <h1>Unauthorized</h1>
        <p>You must be an admin to create movies.</p>
      </div>
    );
  }

  return (
    <div className="movie-func">
      <div className="movie-create-card">
        <h1>Create New Movie</h1>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        <MovieForm
          title={title}
          setTitle={setTitle}
          releaseDate={releaseDate}
          setReleaseDate={setReleaseDate}
          overview={overview}
          setOverview={setOverview}
          genre={genre}
          setGenre={setGenre}
          onSubmit={handleSubmit}
          loading={loading}
          submitButtonText="Create Movie"
        />
      </div>
    </div>
  );
};

export default MovieCreate;
