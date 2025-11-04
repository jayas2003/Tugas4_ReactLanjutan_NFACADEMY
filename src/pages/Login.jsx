import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!role) {
      alert("Pilih role terlebih dahulu!");
      return;
    }
    localStorage.setItem("role", role);
    if (role === "admin") navigate("/admin");
    else navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>🔐 Login</h1>
      <form onSubmit={handleLogin} style={styles.form}>
        <label>Pilih Role:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Pilih --</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" style={styles.button}>Masuk</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "80px",
  },
  form: {
    display: "inline-block",
    marginTop: "20px",
  },
  select: {
    padding: "8px",
    borderRadius: "8px",
    marginRight: "10px",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "8px 20px",
    cursor: "pointer",
  },
};

export default Login;
