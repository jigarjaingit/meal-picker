// These tests check the rules in lib/picker.js.
// Run them with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  mealTypeForTime,
  isWeekend,
  daysBetween,
  getDishStatus,
  pickCards,
} from '../lib/picker.js';

const dishes = [
  { id: 'a', name: 'A', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'b', name: 'B', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'c', name: 'C', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'd', name: 'D', mealType: 'lunch', category: 'sabzi', favourite: false },
  { id: 'x', name: 'X', mealType: 'dinner', category: 'gujarati', favourite: false },
  { id: 'y', name: 'Y', mealType: 'both', category: 'sabzi', favourite: false },
];

// This function always selects the first item. Thus, the tests do not change.
const firstItem = () => 0;

// Give the ids of the cards, in sorted order.
const ids = (cards) => cards.map((s) => s.dish.id).sort();

test('the meal is lunch before 3 PM and dinner from 3 PM', () => {
  assert.equal(mealTypeForTime(new Date(2026, 11, 11, 14, 59)), 'lunch');
  assert.equal(mealTypeForTime(new Date(2026, 11, 11, 15, 0)), 'dinner');
});

test('Saturday and Sunday are weekend days', () => {
  assert.equal(isWeekend(new Date(2026, 11, 11)), false); // Friday
  assert.equal(isWeekend(new Date(2026, 11, 12)), true); // Saturday
  assert.equal(isWeekend(new Date(2026, 11, 13)), true); // Sunday
});

test('daysBetween counts calendar days', () => {
  assert.equal(daysBetween('2026-12-01', '2026-12-15'), 14);
  assert.equal(daysBetween('2026-02-28', '2026-03-01'), 1);
});

test('a dish is blocked for 14 days after the last cook date', () => {
  const history = [{ id: '1', dishId: 'a', cookedOn: '2026-12-01' }];
  assert.equal(getDishStatus(dishes[0], history, '2026-12-14').daysLeft, 1);
  assert.equal(getDishStatus(dishes[0], history, '2026-12-15').daysLeft, 0);
});

test('the last cook date is the most recent entry', () => {
  const history = [
    { id: '1', dishId: 'a', cookedOn: '2026-12-10' },
    { id: '2', dishId: 'a', cookedOn: '2026-11-01' },
  ];
  assert.equal(getDishStatus(dishes[0], history, '2026-12-11').lastCooked, '2026-12-10');
});

test('pickCards gives only dishes for the meal type', () => {
  const cards = pickCards({ dishes, history: [], mealType: 'dinner', today: '2026-12-11', random: firstItem });
  assert.deepEqual(ids(cards), ['x', 'y']);
});

test('pickCards does not give a blocked dish when other dishes are available', () => {
  const history = [{ id: '1', dishId: 'a', cookedOn: '2026-12-10' }];
  const cards = pickCards({ dishes, history, mealType: 'lunch', today: '2026-12-11', random: firstItem });
  assert.equal(cards.length, 3);
  assert.ok(!ids(cards).includes('a'));
});

test('pickCards does not give skipped dishes', () => {
  const cards = pickCards({
    dishes, history: [], mealType: 'lunch', today: '2026-12-11',
    skippedIds: ['a', 'b'], random: firstItem,
  });
  assert.deepEqual(ids(cards), ['c', 'd', 'y']);
});

test('pickCards starts again after all dishes are skipped', () => {
  const cards = pickCards({
    dishes, history: [], mealType: 'lunch', today: '2026-12-11',
    skippedIds: ['a', 'b', 'c', 'd', 'y'], random: firstItem,
  });
  assert.equal(cards.length, 3);
});

test('when all dishes are blocked, pickCards gives the shortest cooldown first', () => {
  const history = [
    { id: '1', dishId: 'x', cookedOn: '2026-12-10' }, // 13 days left
    { id: '2', dishId: 'y', cookedOn: '2026-12-01' }, // 4 days left
  ];
  const cards = pickCards({ dishes, history, mealType: 'dinner', today: '2026-12-11', random: firstItem });
  assert.deepEqual(cards.map((s) => s.dish.id), ['y', 'x']);
  assert.equal(cards[0].daysLeft, 4);
});
