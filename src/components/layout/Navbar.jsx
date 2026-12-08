import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

import {
  Clapperboard,
  Menu,
  X,
  Search,
  Heart,
  Bookmark,
  Home,
  Compass,
} from 'lucide-react'

const navigationLinks = [
  {
    name: 'Home',
    path: '/',
    icon: Home,
  },
  {
    name: 'Discover',
    path: '/discover',
    icon: Compass,
  },
  {
    name: 'Favourites',
    path: '/favourites',
    icon: Heart,
  },
  {
    name: 'Watchlist',
    path: '/watchlist',
    icon: Bookmark,
  },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinkStyles = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'bg-red-500/10 text-red-500'
        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#09090b]/90 backdrop-blur-xl">

      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600">
            <Clapperboard size={23} className="text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Cine<span className="text-red-500">Scope</span>
          </span>
        </Link>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-2 lg:flex">

          {navigationLinks.map((link) => {
            const Icon = link.icon

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={navLinkStyles}
              >
                <Icon size={17} />
                {link.name}
              </NavLink>
            )
          })}

        </div>

        {/* Right Actions */}

        <div className="hidden items-center gap-3 lg:flex">

          <Link
            to="/discover"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white"
            aria-label="Search movies"
          >
            <Search size={20} />
          </Link>

          <Link
            to="/discover"
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Explore Movies
          </Link>

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 lg:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Navigation */}

      {isMenuOpen && (
        <div className="border-t border-white/5 bg-[#09090b] px-5 py-5 lg:hidden">

          <div className="flex flex-col gap-2">

            {navigationLinks.map((link) => {
              const Icon = link.icon

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setIsMenuOpen(false)}
                  className={navLinkStyles}
                >
                  <Icon size={19} />
                  {link.name}
                </NavLink>
              )
            })}

            <Link
              to="/discover"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              <Search size={18} />
              Explore Movies
            </Link>

          </div>

        </div>
      )}

    </header>
  )
}

export default Navbar