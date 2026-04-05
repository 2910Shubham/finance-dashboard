interface LoadingSkeletonProps {
  rows?: number
  type: 'table' | 'cards' | 'chart'
}

export default function LoadingSkeleton({ rows = 5, type }: LoadingSkeletonProps) {
  if (type === 'cards') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-zinc-100 animate-pulse" />
        ))}
      </div>
    )
  }

  if (type === 'table') {
    return (
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-12 rounded-xl bg-zinc-100 animate-pulse" />
        ))}
      </div>
    )
  }

  if (type === 'chart') {
    return <div className="h-72 w-full rounded-2xl bg-zinc-100 animate-pulse" />
  }

  return null
}
