import { motion } from 'framer-motion'
import { ChipSelect } from '@/components/shared/chip-select'
import { Button } from '@/components/ui/button'
import options from '@/content/onboarding-options.json'

interface Props {
  selected: string[]
  onChange: (selected: string[]) => void
  onNext: () => void
}

export function OnboardingInterests({ selected, onChange, onNext }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h1 className="font-display text-[28px] font-semibold text-stone-900">
          What brings you here?
        </h1>
        <p className="text-stone-500">Select everything that resonates</p>
      </div>

      <ChipSelect
        options={options.interests}
        selected={selected}
        onChange={onChange}
        min={0}
      />

      <Button
        onClick={onNext}
        disabled={selected.length === 0}
        className="w-full"
      >
        Next
      </Button>
    </motion.div>
  )
}
