import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 👤 USER LOGIN
  const handleUserLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (validUser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      localStorage.setItem("isAdmin", "false");
      navigate("/products");
    } else {
      alert("Invalid username or password");
    }
  };

  // 👑 ADMIN LOGIN
  const handleAdminLogin = () => {
    if (username === "Anusha" && password === "181") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("isAdmin", "true");
      localStorage.setItem("username", "Admin");
      navigate("/admin");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <>
      <Header />

      <div style={{ textAlign: "center", padding: "120px" }}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        {/* USER LOGIN BUTTON */}
        <button onClick={handleUserLogin}>User Login</button>
        <br /><br />

        {/* ADMIN LOGIN BUTTON */}
        <button onClick={handleAdminLogin}>Admin Login</button>

        <p>
          New User? <Link to="/signup">Register Here</Link>
        </p>
      </div>

      <Footer />
    </>
  );
}

export default Login;