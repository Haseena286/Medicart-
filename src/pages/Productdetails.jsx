import React from "react";
import { useParams } from "react-router-dom";
import medicines from "../data/Medicines";

function Productdetails({ addToCart }) {
  const { id } = useParams();
  const product = medicines.find((item) => item.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.name} style={styles.img} />
      <div>
        <h2>{product.name}</h2>
        <p>Price: ₹{product.price}</p>
        <p>
          This medicine is used for general health purposes. Always consult a doctor before use.
        </p>
        <button onClick={() => addToCart(product)} style={styles.btn}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "30px",
    padding: "40px",
    justifyContent: "center",
    alignItems: "center"
  },
  img: {
    width: "250px",
    borderRadius: "10px"
  },
  btn: {
    background: "#2e7d32",
    color: "white",
    padding: "10px",
    border: "none",
    cursor: "pointer"
  }
};

export default Productdetails;
