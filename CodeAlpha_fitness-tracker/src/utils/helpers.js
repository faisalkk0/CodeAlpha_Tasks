/** Shared helpers for dates, stats, BMI, and filtering */

export const EXERCISE_TYPES = [
  'Running',
  'Walking',
  'Cycling',
  'Gym',
  'Yoga',
  'Swimming',
  'Football',
  'Cricket',
  'Other',
];

export const TYPE_COLORS = {
  Running: '#22c55e',
  Walking: '#3b82f6',
  Cycling: '#f59e0b',
  Gym: '#ef4444',
  Yoga: '#a855f7',
  Swimming: '#06b6d4',
  Football: '#84cc16',
  Cricket: '#f97316',
  Other: '#64748b',
};

/** Format date as YYYY-MM-DD */
export function toDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Human-readable date */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Last N day keys ending today */
export function getLastNDays(n = 7) {
  const days = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(toDateKey(d));
  }
  return days;
}

/** Short weekday label from date key */
export function weekdayLabel(dateKey) {
  return new Date(dateKey + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
  });
}

/** Clamp percentage 0–100 */
export function clampPercent(value, goal) {
  if (!goal || goal <= 0) return 0;
  return Math.min(100, Math.round((value / goal) * 100));
}

/**
 * Approximate average adult weight (kg) and height (cm) by age + gender.
 * Used to auto-suggest body metrics when the user enters their age.
 */
export function getAverageBodyMetrics(age, gender = 'Male') {
  const a = Number(age);
  if (!a || a < 1 || a > 120) return null;

  const isFemale = gender === 'Female';
  const isOther = gender === 'Other';

  let height;
  if (a < 10) {
    height = isFemale ? 110 + a * 3.2 : 112 + a * 3.4;
  } else if (a < 15) {
    height = isFemale ? 140 + (a - 10) * 4 : 142 + (a - 10) * 5;
  } else if (a < 18) {
    height = isFemale ? 158 + (a - 15) : 165 + (a - 15) * 2.5;
  } else {
    height = isFemale ? 162 : isOther ? 168 : 175;
  }

  // Target ~healthy BMI mid-range (~22) with mild age-related weight change
  let weight;
  if (a < 10) {
    weight = isFemale ? 18 + a * 2.2 : 19 + a * 2.4;
  } else if (a < 18) {
    weight = isFemale ? 38 + (a - 10) * 2.5 : 40 + (a - 10) * 3;
  } else {
    weight = isFemale ? 58 : isOther ? 64 : 72;
    if (a >= 30 && a < 55) weight += (a - 30) * 0.28;
    else if (a >= 55) weight += 7 + Math.min(a - 55, 20) * 0.12;
  }

  return {
    weight: Math.round(weight * 10) / 10,
    height: Math.round(height),
  };
}

/** Calculate BMI and category */
export function calculateBMI(weightKg, heightCm) {
  const w = Number(weightKg);
  const h = Number(heightCm);
  if (!w || !h || h <= 0) {
    return { bmi: null, category: '—', color: 'text-slate-400' };
  }
  const meters = h / 100;
  const bmi = +(w / (meters * meters)).toFixed(1);
  let category = 'Normal';
  let color = 'text-green-500';
  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-blue-500';
  } else if (bmi < 25) {
    category = 'Normal';
    color = 'text-green-500';
  } else if (bmi < 30) {
    category = 'Overweight';
    color = 'text-amber-500';
  } else {
    category = 'Obese';
    color = 'text-red-500';
  }
  return { bmi, category, color };
}

/** Aggregate today's totals from activities + water */
export function getTodayStats(activities, waterMap = {}) {
  const today = toDateKey();
  const todays = activities.filter((a) => a.date === today);
  return {
    steps: todays.reduce((s, a) => s + (Number(a.steps) || 0), 0),
    calories: todays.reduce((s, a) => s + (Number(a.calories) || 0), 0),
    minutes: todays.reduce((s, a) => s + (Number(a.duration) || 0), 0),
    distance: todays.reduce((s, a) => s + (Number(a.distance) || 0), 0),
    water: Number(waterMap[today]) || 0,
    count: todays.length,
    activities: todays,
  };
}

/** Build weekly series for charts */
export function getWeeklySeries(activities, waterMap = {}) {
  const days = getLastNDays(7);
  return days.map((date) => {
    const dayActs = activities.filter((a) => a.date === date);
    return {
      date,
      label: weekdayLabel(date),
      steps: dayActs.reduce((s, a) => s + (Number(a.steps) || 0), 0),
      calories: dayActs.reduce((s, a) => s + (Number(a.calories) || 0), 0),
      minutes: dayActs.reduce((s, a) => s + (Number(a.duration) || 0), 0),
      distance: dayActs.reduce((s, a) => s + (Number(a.distance) || 0), 0),
      water: Number(waterMap[date]) || 0,
      count: dayActs.length,
    };
  });
}

/** Workout type distribution for pie chart */
export function getTypeDistribution(activities) {
  const map = {};
  activities.forEach((a) => {
    const type = a.type || 'Other';
    map[type] = (map[type] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({
    name,
    value,
    fill: TYPE_COLORS[name] || TYPE_COLORS.Other,
  }));
}

/** Overall daily goal completion (average of step/cal/min/water %) */
export function getGoalCompletion(stats, goals) {
  if (!goals) return 0;
  const parts = [
    clampPercent(stats.steps, goals.steps),
    clampPercent(stats.calories, goals.calories),
    clampPercent(stats.minutes, goals.minutes),
    clampPercent(stats.water, goals.water),
  ];
  return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
}

/** Filter & sort activities for history */
export function filterActivities(activities, { search, type, dateFrom, dateTo, sort }) {
  let list = [...activities];

  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (a) =>
        a.name?.toLowerCase().includes(q) ||
        a.notes?.toLowerCase().includes(q) ||
        a.type?.toLowerCase().includes(q)
    );
  }

  if (type && type !== 'All') {
    list = list.filter((a) => a.type === type);
  }

  if (dateFrom) {
    list = list.filter((a) => a.date >= dateFrom);
  }

  if (dateTo) {
    list = list.filter((a) => a.date <= dateTo);
  }

  switch (sort) {
    case 'oldest':
      list.sort((a, b) => new Date(a.date) - new Date(b.date) || a.id.localeCompare(b.id));
      break;
    case 'calories':
      list.sort((a, b) => (Number(b.calories) || 0) - (Number(a.calories) || 0));
      break;
    case 'duration':
      list.sort((a, b) => (Number(b.duration) || 0) - (Number(a.duration) || 0));
      break;
    case 'newest':
    default:
      list.sort((a, b) => new Date(b.date) - new Date(a.date) || b.id.localeCompare(a.id));
      break;
  }

  return list;
}

/** Generate unique id */
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Validate workout form fields; returns errors object */
export function validateWorkout(form) {
  const errors = {};
  if (!form.name?.trim()) errors.name = 'Exercise name is required';
  if (!form.type) errors.type = 'Exercise type is required';
  if (!form.duration || Number(form.duration) <= 0) {
    errors.duration = 'Duration must be greater than 0';
  }
  if (form.calories === '' || form.calories === null || Number(form.calories) < 0) {
    errors.calories = 'Enter calories burned (0 or more)';
  }
  if (form.steps === '' || form.steps === null || Number(form.steps) < 0) {
    errors.steps = 'Enter steps (0 or more)';
  }
  if (form.distance === '' || form.distance === null || Number(form.distance) < 0) {
    errors.distance = 'Enter distance (0 or more)';
  }
  if (!form.date) errors.date = 'Date is required';
  return errors;
}
