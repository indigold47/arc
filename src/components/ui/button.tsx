import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { getPhaseTheme } from '@/constants/theme'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size?: 'default' | 'sm' | 'lg'
  loading?: boolean
  phaseColor?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', loading, phaseColor, children, disabled, ...props }, ref) => {
    const theme = getPhaseTheme(phaseColor)

    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'

    const sizeStyles = {
      default: 'h-12 px-6 text-base',
      sm: 'h-10 px-4 text-sm',
      lg: 'h-14 px-8 text-lg',
    }

    const variantStyles = {
      primary: phaseColor
        ? theme.btnPrimary
        : 'bg-persephone-900 hover:bg-persephone-950 text-white shadow-sm focus-visible:ring-persephone-500',
      secondary: phaseColor
        ? theme.btnSecondary
        : 'border-2 border-persephone-300 text-persephone-700 hover:bg-persephone-50 focus-visible:ring-persephone-500',
      ghost: phaseColor
        ? theme.btnGhost
        : 'text-stone-600 hover:bg-stone-100 focus-visible:ring-stone-500',
      destructive:
        'bg-red-600 hover:bg-red-700 text-white shadow-sm focus-visible:ring-red-500',
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
