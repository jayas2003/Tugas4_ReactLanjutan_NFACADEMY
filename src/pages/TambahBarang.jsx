import React, { useState } from "react";

const TambahBarang = () => {
  const [nama, setNama] = useState("");
  const [jumlah, setJumlah] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Barang baru: ${nama} (${jumlah} pcs) berhasil ditambahkan!`);
    setNama("");
    setJumlah("");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-800 mb-6">Tambah Barang</h1>
      <form onSubmit={handleSubmit} className="space-y-4 w-1/2">
        <div>
          <label className="block mb-1 font-semibold">Nama Barang</label>
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            type="text"
            className="border border-gray-300 w-full p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Jumlah</label>
          <input
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            type="number"
            className="border border-gray-300 w-full p-2 rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Simpan
        </button>
      </form>
    </div>
  );
};

export default TambahBarang;
