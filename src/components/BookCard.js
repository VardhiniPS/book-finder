import React from 'react';

function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverImg = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : 'https://placehold.co/100x150?text=No+Cover';

  return (
    <div className="book">
      <img src={coverImg} alt="Book Cover" />
      <h4>{book.title}</h4>
      <p>{book.author_name ? book.author_name[0] : 'Unknown Author'}</p>
    </div>
  );
}

export default BookCard;
