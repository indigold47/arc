import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, LogOut, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Link } from '@tanstack/react-router'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChipSelect } from '@/components/shared/chip-select'
import { useAuth } from '@/hooks/useAuth'
import { signOut, deleteAccount, getFirebaseAuthErrorMessage } from '@/services/auth'
import { updateRhythmMode, updateUserProfile } from '@/services/firestore'
import options from '@/content/onboarding-options.json'

export default function Settings() {
  const navigate = useNavigate()
  const { user, userProfile, refreshProfile } = useAuth()

  const [rhythmMode, setRhythmMode] = useState(userProfile?.rhythmMode ?? 'lunar')
  const [cycleLength, setCycleLength] = useState(userProfile?.cycleLength ?? 28)
  const [periodLength, setPeriodLength] = useState(userProfile?.periodLength ?? 5)
  const [lastPeriodStart, setLastPeriodStart] = useState(
    userProfile?.lastPeriodStart
      ? userProfile.lastPeriodStart.toDate().toISOString().split('T')[0]
      : ''
  )
  const [intentions, setIntentions] = useState(userProfile?.intentions ?? [])
  const [notifications, setNotifications] = useState(userProfile?.notificationsEnabled ?? false)
  const [rhythmSaving, setRhythmSaving] = useState(false)
  const [intentionsSaving, setIntentionsSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [deleteText, setDeleteText] = useState('')
  const [deleting, setDeleting] = useState(false)

  async function handleRhythmSave() {
    if (!user) return
    setRhythmSaving(true)
    try {
      await updateRhythmMode(
        user.uid,
        rhythmMode,
        rhythmMode === 'cycle'
          ? { cycleLength, periodLength, lastPeriodStart: new Date(lastPeriodStart) }
          : undefined
      )
      await refreshProfile()
      toast.success('Rhythm updated')
    } catch {
      toast.error('Failed to save. Please try again.')
    } finally {
      setRhythmSaving(false)
    }
  }

  async function handleIntentionsSave() {
    if (!user) return
    setIntentionsSaving(true)
    try {
      await updateUserProfile(user.uid, { intentions } as any)
      await refreshProfile()
      toast.success('Intentions updated')
    } catch {
      toast.error('Failed to save. Please try again.')
    } finally {
      setIntentionsSaving(false)
    }
  }

  async function handleNotificationToggle() {
    if (!user) return
    const newVal = !notifications
    setNotifications(newVal)
    try {
      await updateUserProfile(user.uid, { notificationsEnabled: newVal } as any)
      await refreshProfile()
    } catch {
      setNotifications(!newVal)
      toast.error('Failed to update')
    }
  }

  async function handleSignOut() {
    await signOut()
    navigate({ to: '/login' })
  }

  async function handleDelete() {
    if (!user || deleteText !== 'DELETE') return
    setDeleting(true)
    try {
      await deleteAccount(user)
      navigate({ to: '/login' })
    } catch (err: any) {
      toast.error(getFirebaseAuthErrorMessage(err.code))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <PageWrapper>
      <div className="mb-6 flex items-center gap-3">
        <Link
          to="/"
          className="rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-700 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-display text-xl font-semibold text-stone-900">
          Settings
        </h1>
      </div>

      <div className="space-y-4">
        {/* Rhythm mode */}
        <Card className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-stone-900">
            Your Rhythm
          </h3>

          <div className="flex rounded-xl bg-stone-100 p-1">
            <button
              onClick={() => setRhythmMode('lunar')}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
                rhythmMode === 'lunar'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-500'
              }`}
            >
              Moon 🌙
            </button>
            <button
              onClick={() => setRhythmMode('cycle')}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-colors ${
                rhythmMode === 'cycle'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-500'
              }`}
            >
              My Cycle 🩸
            </button>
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
                <div className="space-y-3 pt-1">
                  <Input
                    label="Last period start"
                    type="date"
                    value={lastPeriodStart}
                    onChange={(e) => setLastPeriodStart(e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                  />
                  <Input
                    label="Cycle length (days)"
                    type="number"
                    min={21}
                    max={40}
                    value={cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value))}
                  />
                  <Input
                    label="Period length (days)"
                    type="number"
                    min={2}
                    max={10}
                    value={periodLength}
                    onChange={(e) => setPeriodLength(Number(e.target.value))}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            onClick={handleRhythmSave}
            loading={rhythmSaving}
            size="sm"
            className="w-full"
          >
            Save Rhythm
          </Button>
        </Card>

        {/* Intentions */}
        <Card className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-stone-900">
            Your Intentions
          </h3>
          <ChipSelect
            options={options.intentionSuggestions}
            selected={intentions}
            onChange={setIntentions}
            min={1}
            max={3}
          />
          <Button
            onClick={handleIntentionsSave}
            loading={intentionsSaving}
            size="sm"
            className="w-full"
          >
            Save Intentions
          </Button>
        </Card>

        {/* Notifications */}
        <Card className="flex items-center justify-between">
          <div>
            <p className="font-medium text-stone-900">Notifications</p>
            <p className="text-sm text-stone-500">Daily goddess reminders</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notifications}
            onClick={handleNotificationToggle}
            className={`relative h-7 w-12 rounded-full transition-colors ${
              notifications ? 'bg-persephone-600' : 'bg-stone-300'
            }`}
          >
            <motion.div
              animate={{ x: notifications ? 22 : 2 }}
              transition={{ duration: 0.2 }}
              className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm"
            />
          </button>
        </Card>

        {/* Danger zone */}
        <Card className="space-y-4">
          <Button
            variant="ghost"
            onClick={handleSignOut}
            className="w-full justify-start text-stone-600"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>

          {!deleteConfirm ? (
            <Button
              variant="ghost"
              onClick={() => setDeleteConfirm(true)}
              className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete account
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3 overflow-hidden rounded-xl border border-red-200 bg-red-50 p-4"
            >
              <p className="text-sm font-medium text-red-800">
                This will permanently delete your account and all data. This cannot be undone.
              </p>
              <Input
                label='Type "DELETE" to confirm'
                value={deleteText}
                onChange={(e) => setDeleteText(e.target.value)}
                placeholder="DELETE"
              />
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDeleteConfirm(false)
                    setDeleteText('')
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  loading={deleting}
                  disabled={deleteText !== 'DELETE'}
                  className="flex-1"
                >
                  Delete Forever
                </Button>
              </div>
            </motion.div>
          )}
        </Card>
      </div>
    </PageWrapper>
  )
}
