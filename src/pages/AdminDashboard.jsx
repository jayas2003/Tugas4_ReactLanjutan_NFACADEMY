import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👑 Admin Dashboard</h1>
      <p style={styles.subtitle}>Selamat datang di area admin, kamu memiliki hak akses penuh.</p>

      <div style={styles.card}>
        <h3>📦 Manajemen Data</h3>
        <p>Kamu bisa mengelola data pengguna, produk, atau barang di sini.</p>
        <button style={styles.button}>Kelola Barang</button>
      </div>

      <button onClick={handleLogout} style={styles.logoutBtn}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    backgroundColor: "#f9fafc",
    minHeight: "100vh",
  },
  title: {
    color: "#1e40af",
  },
  subtitle: {
    color: "#4b5563",
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "10px",
    padding: "20px",
    margin: "20px auto",
    width: "400px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    marginTop: "30px",
    cursor: "pointer",
  },
};

export default AdminDashboard;
