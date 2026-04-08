import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { logPeriodStart, logPeriodEnd } from '@/services/firestore'

interface Props {
  open: boolean
  onClose: () => void
}

export function LogPeriodModal({ open, onClose }: Props) {
  const { user, userProfile, refreshProfile } = useAuth()
  const [tab, setTab] = useState<'start' | 'end'>('start')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(false)

  async function handleSave() {
    if (!user || !userProfile) return
    setLoading(true)

    try {
      if (tab === 'start') {
        await logPeriodStart(user.uid, new Date(date), userProfile)
        toast.success('Period start logged — your archetype has been updated')
      } else {
        await logPeriodEnd(user.uid, new Date(date), userProfile)
        toast.success('Period end logged')
      }
      await refreshProfile()
      onClose()
    } catch {
      toast.error('Failed to save. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 bottom-8 z-50 mx-auto max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-stone-900">
                Log Period
              </h3>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="mt-4 flex rounded-xl bg-stone-100 p-1">
              <button
                onClick={() => setTab('start')}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
                  tab === 'start'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500'
                }`}
              >
                My period started
              </button>
              <button
                onClick={() => setTab('end')}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
                  tab === 'end'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500'
                }`}
              >
                My period ended
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <Input
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
              />
              <Button
                onClick={handleSave}
                loading={loading}
                className="w-full"
                phaseColor="aphrodite"
              >
                Save
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
