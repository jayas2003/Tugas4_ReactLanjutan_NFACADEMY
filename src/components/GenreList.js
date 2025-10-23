import React from 'react';

const GenreList = ({ genres, onEdit, onDelete }) => {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {genres.map((genre) => (
        <li key={genre.id} style={{ padding: '8px', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{genre.name}</span>
          <div>
            <button
              onClick={() => onEdit(genre)}
              style={{ marginRight: '5px', padding: '4px 8px', cursor: 'pointer', borderRadius: '5px', border: 'none', backgroundColor: '#4caf50', color: '#fff' }}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(genre.id)}
              style={{ padding: '4px 8px', cursor: 'pointer', borderRadius: '5px', border: 'none', backgroundColor: '#f44336', color: '#fff' }}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default GenreList;
