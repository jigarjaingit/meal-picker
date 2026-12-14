// This file is the only part of the app that reads and writes data.
//
// Now, the data is in the browser (localStorage). Thus, each phone has
// its own copy of the data. Later, we will put the data in a cloud
// database (for example Supabase). Then, we change only this file.
// The other files do not change, because each function here is async
// and gives the same data shape.
//
// Data shapes:
//   dish:  { id, name, mealType, category, favourite }
//   entry: { id, dishId, cookedOn }   (cookedOn is "YYYY-MM-DD")

import { SEED_DISHES } from './seed.js';

// We change the key when the first dish list changes.
// Thus, the browser loads the new list and does not keep the old one.
const DISHES_KEY = 'mealPicker.dishes.v2';
const HISTORY_KEY = 'mealPicker.history';

// Read a value from localStorage. If there is no value, give the fallback.
function read(key, fallback) {
  const text = window.localStorage.getItem(key);
  return text === null ? fallback : JSON.parse(text);
}

// Write a value to localStorage.
function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

// Make a new unique id.
function newId() {
  return crypto.randomUUID();
}

// Give all the dishes. If the store is empty, put the sample dishes in it.
// If the seed list has new dishes that the store does not have, add them.
// Thus, a phone gets the new dishes and keeps the dishes that we added.
export async function getDishes() {
  const dishes = read(DISHES_KEY, null);
  if (dishes === null) {
    write(DISHES_KEY, SEED_DISHES);
    return SEED_DISHES;
  }
  const ids = new Set(dishes.map((d) => d.id));
  const missing = SEED_DISHES.filter((d) => !ids.has(d.id));
  if (missing.length === 0) {
    return dishes;
  }
  const merged = [...dishes, ...missing];
  write(DISHES_KEY, merged);
  return merged;
}

// Add a new dish. Give the new dish.
export async function addDish({ name, mealType, category, favourite }) {
  const dish = {
    id: newId(),
    name: name.trim(),
    mealType,
    category: category.trim(),
    favourite: Boolean(favourite),
  };
  const dishes = await getDishes();
  write(DISHES_KEY, [...dishes, dish]);
  return dish;
}

// Give all the history entries (the dishes that we cooked).
export async function getHistory() {
  return read(HISTORY_KEY, []);
}

// Record that we cooked a dish on a date. Give the new entry.
export async function logCooked(dishId, cookedOn) {
  const entry = { id: newId(), dishId, cookedOn };
  const history = await getHistory();
  write(HISTORY_KEY, [...history, entry]);
  return entry;
}

// Remove one history entry. Use this when you record a dish by mistake.
export async function undoCooked(entryId) {
  const history = await getHistory();
  write(HISTORY_KEY, history.filter((entry) => entry.id !== entryId));
}
