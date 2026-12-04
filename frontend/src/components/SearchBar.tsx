import "./SearchBar.css";
interface SearchBarProps {
  searchQuery: string;
  onChange: (value: string) => void;
}

function SearchBar({ searchQuery, onChange }: SearchBarProps) {
  return (
    <>
      <input
        type="text"
        placeholder="Search your recipes..."
        className="search-bar"
        value={searchQuery}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

export default SearchBar;
