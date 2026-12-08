import { Link } from 'react-router-dom'
import {
  Clapperboard,
  Code2,
  ExternalLink,
  Heart,
  Film,
  Globe,
} from 'lucide-react'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Discover Movies', path: '/discover' },
  { name: 'Favourites', path: '/favourites' },
  { name: 'My Watchlist', path: '/watchlist' },
  { name: 'About CineScope', path: '/about' },
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] text-gray-400">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <Clapperboard size={28} className="text-red-500" />

              <span className="text-2xl font-extrabold tracking-tight text-white">
                Cine<span className="text-red-500">Scope</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7">
              Discover movies, explore stories and find your next favourite.
              CineScope makes movie discovery simple and enjoyable.
            </p>

            <p className="mt-5 flex items-center gap-2 text-sm">
              Made with
              <Heart size={15} className="fill-red-500 text-red-500" />
              for movie lovers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm transition hover:text-red-500"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Connect With Me
            </h3>

            <p className="mb-5 text-sm leading-7">
              I'm Binod Regmi, the developer behind CineScope.
              Feel free to explore my other projects and connect with me.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/regmibinod"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 transition hover:border-red-500 hover:bg-red-500/10 hover:text-white"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/binod-binod-484394170/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 transition hover:border-red-500 hover:bg-red-500/10 hover:text-white"
              >
                <Globe size={19} />
              </a>

              <a
                href="https://regmibinod.github.io/portfolio/"
                target="_blank"
                rel="noreferrer"
                aria-label="My Portfolio"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 transition hover:border-red-500 hover:bg-red-500/10 hover:text-white"
              >
                <ExternalLink size={19} />
              </a>
            </div>

            <a
              href="https://regmibinod.github.io/portfolio/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-500 transition hover:text-red-400"
            >
              Visit My Portfolio
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 text-center text-sm sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} CineScope. All rights reserved.
          </p>

          <p className="flex items-center justify-center gap-1">
            Designed & Developed by
            <a
              href="https://regmibinod.github.io/portfolio/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white transition hover:text-red-500"
            >
              Binod Regmi
            </a>
          </p>

          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 transition hover:text-white"
          >
            <Film size={16} />
            Powered by TMDB
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer