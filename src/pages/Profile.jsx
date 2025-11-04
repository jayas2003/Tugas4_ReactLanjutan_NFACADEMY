import { useAuth } from "../auth/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Profil</h1>
      {user ? (
        <>
          <p>Nama: {user.username}</p>
          <p>Role: {user.role}</p>
        </>
      ) : (
        <p>Anda belum login.</p>
      )}
    </div>
  );
}
