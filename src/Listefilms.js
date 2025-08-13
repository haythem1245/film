import React from 'react';
import { useState } from 'react';
const Listefilms = ({ films = [] }) => {



  return (
   <div className="movie-list">
        {films.map((film, index) => (
          <div key={index} className="movie-card">
            <img src={film.posterURL} alt={film.title} />
            <h3>{film.title}</h3>
            <p>{film.description}</p>
            <span>{film.rating}</span>
          </div>
        ))}
      </div>
  );
};

export default Listefilms;
