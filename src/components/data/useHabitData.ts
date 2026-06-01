import { useState, useEffect, useCallback } from "react";
import {
  DAYS_OF_WEEK,
  HABITS,
  STORAGE_KEY,
  type HabitData,
  type DayOfWeek,
  type HabitId,
} from "../data/constants";

function createEmptyData(): HabitData {
  const data = {} as HabitData;
  for (const day of DAYS_OF_WEEK) {
    data[day] = {} as Record<HabitId, boolean>;
    for (const habit of HABITS) {
      data[day][habit.id] = false;
    }
  }
  return data;
}

function loadFromStorage(): HabitData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const empty = createEmptyData();
      for (const day of DAYS_OF_WEEK) {
        if (!parsed[day]) parsed[day] = empty[day];
        for (const habit of HABITS) {
          if (typeof parsed[day][habit.id] !== "boolean") {
            parsed[day][habit.id] = false;
          }
        }
      }
      return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return createEmptyData();
}

function saveToStorage(data: HabitData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useHabitData() {
  const [data, setData] = useState<HabitData>(loadFromStorage);

  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  const toggleHabit = useCallback((day: DayOfWeek, habitId: HabitId) => {
    setData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [habitId]: !prev[day][habitId],
      },
    }));
  }, []);

  const resetDay = useCallback((day: DayOfWeek) => {
    setData((prev) => {
      const resetDayData = {} as Record<HabitId, boolean>;
      for (const habit of HABITS) {
        resetDayData[habit.id] = false;
      }
      return { ...prev, [day]: resetDayData };
    });
  }, []);

  const resetAll = useCallback(() => {
    setData(createEmptyData());
  }, []);

  return { data, toggleHabit, resetDay, resetAll };
}