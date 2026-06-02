import React, { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  const [activeTab, setActiveTab] = useState("orders");

  const [selectedUser, setSelectedUser] = useState(null);
  const [userOrders, setUserOrders] = useState([]);

  // ---------------- Fetch All Data ----------------
  const fetchData = async () => {
    try {
      const o = await API.get("/admin/orders");
      const b = await API.get("/admin/books");
      const u = await API.get("/admin/users");

      setOrders(o.data);
      setBooks(b.data);
      setUsers(u.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------------- Fetch Selected User Orders ----------------
  const fetchUserOrders = async (userId) => {
    try {
      const res = await API.get(`/admin/user-orders/${userId}`);
      setUserOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- Update Order Status ----------------
  const updateStatus = async (orderId) => {
    try {
      await API.put(`/update-status/${orderId}`);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- Update Stock ----------------
  const updateStock = async (title, newStock) => {
    if (newStock < 0) return;

    try {
      await API.put(`/update-stock/${title}`, {
        stock: Number(newStock),
      });

      fetchData();
    } catch (err) {
      console.log(err);
      alert("Stock update failed");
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
      <h2 style={{ marginBottom: "20px" }}>
        📊 Admin Dashboard
      </h2>

      {/* Dashboard Summary */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div style={summaryBlue}>
          <h2>{books.length}</h2>
          <p>Total Books</p>
        </div>

        <div style={summaryGreen}>
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div style={summaryOrange}>
          <h2>{orders.length}</h2>
          <p>Total Orders</p>
        </div>

        <div style={summaryRed}>
          <h2>
            ₹
            {orders.reduce(
              (sum, order) =>
                sum + Number(order.price || 0),
              0
            )}
          </h2>
          <p>Total Revenue</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("orders")}
          style={tabBtn}
        >
          Orders
        </button>

        <button
          onClick={() => setActiveTab("books")}
          style={tabBtn}
        >
          Books
        </button>

        <button
          onClick={() => setActiveTab("users")}
          style={tabBtn}
        >
          Users
        </button>
      </div>

      {/* ORDERS */}
      {activeTab === "orders" && (
        <>
          <h3>📦 Orders</h3>

          {orders.map((o, i) => (
            <div key={i} style={card}>
              <h4>{o.title}</h4>

              <p>Order ID: {o.order_id}</p>

              <p>Price: ₹{o.price}</p>

              <p>
                Status:{" "}
                <strong>{o.status}</strong>
              </p>

              {o.status !== "Delivered" &&
                o.order_id && (
                  <button
                    onClick={() =>
                      updateStatus(o.order_id)
                    }
                    style={btn}
                  >
                    Update Status
                  </button>
                )}
            </div>
          ))}
        </>
      )}

      {/* BOOKS */}
      {activeTab === "books" && (
        <>
          <h3>📚 Books Inventory</h3>

          {books.map((b, i) => (
            <div key={i} style={card}>
              <h4>{b.title}</h4>

              <p>
                Author: {b.author}
              </p>

              <p>
                Price: ₹{b.price}
              </p>

              <p>
                Condition: {b.condition}
              </p>

              {b.stock === 0 ? (
                <p
                  style={{
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  🔴 Out of Stock
                </p>
              ) : (
                <p>
                  Stock: {b.stock}
                </p>
              )}

              <input
                type="number"
                value={b.stock}
                min="0"
                onChange={(e) =>
                  updateStock(
                    b.title,
                    Number(e.target.value)
                  )
                }
                style={input}
              />

              <button
                onClick={() =>
                  updateStock(
                    b.title,
                    b.stock + 1
                  )
                }
                style={smallBtn}
              >
                +
              </button>

              <button
                onClick={() =>
                  updateStock(
                    b.title,
                    b.stock - 1
                  )
                }
                style={{
                  ...smallBtn,
                  marginLeft: "5px",
                }}
              >
                -
              </button>
            </div>
          ))}
        </>
      )}

      {/* USERS */}
      {activeTab === "users" && (
        <>
          <h3>👥 Users</h3>

          {users.map((u) => (
            <div
              key={u.user_id}
              style={{
                ...card,
                cursor: "pointer",
              }}
              onClick={() => {
                setSelectedUser(u);
                fetchUserOrders(u.user_id);
              }}
            >
              <h4>{u.name}</h4>

              <p>Email: {u.email}</p>

              <p>Role: {u.role}</p>
            </div>
          ))}

          {selectedUser && (
            <div style={{ marginTop: "30px" }}>
              <h3>
                Orders of {selectedUser.name}
              </h3>

              {userOrders.length === 0 ? (
                <p>No Orders</p>
              ) : (
                userOrders.map((o, i) => (
                  <div key={i} style={card}>
                    <h4>{o.title}</h4>

                    <p>
                      Price: ₹{o.price}
                    </p>

                    <p>
                      Status: {o.status}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* Styles */

const summaryBlue = {
  background: "#2563eb",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "180px",
  textAlign: "center",
};

const summaryGreen = {
  background: "#16a34a",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "180px",
  textAlign: "center",
};

const summaryOrange = {
  background: "#f59e0b",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "180px",
  textAlign: "center",
};

const summaryRed = {
  background: "#dc2626",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
  minWidth: "180px",
  textAlign: "center",
};

const tabBtn = {
  marginRight: "10px",
  padding: "10px 15px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const card = {
  backgroundColor: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};

const btn = {
  marginTop: "10px",
  padding: "8px 14px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const smallBtn = {
  padding: "6px 10px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const input = {
  width: "80px",
  marginRight: "10px",
  padding: "5px",
};

export default Admin;