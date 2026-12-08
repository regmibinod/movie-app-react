import { Link } from 'react-router-dom'

import {
  Heart,
  Bookmark,
  Star,
  CalendarDays,
  Info,
} from 'lucide-react'

function MovieCard({
  movie,
  isFavourite = false,
  isInWatchlist = false,
  onToggleFavourite,
  onToggleWatchlist,
}) {
  const {
    id,
    title,
    poster_path,
    release_date,
    vote_average,
  } = movie

  const posterUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : null

  const releaseYear = release_date
    ? release_date.split('-')[0]
    : 'Unknown'

  const rating = Number(vote_average || 0).toFixed(1)

  const handleFavourite = (event) => {
    event.preventDefault()
    event.stopPropagation()

    onToggleFavourite?.(movie)
  }

  const handleWatchlist = (event) => {
    event.preventDefault()
    event.stopPropagation()

    onToggleWatchlist?.(movie)
  }

  return (
    <article className="group relative min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 transition duration-300 hover:-translate-y-2 hover:border-red-500/50 hover:shadow-xl hover:shadow-red-950/20">

      {/* Movie Poster */}

      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">

        <Link
          to={`/movie/${id}`}
          aria-label={`View ${title} details`}
          className="block h-full"
        >

          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${title} movie poster`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-zinc-500">
              <Info size={35} />
              <span className="text-xs">Poster unavailable</span>
            </div>
          )}

          {/* Image Gradient */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-70" />

        </Link>

        {/* Rating */}

        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg border border-white/10 bg-black/75 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">

          <Star
            size={13}
            className="fill-yellow-400 text-yellow-400"
          />

          {rating}

        </div>

        {/* Action Buttons */}

        <div className="absolute right-3 top-3 flex flex-col gap-2">

          <button
            type="button"
            onClick={handleFavourite}
            aria-label={
              isFavourite
                ? `Remove ${title} from favourites`
                : `Add ${title} to favourites`
            }
            aria-pressed={isFavourite}
            className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 backdrop-blur-md transition ${
              isFavourite
                ? 'bg-red-600 text-white'
                : 'bg-black/70 text-white hover:bg-red-600'
            }`}
          >
            <Heart
              size={17}
              className={isFavourite ? 'fill-current' : ''}
            />
          </button>

          <button
            type="button"
            onClick={handleWatchlist}
            aria-label={
              isInWatchlist
                ? `Remove ${title} from watchlist`
                : `Add ${title} to watchlist`
            }
            aria-pressed={isInWatchlist}
            className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 backdrop-blur-md transition ${
              isInWatchlist
                ? 'bg-red-600 text-white'
                : 'bg-black/70 text-white hover:bg-red-600'
            }`}
          >
            <Bookmark
              size={17}
              className={isInWatchlist ? 'fill-current' : ''}
            />
          </button>

        </div>

      </div>

      {/* Movie Information */}

      <div className="p-4">

        <Link
          to={`/movie/${id}`}
          className="block"
        >

          <h3
            title={title}
            className="truncate text-sm font-bold text-white transition group-hover:text-red-500 sm:text-base"
          >
            {title}
          </h3>

        </Link>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-zinc-500">

          <div className="flex items-center gap-1.5">
            <CalendarDays size={14} />
            <span>{releaseYear}</span>
          </div>

          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={13} className="fill-current" />
            <span>{rating}</span>
          </div>

        </div>

      </div>

    </article>
  )
}

export default MovieCard