import MovieDisplay from "../components/MovieDisplay";
import MovieEditForm from "../components/MovieEditForm";
import MovieControls from "../components/MovieControls";
import { useMovieInfoController } from "../controllers/useMovieInfoController";
import "./MovieInfo.css";

import { getPlaceholderImage } from "../utils/imageUtils";

const MovieInfo = () => {
  const {
    movie,
    loading,
    error,
    isEditing,
    isSaving,
    editTitle,
    setEditTitle,
    editReleaseDate,
    setEditReleaseDate,
    editOverview,
    setEditOverview,
    editGenre,
    setEditGenre,
    isAdmin,
    handleUpdate,
    handleDelete,
    handleForceRefresh,
    startEditing,
    stopEditing,
    goBack,
  } = useMovieInfoController();

  if (loading) return <div className="movie-info-loading">Loading...</div>;
  if (error) return <div className="movie-info-error">Error: {error}</div>;
  if (!movie)
    return <div className="movie-info-not-found">Movie not found</div>;

  return (
    <div className="movie-info-container">
      <div className="movie-info-content">
        <div className="movie-info-image">
          <img
            src={getPlaceholderImage(500, 750, movie.title)}
            alt={movie.title}
          />
        </div>
        <div className="movie-info-details">
          {isEditing ? (
            <MovieEditForm
              editTitle={editTitle}
              setEditTitle={setEditTitle}
              editReleaseDate={editReleaseDate}
              setEditReleaseDate={setEditReleaseDate}
              editOverview={editOverview}
              setEditOverview={setEditOverview}
              editGenre={editGenre}
              setEditGenre={setEditGenre}
              handleUpdate={handleUpdate}
              setIsEditing={stopEditing}
              isSaving={isSaving}
            />
          ) : (
            <MovieDisplay movie={movie} />
          )}

          {isAdmin && (
            <MovieControls
              onBack={goBack}
              onEdit={startEditing}
              onDelete={handleDelete}
              onForceRefresh={handleForceRefresh}
              isEditing={isEditing}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieInfo;
