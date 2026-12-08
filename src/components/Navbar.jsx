import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  Clapperboard,
  Menu,
  X,
  Heart,
  Bookmark,
  Home,
  Compass,
  Info,
} from 'lucide-react'

const navigation = [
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
  {
    name: 'About',
    path: '/about',
    icon: Info,
  },
]

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-red-500/10 text-red-400'
        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-950/30">
            <Clapperboard size={24} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-white">
            Cine<span className="text-red-500">Scope</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={linkClass}
            >
              <item.icon size={17} />
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((current) => !current)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="rounded-lg border border-zinc-800 p-2 text-white transition hover:bg-zinc-800 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-800 bg-[#09090b] px-6 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={linkClass}
              >
                <item.icon size={18} />
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}

    </header>
  )
}

export default Navbar