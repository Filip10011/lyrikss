import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { genres } from "../../assets/constants";

// Music data comes from Deezer and lyrics from LRCLIB. Neither needs an API key.
// Requests go through /api, which netlify.toml and vite.config.js proxy.
// The Shazam Core hook names and response shape are kept, so the pages and the
// player work without changes.

const DEEZER_CHARTS_USER = "637006841";

// Deezer reports errors in the body of a 200 response.
const deezer = (path, params) => ({
  url: `/deezer/${path}`,
  params,
  validateStatus: (response, body) => response.ok && !body?.error,
});

const toSong = (track) => ({
  key: String(track.id),
  title: track.title,
  subtitle: track.artist.name,
  duration: track.duration,
  artists: [{ adamid: String(track.artist.id) }],
  images: {
    coverart: track.album.cover_big,
    background: track.artist.picture_big || track.album.cover_big,
  },
  hub: { actions: [{}, { uri: track.preview }] },
});

// Songs without a preview can't be played, so they are left out.
const toSongs = ({ data }) => data.filter((track) => track.preview).map(toSong);

const toArtistCard = (artist) => ({
  key: String(artist.id),
  subtitle: artist.name,
  artists: [{ adamid: String(artist.id) }],
  images: { coverart: artist.picture_big },
});

const toArtistDetails = (artist, tracks) => ({
  artists: {
    [artist.id]: {
      attributes: {
        name: artist.name,
        artwork: { url: artist.picture_big },
        genreNames: [],
      },
    },
  },
  songs: Object.fromEntries(
    tracks.map((track, i) => [
      `song-${i}`,
      {
        key: String(track.id),
        attributes: {
          name: track.title,
          albumName: track.album.title,
          artwork: { url: track.album.cover_medium },
        },
      },
    ])
  ),
});

// Keeps "Top Poland" and drops yearly and themed lists such as "Top Poland 2025".
const toCountryCharts = ({ data }) =>
  data
    .filter(({ title }) => /^Top (?!Women|Femmes|Mujeres|Mulheres|Songcatcher)\D+$/i.test(title))
    .map(({ id, title }) => ({ id: String(id), name: title.slice(4) }));

// "Song (feat. Someone)" is usually listed as "Song" in lyrics databases.
const cleanTitle = (title) =>
  title.replace(/\s*[([](feat|ft|with)\b[^)\]]*[)\]]/gi, "").trim();

const toLyrics = (results, { duration }) => {
  const distance = (result) => Math.abs(result.duration - duration);
  const [best] = results
    .filter((result) => result.plainLyrics)
    .sort((a, b) => distance(a) - distance(b));

  return best ? best.plainLyrics.split(/\r?\n/) : [];
};

export const shazamCoreApi = createApi({
  reducerPath: "shazamCoreApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getTopCharts: builder.query({
      query: () => deezer("chart/0/tracks", { limit: 50 }),
      transformResponse: toSongs,
    }),
    getTopArtists: builder.query({
      query: () => deezer("chart/0/artists", { limit: 50 }),
      transformResponse: ({ data }) => data.map(toArtistCard),
    }),
    getSongsByGenre: builder.query({
      query: (genre) => {
        const { deezerId } = genres.find(({ value }) => value === genre);
        return deezer(`chart/${deezerId}/tracks`, { limit: 50 });
      },
      transformResponse: toSongs,
    }),
    getCountryCharts: builder.query({
      query: () => deezer(`user/${DEEZER_CHARTS_USER}/playlists`, { limit: 200 }),
      transformResponse: toCountryCharts,
    }),
    getSongsByCountry: builder.query({
      query: (chartId) => deezer(`playlist/${chartId}/tracks`, { limit: 50 }),
      transformResponse: toSongs,
    }),
    getSongsBySearch: builder.query({
      query: (searchTerm) => deezer("search", { q: searchTerm, limit: 50 }),
      transformResponse: (response) => ({
        tracks: { hits: toSongs(response).map((track) => ({ track })) },
      }),
    }),
    getArtistDetails: builder.query({
      queryFn: async (artistId, api, extraOptions, baseQuery) => {
        const [artist, top] = await Promise.all([
          baseQuery(deezer(`artist/${artistId}`)),
          baseQuery(deezer(`artist/${artistId}/top`, { limit: 25 })),
        ]);
        const error = artist.error || top.error;

        return error
          ? { error }
          : { data: toArtistDetails(artist.data, top.data.data) };
      },
    }),
    getSongDetails: builder.query({
      query: ({ songid }) => deezer(`track/${songid}`),
      transformResponse: toSong,
    }),
    getSongRelated: builder.query({
      queryFn: async ({ songid }, api, extraOptions, baseQuery) => {
        const track = await baseQuery(deezer(`track/${songid}`));
        if (track.error) return { error: track.error };

        const related = await baseQuery(
          deezer(`artist/${track.data.artist.id}/radio`, { limit: 25 })
        );
        if (related.error) return { error: related.error };

        return {
          data: toSongs(related.data).filter((song) => song.key !== songid),
        };
      },
    }),
    getLyrics: builder.query({
      query: ({ title, artist }) => ({
        url: "/lrclib/search",
        params: { track_name: cleanTitle(title), artist_name: artist },
      }),
      transformResponse: (results, meta, arg) => toLyrics(results, arg),
    }),
  }),
});

export const {
  useGetTopChartsQuery,
  useGetTopArtistsQuery,
  useGetSongsByGenreQuery,
  useGetCountryChartsQuery,
  useGetSongsByCountryQuery,
  useGetSongsBySearchQuery,
  useGetArtistDetailsQuery,
  useGetSongDetailsQuery,
  useLazyGetSongDetailsQuery,
  useGetSongRelatedQuery,
  useGetLyricsQuery,
} = shazamCoreApi;
