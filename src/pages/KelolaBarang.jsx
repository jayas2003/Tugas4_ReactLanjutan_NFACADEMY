import React, { useState } from "react";

const KelolaBarang = () => {
  const [barang, setBarang] = useState([
    { id: 1, nama: "Kursi", jumlah: 10, status: "Tersedia" },
    { id: 2, nama: "Meja", jumlah: 5, status: "Diajukan" },
    { id: 3, nama: "Lemari", jumlah: 2, status: "Disetujui" },
  ]);

  const hapusBarang = (id) => {
    setBarang(barang.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-800 mb-6">Kelola Barang</h1>
      <table className="w-full text-left border border-gray-200">
        <thead className="bg-blue-700 text-white">
          <tr>
            <th className="p-3">Nama Barang</th>
            <th className="p-3">Jumlah</th>
            <th className="p-3">Status</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {barang.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-100">
              <td className="p-3">{item.nama}</td>
              <td className="p-3">{item.jumlah}</td>
              <td className="p-3">{item.status}</td>
              <td className="p-3">
                <button
                  onClick={() => hapusBarang(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default KelolaBarang;
