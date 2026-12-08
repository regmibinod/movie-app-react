import { Link, useParams } from 'react-router-dom'

import {
  Star,
  Clock,
  CalendarDays,
  Play,
  Heart,
  Bookmark,
  ArrowLeft,
  Film,
  Globe,
} from 'lucide-react'

function MovieDetails() {
  const { id } = useParams()

  return (
    <main className="min-h-screen bg-[#09090b] text-white">

      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <Link
          to="/discover"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Discover
        </Link>
      </div>

      <section className="relative mt-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 via-black to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[300px_1fr] md:px-8 lg:py-24">

          <div className="mx-auto w-full max-w-[300px]">
            <div className="flex aspect-[2/3] flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
              <Film size={55} className="text-red-500" />

              <p className="mt-5 text-sm font-semibold text-zinc-500">
                Movie Poster
              </p>

              <p className="mt-2 text-xs text-zinc-600">
                TMDB image coming soon
              </p>
            </div>
          </div>

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-red-500">
              <Film size={15} />
              Movie Details
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Discover Your Next Favourite Movie
            </h1>

            <p className="mt-5 text-lg italic text-zinc-500">
              Every movie has a story worth discovering.
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <Star size={19} className="fill-yellow-500 text-yellow-500" />
                TMDB Rating
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={19} />
                Release Date
              </div>

              <div className="flex items-center gap-2">
                <Clock size={19} />
                Runtime
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Action', 'Adventure', 'Drama'].map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300"
                >
                  {genre}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                disabled
                className="flex cursor-not-allowed items-center gap-3 rounded-lg bg-red-600 px-6 py-4 font-semibold opacity-70"
              >
                <Play size={20} fill="currentColor" />
                Watch Trailer
              </button>

              <button
                disabled
                className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-zinc-700 px-6 py-4 font-semibold text-zinc-400"
              >
                <Heart size={19} />
                Add Favourite
              </button>

              <button
                disabled
                className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-zinc-700 px-6 py-4 font-semibold text-zinc-400"
              >
                <Bookmark size={19} />
                Watchlist
              </button>
            </div>

            <p className="mt-5 text-xs text-zinc-600">
              Movie ID: {id} · Dynamic movie information will be connected later.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold">
            Movie Overview
          </h2>

          <p className="mt-5 leading-8 text-zinc-400">
            Discover detailed movie information, explore the story,
            learn about the cast and crew, and find similar movies.
            Your complete cinematic experience will be available here.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Production',
              description: 'Production company information.',
              icon: Film,
            },
            {
              title: 'Original Language',
              description: 'Movie language information.',
              icon: Globe,
            },
            {
              title: 'Release Information',
              description: 'Original release information.',
              icon: CalendarDays,
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6"
              >
                <Icon size={25} className="text-red-500" />

                <h3 className="mt-5 font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-zinc-500">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default MovieDetails