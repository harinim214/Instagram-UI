import React, { useState } from "react";

function Search() {
  const [query, setQuery] = useState("");

  return (
    <div className="p-4">
      <h5 className="mb-4">Search</h5>

      <input
        type="text"
        className="form-control"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="mt-4 text-muted">
        {query ? `Searching for "${query}"...` : "Start typing to search"}
      </div>
    </div>
  );
}

export default Search;
