import type { Movie } from "../types";

interface MovieDisplayProps {
  movie: Movie;
}

const MovieDisplay = ({ movie }: MovieDisplayProps) => (
  <>
    <div className="movie-id">ID: {movie.id}</div>
    <h1>{movie.title}</h1>
    <p className="movie-release">{movie.genre}</p>
    <p className="movie-release">{movie.formatted_release_date}</p>
    <p>{movie.overview || "No overview available."}</p>
  </>
);

export default MovieDisplay;
