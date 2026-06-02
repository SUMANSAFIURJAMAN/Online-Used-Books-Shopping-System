import React, { useEffect, useState, useCallback } from "react";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    setUserId(id);
  }, []);

  const fetchOrders = useCallback(async () => {
    if (!userId) return;

    try {
      const res = await API.get(`/orders/${userId}`);
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [userId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Orders</h2>

      {!userId ? (
        <h3>Please Login</h3>
      ) : orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{order.title}</h3>

            <p>
              <strong>Price:</strong> ₹{order.price}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    order.status === "Delivered"
                      ? "green"
                      : order.status === "Shipped"
                      ? "orange"
                      : "blue",
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;