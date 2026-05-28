import React from "react";
import medicines from "../data/Medicines";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  return (
    <div style={styles.container}>
      <h1>Welcome to MediCart 🩺</h1>

      <div style={styles.grid}>
        {medicines.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px", textAlign: "center" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  }
};

export default Home;
