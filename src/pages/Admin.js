import React, { useState } from 'react';
import GenreForm from '../components/GenreForm';
import GenreList from '../components/GenreList';
import AuthorForm from '../components/AuthorForm';
import AuthorList from '../components/AuthorList';

const Admin = () => {
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [editGenre, setEditGenre] = useState(null);
  const [editAuthor, setEditAuthor] = useState(null);

  const sectionStyle = {
    marginBottom: '50px',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: '#f8f8f8',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  };

  const titleStyle = {
    marginBottom: '15px',
    color: '#333',
    borderBottom: '2px solid #fdb018',
    paddingBottom: '5px',
  };

  // Genre Handlers
  const addGenre = (genre) => setGenres([...genres, genre]);
  const updateGenre = (updated) => {
    setGenres(genres.map((g) => (g.id === updated.id ? updated : g)));
    setEditGenre(null);
  };
  const deleteGenre = (id) => setGenres(genres.filter((g) => g.id !== id));

  // Author Handlers
  const addAuthor = (author) => setAuthors([...authors, author]);
  const updateAuthor = (updated) => {
    setAuthors(authors.map((a) => (a.id === updated.id ? updated : a)));
    setEditAuthor(null);
  };
  const deleteAuthor = (id) => setAuthors(authors.filter((a) => a.id !== id));

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '30px' }}>
      <h1 style={{ textAlign: 'center', color: '#fdb018' }}>Admin Dashboard</h1>

      <section style={sectionStyle}>
        <h2 style={titleStyle}>Genres</h2>
        <GenreForm onAdd={addGenre} editData={editGenre} onUpdate={updateGenre} />
        <GenreList genres={genres} onEdit={setEditGenre} onDelete={deleteGenre} />
      </section>

      <section style={sectionStyle}>
        <h2 style={titleStyle}>Authors</h2>
        <AuthorForm onAdd={addAuthor} editData={editAuthor} onUpdate={updateAuthor} />
        <AuthorList authors={authors} onEdit={setEditAuthor} onDelete={deleteAuthor} />
      </section>
    </div>
  );
};

export default Admin;
