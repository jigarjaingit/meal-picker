// This file holds the sample dishes.
// The app puts these dishes in the store when the store is empty.
// Jigar will send the family list. Then, replace this list.
//
// mealType:  "lunch", "dinner" or "both"
// category:  a short group name, for example "sabzi"
// favourite: true for a dish that we like very much
//
// Lunch is always a sabzi. Roti comes with each sabzi,
// thus roti is not a dish in this list.

export const SEED_DISHES = [
  // Lunch: Gujarati sabzi
  { id: 'sev-tameta', name: 'Sev Tameta', mealType: 'lunch', category: 'sabzi', favourite: true },
  { id: 'ringan-no-olo', name: 'Ringan no Olo', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'bhinda-nu-shaak', name: 'Bhinda nu Shaak', mealType: 'lunch', category: 'sabzi', favourite: true },
  { id: 'batata-nu-shaak', name: 'Batata nu Shaak', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'guvar-nu-shaak', name: 'Guvar nu Shaak', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'tindora-nu-shaak', name: 'Tindora nu Shaak', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'dudhi-chana', name: 'Dudhi Chana', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'undhiyu', name: 'Undhiyu', mealType: 'lunch', category: 'sabzi', favourite: true },
  { id: 'kobi-vatana', name: 'Kobi Vatana', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'chana-masala', name: 'Chana Masala', mealType: 'both', category: 'sabzi', favourite: false },

  // Dinner: Gujarati dishes
  { id: 'dal-dhokli', name: 'Dal Dhokli', mealType: 'dinner', category: 'gujarati', favourite: true },
  { id: 'khichdi-kadhi', name: 'Khichdi Kadhi', mealType: 'dinner', category: 'gujarati', favourite: true },
  { id: 'handvo', name: 'Handvo', mealType: 'dinner', category: 'gujarati', favourite: false },
  { id: 'thepla', name: 'Thepla with Chhundo', mealType: 'dinner', category: 'gujarati', favourite: false },
  { id: 'khaman', name: 'Khaman Dhokla', mealType: 'dinner', category: 'gujarati', favourite: false },

  // Dinner: other Indian dishes
  { id: 'pav-bhaji', name: 'Pav Bhaji', mealType: 'dinner', category: 'indian', favourite: true },
  { id: 'masala-dosa', name: 'Masala Dosa', mealType: 'dinner', category: 'south indian', favourite: false },
  { id: 'idli-sambar', name: 'Idli Sambar', mealType: 'dinner', category: 'south indian', favourite: false },
  { id: 'veg-pulao', name: 'Veg Pulao with Raita', mealType: 'dinner', category: 'indian', favourite: false },
  { id: 'paneer-paratha', name: 'Paneer Paratha', mealType: 'dinner', category: 'indian', favourite: false },

  // Dinner: dishes from other countries (vegetarian)
  { id: 'veg-pasta', name: 'Veg Pasta in Red Sauce', mealType: 'dinner', category: 'italian', favourite: false },
  { id: 'burrito-bowl', name: 'Veg Burrito Bowl', mealType: 'dinner', category: 'mexican', favourite: false },
  { id: 'veg-fried-rice', name: 'Veg Fried Rice', mealType: 'dinner', category: 'indo-chinese', favourite: false },
  { id: 'veg-pizza', name: 'Homemade Veg Pizza', mealType: 'dinner', category: 'italian', favourite: false },
];
