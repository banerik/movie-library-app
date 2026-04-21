interface MovieControlsProps {
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onForceRefresh: () => void;
  isEditing: boolean;
}

const MovieControls = ({
  onBack,
  onEdit,
  onDelete,
  onForceRefresh,
  isEditing,
}: MovieControlsProps) => (
  <div className="movie-info-controls">
    <button className="back-button" onClick={onBack}>
      Back
    </button>
    {!isEditing && (
      <>
        <button className="edit-button" onClick={onEdit}>
          Edit
        </button>
        <button className="delete-button" onClick={onDelete}>
          Delete
        </button>
        <button className="force-refresh-button" onClick={onForceRefresh}>
          Force Refresh
        </button>
      </>
    )}
  </div>
);

export default MovieControls;
