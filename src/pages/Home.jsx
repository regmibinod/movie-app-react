import {
  Clapperboard,
  Film,
  Search,
  Heart,
  Star,
  Play,
  TrendingUp,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="bg-[#09090b] text-white">

      {/* Hero Section */}

      <section className="relative flex min-h-[75vh] items-center overflow-hidden px-6 py-20 md:px-16">

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="absolute right-0 top-0 h-full w-2/3 bg-gradient-to-l from-red-950/30 to-transparent" />

        <div className="relative z-10 max-w-3xl">

          <div className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
            <Clapperboard size={20} />
            CineScope Original
          </div>

          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl md:text-8xl">
            Discover.
            <br />
            <span className="text-red-500">Explore.</span>
            <br />
            Experience.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 md:text-lg">
            Explore the world of cinema. Discover trending movies,
            find hidden masterpieces and create your personal
            movie collection.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              to="/discover"
              className="flex items-center gap-3 rounded-lg bg-red-600 px-7 py-4 font-semibold transition hover:bg-red-700"
            >
              <Play size={20} fill="currentColor" />
              Explore Movies
            </Link>

            <Link
              to="/favourites"
              className="flex items-center gap-3 rounded-lg border border-zinc-700 px-7 py-4 font-semibold transition hover:bg-white/5"
            >
              <Heart size={20} />
              My Favourites
            </Link>

          </div>

          <div className="mt-14 flex flex-wrap gap-8 text-sm text-zinc-400">

            <div className="flex items-center gap-2">
              <Film size={19} className="text-red-500" />
              Movie Discovery
            </div>

            <div className="flex items-center gap-2">
              <Star size={19} className="text-yellow-500" />
              Top Rated Films
            </div>

            <div className="flex items-center gap-2">
              <TrendingUp size={19} className="text-red-500" />
              Trending Movies
            </div>

          </div>

        </div>
      </section>

      {/* Discovery Section */}

      <section className="border-t border-zinc-800 px-6 py-20 md:px-16">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
              Your cinematic journey
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Everything Movies.
              <span className="text-zinc-500"> One Place.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: 'Discover Movies',
                description: 'Explore thousands of movies across different genres.',
                icon: Search,
                link: '/discover',
              },
              {
                title: 'Trending Movies',
                description: 'Stay updated with popular movies.',
                icon: TrendingUp,
                link: '/discover',
              },
              {
                title: 'My Favourites',
                description: 'Keep your favourite movies in one place.',
                icon: Heart,
                link: '/favourites',
              },
              {
                title: 'Watchlist',
                description: 'Save movies you want to watch later.',
                icon: Film,
                link: '/watchlist',
              },
            ].map((feature) => {
              const Icon = feature.icon

              return (
                <Link
                  to={feature.link}
                  key={feature.title}
                  className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-red-500/50"
                >
                  <Icon
                    size={30}
                    className="text-red-500 transition group-hover:scale-110"
                  />

                  <h3 className="mt-6 font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {feature.description}
                  </p>
                </Link>
              )
            })}

          </div>

        </div>
      </section>

    </main>
  )
}

export default Home