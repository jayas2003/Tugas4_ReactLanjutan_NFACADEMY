import React, { useState, useEffect } from "react";
import GenreForm from "../components/GenreForm";
import GenreList from "../components/GenreList";
import AuthorForm from "../components/AuthorForm";
import AuthorList from "../components/AuthorList";

const Admin = () => {
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  // === LOCAL STORAGE ===
  useEffect(() => {
    const savedGenres = JSON.parse(localStorage.getItem("genres")) || [];
    const savedAuthors = JSON.parse(localStorage.getItem("authors")) || [];
    setGenres(savedGenres);
    setAuthors(savedAuthors);
  }, []);

  useEffect(() => {
    localStorage.setItem("genres", JSON.stringify(genres));
  }, [genres]);

  useEffect(() => {
    localStorage.setItem("authors", JSON.stringify(authors));
  }, [authors]);

  // === CRUD GENRE ===
  const addGenre = (name) => {
    if (!name.trim()) return alert("Genre name cannot be empty!");
    setGenres([...genres, { id: Date.now(), name }]);
    alert("✅ Genre added successfully!");
  };

  const updateGenre = (id, newName) => {
    const updated = genres.map((g) => (g.id === id ? { ...g, name: newName } : g));
    setGenres(updated);
    alert("✅ Genre updated!");
  };

  const deleteGenre = (id) => {
    if (window.confirm("Are you sure you want to delete this genre?")) {
      setGenres(genres.filter((g) => g.id !== id));
      alert("🗑️ Genre deleted.");
    }
  };

  // === CRUD AUTHOR ===
  const addAuthor = (name) => {
    if (!name.trim()) return alert("Author name cannot be empty!");
    setAuthors([...authors, { id: Date.now(), name }]);
    alert("✅ Author added successfully!");
  };

  const updateAuthor = (id, newName) => {
    const updated = authors.map((a) => (a.id === id ? { ...a, name: newName } : a));
    setAuthors(updated);
    alert("✅ Author updated!");
  };

  const deleteAuthor = (id) => {
    if (window.confirm("Are you sure you want to delete this author?")) {
      setAuthors(authors.filter((a) => a.id !== id));
      alert("🗑️ Author deleted.");
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="section">
        <h2><span>📚</span> Genre Management</h2>
        <GenreForm onAdd={addGenre} />
        <GenreList
          genres={genres}
          onDelete={deleteGenre}
          onUpdate={updateGenre}
        />
      </div>

      <div className="section">
        <h2><span>✍️</span> Author Management</h2>
        <AuthorForm onAdd={addAuthor} />
        <AuthorList
          authors={authors}
          onDelete={deleteAuthor}
          onUpdate={updateAuthor}
        />
      </div>
    </div>
  );
};

export default Admin;
