/** LocalStorage keys and persistence helpers */

const KEYS = {
  activities: 'ft_activities',
  goals: 'ft_goals',
  profile: 'ft_profile',
  theme: 'ft_theme',
  water: 'ft_water',
  initialized: 'ft_initialized',
};

export const storageKeys = KEYS;

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeItem(key) {
  localStorage.removeItem(key);
}

export function getActivities() {
  return getItem(KEYS.activities, []);
}

export function saveActivities(activities) {
  return setItem(KEYS.activities, activities);
}

export function getGoals() {
  return getItem(KEYS.goals, null);
}

export function saveGoals(goals) {
  return setItem(KEYS.goals, goals);
}

export function getProfile() {
  return getItem(KEYS.profile, null);
}

export function saveProfile(profile) {
  return setItem(KEYS.profile, profile);
}

export function getTheme() {
  return getItem(KEYS.theme, 'light');
}

export function saveTheme(theme) {
  return setItem(KEYS.theme, theme);
}

export function getWaterIntake() {
  return getItem(KEYS.water, {});
}

export function saveWaterIntake(waterMap) {
  return setItem(KEYS.water, waterMap);
}

export function isInitialized() {
  return getItem(KEYS.initialized, false);
}

export function markInitialized() {
  return setItem(KEYS.initialized, true);
}

/** Export all app data as a single JSON object */
export function exportAllData() {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    activities: getActivities(),
    goals: getGoals(),
    profile: getProfile(),
    theme: getTheme(),
    water: getWaterIntake(),
  };
}

/** Import JSON data and persist to LocalStorage */
export function importAllData(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid data format');
  }
  if (Array.isArray(data.activities)) saveActivities(data.activities);
  if (data.goals) saveGoals(data.goals);
  if (data.profile) saveProfile(data.profile);
  if (data.theme) saveTheme(data.theme);
  if (data.water) saveWaterIntake(data.water);
  markInitialized();
  return true;
}

/** Clear all fitness tracker data */
export function resetAllData() {
  Object.values(KEYS).forEach(removeItem);
}
