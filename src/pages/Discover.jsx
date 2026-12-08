import { useEffect, useState } from 'react'
import { Search, SlidersHorizontal, X, Film } from 'lucide-react'

import MovieGrid from '../components/movie/MovieGrid'
import useFetch from '../hooks/useFetch'
import { useMovies } from '../context/MovieContext'

import {
  discoverMovies,
  getMovieGenres,
  searchMovies,
} from '../services/movieService'

function Discover() {
  const {
    isFavourite,
    isInWatchlist,
    toggleFavourite,
    toggleWatchlist,
  } = useMovies()

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [year, setYear] = useState('')
  const [sortBy, setSortBy] = useState('popularity.desc')
  const [page, setPage] = useState(1)

  const {
    data: genres,
    loading: genresLoading,
  } = useFetch(getMovieGenres, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim())
      setPage(1)
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  const fetchMovies = () => {
    if (debouncedSearch) {
      return searchMovies(debouncedSearch, page)
    }

    return discoverMovies({
      page,
      genre,
      year,
      sortBy,
    })
  }

  const {
    data: movieData,
    loading,
    error,
  } = useFetch(
    fetchMovies,
    [debouncedSearch, genre, year, sortBy, page],
  )

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setGenre('')
    setYear('')
    setSortBy('popularity.desc')
    setPage(1)
  }

  const handleFilterChange = (setter, value) => {
    setter(value)
    setPage(1)
  }

  const movies = movieData?.results || []
  const totalPages = Math.min(movieData?.total_pages || 1, 500)

  const hasActiveFilters =
    search || genre || year || sortBy !== 'popularity.desc'

  return (
    <div className="min-h-screen bg-[#09090b] px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
            <Film size={18} />
            Movie Collection
          </div>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Discover Movies
          </h1>

          <p className="mt-3 max-w-2xl text-zinc-400">
            Search thousands of movies and discover your next
            favourite film.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            size={21}
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search movies by title..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-4 pl-12 pr-12 text-white outline-none transition placeholder:text-zinc-500 focus:border-purple-500"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="text-purple-400" size={20} />
              <h2 className="font-semibold">Filters & Sorting</h2>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-sm text-purple-400 transition hover:text-purple-300"
              >
                <X size={16} />
                Clear filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Genre */}
            <div>
              <label
                htmlFor="genre"
                className="mb-2 block text-sm text-zinc-400"
              >
                Genre
              </label>

              <select
                id="genre"
                value={genre}
                disabled={genresLoading || Boolean(debouncedSearch)}
                onChange={(event) =>
                  handleFilterChange(setGenre, event.target.value)
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white outline-none focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">All Genres</option>

                {genres?.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Release year */}
            <div>
              <label
                htmlFor="year"
                className="mb-2 block text-sm text-zinc-400"
              >
                Release Year
              </label>

              <select
                id="year"
                value={year}
                disabled={Boolean(debouncedSearch)}
                onChange={(event) =>
                  handleFilterChange(setYear, event.target.value)
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white outline-none focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">All Years</option>

                {Array.from(
                  { length: 2026 - 1900 + 1 },
                  (_, index) => 2026 - index,
                ).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div>
              <label
                htmlFor="sort"
                className="mb-2 block text-sm text-zinc-400"
              >
                Sort By
              </label>

              <select
                id="sort"
                value={sortBy}
                disabled={Boolean(debouncedSearch)}
                onChange={(event) =>
                  handleFilterChange(setSortBy, event.target.value)
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white outline-none focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="popularity.desc">Most Popular</option>
                <option value="vote_average.desc">Highest Rated</option>
                <option value="primary_release_date.desc">
                  Newest First
                </option>
                <option value="primary_release_date.asc">
                  Oldest First
                </option>
                <option value="revenue.desc">Highest Revenue</option>
              </select>
            </div>
          </div>

          {debouncedSearch && (
            <p className="mt-4 text-sm text-zinc-500">
              Genre, year and sorting filters are disabled during title search.
            </p>
          )}
        </div>

        {/* Results information */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">
              {debouncedSearch
                ? `Search Results: "${debouncedSearch}"`
                : 'Explore Movies'}
            </h2>

            {!loading && movieData && (
              <p className="mt-1 text-sm text-zinc-500">
                {movieData.total_results.toLocaleString()} movies found
              </p>
            )}
          </div>

          <p className="text-sm text-zinc-500">
            Page {page} of {totalPages}
          </p>
        </div>

        {/* Movie results */}
        <MovieGrid
          movies={movies}
          loading={loading}
          error={error}
          emptyTitle="No movies found"
          emptyMessage="Try changing your search or filters."
          skeletonCount={12}
          isFavourite={isFavourite}
          isInWatchlist={isInWatchlist}
          onToggleFavourite={toggleFavourite}
          onToggleWatchlist={toggleWatchlist}
        />

        {/* Pagination */}
        {!loading && !error && movieData && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => {
                setPage((current) => current - 1)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="rounded-lg border border-zinc-700 px-5 py-2.5 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm text-zinc-400">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((current) => current + 1)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="rounded-lg bg-purple-600 px-5 py-2.5 font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Discover