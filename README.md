# Meal Picker

A small web page that helps us pick what to cook on weekdays.
It is for a phone. Two people use it, so there is no login.

## How it works

1. The page shows 3 face-down cards.
2. Tap a card to turn it over and see the dish.
3. Tap **We're cooking this** to save it, or swipe the card (or tap **Skip**) to get new cards. You can skip as many times as you want.
4. Use **Undo** if you saved a dish by mistake.
5. Use **+ Add a dish** to add a new dish.

## The rules

- Before 3 PM the page picks **lunch**. From 3 PM it picks **dinner**. You can change this with the Lunch / Dinner switch.
- Lunch is a sabzi. Roti always comes with it, so roti is not a dish.
- After you cook a dish, it does not come back for **14 days**.
- If all dishes are blocked, the page shows the dishes that become free soonest.
- Dishes that you did not cook for a long time, and favourite dishes, come up a little more often.

## Code map

| File | What it does |
| --- | --- |
| `lib/picker.js` | The rules. Pure functions, no data access. |
| `lib/store.js` | Reads and writes data. Now it uses the browser (localStorage). Later we change only this file to use a cloud database. |
| `lib/seed.js` | Sample dishes. Replace these with the family list. |
| `app/page.js` | The main page and its state. |
| `components/` | The card, the add-dish form and the recent list. |
| `supabase/schema.sql` | Tables for later, when we move to Supabase. |
| `test/picker.test.js` | Tests for the rules. |

## Run it

```bash
npm install
npm run dev     # open http://localhost:3000
npm test        # run the tests for the rules
```

## Not done yet

- Cloud database. Now each phone keeps its own data. When we pick a database (Supabase is the plan), only `lib/store.js` changes.
- The real dish list.
