import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Nav() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow p-3 flex gap-4 items-center">
      <Link to="/" className="font-semibold">Beranda</Link>
      <Link to="/profile">Profil</Link>
      <Link to="/admin">Admin</Link>
      <div className="flex-1" />
      {user ? (
        <div className="flex items-center gap-3">
          <span>{user.username} ({user.role})</span>
          <button
            onClick={() => {
              logout();
              window.location.href = "/";
            }}
            className="px-3 py-1 bg-gray-100 rounded"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link to="/login" className="px-3 py-1 bg-gray-100 rounded">Login</Link>
      )}
    </nav>
  );
}
