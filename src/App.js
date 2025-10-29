import React, { useState } from 'react';
import SearchBar from './components/SearchBar.js';
import BookCard from './components/BookCard.js';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchBook = async (title) => {
    if (!title.trim()) {
      setError('Please enter a book title');
      setBooks([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${title}`
      );
      const data = await response.json();

      if (data.docs.length === 0) {
        setError('No books found. Try another title!');
        setBooks([]);
      } else {
        setBooks(data.docs.slice(0, 10));
      }
    } catch (err) {
      setError('Error fetching data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Book Finder</h1>
      <SearchBar onSearch={searchBook} />

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error">{error}</p>}

      <div className="results">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </div>
  );
}

export default App;
