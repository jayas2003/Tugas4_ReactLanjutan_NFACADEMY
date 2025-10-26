import React, { useState } from "react";

const GenreForm = ({ onAdd }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(name);
    setName("");
  };

  return (
    <form className="form-group" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter genre name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn-add" type="submit">Add</button>
    </form>
  );
};

export default GenreForm;
