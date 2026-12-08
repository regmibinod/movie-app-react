import { Star } from 'lucide-react'

function MovieRating({
  rating = 0,
  size = 16,
  showValue = true,
  className = '',
}) {
  const formattedRating = Number(rating).toFixed(1)

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <Star
        size={size}
        className="fill-yellow-400 text-yellow-400"
      />

      {showValue && (
        <span className="text-sm font-semibold text-white">
          {formattedRating}
          <span className="ml-1 font-normal text-zinc-500">/ 10</span>
        </span>
      )}
    </div>
  )
}

export default MovieRating