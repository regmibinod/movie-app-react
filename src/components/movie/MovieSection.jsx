import MovieCarousel from './MovieCarousel'

function MovieSection({
  title,
  description,
  movies = [],
  isFavourite,
  isInWatchlist,
  onToggleFavourite,
  onToggleWatchlist,
}) {
  if (!movies.length) return null

  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="text-sm text-zinc-400 sm:text-base">
            {description}
          </p>
        )}
      </div>

      <MovieCarousel
        title=""
        movies={movies}
        isFavourite={isFavourite}
        isInWatchlist={isInWatchlist}
        onToggleFavourite={onToggleFavourite}
        onToggleWatchlist={onToggleWatchlist}
      />
    </section>
  )
}

export default MovieSection