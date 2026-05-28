import React, { useState } from "react";


function Cart({ cart, removeFromCart }) {
  const [showPayment, setShowPayment] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // ✅ total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // ✅ handle payment click
  const handlePayment = (method) => {
    alert(`Payment Successful using ${method} ✅`);
    setOrderPlaced(true);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} style={styles.item}>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <button
                onClick={() => removeFromCart(item.id)}
                style={styles.btn}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          {/* ✅ BUY BUTTON */}
          <button
            style={styles.buyBtn}
            onClick={() => setShowPayment(true)}
          >
            Buy Now
          </button>
        </>
      )}

      {/* ✅ PAYMENT OPTIONS */}
      {showPayment && !orderPlaced && (
        <div style={styles.paymentBox}>
          <h3>Select Payment Method</h3>

          <button onClick={() => handlePayment("UPI")} style={styles.payBtn}>
            UPI
          </button>

          <button onClick={() => handlePayment("Credit Card")} style={styles.payBtn}>
            Credit Card
          </button>

          <button onClick={() => handlePayment("Debit Card")} style={styles.payBtn}>
            Debit Card
          </button>

          <button onClick={() => handlePayment("Cash on Delivery")} style={styles.payBtn}>
            Cash on Delivery
          </button>
        </div>
      )}

      {/* ✅ ORDER SUCCESS */}
      {orderPlaced && (
        <div style={styles.success}>
          <h3>Order Placed Successfully 🎉</h3>
          <p>Thank you for shopping!</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  item: {
    background: "#fff",
    margin: "10px auto",
    padding: "10px",
    width: "300px",
    borderRadius: "8px",
    boxShadow: "0 0 5px #ccc"
  },
  btn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px",
    cursor: "pointer"
  },
  buyBtn: {
    background: "green",
    color: "white",
    padding: "10px",
    border: "none",
    marginTop: "10px",
    cursor: "pointer"
  },
  paymentBox: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "10px"
  },
  payBtn: {
    margin: "5px",
    padding: "8px 15px",
    cursor: "pointer"
  }
};
export default Cart;
