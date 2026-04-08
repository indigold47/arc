import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { getPhaseTheme } from '@/constants/theme'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  phaseColor?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, phaseColor, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const theme = getPhaseTheme(phaseColor)

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-stone-700"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'flex h-12 w-full rounded-xl border border-stone-300 bg-white px-4 text-base text-stone-900 transition-colors',
            'placeholder:text-stone-400',
            'focus:outline-none focus:ring-2 focus:ring-offset-1',
            theme.focusBorder,
            theme.focusRing,
            error && 'border-red-400 focus:border-red-500 focus:ring-red-500/30',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-[13px] text-red-500">{error}</p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
