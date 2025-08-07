import React, { useState } from "react";

const AddBookForm = ({ addBook }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || !year) {
      setError("All fields are required");
      return;
    }
    setError("");
    const newBook = {
      id: Date.now(),
      title,
      author,
      year: parseInt(year, 10),
    };
    addBook(newBook);
    setTitle("");
    setAuthor("");
    setYear("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 rounded shadow bg-white">
      <div className="mb-3">
        <label className="form-label fw-bold text-purple">Title:</label>
        <input
          type="text"
          className="form-control border-purple"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label fw-bold text-purple">Author:</label>
        <input
          type="text"
          className="form-control border-purple"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label fw-bold text-purple">Year:</label>
        <input
          type="number"
          className="form-control border-purple"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>
      {error && <p className="text-danger">{error}</p>}
      <button type="submit" className="btn btn-purple text-white fw-bold">
        Add Book
      </button>
    </form>
  );
};

export default AddBookForm;
