import MovieCard from './MovieCard'
import MovieSkeleton from './MovieSkeleton'

import { Film, Search } from 'lucide-react'

function MovieGrid({
  movies = [],
  loading = false,
  error = null,
  isFavourite,
  isInWatchlist,
  onToggleFavourite,
  onToggleWatchlist,
  skeletonCount = 12,
  emptyTitle = 'No movies found',
  emptyMessage = 'Try changing your search or filters to discover more movies.',
}) {
  // Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <MovieSkeleton key={index} />
        ))}
      </div>
    )
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 px-5 text-center">
        <Film size={40} className="text-red-500" />

        <h3 className="mt-5 text-xl font-bold text-white">
          Something went wrong
        </h3>

        <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
          {error}
        </p>
      </div>
    )
  }

  // Empty State
  if (!movies.length) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
          <Search size={30} className="text-red-500" />
        </div>

        <h3 className="mt-6 text-xl font-bold text-white">
          {emptyTitle}
        </h3>

        <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">
          {emptyMessage}
        </p>
      </div>
    )
  }

  // Movie Grid
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavourite={isFavourite?.(movie.id) ?? false}
          isInWatchlist={isInWatchlist?.(movie.id) ?? false}
          onToggleFavourite={onToggleFavourite}
          onToggleWatchlist={onToggleWatchlist}
        />
      ))}
    </div>
  )
}

export default MovieGrid