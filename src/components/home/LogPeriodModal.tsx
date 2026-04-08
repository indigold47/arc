import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/components/ui/modal'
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
    <Modal open={open} onClose={onClose} title="Log Period">
      {/* Tabs */}
      <div className="flex rounded-xl bg-stone-100 p-1">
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
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)}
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
    </Modal>
  )
}
