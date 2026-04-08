import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { getPhaseTheme } from '@/constants/theme'

interface Props {
  rhythmMode: 'lunar' | 'cycle'
  cycleLength: number
  periodLength: number
  lastPeriodStart: string
  onRhythmChange: (mode: 'lunar' | 'cycle') => void
  onCycleLengthChange: (val: number) => void
  onPeriodLengthChange: (val: number) => void
  onLastPeriodChange: (val: string) => void
  onNext: () => void
  onBack: () => void
}

export function OnboardingRhythm({
  rhythmMode,
  cycleLength,
  periodLength,
  lastPeriodStart,
  onRhythmChange,
  onCycleLengthChange,
  onPeriodLengthChange,
  onLastPeriodChange,
  onNext,
  onBack,
}: Props) {
  const cycleValid =
    rhythmMode === 'lunar' ||
    (lastPeriodStart && cycleLength >= 21 && cycleLength <= 40 && periodLength >= 2 && periodLength <= 10)

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h1 className="font-display text-[28px] font-semibold text-stone-900">
          Choose your rhythm
        </h1>
        <p className="text-stone-500">
          How would you like to flow through the archetype cycle?
        </p>
      </div>

      <div className="space-y-3">
        <RhythmCard
          selected={rhythmMode === 'lunar'}
          onClick={() => onRhythmChange('lunar')}
          icon={<Moon className="h-6 w-6" />}
          title="Flow with the Moon 🌙"
          description="Your archetype follows the ~29.5 day lunar cycle"
          accentColor="persephone"
        />
        <RhythmCard
          selected={rhythmMode === 'cycle'}
          onClick={() => onRhythmChange('cycle')}
          icon={<Heart className="h-6 w-6" />}
          title="Sync with My Cycle 🩸"
          description="Your archetype follows your personal menstrual cycle"
          accentColor="aphrodite"
        />
      </div>

      <AnimatePresence>
        {rhythmMode === 'cycle' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 pt-2">
              <Input
                label="When did your last period start?"
                type="date"
                value={lastPeriodStart}
                onChange={(e) => onLastPeriodChange(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
              />
              <Input
                label="Typical cycle length (days)"
                type="number"
                min={21}
                max={40}
                value={cycleLength}
                onChange={(e) => onCycleLengthChange(Number(e.target.value))}
                placeholder="28"
              />
              <Input
                label="Period length (days)"
                type="number"
                min={2}
                max={10}
                value={periodLength}
                onChange={(e) => onPeriodLengthChange(Number(e.target.value))}
                placeholder="5"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3 mt-4 lg:mt-8">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button onClick={onNext} disabled={!cycleValid} className="flex-1">
          Next
        </Button>
      </div>
    </motion.div>
  )
}

function RhythmCard({
  selected,
  onClick,
  icon,
  title,
  description,
  accentColor,
}: {
  selected: boolean
  onClick: () => void
  icon: React.ReactNode
  title: string
  description: string
  accentColor: string
}) {
  const theme = getPhaseTheme(accentColor)

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'w-full rounded-2xl border-2 p-5 text-left transition-all duration-200',
        selected
          ? cn(theme.border400, theme.bg50, 'shadow-md')
          : 'border-stone-200 bg-white hover:border-stone-300'
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'mt-0.5 rounded-xl p-2.5 transition-colors',
            selected ? cn(theme.bg100, theme.text700) : 'bg-stone-100 text-stone-500'
          )}
        >
          {icon}
        </div>
        <div>
          <p className="font-medium text-stone-900">{title}</p>
          <p className="mt-1 text-sm text-stone-500">{description}</p>
        </div>
      </div>
    </motion.button>
  )
}
