import { Link } from 'react-router-dom'

import {
  Clapperboard,
  Code2,
  ExternalLink,
  Heart,
  Film,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b]">

      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Branding */}

          <div>
            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600">
                <Clapperboard size={24} />
              </div>

              <span className="text-2xl font-extrabold">
                Cine<span className="text-red-500">Scope</span>
              </span>

            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-400">
              Discover your next favourite movie.
              Explore cinematic masterpieces and
              experience the world of entertainment
              with CineScope.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-zinc-400">

              <Link to="/" className="transition hover:text-red-500">
                Home
              </Link>

              <Link to="/discover" className="transition hover:text-red-500">
                Discover Movies
              </Link>

              <Link to="/favourites" className="transition hover:text-red-500">
                Favourites
              </Link>

              <Link to="/watchlist" className="transition hover:text-red-500">
                My Watchlist
              </Link>

            </div>
          </div>

          {/* Social Links */}

          <div>
            <h3 className="mb-5 font-semibold text-white">
              Connect With Me
            </h3>

            <p className="mb-5 text-sm leading-6 text-zinc-400">
              Built with passion using React,
              Tailwind CSS and modern web technologies.
            </p>

            <div className="flex gap-4">

              <a
                href="https://github.com/regmibinod"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition hover:border-red-500 hover:text-white"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/binod-binod-484394170/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition hover:border-red-500 hover:text-white"
              >
                <ExternalLink size={19} />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Section */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-7 text-center sm:flex-row">

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} CineScope. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-zinc-500">
            Made with
            <Heart size={13} className="fill-red-500 text-red-500" />
            using React
          </p>

        </div>

        {/* TMDB Attribution */}

        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-zinc-600">
          <Film size={14} />
          Movie data and images powered by TMDB.
        </div>

      </div>

    </footer>
  )
}

export default Footer