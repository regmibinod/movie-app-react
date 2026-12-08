import { Link } from 'react-router-dom'

import {
  Clapperboard,
  ArrowLeft,
  Search,
  Film,
} from 'lucide-react'

function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#09090b] px-5 py-16 text-white">

      <div className="max-w-xl text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10">
          <Clapperboard size={38} className="text-red-500" />
        </div>

        <h1 className="mt-8 text-8xl font-extrabold tracking-tight text-red-500">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold md:text-3xl">
          Lost in the Movie Universe?
        </h2>

        <p className="mx-auto mt-4 max-w-md leading-7 text-zinc-400">
          Looks like this page doesn't exist.
          The movie you're looking for might have
          disappeared from our collection.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
          >
            <ArrowLeft size={18} />
            Back Home
          </Link>

          <Link
            to="/discover"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:bg-white/5"
          >
            <Search size={18} />
            Discover Movies
          </Link>

        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-zinc-600">
          <Film size={15} />
          CineScope – Discover Your Next Favourite Movie
        </div>

      </div>

    </main>
  )
}

export default NotFound