import React from "react";
import MovieForm from "./MovieForm";
import type { Genre } from "../types";

interface MovieEditFormProps {
  editTitle: string;
  setEditTitle: (value: string) => void;
  editReleaseDate: string;
  setEditReleaseDate: (value: string) => void;
  editOverview: string;
  setEditOverview: (value: string) => void;
  editGenre: Genre;
  setEditGenre: (value: Genre) => void;
  handleUpdate: (e: React.FormEvent) => void;
  setIsEditing: (value: boolean) => void;
  isSaving: boolean;
}

const MovieEditForm: React.FC<MovieEditFormProps> = ({
  editTitle,
  setEditTitle,
  editReleaseDate,
  setEditReleaseDate,
  editOverview,
  setEditOverview,
  editGenre,
  setEditGenre,
  handleUpdate,
  setIsEditing,
  isSaving,
}) => {
  return (
    <div className="movie-edit-container">
      <h1>Edit Movie</h1>
      <MovieForm
        title={editTitle}
        setTitle={setEditTitle}
        releaseDate={editReleaseDate}
        setReleaseDate={setEditReleaseDate}
        overview={editOverview}
        setOverview={setEditOverview}
        genre={editGenre}
        setGenre={setEditGenre}
        onSubmit={handleUpdate}
        loading={isSaving}
        submitButtonText="Save Changes"
      />

      <button
        type="button"
        onClick={() => setIsEditing(false)}
        className="cancel-button"
        disabled={isSaving}
      >
        Cancel
      </button>
    </div>
  );
};

export default MovieEditForm;
