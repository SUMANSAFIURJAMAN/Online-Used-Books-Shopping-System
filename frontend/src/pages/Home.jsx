import React, { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/books")
      .then((res) => {
        setBooks(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleBuy = (book) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      alert("Please login first to purchase.");
      return;
    }

    if (book.stock === 0) {
      alert("This book is currently out of stock.");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(book);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Book Added To Cart");
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          color: "#1e293b",
          marginBottom: "20px",
          fontSize: "36px",
          textAlign: "center",
        }}
      >
        📚 Available Books
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search Books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "400px",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredBooks.map((book, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "22px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              borderTop: "4px solid #2563eb",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px) scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 15px 30px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0px) scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(0,0,0,0.08)";
            }}
          >
            <h3
              style={{
                color: "#0f172a",
                marginBottom: "15px",
              }}
            >
              {book.title}
            </h3>

            <p>
              <strong>Author:</strong> {book.author}
            </p>

            <p>
              <strong>Price:</strong> ₹{book.price}
            </p>

            <p>
              <strong>Condition:</strong> {book.condition}
            </p>

            <p>
              <strong>Stock:</strong> {book.stock}
            </p>

            {book.stock === 0 ? (
              <p
                style={{
                  color: "red",
                  fontWeight: "bold",
                }}
              >
                🔴 Out of Stock
              </p>
            ) : book.stock < 3 ? (
              <p
                style={{
                  color: "#f59e0b",
                  fontWeight: "bold",
                }}
              >
                🟡 Low Stock
              </p>
            ) : (
              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                🟢 In Stock
              </p>
            )}

            <button
              onClick={() => handleBuy(book)}
              disabled={book.stock === 0}
              style={{
                width: "100%",
                marginTop: "12px",
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                backgroundColor:
                  book.stock === 0 ? "#94a3b8" : "#2563eb",
                color: "white",
                fontWeight: "bold",
                cursor:
                  book.stock === 0 ? "not-allowed" : "pointer",
                transition: "0.3s",
              }}
            >
              {book.stock === 0 ? "Out of Stock" : "Buy Book"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;