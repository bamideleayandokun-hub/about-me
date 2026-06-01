import { DAYS_OF_WEEK, HABITS, type HabitData } from "./constants";

interface Props {
  data: HabitData;
}

export default function WeeklyProgress({ data }: Props) {
  const totalPossible = DAYS_OF_WEEK.length * HABITS.length;
  let totalCompleted = 0;

  for (const day of DAYS_OF_WEEK) {
    for (const habit of HABITS) {
      if (data[day][habit.id]) totalCompleted++;
    }
  }

  const percentage = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <section className="weekly-progress">
      <h2 className="section-title">📊 Weekly Overview</h2>
      <div className="progress-ring-container">
        <svg className="progress-ring" viewBox="0 0 120 120">
          <circle
            className="progress-ring-bg"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            className="progress-ring-fill"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
        <div className="progress-ring-text">
          <span className="progress-percent">{percentage}%</span>
          <span className="progress-label">Complete</span>
        </div>
      </div>
      <p className="progress-detail">
        {totalCompleted} of {totalPossible} habits completed this week
      </p>
    </section>
  );
}