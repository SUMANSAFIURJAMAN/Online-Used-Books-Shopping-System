import React, {
  useEffect,
  useState,
  useCallback,
} from "react";
import API from "../services/api";

function MyListings() {
  const [books, setBooks] = useState([]);

  const userId = localStorage.getItem("userId");

  const fetchBooks = useCallback(async () => {
    try {
      const res = await API.get(
        `/admin/user-books/${userId}`
      );

      setBooks(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [userId]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const deleteBook = async (title) => {
    const confirmDelete = window.confirm(
      "Delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(
        `/delete-book/${title}`
      );

      alert("Book Deleted");

      fetchBooks();
    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#1e293b",
        }}
      >
        📚 My Listings
      </h2>

      {books.length === 0 ? (
        <h3>No Books Added</h3>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(320px,1fr))",
            gap: "25px",
          }}
        >
          {books.map((book, i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "14px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08)",
                transition:
                  "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px) scale(1.03)";
                e.currentTarget.style.boxShadow =
                  "0 12px 24px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.08)";
              }}
            >
              <h3>{book.title}</h3>

              <p>
                <strong>Author:</strong>{" "}
                {book.author}
              </p>

              <p>
                <strong>Price:</strong> ₹
                {book.price}
              </p>

              <p>
                <strong>Condition:</strong>{" "}
                {book.condition}
              </p>

              <p>
                <strong>Stock:</strong>{" "}
                {book.stock}
              </p>

              {book.stock > 0 ? (
                <p
                  style={{
                    color: "green",
                    fontWeight: "bold",
                  }}
                >
                  🟢 In Stock
                </p>
              ) : (
                <p
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  🔴 Out of Stock
                </p>
              )}

              <button
                onClick={() =>
                  deleteBook(book.title)
                }
                style={{
                  width: "100%",
                  marginTop: "10px",
                  background:
                    "#dc2626",
                  color: "white",
                  border: "none",
                  padding:
                    "10px",
                  borderRadius:
                    "8px",
                  cursor:
                    "pointer",
                }}
              >
                Delete Book
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyListings;