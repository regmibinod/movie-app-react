import { Link } from 'react-router-dom'

import {
  Bookmark,
  Film,
  Compass,
  ArrowRight,
  Clock,
  CheckCircle2,
} from 'lucide-react'

import MovieGrid from '../components/movie/MovieGrid'
import { useMovies } from '../context/MovieContext'

function Watchlist() {
  const {
    watchlist,
    isFavourite,
    isInWatchlist,
    toggleFavourite,
    toggleWatchlist,
  } = useMovies()

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-16 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
            <Bookmark size={19} />
            Your Movie Library
          </div>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-extrabold md:text-6xl">
                My <span className="text-red-500">Watchlist.</span>
              </h1>

              <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                Keep track of the movies you want to watch.
                Your next cinematic adventure starts here.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-4">
              <Bookmark size={22} className="text-red-500" />

              <div>
                <p className="text-xl font-bold">
                  {watchlist.length}
                </p>
                <p className="text-xs text-zinc-500">
                  Movies to Watch
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Watchlist Movies */}
        {watchlist.length > 0 ? (
          <MovieGrid
            movies={watchlist}
            isFavourite={isFavourite}
            isInWatchlist={isInWatchlist}
            onToggleFavourite={toggleFavourite}
            onToggleWatchlist={toggleWatchlist}
          />
        ) : (
          <div className="flex min-h-[430px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 px-6 text-center">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-500/10">
                <Bookmark size={42} className="text-red-500" />
              </div>

              <Clock
                size={22}
                className="absolute -right-3 -top-2 text-yellow-500"
              />
            </div>

            <h2 className="mt-8 text-2xl font-bold">
              Your watchlist is empty.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-zinc-500">
              Found a movie that looks interesting?
              Add it to your watchlist and keep track
              of everything you want to watch.
            </p>

            <Link
              to="/discover"
              className="mt-8 flex items-center gap-3 rounded-lg bg-red-600 px-7 py-4 font-semibold transition hover:bg-red-700"
            >
              <Compass size={19} />
              Explore Movies
              <ArrowRight size={18} />
            </Link>
          </div>
        )}

        {/* Watchlist Information */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
            <Bookmark size={27} className="text-red-500" />

            <h3 className="mt-5 font-bold">
              Save for Later
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Never forget a movie you want to watch.
              Keep everything organised in one place.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
            <CheckCircle2 size={27} className="text-red-500" />

            <h3 className="mt-5 font-bold">
              Track Your Progress
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Keep track of your personal movie journey
              and manage the movies you plan to watch.
            </p>
          </div>
        </div>

      </div>
    </main>
  )
}

export default Watchlist