# Lyrikss

A music discovery web app. Browse charts by genre, search for songs and artists, play previews and read lyrics.

**Live demo:** https://lyrikz.netlify.app/

## Features

- Discover songs by genre
- World top charts and top artists
- Search for songs and artists
- Song pages with lyrics and related tracks
- Artist pages
- Music player with seek, volume and repeat controls that stays open while you browse
- Responsive layout

## Tech stack

- **React 18** and **React Router 6**
- **Redux Toolkit** for player state, **RTK Query** for data fetching and caching
- **Tailwind CSS** for styling, **Swiper** for carousels
- **Vite** for development and builds

Music data comes from the Shazam Core API on RapidAPI. Location lookup uses ipify.

## Getting started

You need Node.js, a RapidAPI key subscribed to Shazam Core, and an ipify geolocation key.

```bash
git clone https://github.com/Filip10011/lyrikss.git
cd lyrikss
npm install
cp .env.example .env
npm run dev
```

Fill in `.env` before starting the app:

| Variable | Description |
|---|---|
| `VITE_SHAZAM_CORE_RAPID_API_KEY` | RapidAPI key for Shazam Core |
| `VITE_GEO_API_KEY` | ipify geolocation key |

`.env` is ignored by Git. Vite includes `VITE_` variables in the browser bundle, so use restricted keys, or move the requests behind a small server for production.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
  components/   UI components and the music player
  pages/        Route pages
  redux/        Store, player slice and API service
  assets/       Images and constants
```
