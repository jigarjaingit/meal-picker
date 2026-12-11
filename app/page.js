'use client';

// This is the main page. It holds the state of the app:
// the dishes, the history, the meal type and the cards on the table.
//
// The page uses:
// - lib/picker.js to select the dishes (the rules)
// - lib/store.js to read and write the data

import { useEffect, useState } from 'react';
import Card from '../components/Card.js';
import AddDishForm from '../components/AddDishForm.js';
import RecentList from '../components/RecentList.js';
import { pickCards, mealTypeForTime, isWeekend, toDateString } from '../lib/picker.js';
import * as store from '../lib/store.js';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [dishes, setDishes] = useState([]);
  const [history, setHistory] = useState([]);
  const [mealType, setMealType] = useState('lunch');
  const [cards, setCards] = useState([]);
  // flippedIndex is the position of the face-up card. null means no card is face up.
  const [flippedIndex, setFlippedIndex] = useState(null);
  // skippedIds holds the dishes that you skipped. They do not come back
  // until you skip all the dishes or you change the meal type.
  const [skippedIds, setSkippedIds] = useState([]);
  // lastLogged is the entry that you recorded last. We show it with an "Undo" button.
  const [lastLogged, setLastLogged] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  // dealNumber goes up by 1 for each deal. The cards use it as a key,
  // thus React shows new face-down cards for each deal.
  const [dealNumber, setDealNumber] = useState(0);

  // Step 1: When the page opens, load the data and set the meal type
  // from the time. We do this in the browser, because the time and
  // the data are in the browser.
  useEffect(() => {
    async function load() {
      setDishes(await store.getDishes());
      setHistory(await store.getHistory());
      setMealType(mealTypeForTime(new Date()));
      setLoaded(true);
    }
    load();
  }, []);

  // Put new face-down cards on the table.
  function deal(skipped) {
    setCards(
      pickCards({
        dishes,
        history,
        mealType,
        today: toDateString(new Date()),
        skippedIds: skipped,
      })
    );
    setFlippedIndex(null);
    setDealNumber((n) => n + 1);
  }

  // Step 2: Deal new cards when the data or the meal type changes.
  useEffect(() => {
    if (loaded) {
      deal(skippedIds);
    }
    // We do not add "skippedIds" here. A skip deals the cards itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, dishes, history, mealType]);

  // Change the meal type by hand. This also clears the skipped dishes.
  function changeMealType(type) {
    setSkippedIds([]);
    setMealType(type);
  }

  // Skip the face-up dish and deal new cards.
  function skip() {
    const dish = cards[flippedIndex].dish;
    const newSkipped = [...skippedIds, dish.id];
    setSkippedIds(newSkipped);
    deal(newSkipped);
  }

  // Record the face-up dish as cooked today.
  async function cookThis() {
    const dish = cards[flippedIndex].dish;
    const entry = await store.logCooked(dish.id, toDateString(new Date()));
    setLastLogged({ entry, dishName: dish.name });
    setSkippedIds([]);
    // A new history deals new cards (see Step 2).
    setHistory(await store.getHistory());
  }

  // Remove a history entry.
  async function undo(entryId) {
    await store.undoCooked(entryId);
    if (lastLogged && lastLogged.entry.id === entryId) {
      setLastLogged(null);
    }
    setHistory(await store.getHistory());
  }

  // Add a new dish to the store.
  async function addDish(newDish) {
    await store.addDish(newDish);
    setDishes(await store.getDishes());
  }

  if (!loaded) {
    return <main className="page"><p className="muted">Loading…</p></main>;
  }

  const flippedCard = flippedIndex === null ? null : cards[flippedIndex];

  return (
    <main className="page">
      <header>
        <h1>What&apos;s cooking?</h1>
        {isWeekend(new Date()) && (
          <p className="muted">It is the weekend. This app is for weekdays, but you can still pick.</p>
        )}
      </header>

      <div className="toggle">
        <button className={mealType === 'lunch' ? 'active' : ''} onClick={() => changeMealType('lunch')}>
          Lunch
        </button>
        <button className={mealType === 'dinner' ? 'active' : ''} onClick={() => changeMealType('dinner')}>
          Dinner
        </button>
      </div>
      <p className="muted center">
        {mealType === 'lunch' ? 'Pick a sabzi. Roti comes with it.' : 'Pick a dish for dinner.'}
      </p>

      {cards.length === 0 ? (
        <p className="muted center">There are no dishes for this meal. Add a dish below.</p>
      ) : (
        <div className="table">
          {cards.map((status, index) => (
            <Card
              key={`${dealNumber}-${index}`}
              status={status}
              flipped={index === flippedIndex}
              onFlip={() => setFlippedIndex(index)}
              onSkip={skip}
            />
          ))}
        </div>
      )}

      {flippedCard ? (
        <div className="actions">
          <button className="button primary" onClick={cookThis}>We&apos;re cooking this</button>
          <button className="button" onClick={skip}>Skip</button>
          <p className="muted center">Or swipe the card to skip.</p>
        </div>
      ) : (
        cards.length > 0 && <p className="muted center">Tap a card to turn it over.</p>
      )}

      {lastLogged && (
        <div className="banner">
          <span>Saved: {lastLogged.dishName} today.</span>
          <button className="button small" onClick={() => undo(lastLogged.entry.id)}>Undo</button>
        </div>
      )}

      <section>
        <h2>Recently cooked</h2>
        <RecentList history={history} dishes={dishes} onUndo={undo} />
      </section>

      <section>
        <button className="button" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Close' : '+ Add a dish'}
        </button>
        {showAddForm && <AddDishForm onAdd={addDish} />}
      </section>
    </main>
  );
}
