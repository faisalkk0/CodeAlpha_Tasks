# FitPulse — Fitness Tracker

Modern, responsive fitness tracker built with React (Vite), Tailwind CSS, React Router, Recharts, and LocalStorage.

## Quick start

```bash
npm install
npm install react-router-dom react-icons recharts react-hot-toast
npm install -D tailwindcss @tailwindcss/vite
npm run dev
```

If dependencies are already in `package.json`, you only need:

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- **Dashboard** — steps, calories, workout minutes, water intake, progress rings & weekly charts
- **Add Activity** — validated workout form with LocalStorage persistence
- **History** — search, filter, sort, edit & delete with confirmation
- **Analytics** — line, bar, pie, and area charts (Recharts)
- **Goals** — daily targets with live progress
- **Profile** — body metrics + BMI calculator
- **Settings** — theme, export/import JSON, reset all data
- **Dark mode** — Context API + LocalStorage
- **Toasts** — activity & goal notifications (react-hot-toast)
- **Responsive sidebar** — drawer on mobile

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |

## Tech stack

React 19 · Vite · Tailwind CSS v4 · React Router DOM · Recharts · React Icons · React Hot Toast
