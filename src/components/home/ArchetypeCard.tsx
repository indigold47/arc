import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import type { ArchetypeState } from '@/types'

interface Props {
  archetype: ArchetypeState
}

export function ArchetypeCard({ archetype }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        className="overflow-hidden"
        glow={archetype.phaseColorHex}
      >
        {/* Gradient header */}
        <div
          className="-m-6 mb-0 px-6 py-8 text-center"
          style={{
            background: `linear-gradient(135deg, ${archetype.phaseColorHex}18, ${archetype.phaseColorHex}08)`,
          }}
        >
          <span className="text-4xl">{archetype.phaseEmoji}</span>
          <h2
            className="mt-3 font-display text-[32px] font-bold"
            style={{ color: archetype.phaseColorHex }}
          >
            {archetype.archetypeName}
          </h2>
          <p className="mt-1 font-medium text-stone-600">
            {archetype.phaseTitle}
          </p>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-4">
          <p className="text-center text-[15px] leading-relaxed text-stone-600">
            {archetype.description}
          </p>

          {/* Progress bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm text-stone-500">
              <span>{archetype.phaseSubtitle}</span>
              <span>
                Day {archetype.dayInPhase}/{archetype.totalPhaseDays}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${(archetype.dayInPhase / archetype.totalPhaseDays) * 100}%`,
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: archetype.phaseColorHex }}
              />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
