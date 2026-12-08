import { Link } from 'react-router-dom'

import {
  Heart,
  Film,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

import MovieGrid from '../components/movie/MovieGrid'
import { useMovies } from '../context/MovieContext'

function Favourites() {
  const {
    favourites,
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
            <Heart size={19} />
            Your Collection
          </div>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-extrabold md:text-6xl">
                My <span className="text-red-500">Favourites.</span>
              </h1>

              <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                All the movies you love, collected in one place.
                Build your personal cinematic collection.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-4">
              <Heart size={22} className="fill-red-500 text-red-500" />

              <div>
                <p className="text-xl font-bold">
                  {favourites.length}
                </p>
                <p className="text-xs text-zinc-500">
                  Favourite Movies
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Favourite Movies */}
        {favourites.length > 0 ? (
          <MovieGrid
            movies={favourites}
            isFavourite={isFavourite}
            isInWatchlist={isInWatchlist}
            onToggleFavourite={toggleFavourite}
            onToggleWatchlist={toggleWatchlist}
          />
        ) : (
          <div className="flex min-h-[430px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 px-6 text-center">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-500/10">
                <Heart size={42} className="text-red-500" />
              </div>

              <Sparkles
                size={22}
                className="absolute -right-3 -top-2 text-yellow-500"
              />
            </div>

            <h2 className="mt-8 text-2xl font-bold">
              Your collection is waiting.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-zinc-500">
              You haven't added any favourite movies yet.
              Explore our movie collection and save the films
              you love.
            </p>

            <Link
              to="/discover"
              className="mt-8 flex items-center gap-3 rounded-lg bg-red-600 px-7 py-4 font-semibold transition hover:bg-red-700"
            >
              <Compass size={19} />
              Discover Movies
              <ArrowRight size={18} />
            </Link>
          </div>
        )}

        {/* Information Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
            <Film size={27} className="text-red-500" />

            <h3 className="mt-5 font-bold">
              Your Personal Collection
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Keep your favourite cinematic experiences
              organised and accessible.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
            <Heart size={27} className="text-red-500" />

            <h3 className="mt-5 font-bold">
              Never Lose Your Favourites
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Your collection will be saved locally in
              your browser using localStorage.
            </p>
          </div>
        </div>

      </div>
    </main>
  )
}

export default Favourites