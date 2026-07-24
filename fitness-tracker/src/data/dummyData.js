import { toDateKey, createId } from '../utils/helpers';

/** Seed data shown on first launch */
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toDateKey(d);
}

export const defaultGoals = {
  steps: 10000,
  calories: 500,
  minutes: 60,
  water: 8,
};

export const defaultProfile = {
  name: 'Alex Rivera',
  weight: 72,
  height: 175,
  age: 28,
  gender: 'Male',
};

export const dummyActivities = [
  {
    id: createId(),
    name: 'Morning Run',
    type: 'Running',
    duration: 35,
    calories: 320,
    steps: 4200,
    distance: 5.2,
    notes: 'Felt strong today',
    date: daysAgo(0),
  },
  {
    id: createId(),
    name: 'Evening Walk',
    type: 'Walking',
    duration: 25,
    calories: 110,
    steps: 2800,
    distance: 2.1,
    notes: 'Post-dinner stroll',
    date: daysAgo(0),
  },
  {
    id: createId(),
    name: 'HIIT Session',
    type: 'Gym',
    duration: 45,
    calories: 410,
    steps: 900,
    distance: 0,
    notes: 'Full body circuit',
    date: daysAgo(1),
  },
  {
    id: createId(),
    name: 'Yoga Flow',
    type: 'Yoga',
    duration: 40,
    calories: 150,
    steps: 200,
    distance: 0,
    notes: 'Flexibility focus',
    date: daysAgo(1),
  },
  {
    id: createId(),
    name: 'City Cycle',
    type: 'Cycling',
    duration: 50,
    calories: 380,
    steps: 150,
    distance: 14.5,
    notes: 'Park loop',
    date: daysAgo(2),
  },
  {
    id: createId(),
    name: 'Pool Laps',
    type: 'Swimming',
    duration: 30,
    calories: 280,
    steps: 0,
    distance: 1.2,
    notes: 'Freestyle intervals',
    date: daysAgo(3),
  },
  {
    id: createId(),
    name: 'Pickup Football',
    type: 'Football',
    duration: 60,
    calories: 450,
    steps: 6500,
    distance: 4.8,
    notes: 'Weekend match',
    date: daysAgo(4),
  },
  {
    id: createId(),
    name: 'Cricket Practice',
    type: 'Cricket',
    duration: 55,
    calories: 300,
    steps: 3200,
    distance: 2.5,
    notes: 'Batting drills',
    date: daysAgo(5),
  },
  {
    id: createId(),
    name: 'Trail Walk',
    type: 'Walking',
    duration: 40,
    calories: 180,
    steps: 5100,
    distance: 3.8,
    notes: 'Nature trail',
    date: daysAgo(6),
  },
];

/** Seed water intake for the past week */
export function dummyWaterMap() {
  const map = {};
  for (let i = 0; i < 7; i += 1) {
    map[daysAgo(i)] = 4 + Math.floor(Math.random() * 5);
  }
  return map;
}
