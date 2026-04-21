interface FilterProps {
  showFavoritesOnly: boolean;
  onFavoriteToggle: () => void;
  showUpcomingOnly: boolean;
  onUpcomingToggle: () => void;
  releaseDateFilter: string;
  onReleaseDateFilterChange: (date: string) => void;
}

const Filters = ({
  showFavoritesOnly,
  onFavoriteToggle,
  showUpcomingOnly,
  onUpcomingToggle,
  releaseDateFilter,
  onReleaseDateFilterChange,
}: FilterProps) => (
  <div className="filter-controls">
    <button
      className={`favorite-toggle-btn ${showFavoritesOnly ? "active" : ""}`}
      onClick={onFavoriteToggle}
    >
      {showFavoritesOnly ? "Showing Favorites" : "Show Favorites"}
    </button>
    <button
      className={`upcoming-toggle-btn ${showUpcomingOnly ? "active" : ""}`}
      onClick={onUpcomingToggle}
    >
      {showUpcomingOnly ? "Showing Upcoming" : "Show Upcoming"}
    </button>
    <div className="date-filter">
      <input
        type="date"
        value={releaseDateFilter}
        onChange={(e) => onReleaseDateFilterChange(e.target.value)}
      />
    </div>
  </div>
);

export default Filters;
