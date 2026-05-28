import React from "react";
import { Link } from "react-router-dom";  // ✅ FIX
function ProductCard({ item, addToCart }) {
  return (
    <div className="card">

      <img
        src={item.image}
        alt={item.name}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />

      <h3>{item.name}</h3>
      <p>₹{item.price}</p>

      {/* ✅ NEW: usage */}
      <p style={{ fontSize: "14px", color: "gray" }}>
        {item.usage}
      </p>

      <Link to={`/product/${item.id}`}>
        <button className="view-btn">View Details</button>
      </Link>

      <button onClick={() => addToCart(item)} className="cart-btn">
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;