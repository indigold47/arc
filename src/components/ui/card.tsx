import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: string
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, glow, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl bg-white p-6 shadow-sm',
        className
      )}
      style={{
        ...style,
        ...(glow ? { boxShadow: `0 0 20px 0 ${glow}20, 0 1px 3px 0 rgb(0 0 0 / 0.1)` } : {}),
      }}
      {...props}
    />
  )
)
Card.displayName = 'Card'

export { Card }
