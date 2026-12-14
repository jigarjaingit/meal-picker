// This file holds the first list of dishes.
// The app puts these dishes in the store when the store is empty.
//
// mealType:  "lunch", "dinner" or "both"
// category:  the tag from the family list (Fresh, Quick, Frozen, Kathor,
//            Desi, Dish). If the list has no tag, the category is empty.
//            Dishes that are not on the family list have the category
//            "Suggestion".
// favourite: true for a dish that we like very much
//
// Lunch is a sabzi or a dal. Roti comes with each lunch,
// thus roti is not a dish in this list.

// Make a dish object. The id comes from the name.
// Example: "Sev Tamatar" gives the id "sev-tamatar".
function dish(name, mealType, category = '') {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return { id, name, mealType, category, favourite: false };
}

export const SEED_DISHES = [
  // Family list: lunch (sabzi or dal)
  dish('Okra', 'lunch', 'Fresh'),
  dish('Tindli', 'lunch', 'Fresh'),
  dish('Cabbage', 'lunch', 'Fresh'),
  dish('Aloo Mutter', 'lunch', 'Fresh'),
  dish('Sev Tamatar', 'lunch', 'Quick'),
  dish('Paneer Bhurji', 'lunch'),
  dish('Methi Malai Mutter', 'lunch'),
  dish('Onion ki Sabzi', 'lunch'),
  dish('Moong', 'lunch'),
  dish('Chole', 'lunch'),
  dish('Rajmah', 'lunch'),
  dish('Black Dal', 'lunch'),
  dish('Dudhi', 'lunch', 'Fresh'), // The list had "Dhoodhi" and "Dudhi". We keep one.
  dish('Surti Papdi', 'lunch'),
  dish('Mix Veg', 'lunch'),
  dish('Methi Malai', 'lunch'),
  dish('Yellow Dal (Mithi Dal)', 'lunch'),
  dish('Guvar', 'lunch', 'Frozen'),
  dish('Black Chana', 'lunch', 'Kathor'),
  dish('Kadhi', 'lunch', 'Quick'),
  dish('Navratan Korma', 'lunch', 'Fresh'),

  // Family list: dinner (a full dish)
  dish('Sandwich', 'dinner', 'Dish'),
  dish('Paneer Tikka Masala', 'dinner', 'Dish'),
  dish('Pasta', 'dinner', 'Dish'),
  dish('Biryani', 'dinner'),
  dish('Noodles', 'dinner', 'Dish'),
  dish('Vada Pav', 'dinner', 'Dish'),
  dish('Pav Bhaji', 'dinner', 'Dish'),
  dish('Misal Pav', 'dinner', 'Dish'),
  dish('Daal Dhokli', 'dinner'),
  dish('Frankie', 'dinner', 'Dish'),
  dish('Ragda Patties', 'dinner', 'Dish'),
  dish('Pani Puri', 'dinner', 'Dish'),
  dish('Sev Puri', 'dinner', 'Dish'),
  dish('Muthiya', 'dinner', 'Desi'),
  dish('Thai Curry', 'dinner', 'Dish'),
  dish('Handvo', 'dinner', 'Quick'),
  dish('Idli', 'dinner', 'Dish'),

  // Added later: lunch (sabzi or dal)
  dish('Karela', 'lunch'),
  dish('Aloo Gobi', 'lunch'),
  dish('Shimla Mirch Besan', 'lunch'),
  dish('Dahi Bhindi', 'lunch'),
  dish('Matar Paneer', 'lunch'),
  dish('Mushroom Matar', 'lunch'),
  dish('Gatte ki Sabzi', 'lunch'),
  dish('Papad ki Sabzi', 'lunch', 'Quick'),
  dish('Dal Fry', 'lunch'),
  dish('Masoor Dal', 'lunch'),

  // Added later: dinner (a full dish)
  dish('Dabeli', 'dinner', 'Dish'),
  dish('Bhel', 'dinner', 'Dish'),
  dish('Dahi Puri', 'dinner', 'Dish'),
  dish('Khichu', 'dinner', 'Desi'),
  dish('Chole Bhature', 'dinner', 'Dish'),
  dish('Aloo Paratha', 'dinner', 'Dish'),
  dish('Veg Fried Rice', 'dinner', 'Dish'),
  dish('Pizza', 'dinner', 'Dish'),
  dish('Burger', 'dinner', 'Dish'),
  dish('Tacos', 'dinner', 'Dish'),

  // Suggestions: dishes that are not on the family list
  dish('Ringan no Olo', 'lunch', 'Suggestion'),
  dish('Batata nu Shaak', 'lunch', 'Suggestion'),
  dish('Undhiyu', 'lunch', 'Suggestion'),
  dish('Palak Paneer', 'lunch', 'Suggestion'),
  dish('Khichdi', 'dinner', 'Suggestion'),
  dish('Thepla with Chhundo', 'dinner', 'Suggestion'),
  dish('Khaman Dhokla', 'dinner', 'Suggestion'),
  dish('Masala Dosa', 'dinner', 'Suggestion'),
  dish('Veg Pulao with Raita', 'dinner', 'Suggestion'),
];
