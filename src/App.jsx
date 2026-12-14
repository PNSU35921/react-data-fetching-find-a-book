
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        setBooks(data.docs || []);
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        placeholder="Search for a book..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {loading && <p>Loading...</p>}

      {!loading && query.trim() !== "" && books.length === 0 && (
        <p>No books found.</p>
      )}

      <ul>
        {books.map((book) => (
          <li key={book.key}>
            <h3>{book.title}</h3>
            <p>
              Author: {book.author_name?.join(", ") || "Unknown"}
            </p>
            <p>
              First published: {book.first_publish_year || "Unknown"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
