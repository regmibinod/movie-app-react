import { Link } from 'react-router-dom'
import {
  Clapperboard,
  Film,
  Search,
  TrendingUp,
  Sparkles,
  Star,
} from 'lucide-react'

import MovieSection from '../components/movie/MovieSection'
import MovieGrid from '../components/movie/MovieGrid'

import useFetch from '../hooks/useFetch'
import { useMovies } from '../context/MovieContext'

import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from '../services/movieService'

function Home() {
  const {
    isFavourite,
    isInWatchlist,
    toggleFavourite,
    toggleWatchlist,
  } = useMovies()

  const movieActions = {
    isFavourite,
    isInWatchlist,
    onToggleFavourite: toggleFavourite,
    onToggleWatchlist: toggleWatchlist,
  }

  const trending = useFetch(getTrendingMovies, [])
  const popular = useFetch(getPopularMovies, [])
  const topRated = useFetch(getTopRatedMovies, [])
  const upcoming = useFetch(getUpcomingMovies, [])

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-purple-950 via-zinc-950 to-zinc-950 px-6 py-24 sm:py-32">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
            <Sparkles size={18} />
            Your Movie Universe
          </div>

          <h1 className="max-w-4xl text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            Discover Movies.
            <span className="block text-purple-500">
              Experience Stories.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Explore trending movies, discover hidden gems, and find
            your next favourite film with CineScope.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold transition hover:bg-purple-500"
            >
              <Search size={19} />
              Explore Movies
            </Link>

            <a
              href="#trending"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:bg-zinc-800"
            >
              <TrendingUp size={19} />
              Trending Now
            </a>
          </div>

          <div className="mt-16 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <Film className="mb-2 text-purple-400" size={25} />
              <p className="font-semibold">Discover</p>
              <p className="text-sm text-zinc-500">Thousands of movies</p>
            </div>

            <div>
              <Star className="mb-2 text-yellow-400" size={25} />
              <p className="font-semibold">Explore Ratings</p>
              <p className="text-sm text-zinc-500">Find top-rated films</p>
            </div>

            <div>
              <Clapperboard className="mb-2 text-purple-400" size={25} />
              <p className="font-semibold">Your Collection</p>
              <p className="text-sm text-zinc-500">Save your favourites</p>
            </div>
          </div>
        </div>
      </section>

      {/* Movie Sections */}
      <div className="mx-auto max-w-7xl space-y-14 px-6 py-16">
        {/* Trending */}
        <section id="trending">
          <MovieSection
            title="Trending This Week"
            description="Movies everyone is talking about."
            movies={trending.data || []}
            {...movieActions}
          />

          {trending.loading && (
            <MovieGrid loading skeletonCount={6} />
          )}

          {trending.error && (
            <p className="text-red-400">{trending.error}</p>
          )}
        </section>

        {/* Popular */}
        <section>
          <MovieSection
            title="Popular Movies"
            description="The most popular movies right now."
            movies={popular.data?.results || []}
            {...movieActions}
          />

          {popular.loading && (
            <MovieGrid loading skeletonCount={6} />
          )}

          {popular.error && (
            <p className="text-red-400">{popular.error}</p>
          )}
        </section>

        {/* Top Rated */}
        <section>
          <MovieSection
            title="Top Rated Movies"
            description="Highly rated movies worth watching."
            movies={topRated.data?.results || []}
            {...movieActions}
          />

          {topRated.loading && (
            <MovieGrid loading skeletonCount={6} />
          )}

          {topRated.error && (
            <p className="text-red-400">{topRated.error}</p>
          )}
        </section>

        {/* Upcoming */}
        <section>
          <MovieSection
            title="Coming Soon"
            description="Discover movies arriving soon."
            movies={upcoming.data?.results || []}
            {...movieActions}
          />

          {upcoming.loading && (
            <MovieGrid loading skeletonCount={6} />
          )}

          {upcoming.error && (
            <p className="text-red-400">{upcoming.error}</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default Home