import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import toast from 'react-hot-toast'

const MovieContext = createContext(null)

const FAVOURITES_KEY = 'cinescope_favourites'
const WATCHLIST_KEY = 'cinescope_watchlist'

function getStoredMovies(key) {
  try {
    const stored = localStorage.getItem(key)
    const movies = stored ? JSON.parse(stored) : []

    return Array.isArray(movies) ? movies : []
  } catch (error) {
    console.error(`Error reading ${key}:`, error)
    return []
  }
}

export function MovieProvider({ children }) {
  const [favourites, setFavourites] = useState(() =>
    getStoredMovies(FAVOURITES_KEY),
  )

  const [watchlist, setWatchlist] = useState(() =>
    getStoredMovies(WATCHLIST_KEY),
  )

  useEffect(() => {


    localStorage.setItem(
      FAVOURITES_KEY,
      JSON.stringify(favourites),
    )
  }, [favourites])

  useEffect(() => {


    localStorage.setItem(
      WATCHLIST_KEY,
      JSON.stringify(watchlist),
    )
  }, [watchlist])

  const toggleFavourite = (movie) => {
    console.log('toggleFavourite called with:', movie)

    if (!movie?.id) {
      console.error('Invalid movie:', movie)
      toast.error('Unable to save this movie')
      return
    }

    setFavourites((current) => {
      const alreadyExists = current.some(
        (item) => Number(item.id) === Number(movie.id),
      )

      const updated = alreadyExists
        ? current.filter(
            (item) => Number(item.id) !== Number(movie.id),
          )
        : [...current, movie]

      console.log('Updated favourites:', updated)

      return updated
    })

    toast.success('Favourite button clicked')
  }

  const toggleWatchlist = (movie) => {
    console.log('toggleWatchlist called with:', movie)

    if (!movie?.id) {
      console.error('Invalid movie:', movie)
      toast.error('Unable to save this movie')
      return
    }

    setWatchlist((current) => {
      const alreadyExists = current.some(
        (item) => Number(item.id) === Number(movie.id),
      )

      const updated = alreadyExists
        ? current.filter(
            (item) => Number(item.id) !== Number(movie.id),
          )
        : [...current, movie]

      console.log('Updated watchlist:', updated)

      return updated
    })

    toast.success('Watchlist button clicked')
  }

  const isFavourite = (movieId) =>
    favourites.some(
      (movie) => Number(movie.id) === Number(movieId),
    )

  const isInWatchlist = (movieId) =>
    watchlist.some(
      (movie) => Number(movie.id) === Number(movieId),
    )

  const value = {
    favourites,
    watchlist,
    toggleFavourite,
    toggleWatchlist,
    isFavourite,
    isInWatchlist,
  }

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  )
}

export function useMovies() {
  const context = useContext(MovieContext)

  if (!context) {
    throw new Error(
      'useMovies must be used inside MovieProvider',
    )
  }

  return context
}