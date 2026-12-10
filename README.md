<div align="center">

# 🎬 Movies App

### Find your next favorite film, series, or story.

A modern movie-discovery experience for exploring films, TV shows, and the people behind them — powered by the TMDB API.

[**Live Demo**](https://your-demo-link-here) · [Features](#features) · [Getting Started](#getting-started)

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

</div>

---

## Overview

Movies App brings movie and television discovery into one clean, engaging interface. Browse popular content, explore trending titles, look up cast and crew, and discover the filmographies of your favorite performers.

The project is built as a responsive single-page application with reusable React components, client-side routing, and live entertainment data from TMDB.

## Live Demo

> **Demo link:** Replace the placeholder below with your deployed app URL.

🔗 [Open Movies App](https://your-demo-link-here)

## Features

- **Discover content** — browse movies, TV shows, trending titles, and popular people.
- **Explore the details** — view content information, cast and crew, and similar titles.
- **Follow filmographies** — explore movie and TV credits for performers.
- **Search the catalog** — find entertainment across the available content.
- **Responsive interface** — enjoy a layout designed to work across screen sizes.
- **Smooth interactions** — subtle motion and transitions enhance navigation.

## Built With

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript 6 | Typed application code |
| React Router | Client-side navigation and data loading |
| Tailwind CSS 4 | Utility-first styling |
| Framer Motion | UI transitions and animation |
| TMDB API | Movie, television, and people data |
| Vite | Development server and production bundling |

## Getting Started

### Prerequisites

- Node.js and npm
- Access to the TMDB API

### Install and run locally

```bash
git clone https://github.com/HamzaMuhamad/Movies-App.git
cd Movies-App
npm install
cp .env.example .env
npm run dev
```

Add a TMDB API read access token to `VITE_TMDB_BEARER_TOKEN` in `.env`.

Open the local URL printed by Vite to view the app.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── components/   # Shared UI, navigation, layout, and content components
├── pages/        # Home, content, people, and search pages
├── util/         # TMDB API helpers and TypeScript declarations
├── index.css     # Global styles
└── main.tsx      # Application entry point and router
```

## Data & Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie and television data and images are provided by [TMDB](https://www.themoviedb.org/).

## License

No license has been specified for this project yet. Contact the repository owner before reusing or distributing the code.
