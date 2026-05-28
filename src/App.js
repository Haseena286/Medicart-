import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Product";
import Cart from "./pages/Cart";
import Footer from "./components/Footer";
import ProductDetails from "./pages/Productdetails";

function App() {
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);   // 🔥 IMPORTANT (use prev)
  };


const removeFromCart = (id) => {
  setCart((prev) => prev.filter((item) => item.id !== id));
};

  return (
    <BrowserRouter>
      {/* ✅ PASS CART */}
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/product" element={<Products addToCart={addToCart} />} />
        <Route
  path="/cart"
  element={
    <Cart
      cart={cart}
      removeFromCart={removeFromCart}   // ✅ FIX
    />
  }
/>
<Route
  path="/product/:id"
  element={<ProductDetails addToCart={addToCart} />}
/>

      </Routes>
    </BrowserRouter>
  );
}
export default App;