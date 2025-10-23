import React, { useState, useEffect } from 'react';

const GenreForm = ({ onAdd, editData, onUpdate }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (editData) {
      setName(editData.name);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editData) {
      onUpdate({ ...editData, name });
    } else {
      onAdd({ id: Date.now(), name });
    }
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
      <input
        type="text"
        placeholder="Enter genre name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={{ flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      <button
        type="submit"
        style={{
          padding: '8px 15px',
          backgroundColor: '#fdb018',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          color: '#fff'
        }}
      >
        {editData ? 'Update Genre' : 'Add Genre'}
      </button>
    </form>
  );
};

export default GenreForm;
