# Lyrikss

A music discovery web app. Browse charts by genre, search for songs and artists, play previews and read lyrics.

**Live demo:** https://lyrikz.netlify.app/

## Features

- Discover songs by genre
- World top charts and top artists
- Top charts by country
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

Music data and 30-second previews come from the [Deezer API](https://developers.deezer.com/api). Lyrics come from [LRCLIB](https://lrclib.net). Neither needs an API key.

## Getting started

You need Node.js.

```bash
git clone https://github.com/Filip10011/lyrikss.git
cd lyrikss
npm install
npm run dev
```

Requests to both services go through `/api`, because Deezer does not allow direct calls from a browser. `vite.config.js` sets this up for development and `netlify.toml` for Netlify. On another host, add the same two proxies.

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
