import type { HabitId, DayOfWeek } from "./constants";

interface Props {
  day: DayOfWeek;
  habitId: HabitId;
  label: string;
  emoji: string;
  checked: boolean;
  onToggle: (day: DayOfWeek, habitId: HabitId) => void;
}

export default function HabitCheckbox({
  day,
  habitId,
  label,
  emoji,
  checked,
  onToggle,
}: Props) {
  const inputId = `${day}-${habitId}`;

  return (
    <label htmlFor={inputId} className={`habit-item ${checked ? "completed" : ""}`}>
      <div className="habit-checkbox-wrapper">
        <input
          type="checkbox"
          id={inputId}
          checked={checked}
          onChange={() => onToggle(day, habitId)}
          className="habit-checkbox"
        />
        <div className={`custom-checkbox ${checked ? "checked" : ""}`}>
          {checked && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      </div>
      <span className="habit-emoji">{emoji}</span>
      <span className="habit-label">{label}</span>
    </label>
  );
}