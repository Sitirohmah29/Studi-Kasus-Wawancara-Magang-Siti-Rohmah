import React from "react";

const BookList = ({ books }) => {
  if (books.length === 0) {
    return <p className="text-secondary">No books available.</p>;
  }

  return (
    <ul className="list-group">
      {books.map((book) => (
        <li
          key={book.id}
          className="list-group-item mb-4 rounded shadow-sm bg-white border-purple"
        >
          <span className="fw-bold text-purple">Title:</span> {book.title}{" "}
          <br />
          <span className="fw-bold text-purple">Author:</span> {book.author}{" "}
          <br />
          <span className="fw-bold text-purple">Year:</span> {book.year}
        </li>
      ))}
    </ul>
  );
};

export default BookList;
