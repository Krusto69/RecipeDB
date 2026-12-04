import "./SearchBar.css";
interface SearchBarProps {
  searchQuery: string;
  onChange: (value: string) => void;
  placeholder: string;
}

function SearchBar({ searchQuery, onChange, placeholder }: SearchBarProps) {
  return (
    <>
      <input
        type="text"
        placeholder={placeholder}
        className="search-bar"
        value={searchQuery}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

export default SearchBar;
