import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Products1() {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  // 🔐 check login
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      alert("Please login first!");
      navigate("/login");
    }
  }, []);

  // 📦 get products from admin localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("adminProducts")) || [];
    setProduct(data);
  }, []);

  // 🛒 add to cart
  const handleAddToCart = (p) => {
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    cartData.push(p);
    localStorage.setItem("cart", JSON.stringify(cartData));
    navigate("/cart");
  };

  return (
    <>
      <Header />

      <section className="products">
        {product.length === 0 ? (
          <h3 style={{ textAlign: "center" }}>No products available</h3>
        ) : (
          product.map((p) => (
            <div className="product" key={p.id}>
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>Category: {p.category}</p>
              <p>Price: ${p.price}</p>
              <button onClick={() => handleAddToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </section>

      <Footer />
    </>
  );
}

export default Products1;
