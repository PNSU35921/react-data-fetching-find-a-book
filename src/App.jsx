import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [search, setSearch] = useState("");
const [books, setBooks] = useState([]);



async function getBooks() {
  const response = await axios.get(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(search)}`
  );

  setBooks(response.data.docs);
}


  // Fetch books with debouncing
  useEffect(() => {

    // Create a new timer
    const timer = setTimeout(() => {
      if (search.trim() !== "") {
        getBooks();
      } else {
        setBooks([]);
      }
    }, 500);

    // Cancel the previous timer
    return () => {
      clearTimeout(timer);
    };

  }, [search]);

    return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
  {books.map((book) => (
    <li key={book.key}>{book.title}</li>
  ))}
</ul>
    </div>
  );
}


export default App;
