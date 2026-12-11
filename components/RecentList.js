'use client';

// This component shows the dishes that we cooked recently.
// Each row has an "Undo" button. Use it to remove an entry that is wrong.

// Show only this number of entries.
const MAX_ROWS = 5;

export default function RecentList({ history, dishes, onUndo }) {
  // Put the newest entries first.
  const recent = [...history]
    .sort((a, b) => (a.cookedOn < b.cookedOn ? 1 : -1))
    .slice(0, MAX_ROWS);

  if (recent.length === 0) {
    return <p className="muted">Nothing cooked yet.</p>;
  }

  // Find the name of a dish from its id.
  function nameOf(dishId) {
    const dish = dishes.find((d) => d.id === dishId);
    return dish ? dish.name : 'Unknown dish';
  }

  return (
    <ul className="recent-list">
      {recent.map((entry) => (
        <li key={entry.id}>
          <span>
            {nameOf(entry.dishId)} <span className="muted">· {entry.cookedOn}</span>
          </span>
          <button className="button small" onClick={() => onUndo(entry.id)}>Undo</button>
        </li>
      ))}
    </ul>
  );
}
