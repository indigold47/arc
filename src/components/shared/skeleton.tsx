import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('animate-pulse rounded-2xl bg-stone-200', className)} />
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-2 w-full rounded-full" />
    </div>
  )
}

export function HomePageSkeleton() {
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 py-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
        <Skeleton className="mx-auto h-12 w-12 rounded-full" />
        <Skeleton className="mx-auto h-8 w-48" />
        <Skeleton className="mx-auto h-4 w-32" />
        <Skeleton className="mx-auto h-16 w-full" />
        <Skeleton className="h-2 w-full rounded-full" />
      </div>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  )
}
