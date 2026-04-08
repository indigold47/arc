import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { ChipSelect } from '@/components/shared/chip-select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import options from '@/content/onboarding-options.json'

interface Props {
  selected: string[]
  onChange: (selected: string[]) => void
  onNext: () => void
  onBack: () => void
}

export function OnboardingIntentions({ selected, onChange, onNext, onBack }: Props) {
  const [customInput, setCustomInput] = useState('')

  const suggestedSelected = selected.filter((s) =>
    options.intentionSuggestions.includes(s)
  )
  const customIntentions = selected.filter(
    (s) => !options.intentionSuggestions.includes(s)
  )

  function handleSuggestedChange(newSuggested: string[]) {
    onChange([...newSuggested, ...customIntentions])
  }

  function addCustom() {
    const trimmed = customInput.trim()
    if (trimmed && !selected.includes(trimmed) && selected.length < 3) {
      onChange([...selected, trimmed])
      setCustomInput('')
    }
  }

  function removeCustom(intention: string) {
    onChange(selected.filter((s) => s !== intention))
  }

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
          Set your intentions
        </h1>
        <p className="text-stone-500">Choose 1–3 things you want to focus on</p>
      </div>

      <ChipSelect
        options={options.intentionSuggestions}
        selected={suggestedSelected}
        onChange={handleSuggestedChange}
        max={3 - customIntentions.length}
      />

      {customIntentions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {customIntentions.map((intention) => (
            <span
              key={intention}
              className="inline-flex items-center gap-1.5 rounded-full bg-persephone-600 px-4 py-2 text-sm font-medium text-white"
            >
              {intention}
              <button
                type="button"
                onClick={() => removeCustom(intention)}
                className="rounded-full p-0.5 hover:bg-white/20"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {selected.length < 3 && (
        <div className="flex gap-2">
          <Input
            placeholder="Or write your own..."
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustom())}
            className="flex-1"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={addCustom}
            disabled={!customInput.trim()}
            className="h-12 px-3"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      )}

      <div className="flex gap-3 mt-4 lg:mt-8">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={selected.length === 0}
          className="flex-1"
        >
          Next
        </Button>
      </div>
    </motion.div>
  )
}
