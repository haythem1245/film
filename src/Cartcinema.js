import React, { useState } from 'react';
import AddFilm from './AddFilm';
import Listefilms from './Listefilms';
import Filter from './Filtre';

const Cartcinema = () => {
  const [films, setFilms] = useState([]);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);

  const handleAddFilm = (newFilm) => {
    setFilms([...films, newFilm]);
  };

  const handleFilter = (title, rating) => {
    setFilterTitle(title || '');
    setFilterRating(Number(rating) || 0);
  };

  const filteredFilms = films.filter(film =>
    film.title.toLowerCase().includes(filterTitle.trim().toLowerCase()) &&
    film.rating >= filterRating
  );

  return (
    <div>
      <h1>🎥 Ma collection de films</h1>
      <AddFilm onAdd={handleAddFilm} />

      <h2>🔍 Filtrer les films</h2>
      <Filter onFilter={handleFilter} />

      <h2>📋 Liste des films filtrés</h2>
      <Listefilms films={filteredFilms} />
    </div>
  );
};

export default Cartcinema;
