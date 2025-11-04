import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const role = localStorage.getItem("role");

  return (
    <div style={styles.container}>
      <h1>🏠 Selamat Datang di Aplikasi Inventaris</h1>
      <p>Silakan login untuk mengakses halaman sesuai peranmu.</p>

      <div style={styles.links}>
        <Link to="/login" style={styles.button}>Login</Link>
        {role === "admin" && <Link to="/admin" style={styles.button}>Dashboard Admin</Link>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "60px",
  },
  links: {
    marginTop: "30px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    margin: "0 10px",
  },
};

export default Home;
