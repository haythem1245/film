import React, { useState } from 'react';

const Filter = ({ onFilter }) => {
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(0);

  const handleChange = () => {
    onFilter(title, rating); 
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Titre du film"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Classement minimum"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <button onClick={handleChange}>Filtrer</button>
    </div>
  );
};

export default Filter;

