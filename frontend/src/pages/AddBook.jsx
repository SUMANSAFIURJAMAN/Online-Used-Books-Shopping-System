import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    condition: "",
    stock: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const sellerId = localStorage.getItem("userId");

    if (!sellerId) {
      alert("Please login again.");
      return;
    }

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.price ||
      !formData.condition.trim() ||
      !formData.stock
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await API.post("/add-book", {
        title: formData.title,
        author: formData.author,
        price: String(formData.price),
        condition: formData.condition,
        stock: Number(formData.stock),
        seller_id: sellerId,
      });

      alert("Book Added Successfully 🎉");

      setFormData({
        title: "",
        author: "",
        price: "",
        condition: "",
        stock: "",
      });

      navigate("/my-listings");
    } catch (error) {
      console.log(error);
      alert("Failed to add book.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f6f8fc",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#1e293b",
          }}
        >
          📚 Add New Book
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={formData.author}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">
              Select Condition
            </option>
            <option value="Like New">
              Like New
            </option>
            <option value="Good">
              Good
            </option>
            <option value="Fair">
              Fair
            </option>
            <option value="Poor">
              Poor
            </option>
          </select>

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "bold",
            }}
          >
            {loading
              ? "Adding..."
              : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default AddBook;