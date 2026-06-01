import { HABITS, type DayOfWeek, type HabitId } from "./constants";
import HabitCheckbox from "./HabitCheckbox";
import { useState } from "react";

interface Props {
  day: DayOfWeek;
  habits: Record<HabitId, boolean>;
  onToggle: (day: DayOfWeek, habitId: HabitId) => void;
  onResetDay: (day: DayOfWeek) => void;
}

const DAY_EMOJIS: Record<DayOfWeek, string> = {
  Monday: "🌅",
  Tuesday: "🔥",
  Wednesday: "⚡",
  Thursday: "🌟",
  Friday: "🎯",
  Saturday: "🌈",
  Sunday: "☀️",
};

export default function DayCard({ day, habits, onToggle, onResetDay }: Props) {
  const [confirmReset, setConfirmReset] = useState(false);
  const completedCount = HABITS.filter((h) => habits[h.id]).length;
  const allDone = completedCount === HABITS.length;
  const progress = (completedCount / HABITS.length) * 100;

  const handleReset = () => {
    if (confirmReset) {
      onResetDay(day);
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
    }
  };

  return (
    <div className={`day-card ${allDone ? "day-card-complete" : ""}`}>
      <div className="day-card-header">
        <div className="day-title">
          <span className="day-emoji">{DAY_EMOJIS[day]}</span>
          <h2>{day}</h2>
        </div>
        <div className="day-progress-badge">
          {completedCount}/{HABITS.length}
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <div className="habits-list">
        {HABITS.map((habit) => (
          <HabitCheckbox
            key={habit.id}
            day={day}
            habitId={habit.id}
            label={habit.label}
            emoji={habit.emoji}
            checked={habits[habit.id]}
            onToggle={onToggle}
          />
        ))}
      </div>

      <button
        className={`btn btn-reset-day ${confirmReset ? "btn-confirm" : ""}`}
        onClick={handleReset}
      >
        {confirmReset ? "⚠️ Tap again to confirm" : "🔄 Reset Day"}
      </button>

      {allDone && (
        <div className="day-complete-badge">
          🎉 All habits completed!
        </div>
      )}
    </div>
  );
}