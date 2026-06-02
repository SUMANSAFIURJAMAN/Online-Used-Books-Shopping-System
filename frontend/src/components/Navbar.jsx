import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role = localStorage.getItem("userRole");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#1e293b",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      }}
    >
      {/* Logo */}
      <h2
        style={{
          margin: 0,
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        📚 Book Store
      </h2>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        {/* Buyer */}
        {role === "buyer" && (
          <>
            <Link to="/cart" style={linkStyle}>
              Cart
            </Link>

            <Link to="/orders" style={linkStyle}>
              Orders
            </Link>
          </>
        )}

        {/* Seller */}
        {role === "seller" && (
          <>
            <Link to="/add-book" style={linkStyle}>
              Add Book
            </Link>

            <Link to="/my-listings" style={linkStyle}>
              My Listings
            </Link>
          </>
        )}

        {/* Admin */}
        {role === "admin" && (
          <Link to="/admin" style={linkStyle}>
            Admin
          </Link>
        )}

        {/* Login / Logout */}
        {isLoggedIn ? (
          <>
            <span style={userStyle}>
              Hi, {userName} 👋
            </span>

            <button
              onClick={handleLogout}
              style={logoutStyle}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>
              Login
            </Link>

            <Link to="/register" style={linkStyle}>
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- Styles ---------------- */

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  padding: "8px 12px",
  borderRadius: "8px",
  transition: "0.3s",
};

const logoutStyle = {
  backgroundColor: "#ef4444",
  border: "none",
  color: "white",
  padding: "8px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const userStyle = {
  backgroundColor: "#2563eb",
  padding: "8px 14px",
  borderRadius: "20px",
  fontSize: "14px",
  fontWeight: "500",
};

export default Navbar;