interface SearchFormProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const SearchForm = ({ searchQuery, onSearchChange }: SearchFormProps) => {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="search-form">
      <input
        type="text"
        placeholder="Search for movies..."
        className="search-input"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </form>
  );
};

export default SearchForm;
