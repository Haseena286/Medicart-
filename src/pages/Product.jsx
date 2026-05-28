import React from "react";
import medicines from "../data/Medicines";
import ProductCard from "../components/ProductCard"
;
function Product({ addToCart }) {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>All Medicines 💊</h2>

      <div style={styles.grid}>
        {medicines.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px"
  }
};

export default Product;