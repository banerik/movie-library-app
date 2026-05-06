import React from "react";
import type { Genre } from "../types";
import GenreDropdownButton from "./GenreDropdownButton";

interface MovieFormProps {
  title: string;
  setTitle: (value: string) => void;
  releaseDate: string;
  setReleaseDate: (value: string) => void;
  overview: string;
  setOverview: (value: string) => void;
  genre: Genre;
  setGenre: (value: Genre) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  submitButtonText: string;
}

const MovieForm: React.FC<MovieFormProps> = ({
  title,
  setTitle,
  releaseDate,
  setReleaseDate,
  overview,
  setOverview,
  genre,
  setGenre,
  onSubmit,
  loading,
  submitButtonText,
}) => {
  return (
    <form onSubmit={onSubmit} className="create-form">
      <div>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie Title"
          required
        />
      </div>
      <div>
        <label htmlFor="release_date">Release Date</label>
        <input
          type="date"
          id="release_date"
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="genre">Genre</label>
        <div className="genre-button">
          <GenreDropdownButton
            label={genre || "Select Genre"}
            onGenreSelect={(g) => setGenre(g as Genre)}
          />
        </div>
      </div>
      <div>
        <label htmlFor="overview">Overview</label>
        <textarea
          id="overview"
          value={overview}
          onChange={(e) => setOverview(e.target.value)}
          placeholder="Movie Overview"
          rows={6}
        />
      </div>
      <button type="submit" disabled={loading} className="submit-button">
        {loading ? "Processing..." : submitButtonText}
      </button>
    </form>
  );
};

export default MovieForm;
