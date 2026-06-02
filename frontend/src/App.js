import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddBook from "./pages/AddBook";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import MyListings from "./pages/MyListings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />

        <h1
          style={{
            padding: "20px",
            textAlign: "center",
            color: "#1e293b",
          }}
        >
          Online Used Books Shopping System
        </h1>

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/add-book" element={<AddBook />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/orders" element={<Orders />} />

          <Route path="/admin" element={<Admin />} />

          <Route
            path="/my-listings"
            element={<MyListings />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;