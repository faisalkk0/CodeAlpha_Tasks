import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { defaultGoals, defaultProfile, dummyActivities, dummyWaterMap } from '../data/dummyData';
import {
  getActivities,
  getGoals,
  getProfile,
  getWaterIntake,
  isInitialized,
  markInitialized,
  saveActivities,
  saveGoals,
  saveProfile,
  saveWaterIntake,
  resetAllData as clearStorage,
  exportAllData,
  importAllData as importStorage,
} from '../utils/localStorage';
import { createId, getTodayStats, clampPercent, toDateKey } from '../utils/helpers';

const FitnessContext = createContext(null);

export function FitnessProvider({ children }) {
  const [activities, setActivities] = useState([]);
  const [goals, setGoals] = useState(defaultGoals);
  const [profile, setProfile] = useState(defaultProfile);
  const [waterMap, setWaterMap] = useState({});
  const [loading, setLoading] = useState(true);

  // Load persisted data (or seed dummy data on first visit)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isInitialized()) {
        const seed = dummyActivities;
        const water = dummyWaterMap();
        saveActivities(seed);
        saveGoals(defaultGoals);
        saveProfile(defaultProfile);
        saveWaterIntake(water);
        markInitialized();
        setActivities(seed);
        setGoals(defaultGoals);
        setProfile(defaultProfile);
        setWaterMap(water);
      } else {
        setActivities(getActivities());
        setGoals(getGoals() || defaultGoals);
        setProfile(getProfile() || defaultProfile);
        setWaterMap(getWaterIntake() || {});
      }
      setLoading(false);
    }, 600); // brief skeleton window
    return () => clearTimeout(timer);
  }, []);

  const persistActivities = useCallback((next) => {
    setActivities(next);
    saveActivities(next);
  }, []);

  const addActivity = useCallback(
    (form) => {
      const activity = {
        ...form,
        id: createId(),
        name: form.name.trim(),
        duration: Number(form.duration) || 0,
        calories: Number(form.calories) || 0,
        steps: Number(form.steps) || 0,
        distance: Number(form.distance) || 0,
        notes: form.notes?.trim() || '',
      };
      const prevStats = getTodayStats(activities, waterMap);
      const next = [activity, ...activities];
      persistActivities(next);

      // Toast only when a goal is newly completed
      const stats = getTodayStats(next, waterMap);
      if (
        goals.steps &&
        clampPercent(prevStats.steps, goals.steps) < 100 &&
        clampPercent(stats.steps, goals.steps) >= 100
      ) {
        toast.success('🎉 Daily steps goal completed!');
      }
      if (
        goals.calories &&
        clampPercent(prevStats.calories, goals.calories) < 100 &&
        clampPercent(stats.calories, goals.calories) >= 100
      ) {
        toast.success('🔥 Daily calories goal completed!');
      }
      if (
        goals.minutes &&
        clampPercent(prevStats.minutes, goals.minutes) < 100 &&
        clampPercent(stats.minutes, goals.minutes) >= 100
      ) {
        toast.success('⏱️ Workout minutes goal completed!');
      }

      toast.success('Activity added successfully!');
      return activity;
    },
    [activities, goals, waterMap, persistActivities]
  );

  const updateActivity = useCallback(
    (id, form) => {
      const next = activities.map((a) =>
        a.id === id
          ? {
              ...a,
              ...form,
              id,
              name: form.name.trim(),
              duration: Number(form.duration) || 0,
              calories: Number(form.calories) || 0,
              steps: Number(form.steps) || 0,
              distance: Number(form.distance) || 0,
              notes: form.notes?.trim() || '',
            }
          : a
      );
      persistActivities(next);
      toast.success('Activity updated!');
    },
    [activities, persistActivities]
  );

  const deleteActivity = useCallback(
    (id) => {
      const next = activities.filter((a) => a.id !== id);
      persistActivities(next);
      toast.success('Activity deleted');
    },
    [activities, persistActivities]
  );

  const updateGoals = useCallback((nextGoals) => {
    setGoals(nextGoals);
    saveGoals(nextGoals);
    toast.success('Goals saved!');
  }, []);

  const updateProfile = useCallback((nextProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    toast.success('Profile updated!');
  }, []);

  const setWater = useCallback(
    (glasses, date = toDateKey()) => {
      const prev = Number(waterMap[date]) || 0;
      const nextVal = Math.max(0, Number(glasses) || 0);
      const next = { ...waterMap, [date]: nextVal };
      setWaterMap(next);
      saveWaterIntake(next);

      const goal = goals.water || 8;
      if (prev < goal && nextVal >= goal) {
        toast.success('💧 Water goal completed!');
      }
    },
    [waterMap, goals.water]
  );

  const addWater = useCallback(
    (delta = 1) => {
      const today = toDateKey();
      setWater((waterMap[today] || 0) + delta, today);
    },
    [waterMap, setWater]
  );

  const resetAllData = useCallback(() => {
    clearStorage();
    setActivities([]);
    setGoals(defaultGoals);
    setProfile(defaultProfile);
    setWaterMap({});
    markInitialized();
    saveActivities([]);
    saveGoals(defaultGoals);
    saveProfile(defaultProfile);
    saveWaterIntake({});
    toast.success('All data has been reset');
  }, []);

  const exportData = useCallback(() => exportAllData(), []);

  const importData = useCallback((data) => {
    importStorage(data);
    setActivities(data.activities || []);
    setGoals(data.goals || defaultGoals);
    setProfile(data.profile || defaultProfile);
    setWaterMap(data.water || {});
    toast.success('Data imported successfully!');
  }, []);

  const value = useMemo(
    () => ({
      activities,
      goals,
      profile,
      waterMap,
      loading,
      addActivity,
      updateActivity,
      deleteActivity,
      updateGoals,
      updateProfile,
      setWater,
      addWater,
      resetAllData,
      exportData,
      importData,
    }),
    [
      activities,
      goals,
      profile,
      waterMap,
      loading,
      addActivity,
      updateActivity,
      deleteActivity,
      updateGoals,
      updateProfile,
      setWater,
      addWater,
      resetAllData,
      exportData,
      importData,
    ]
  );

  return <FitnessContext.Provider value={value}>{children}</FitnessContext.Provider>;
}

export function useFitness() {
  const ctx = useContext(FitnessContext);
  if (!ctx) throw new Error('useFitness must be used within FitnessProvider');
  return ctx;
}
