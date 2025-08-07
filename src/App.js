import React, { useState } from "react";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import SearchBar from "./components/SearchBar";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPlus } from "react-icons/fa";

const App = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const addBook = (book) => {
    setBooks((prevBooks) => [
      ...prevBooks,
      { id: prevBooks.length + 1, ...book },
    ]);
    setShowForm(false);
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-4" style={{ maxWidth: 1100 }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div style={{ flex: 1, maxWidth: 350 }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <button
          className="btn btn-purple text-white fw-bold d-flex align-items-center"
          style={{ minWidth: 140 }}
          onClick={() => setShowForm((prev) => !prev)}
        >
          <FaPlus className="me-2" />
          Add Book
        </button>
      </div>
      <div className="row gx-5">
        <div className="col-md-7">
          <div className="card shadow-sm rounded-4 mb-4">
            <div className="card-body">
              <h5 className="fw-bold text-purple mb-2">Book List</h5>
              <BookList books={filteredBooks} />
            </div>
          </div>
        </div>
        <div className="col-md-5">
          {showForm && (
            <div
              className="card shadow rounded-4 p-3"
              style={{ minWidth: 340 }}
            >
              <h5 className="fw-bold text-purple mb-3">Add Book</h5>
              <AddBookForm addBook={addBook} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
