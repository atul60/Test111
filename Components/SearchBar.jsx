import { useState, useEffect } from "react";

const SearchBar = ({ data = [], searchKeys = [], onResults, placeholder = "Search..." }) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const filtered = data.filter((item) =>
      searchKeys.some((key) =>
        item[key]?.toString().toLowerCase().includes(query.toLowerCase())
      )
    );
    onResults(filtered);
  }, [query, data, searchKeys, onResults]);

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder={placeholder}
      className="search-input"
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        width: "100%",
        marginBottom: "1rem"
      }}
    />
  );
};

export default SearchBar;
