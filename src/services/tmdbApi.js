import axios from 'axios'

const TMDB_BASE_URL = 'https://api.themoviedb.org/3'

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
  },
})

export default tmdbApi

console.log(
  'TMDB token loaded:',
  Boolean(import.meta.env.VITE_TMDB_ACCESS_TOKEN),
)