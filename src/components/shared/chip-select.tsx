import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { getPhaseTheme } from '@/constants/theme'

interface ChipSelectProps {
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  min?: number
  max?: number
  phaseColor?: string
}

export function ChipSelect({
  options,
  selected,
  onChange,
  min = 0,
  max = Infinity,
  phaseColor = 'persephone',
}: ChipSelectProps) {
  const theme = getPhaseTheme(phaseColor)

  function toggle(option: string) {
    if (selected.includes(option)) {
      if (selected.length > min) {
        onChange(selected.filter((s) => s !== option))
      }
    } else if (selected.length < max) {
      onChange([...selected, option])
    }
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((option) => {
        const isSelected = selected.includes(option)
        return (
          <motion.button
            key={option}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => toggle(option)}
            className={cn(
              'rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200',
              isSelected
                ? cn(theme.chipBg, 'text-white shadow-sm')
                : 'border border-stone-300 text-stone-600 hover:border-stone-400 hover:bg-stone-50'
            )}
          >
            {option}
          </motion.button>
        )
      })}
    </div>
  )
}
