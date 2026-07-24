# Random Quote Generator

A premium, responsive Random Quote Generator built with React (Vite), Tailwind CSS, Framer Motion, and LocalStorage.

## Features

- Random quotes on load with **New Quote** (no consecutive repeats)
- 10 categories + search by quote, author, or category
- Favorites & last-20 history (LocalStorage)
- Copy, share (X / Facebook / WhatsApp / link)
- Light / dark mode (Context API + LocalStorage)
- Stats, settings (reset / export / import JSON)
- Framer Motion animations, toast notifications, Space shortcut
- API fallback: tries Quotable, falls back to 110 local quotes

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |

## Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router
- Framer Motion
- React Icons
- React Hot Toast
- Axios
