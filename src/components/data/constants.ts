export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

export const HABITS = [
  { id: "scripture", label: "Studied Scripture", emoji: "📖" },
  { id: "prayed", label: "Prayed", emoji: "🙏" },
  { id: "work", label: "Left for work at 7:00 AM – 5 PM", emoji: "💼" },
  {
    id: "reading",
    label: 'Read from "God living  a Life of Fire" Bonnke Reinhard',
    emoji: "📚",
  },
] as const;

export type HabitId = (typeof HABITS)[number]["id"];

export type HabitData = Record<DayOfWeek, Record<HabitId, boolean>>;

export const MOTIVATIONAL_QUOTES = [
  {
    text: "The secret of your future is hidden in your daily routine.",
    author: "Mike Murdock",
  },
  {
    text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle",
  },
  {
    text: "Discipline is the bridge between goals and accomplishment.",
    author: "Jim Rohn",
  },
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    author: "Jeremiah 29:11",
  },
  {
    text: "Commit to the Lord whatever you do, and he will establish your plans.",
    author: "Proverbs 16:3",
  },
  {
    text: "Trust in the Lord with all your heart and lean not on your own understanding.",
    author: "Proverbs 3:5",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    author: "Joshua 1:9",
  },
  {
    text: "I can do all things through Christ who strengthens me.",
    author: "Philippians 4:13",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
  {
    text: "A little progress each day adds up to big results.",
    author: "Satya Nani",
  },
  {
    text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles.",
    author: "Isaiah 40:31",
  },
  {
    text: "The habit of persistence is the habit of victory.",
    author: "Herbert Kaufman",
  },
  {
    text: "Your word is a lamp for my feet, a light on my path.",
    author: "Psalm 119:105",
  },
];

export const STORAGE_KEY = "daily-habit-tracker-data";