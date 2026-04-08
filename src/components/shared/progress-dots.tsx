import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { getPhaseTheme } from '@/constants/theme'

interface ProgressDotsProps {
  total: number
  current: number
  phaseColor?: string
}

export function ProgressDots({ total, current, phaseColor = 'persephone' }: ProgressDotsProps) {
  const theme = getPhaseTheme(phaseColor)

  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1
        const isActive = step === current
        const isCompleted = step < current

        return (
          <motion.div
            key={i}
            animate={{
              scale: isActive ? 1.25 : 1,
              opacity: isActive || isCompleted ? 1 : 0.4,
            }}
            transition={{ duration: 0.2 }}
            className={cn(
              'rounded-full transition-colors duration-200',
              isActive || isCompleted ? theme.dotBg : 'border-2 border-stone-300',
              isActive ? 'h-2.5 w-2.5' : 'h-2 w-2'
            )}
          />
        )
      })}
    </div>
  )
}
