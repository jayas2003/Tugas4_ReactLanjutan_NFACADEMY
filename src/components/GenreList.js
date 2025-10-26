import React, { useState } from "react";

const GenreList = ({ genres, onDelete, onUpdate }) => {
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
      {genres.length === 0 ? (
        <p className="no-data">No genres available.</p>
      ) : (
        genres.map((genre) => (
          <li key={genre.id} className="list-item">
            {editId === genre.id ? (
              <>
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <div>
                  <button className="btn btn-edit" onClick={() => saveEdit(genre.id)}>Save</button>
                  <button className="btn btn-delete" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                {genre.name}
                <div>
                  <button className="btn btn-edit" onClick={() => startEdit(genre.id, genre.name)}>Edit</button>
                  <button className="btn btn-delete" onClick={() => onDelete(genre.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))
      )}
    </ul>
  );
};

export default GenreList;
