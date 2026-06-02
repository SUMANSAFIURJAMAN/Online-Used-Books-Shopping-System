import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", formData);

      alert(res.data.message);

      if (res.data.message === "Login Successful") {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", formData.email);
        localStorage.setItem("userRole", res.data.role);
        localStorage.setItem("userId", res.data.user_id);
        localStorage.setItem("userName", res.data.name);

        navigate("/");
      }
    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#f6f8fc", minHeight: "100vh" }}>
      <div style={{ maxWidth: "400px", margin: "auto", backgroundColor: "white", padding: "30px", borderRadius: "12px" }}>
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Email" onChange={handleChange} style={inputStyle} />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} style={inputStyle} />

          <button type="submit" style={buttonStyle}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Login;