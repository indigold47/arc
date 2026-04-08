import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import type { ArchetypeState } from '@/types'

interface Props {
  archetype: ArchetypeState
  onComplete: () => void
  loading: boolean
}

export function OnboardingReveal({ archetype, onComplete, loading }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex min-h-[80svh] flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="text-center space-y-6"
      >
        {/* Goddess avatar placeholder */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto flex h-40 w-40 items-center justify-center rounded-full"
          style={{
            background: `linear-gradient(135deg, ${archetype.phaseColorHex}30, ${archetype.phaseColorHex}10)`,
          }}
        >
          <span className="text-5xl">{archetype.phaseEmoji}</span>
        </motion.div>

        {/* Goddess name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="space-y-1"
        >
          <h1
            className="font-display text-[40px] font-bold"
            style={{ color: archetype.phaseColorHex }}
          >
            {archetype.archetypeName}
          </h1>
          <p className="text-lg font-medium text-stone-600">
            {archetype.phaseTitle}
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="mx-auto max-w-sm text-base leading-relaxed text-stone-600"
        >
          {archetype.description}
        </motion.p>

        {/* Phase progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          className="mx-auto max-w-xs space-y-2"
        >
          <p className="text-sm text-stone-500">
            Day {archetype.dayInPhase} of {archetype.totalPhaseDays} in this phase
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${(archetype.dayInPhase / archetype.totalPhaseDays) * 100}%`,
              }}
              transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: archetype.phaseColorHex }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        className="mt-12 w-full"
      >
        <Button
          onClick={onComplete}
          loading={loading}
          className="w-full text-lg"
          size="lg"
          style={{
            backgroundColor: archetype.phaseColorHex,
          }}
        >
          Begin Your Journey
        </Button>
      </motion.div>
    </motion.div>
  )
}
