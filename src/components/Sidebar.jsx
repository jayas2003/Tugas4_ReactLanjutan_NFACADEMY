import React from "react";
import { Link } from "react-router-dom";
import { Package, Home, PlusSquare } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-blue-800 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold text-center border-b border-blue-600">
        Admin Pondok
      </div>
      <nav className="flex-1 p-4 space-y-3">
        <Link to="/" className="flex items-center gap-3 hover:bg-blue-700 p-2 rounded-lg">
          <Home size={20} /> Dashboard
        </Link>
        <Link to="/kelola-barang" className="flex items-center gap-3 hover:bg-blue-700 p-2 rounded-lg">
          <Package size={20} /> Kelola Barang
        </Link>
        <Link to="/tambah-barang" className="flex items-center gap-3 hover:bg-blue-700 p-2 rounded-lg">
          <PlusSquare size={20} /> Tambah Barang
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
