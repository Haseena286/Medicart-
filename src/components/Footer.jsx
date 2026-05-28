import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 MediCart 🩺 | All Rights Reserved</p>
      <p>Safe & Trusted Online Pharmacy</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#2e7d32",
    color: "white",
    textAlign: "center",
    padding: "15px",
    marginTop: "20px"
  }
};

export default Footer;
