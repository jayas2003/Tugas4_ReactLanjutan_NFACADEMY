import React, { useState } from "react";

const AuthorList = ({ authors, onDelete, onUpdate }) => {
  const [editId, setEditId] = useState(null);
  const [newName, setNewName] = useState("");

  const startEdit = (id, name) => {
    setEditId(id);
    setNewName(name);
  };

  const saveEdit = (id) => {
    onUpdate(id, newName);
    setEditId(null);
  };

  return (
    <ul className="list">
      {authors.length === 0 ? (
        <p className="no-data">No authors available.</p>
      ) : (
        authors.map((author) => (
          <li key={author.id} className="list-item">
            {editId === author.id ? (
              <>
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <div>
                  <button className="btn btn-edit" onClick={() => saveEdit(author.id)}>Save</button>
                  <button className="btn btn-delete" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                {author.name}
                <div>
                  <button className="btn btn-edit" onClick={() => startEdit(author.id, author.name)}>Edit</button>
                  <button className="btn btn-delete" onClick={() => onDelete(author.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))
      )}
    </ul>
  );
};

export default AuthorList;
