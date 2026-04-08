import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Settings, Droplets, Flame } from 'lucide-react'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { ArchetypeCard } from '@/components/home/ArchetypeCard'
import { PlaceholderCards } from '@/components/home/PlaceholderCard'
import { LogPeriodModal } from '@/components/home/LogPeriodModal'
import { StaleCycleBanner } from '@/components/home/StaleCycleBanner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useArchetypeEngine, isCycleStale } from '@/hooks/useArchetypeEngine'

export default function Home() {
  const { userProfile } = useAuth()
  const archetype = useArchetypeEngine(userProfile)
  const [periodModalOpen, setPeriodModalOpen] = useState(false)

  const isCycleMode = userProfile?.rhythmMode === 'cycle'
  const showStaleBanner =
    isCycleMode &&
    userProfile?.lastPeriodStart &&
    userProfile?.cycleLength &&
    isCycleStale(userProfile.lastPeriodStart.toDate(), userProfile.cycleLength)

  return (
    <PageWrapper gradient={archetype.phaseGradient}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-xl font-semibold text-stone-900">
          Goddess Arc
        </h1>
        <Link
          to="/settings"
          className="rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-700 transition-colors"
        >
          <Settings className="h-5 w-5" />
        </Link>
      </div>

      <div className="space-y-4">
        {/* Stale cycle warning */}
        {showStaleBanner && (
          <StaleCycleBanner onLogPeriod={() => setPeriodModalOpen(true)} />
        )}

        {/* Main archetype card */}
        <ArchetypeCard archetype={archetype} />

        {/* Log period button for cycle-mode users */}
        {isCycleMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              variant="secondary"
              phaseColor="aphrodite"
              onClick={() => setPeriodModalOpen(true)}
              className="w-full"
            >
              <Droplets className="mr-2 h-4 w-4" />
              Log Period
            </Button>
          </motion.div>
        )}

        {/* Placeholder feature cards */}
        <PlaceholderCards />

        {/* Streak counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center pt-2"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-stone-500 shadow-sm">
            <Flame className="h-4 w-4 text-orange-400" />
            0 day streak
          </div>
        </motion.div>
      </div>

      <LogPeriodModal
        open={periodModalOpen}
        onClose={() => setPeriodModalOpen(false)}
      />
    </PageWrapper>
  )
}
