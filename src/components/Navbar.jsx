import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cart }) {
  console.log("cart value:", cart);
  return (
    <nav style={{ padding: "10px", background: "#0a74da", color: "white" }}>
      <h2>MediCart 🩺</h2>

      <Link to="/">Home</Link> |{" "}
      <Link to="/product">Products</Link> |{" "}

      {/* ✅ SAFE COUNT */}
      <Link to="/cart">
        Cart 🛒 ({cart?.length || 0})
      </Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#2e7d32",
    color: "white"
  },
  link: {
    margin: "10px",
    color: "white",
    textDecoration: "none"
  }
};

export default Navbar;
