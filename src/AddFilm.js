import React, { useState } from "react";

const AddFilm = ({ onAdd }) => {
  const [newFilm, setNewFilm] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: ""
  });

  const handleChange = (e) => {
    setNewFilm({ ...newFilm, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newFilm); 
    setNewFilm({
      title: "",
      description: "",
      posterURL: "",
      rating: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px" }}>
      <input
        type="text"
        name="title"
        placeholder="Titre"
        value={newFilm.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={newFilm.description}
        onChange={handleChange}
      />
      <input
        type="text"
        name="posterURL"
        placeholder="URL de l'affiche"
        value={newFilm.posterURL}
        onChange={handleChange}
      />
      <input
        type="number"
        name="rating"
        placeholder="Note"
        value={newFilm.rating}
        onChange={handleChange}
        min="0"
        max="5"
        step="0.1"
      />
      <button type="submit">Ajouter le film</button>
    </form>
  );
};

export default AddFilm;
