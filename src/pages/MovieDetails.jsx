
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Film,
  Globe,
  Heart,
  Play,
  Bookmark,
  Users,
} from 'lucide-react'

import useFetch from '../hooks/useFetch'
import MovieCarousel from '../components/movie/MovieCarousel'
import MovieRating from '../components/movie/MovieRating'

import { useMovies } from '../context/MovieContext'

import {
  getMovieDetails,
  getMovieTrailer,
} from '../services/movieService'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/'

function MovieDetails() {
  const { id } = useParams()

  const [showTrailer, setShowTrailer] = useState(false)

  // Scroll to the top whenever a movie details page opens
  // or the selected movie changes.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })

    setShowTrailer(false)
  }, [id])

  const {
    favourites,
    watchlist,
    toggleFavourite,
    toggleWatchlist,
    isFavourite,
    isInWatchlist,
  } = useMovies()

  const {
    data: movie,
    loading,
    error,
  } = useFetch(() => getMovieDetails(id), [id])

  const { data: trailer } = useFetch(
    () => getMovieTrailer(id),
    [id],
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="text-center">
          <Film
            size={45}
            className="mx-auto mb-4 animate-pulse text-purple-500"
          />
          Loading movie details...
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-white">
        <Film size={55} className="mb-5 text-zinc-600" />

        <h1 className="text-3xl font-bold">
          Movie not found
        </h1>

        <p className="mt-3 text-zinc-400">
          We couldn't load this movie.
        </p>

        <Link
          to="/discover"
          className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-semibold"
        >
          Discover Movies
        </Link>
      </div>
    )
  }

  const favourite = isFavourite(movie.id)
  const watchlisted = isInWatchlist(movie.id)

  const handleFavourite = () => {
    toggleFavourite(movie)
  }

  const handleWatchlist = () => {
    toggleWatchlist(movie)
  }

  const backdrop = movie.backdrop_path
    ? `${IMAGE_BASE_URL}original${movie.backdrop_path}`
    : null

  const poster = movie.poster_path
    ? `${IMAGE_BASE_URL}w500${movie.poster_path}`
    : null

  const releaseYear = movie.release_date
    ? new Date(`${movie.release_date}T00:00:00`).getFullYear()
    : 'Unknown'

  const cast = movie.credits?.cast?.slice(0, 12) || []

  const directors = movie.credits?.crew?.filter(
    (person) => person.job === 'Director',
  ) || []

  const similarMovies = movie.similar?.results || []

  const recommendedMovies =
    movie.recommendations?.results || []

  return (
    <div className="min-h-screen bg-[#09090b] text-white">

      {/* Hero */}
      <section className="relative min-h-[650px] overflow-hidden">

        {backdrop && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backdrop})`,
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/40" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-zinc-950/40" />

        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-16">

          <div className="grid w-full items-center gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr]">

            {/* Poster */}
            <div className="mx-auto w-full max-w-[280px]">
              {poster ? (
                <img
                  src={poster}
                  alt={movie.title}
                  className="w-full rounded-2xl shadow-2xl"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center rounded-2xl bg-zinc-800">
                  <Film size={55} />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="max-w-3xl">

              <Link
                to="/discover"
                className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
              >
                <ArrowLeft size={17} />
                Back to Discover
              </Link>

              <div className="mb-4 flex flex-wrap gap-2">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs text-purple-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl font-extrabold sm:text-6xl">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-3 italic text-zinc-400">
                  "{movie.tagline}"
                </p>
              )}

              {/* Metadata */}
              <div className="mt-6 flex flex-wrap gap-5 text-sm text-zinc-300">

                <span className="flex items-center gap-2">
                  <CalendarDays size={17} />
                  {releaseYear}
                </span>

                {movie.runtime > 0 && (
                  <span className="flex items-center gap-2">
                    <Clock size={17} />
                    {Math.floor(movie.runtime / 60)}h{' '}
                    {movie.runtime % 60}m
                  </span>
                )}

                <span className="flex items-center gap-2 uppercase">
                  <Globe size={17} />
                  {movie.original_language}
                </span>

              </div>

              {/* Rating */}
              <div className="mt-7">
                <MovieRating
                  rating={movie.vote_average || 0}
                  size={22}
                />

                <p className="mt-1 text-xs text-zinc-500">
                  {movie.vote_count?.toLocaleString()} votes
                </p>
              </div>

              {/* Overview */}
              <div className="mt-8">
                <h2 className="mb-3 text-xl font-bold">
                  Overview
                </h2>

                <p className="leading-8 text-zinc-300">
                  {movie.overview || 'No overview available.'}
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">

                {trailer && (
                  <button
                    type="button"
                    onClick={() => setShowTrailer(true)}
                    className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-500"
                  >
                    <Play size={19} />
                    Watch Trailer
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleFavourite}
                  aria-pressed={favourite}
                  className={`flex items-center gap-2 rounded-lg border px-5 py-3 transition ${
                    favourite
                      ? 'border-pink-500 bg-pink-500/10 text-pink-400'
                      : 'border-zinc-600 hover:bg-zinc-800'
                  }`}
                >
                  <Heart
                    size={19}
                    className={favourite ? 'fill-current' : ''}
                  />

                  {favourite ? 'Favourited' : 'Favourite'}
                </button>

                <button
                  type="button"
                  onClick={handleWatchlist}
                  aria-pressed={watchlisted}
                  className={`flex items-center gap-2 rounded-lg border px-5 py-3 transition ${
                    watchlisted
                      ? 'border-purple-500 bg-purple-500/10 text-purple-400'
                      : 'border-zinc-600 hover:bg-zinc-800'
                  }`}
                >
                  <Bookmark
                    size={19}
                    className={watchlisted ? 'fill-current' : ''}
                  />

                  {watchlisted ? 'In Watchlist' : 'Watchlist'}
                </button>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Cast */}
      <div className="mx-auto max-w-7xl space-y-16 px-6 py-12">

        {cast.length > 0 && (
          <section>
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
              <Users className="text-purple-400" />
              Top Cast
            </h2>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {cast.map((person) => (
                <div
                  key={person.id}
                  className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
                >
                  {person.profile_path ? (
                    <img
                      src={`${IMAGE_BASE_URL}w185${person.profile_path}`}
                      alt={person.name}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] items-center justify-center bg-zinc-800">
                      <Users size={35} />
                    </div>
                  )}

                  <div className="p-3">
                    <h3 className="truncate font-semibold">
                      {person.name}
                    </h3>

                    <p className="mt-1 truncate text-xs text-zinc-500">
                      {person.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Directors */}
        {directors.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-bold">
              Director
            </h2>

            <p className="text-zinc-300">
              {directors.map((person) => person.name).join(', ')}
            </p>
          </section>
        )}

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <MovieCarousel
            title="Similar Movies"
            movies={similarMovies.slice(0, 12)}
          />
        )}

        {/* Recommendations */}
        {recommendedMovies.length > 0 && (
          <MovieCarousel
            title="You May Also Like"
            movies={recommendedMovies.slice(0, 12)}
          />
        )}

      </div>

      {/* Trailer Modal */}
      {showTrailer && trailer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowTrailer(false)}
              className="mb-4 ml-auto block rounded-full bg-zinc-800 px-4 py-2"
            >
              Close ✕
            </button>

            <div className="aspect-video overflow-hidden rounded-xl">
              <iframe
                src={trailer.replace('watch?v=', 'embed/')}
                title={`${movie.title} official trailer`}
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default MovieDetails
