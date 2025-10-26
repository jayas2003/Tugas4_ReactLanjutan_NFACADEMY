import React, { useState } from "react";

const AuthorForm = ({ onAdd }) => {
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
        placeholder="Enter author name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn-add" type="submit">Add</button>
    </form>
  );
};

export default AuthorForm;
