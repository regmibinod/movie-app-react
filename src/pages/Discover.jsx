import { useState } from 'react'

import {
  Search,
  SlidersHorizontal,
  Film,
  X,
  ArrowUpDown,
} from 'lucide-react'

const genres = [
  'All Genres',
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Fantasy',
  'Horror',
  'Romance',
  'Science Fiction',
  'Thriller',
]

function Discover() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All Genres')
  const [selectedYear, setSelectedYear] = useState('All Years')
  const [sortBy, setSortBy] = useState('Popularity')

  const currentYear = new Date().getFullYear()

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedGenre('All Genres')
    setSelectedYear('All Years')
    setSortBy('Popularity')
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-12 text-white md:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}

        <div className="mb-12">

          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
            <Film size={19} />
            Movie Collection
          </div>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Discover <span className="text-red-500">Movies.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
            Explore thousands of movies, discover hidden gems
            and find your next cinematic experience.
          </p>

        </div>

        {/* Search */}

        <div className="mb-8">

          <div className="relative">

            <Search
              size={21}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search movies by title..."
              className="h-16 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-14 pr-5 text-white outline-none transition placeholder:text-zinc-600 focus:border-red-500"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                aria-label="Clear search"
              >
                <X size={20} />
              </button>
            )}

          </div>

        </div>

        {/* Filters */}

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-7">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={19} className="text-red-500" />

              <h2 className="font-semibold">
                Filters
              </h2>
            </div>

            <button
              onClick={resetFilters}
              className="text-sm text-zinc-400 transition hover:text-red-500"
            >
              Reset filters
            </button>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {/* Genre */}

            <div>
              <label className="mb-3 block text-sm text-zinc-400">
                Genre
              </label>

              <select
                value={selectedGenre}
                onChange={(event) => setSelectedGenre(event.target.value)}
                className="h-12 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-4 text-sm text-white outline-none focus:border-red-500"
              >
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            {/* Release Year */}

            <div>
              <label className="mb-3 block text-sm text-zinc-400">
                Release Year
              </label>

              <select
                value={selectedYear}
                onChange={(event) => setSelectedYear(event.target.value)}
                className="h-12 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-4 text-sm text-white outline-none focus:border-red-500"
              >
                <option>All Years</option>

                {Array.from(
                  { length: 30 },
                  (_, index) => currentYear - index,
                ).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}

            <div>
              <label className="mb-3 block text-sm text-zinc-400">
                Sort By
              </label>

              <div className="relative">

                <ArrowUpDown
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="h-12 w-full appearance-none rounded-lg border border-zinc-800 bg-[#09090b] pl-11 pr-4 text-sm text-white outline-none focus:border-red-500"
                >
                  <option value="Popularity">Popularity</option>
                  <option value="Rating">Rating</option>
                  <option value="Release Date">Release Date</option>
                  <option value="Title">Title</option>
                </select>

              </div>
            </div>

          </div>

        </div>

        {/* Results */}

        <div className="mt-12">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold">
                Explore Collection
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Your movie discovery starts here.
              </p>
            </div>

          </div>

          {/* Empty State - Temporary */}

          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 px-5 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
              <Film size={30} className="text-red-500" />
            </div>

            <h3 className="mt-6 text-xl font-bold">
              Ready to discover movies?
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">
              We're preparing your movie collection.
              TMDB integration will bring thousands of movies
              to this page.
            </p>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Discover