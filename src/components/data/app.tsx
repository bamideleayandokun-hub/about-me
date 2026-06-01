import { useState } from "react";
import { DAYS_OF_WEEK } from "./constants";
import { useHabitData } from "./useHabitData";
import QuoteSection from "./QuoteSection";
import DayCard from "./DayCard";
import WeeklyProgress from "./WeeklyProgress";
// TypeScript may complain about importing CSS files when no declaration is present
// @ts-ignore
import "./app.css";

export default function App() {
  const { data, toggleHabit, resetDay, resetAll } = useHabitData();
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const handleResetAll = () => {
    if (confirmResetAll) {
      resetAll();
      setConfirmResetAll(false);
    } else {
      setConfirmResetAll(true);
      setTimeout(() => setConfirmResetAll(false), 3000);
    }
  };

  return (
    <div className="app">
      <div className="bg-decoration">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>

      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">📋</span>
            Daily Habit Tracker
          </h1>
          <p className="app-subtitle">
            Stay consistent. Build discipline. Grow in faith.
          </p>
        </div>
      </header>

      <main className="app-main">
        <QuoteSection />
        <WeeklyProgress data={data} />

        <section className="days-section">
          <h2 className="section-title">📅 This Week</h2>
          <div className="days-grid">
            {DAYS_OF_WEEK.map((day) => (
              <DayCard
                key={day}
                day={day}
                habits={data[day]}
                onToggle={toggleHabit}
                onResetDay={resetDay}
              />
            ))}
          </div>
        </section>

        <section className="reset-all-section">
          <button
            className={`btn btn-reset-all ${confirmResetAll ? "btn-confirm" : ""}`}
            onClick={handleResetAll}
          >
            {confirmResetAll
              ? "⚠️ Are you sure? Tap again to reset everything"
              : "🗑️ Reset All Data"}
          </button>
        </section>
      </main>

      <footer className="app-footer">
        <p>✝️ Walk faithfully. Track daily. Grow always. bamidele abraham.</p>
      </footer>
    </div>
  );
}