import { Film } from 'lucide-react'

function MovieSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">

      {/* Poster Skeleton */}

      <div className="relative aspect-[2/3] animate-pulse bg-zinc-800">

        <div className="absolute inset-0 flex items-center justify-center">
          <Film size={35} className="text-zinc-700" />
        </div>

        {/* Rating Placeholder */}

        <div className="absolute left-3 top-3 h-6 w-12 rounded-md bg-zinc-700" />

        {/* Action Button Placeholders */}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <div className="h-9 w-9 rounded-full bg-zinc-700" />
          <div className="h-9 w-9 rounded-full bg-zinc-700" />
        </div>

      </div>

      {/* Movie Information Skeleton */}

      <div className="space-y-3 p-4">

        {/* Movie Title */}

        <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-700" />

        {/* Movie Details */}

        <div className="flex items-center justify-between">
          <div className="h-3 w-14 animate-pulse rounded bg-zinc-800" />

          <div className="h-3 w-10 animate-pulse rounded bg-zinc-800" />
        </div>

      </div>

    </div>
  )
}

export default MovieSkeleton