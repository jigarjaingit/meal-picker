'use client';

// This component shows one card.
// - Face down: the card shows a "?" pattern. Tap the card to turn it over.
// - Face up: the card shows the dish. Swipe the card to the left or
//   to the right to skip the dish.

import { useRef, useState } from 'react';

// You must move the card this number of pixels to skip it.
const SWIPE_DISTANCE = 80;

export default function Card({ status, flipped, onFlip, onSkip }) {
  // startX is the finger position at the start of a swipe.
  const startX = useRef(null);
  // dragX is the distance that the card moved during the swipe.
  const [dragX, setDragX] = useState(0);

  function handlePointerDown(event) {
    if (flipped) {
      startX.current = event.clientX;
      // Keep the pointer events on this card when the finger moves off it.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  function handlePointerMove(event) {
    if (startX.current !== null) {
      setDragX(event.clientX - startX.current);
    }
  }

  function handlePointerUp() {
    if (startX.current === null) {
      return;
    }
    startX.current = null;
    if (Math.abs(dragX) > SWIPE_DISTANCE) {
      onSkip();
    }
    setDragX(0);
  }

  // Turn the card over only when the card is face down.
  function handleClick() {
    if (!flipped) {
      onFlip();
    }
  }

  const { dish, daysLeft } = status;

  return (
    <div
      className="card-slot"
      style={{ transform: `translateX(${dragX}px) rotate(${dragX / 15}deg)` }}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className={flipped ? 'card flipped' : 'card'}>
        <div className="card-face card-back">?</div>
        <div className="card-face card-front">
          <div className="dish-name">{dish.name}</div>
          <div className="dish-category">
            {dish.category}
            {dish.favourite ? ' ★' : ''}
          </div>
          {daysLeft > 0 && (
            <div className="dish-note">Cooked recently. Free in {daysLeft} days.</div>
          )}
        </div>
      </div>
    </div>
  );
}
