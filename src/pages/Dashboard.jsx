import React from "react";
import CardInfo from "../components/Cardinfo";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-blue-800">Dashboard Admin</h1>

      <div className="flex gap-6">
        <CardInfo title="Total Barang" count="128" />
        <CardInfo title="Barang Diajukan" count="15" />
        <CardInfo title="Barang Disetujui" count="87" />
      </div>
    </div>
  );
};

export default Dashboard;
