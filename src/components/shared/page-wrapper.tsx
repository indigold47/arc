import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface PageWrapperProps {
  children: ReactNode
  className?: string
  gradient?: string
  animate?: boolean
}

export function PageWrapper({
  children,
  className,
  gradient,
  animate = true,
}: PageWrapperProps) {
  const content = (
    <div
      className={cn(
        'mx-auto min-h-svh max-w-md px-4 py-6',
        className
      )}
    >
      {children}
    </div>
  )

  return (
    <div className={cn('relative', gradient && `bg-gradient-to-b ${gradient}`)}>
      {animate ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {content}
        </motion.div>
      ) : (
        content
      )}
    </div>
  )
}
