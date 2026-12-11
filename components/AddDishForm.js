'use client';

// This component is a form to add a new dish.
// It sends the new dish to the "onAdd" function.

import { useState } from 'react';

export default function AddDishForm({ onAdd }) {
  const [name, setName] = useState('');
  const [mealType, setMealType] = useState('lunch');
  const [category, setCategory] = useState('sabzi');
  const [favourite, setFavourite] = useState(false);

  async function handleSubmit(event) {
    // Stop the browser from loading a new page.
    event.preventDefault();
    if (name.trim() === '') {
      return;
    }
    await onAdd({ name, mealType, category, favourite });
    // Make the form empty for the next dish.
    setName('');
    setFavourite(false);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Dish name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Example: Methi Thepla" required />
      </label>
      <label>
        Meal
        <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
          <option value="lunch">Lunch (sabzi)</option>
          <option value="dinner">Dinner</option>
          <option value="both">Both</option>
        </select>
      </label>
      <label>
        Category
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Example: gujarati" />
      </label>
      <label className="checkbox">
        <input type="checkbox" checked={favourite} onChange={(e) => setFavourite(e.target.checked)} />
        Favourite
      </label>
      <button type="submit" className="button primary">Add dish</button>
    </form>
  );
}
