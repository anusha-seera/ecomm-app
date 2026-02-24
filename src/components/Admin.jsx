import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  const [apiProducts, setApiProducts] = useState([]);
  const [storedProducts, setStoredProducts] = useState([]);
  const navigate = useNavigate();

  // 🔐 allow only admin
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (isAdmin !== "true") {
      alert("Only Admin can access this page");
      navigate("/login");
    }
  }, [navigate]);

  // 📥 load API + stored products
  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then(res => setApiProducts(res.data.products));

    const saved = JSON.parse(localStorage.getItem("adminProducts")) || [];
    setStoredProducts(saved);
  }, []);

  // ➕ ADD PRODUCT
  const handleAdd = (p) => {
    const exists = storedProducts.find(item => item.id === p.id);
    if (exists) {
      alert("Already added");
      return;
    }

    const updated = [...storedProducts, p];
    setStoredProducts(updated);
    localStorage.setItem("adminProducts", JSON.stringify(updated));
  };

  // ❌ DELETE PRODUCT
  const handleDelete = (id) => {
    const updated = storedProducts.filter(p => p.id !== id);
    setStoredProducts(updated);
    localStorage.setItem("adminProducts", JSON.stringify(updated));
  };

  return (
    <>
      <Header />

      <div style={{ padding: "30px" }}>
        <h2 style={{ textAlign: "center" }}>👑 Admin Dashboard</h2>

        {/* API PRODUCTS */}
        <h3>API Products</h3>
        {apiProducts.map((p) => (
          <div key={p.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <img src={p.thumbnail} width="80" />
            <p>{p.title}</p>
            <button onClick={() => handleAdd(p)}>Add</button>
          </div>
        ))}

        <hr />

        {/* STORED PRODUCTS */}
        <h3>Stored Products (User will see these)</h3>

        {storedProducts.length === 0 ? (
          <p>No products added</p>
        ) : (
          storedProducts.map((p) => (
            <div key={p.id} style={{ border: "2px solid red", margin: "10px", padding: "10px" }}>
              <img src={p.thumbnail} width="80" />
              <p>{p.title}</p>

              {/* DELETE BUTTON */}
              <button
                style={{ background: "red", color: "white" }}
                onClick={() => handleDelete(p.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <Footer />
    </>
  );
}

export default Admin;