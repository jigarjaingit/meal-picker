// This file holds the rules that select dishes.
// The functions in this file do not read or write data.
// Thus, you can test them easily.

// Before this hour (24-hour clock), the meal is lunch.
// At this hour or after it, the meal is dinner.
export const LUNCH_CUTOFF_HOUR = 15;

// After you cook a dish, you cannot get it again for this number of days.
// This rule also stops a repeat in the same week.
export const COOLDOWN_DAYS = 14;

// This is the number of face-down cards on the table.
export const CARD_COUNT = 3;

// Give the meal type ("lunch" or "dinner") for a time.
export function mealTypeForTime(date) {
  return date.getHours() < LUNCH_CUTOFF_HOUR ? 'lunch' : 'dinner';
}

// Give true if the date is a Saturday or a Sunday.
export function isWeekend(date) {
  const day = date.getDay(); // 0 is Sunday, 6 is Saturday.
  return day === 0 || day === 6;
}

// Change a date to text in the format "YYYY-MM-DD".
// We use the local date, not the UTC date.
export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Give the number of days from one "YYYY-MM-DD" date to a different one.
// We read the two dates as UTC dates. Thus, a change to summer time
// does not change the result.
export function daysBetween(fromDate, toDate) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const from = Date.parse(fromDate + 'T00:00:00Z');
  const to = Date.parse(toDate + 'T00:00:00Z');
  return Math.round((to - from) / msPerDay);
}

// Give true if the dish is correct for the meal type.
// A dish with the meal type "both" is correct for lunch and for dinner.
export function fitsMeal(dish, mealType) {
  return dish.mealType === mealType || dish.mealType === 'both';
}

// Find the last date that we cooked a dish.
// Give null if we did not cook the dish before.
export function lastCookedOn(dishId, history) {
  let last = null;
  for (const entry of history) {
    // Text dates in the format "YYYY-MM-DD" sort correctly as text.
    if (entry.dishId === dishId && (last === null || entry.cookedOn > last)) {
      last = entry.cookedOn;
    }
  }
  return last;
}

// Make a status for a dish. The status tells:
// - lastCooked: the last date that we cooked the dish (or null)
// - daysSince: the number of days since that date (or null)
// - daysLeft: the number of days until the dish is available again
//   (0 means that the dish is available now)
export function getDishStatus(dish, history, today) {
  const lastCooked = lastCookedOn(dish.id, history);
  if (lastCooked === null) {
    return { dish, lastCooked: null, daysSince: null, daysLeft: 0 };
  }
  const daysSince = daysBetween(lastCooked, today);
  const daysLeft = Math.max(0, COOLDOWN_DAYS - daysSince);
  return { dish, lastCooked, daysSince, daysLeft };
}

// Give a weight to a dish. A dish with a high weight has a high chance
// to come up. We give a small advantage to:
// - dishes that we did not cook for a long time
// - dishes that are favourites
export function dishWeight(status) {
  let weight;
  if (status.daysSince === null) {
    // We did not cook this dish before. Give it the maximum weight.
    weight = 3;
  } else {
    // The weight goes up from 1 to 3 as the days go up to 42 (6 weeks).
    weight = 1 + (Math.min(status.daysSince, 42) / 42) * 2;
  }
  if (status.dish.favourite) {
    weight = weight * 1.5;
  }
  return weight;
}

// Select a number of items at random. An item with a high weight has
// a high chance to be selected. The function does not select an item
// two times.
// The "random" parameter is a function that gives a number from 0 to 1.
// Tests can send a fixed function to get the same result each time.
export function weightedSample(items, count, weightOf, random) {
  const remaining = [...items];
  const selected = [];
  while (selected.length < count && remaining.length > 0) {
    const total = remaining.reduce((sum, item) => sum + weightOf(item), 0);
    let target = random() * total;
    let index = 0;
    // Move along the list until the target is in the range of an item.
    while (index < remaining.length - 1 && target >= weightOf(remaining[index])) {
      target -= weightOf(remaining[index]);
      index++;
    }
    selected.push(remaining[index]);
    remaining.splice(index, 1);
  }
  return selected;
}

// Remove the skipped dishes from a list.
// If this removes all the dishes, give the full list again.
// Thus, after you skip all the dishes, the cards start again.
function withoutSkipped(statuses, skippedIds) {
  const kept = statuses.filter((s) => !skippedIds.includes(s.dish.id));
  return kept.length > 0 ? kept : statuses;
}

// Select the dishes for the cards. This is the main rule of the app.
//
// Step 1: Keep only the dishes for this meal type.
// Step 2: Keep only the dishes that are available (no cooldown).
// Step 3: Select at random, with weights.
// Step 4: If there are not sufficient dishes, add blocked dishes.
//         Use the dishes with the shortest cooldown first.
//
// Each card is a dish status. If status.daysLeft is more than 0,
// the dish is a fallback dish and the card shows that.
export function pickCards({
  dishes,
  history,
  mealType,
  today,
  skippedIds = [],
  count = CARD_COUNT,
  random = Math.random,
}) {
  // Step 1
  const statuses = dishes
    .filter((dish) => fitsMeal(dish, mealType))
    .map((dish) => getDishStatus(dish, history, today));

  // Step 2
  const available = withoutSkipped(
    statuses.filter((s) => s.daysLeft === 0),
    skippedIds
  );

  // Step 3
  const cards = weightedSample(available, count, dishWeight, random);

  // Step 4
  if (cards.length < count) {
    const blocked = statuses
      .filter((s) => s.daysLeft > 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);
    const extra = withoutSkipped(blocked, skippedIds);
    cards.push(...extra.slice(0, count - cards.length));
  }

  return cards;
}
