import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { updateRhythmMode } from '@/services/firestore'

interface Props {
  onLogPeriod: () => void
}

export function StaleCycleBanner({ onLogPeriod }: Props) {
  const { user, refreshProfile } = useAuth()
  const [dismissed, setDismissed] = useState(false)

  async function switchToLunar() {
    if (!user) return
    try {
      await updateRhythmMode(user.uid, 'lunar')
      await refreshProfile()
      toast.success('Switched to lunar rhythm')
    } catch {
      toast.error('Failed to update. Please try again.')
    }
  }

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden rounded-2xl border border-amber-200 bg-amber-50 p-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="flex-1 space-y-3">
              <p className="text-sm font-medium text-amber-900">
                It's been a while since you logged a period
              </p>
              <p className="text-sm text-amber-700">
                Want to update your cycle, or switch to moon rhythm?
              </p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={onLogPeriod} phaseColor="aphrodite">
                  Log Period
                </Button>
                <Button size="sm" variant="secondary" onClick={switchToLunar}>
                  Switch to Moon 🌙
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setDismissed(true)}>
                  Dismiss
                </Button>
              </div>
            </div>
            <button
              onClick={() => setDismissed(true)}
              className="rounded-full p-1 text-amber-400 hover:text-amber-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
