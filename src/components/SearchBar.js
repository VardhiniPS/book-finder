import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [title, setTitle] = useState('');

  const handleSearch = () => {
    onSearch(title);
  };

  return (
    <div className="search-box">
      <input
        type="text"
        value={title}
        placeholder="Enter book title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
