import React from "react";
import API from "../services/api";

function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  const handleOrder = async () => {
    try {
      const userId = localStorage.getItem("userId");

      // ❗ IMPORTANT CHECK
      if (!userId) {
        alert("Please login again");
        return;
      }

      console.log("User ID:", userId); // debug

      for (let book of cart) {
        console.log("Sending:", book);

        await API.post("/place-order", {
          user_id: userId,
          title: book.title,
          price: book.price,
        });
      }

      alert("Order Placed Successfully");

      localStorage.removeItem("cart");

      window.location.reload();

    } catch (error) {
      console.log("Order Error:", error.response?.data || error);
      alert("Order failed. Check console.");
    }
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.location.reload();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map((book, index) => (
            <div key={index} style={card}>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Price: ₹{book.price}</p>

              <button onClick={() => removeItem(index)} style={removeBtn}>
                Remove
              </button>
            </div>
          ))}

          <div style={totalBox}>
            <h2>Total: ₹{totalPrice}</h2>

            <button onClick={handleOrder} style={orderBtn}>
              Order All Books
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const card = {
  background: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "10px",
};

const totalBox = {
  marginTop: "20px",
  padding: "20px",
  background: "white",
  borderRadius: "10px",
};

const orderBtn = {
  padding: "10px 20px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const removeBtn = {
  marginTop: "10px",
  backgroundColor: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Cart;