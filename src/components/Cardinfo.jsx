import React from "react";

const CardInfo = ({ title, count }) => {
  return (
    <div className="bg-blue-600 text-white p-6 rounded-xl shadow-md w-60">
      <h3 className="text-lg">{title}</h3>
      <p className="text-3xl font-bold mt-2">{count}</p>
    </div>
  );
};

export default CardInfo;
