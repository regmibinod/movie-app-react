import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MovieCard from './MovieCard'

function MovieCarousel({
  title,
  movies = [],
  isFavourite,
  isInWatchlist,
  onToggleFavourite,
  onToggleWatchlist,
}) {
  const carouselRef = useRef(null)

  const scroll = (direction) => {
    if (!carouselRef.current) return

    const scrollAmount = carouselRef.current.clientWidth * 0.8

    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (!movies.length) return null

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          {title}
        </h2>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll movies left"
            className="rounded-full border border-zinc-700 p-2 text-white transition hover:bg-zinc-800"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll movies right"
            className="rounded-full border border-zinc-700 p-2 text-white transition hover:bg-zinc-800"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="grid grid-flow-col auto-cols-[190px] gap-4 overflow-x-auto scroll-smooth pb-4 sm:auto-cols-[220px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isFavourite={isFavourite?.(movie.id)}
            isInWatchlist={isInWatchlist?.(movie.id)}
            onToggleFavourite={onToggleFavourite}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  )
}

export default MovieCarousel