
import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  async function getBooks() {
    if (search.trim() === "") {
      setBooks([]);
      return;
    }

    try {
      let response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(search)}&key=${import.meta.env.VITE_GOOGLE_BOOKS_API_KEY}`
      );

      setBooks(response.data.items || []);
    } catch (error) {
      console.log(error);
      setBooks([]);
    }
  }

  useEffect(() => {
    getBooks();
  }, [search]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
        }}
      />

      <ul>
        {books.map((book) => {
          return (
            <li key={book.id}>
              {book.volumeInfo.title}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
