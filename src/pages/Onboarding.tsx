import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { ProgressDots } from '@/components/shared/progress-dots'
import { OnboardingInterests } from '@/components/onboarding/OnboardingInterests'
import { OnboardingRhythm } from '@/components/onboarding/OnboardingRhythm'
import { OnboardingIntentions } from '@/components/onboarding/OnboardingIntentions'
import { OnboardingReveal } from '@/components/onboarding/OnboardingReveal'
import { useAuth } from '@/hooks/useAuth'
import { getLunarPhase, getCyclePhase } from '@/hooks/useArchetypeEngine'
import { completeOnboarding } from '@/services/firestore'

export default function Onboarding() {
  const { user, refreshProfile } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [interests, setInterests] = useState<string[]>([])
  const [rhythmMode, setRhythmMode] = useState<'lunar' | 'cycle'>('lunar')
  const [cycleLength, setCycleLength] = useState(28)
  const [periodLength, setPeriodLength] = useState(5)
  const [lastPeriodStart, setLastPeriodStart] = useState('')
  const [intentions, setIntentions] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  function getArchetypePreview() {
    if (rhythmMode === 'cycle' && lastPeriodStart) {
      return getCyclePhase({
        lastPeriodStart: new Date(lastPeriodStart),
        cycleLength,
        periodLength,
      })
    }
    return getLunarPhase()
  }

  async function handleComplete() {
    if (!user) return

    setSaving(true)
    try {
      await completeOnboarding(user.uid, {
        interests,
        rhythmMode,
        intentions,
        ...(rhythmMode === 'cycle'
          ? {
              cycleLength,
              periodLength,
              lastPeriodStart: lastPeriodStart ? new Date(lastPeriodStart) : undefined,
            }
          : {}),
      })
      await refreshProfile()
      navigate({ to: '/' })
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const archetype = getArchetypePreview()

  return (
    <PageWrapper
      gradient={step === 4 ? archetype.phaseGradient : undefined}
      animate={false}
    >
      {step < 4 && (
        <div className="mb-8 pt-2">
          <ProgressDots total={4} current={step} />
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <OnboardingInterests
            key="interests"
            selected={interests}
            onChange={setInterests}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <OnboardingRhythm
            key="rhythm"
            rhythmMode={rhythmMode}
            cycleLength={cycleLength}
            periodLength={periodLength}
            lastPeriodStart={lastPeriodStart}
            onRhythmChange={setRhythmMode}
            onCycleLengthChange={setCycleLength}
            onPeriodLengthChange={setPeriodLength}
            onLastPeriodChange={setLastPeriodStart}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <OnboardingIntentions
            key="intentions"
            selected={intentions}
            onChange={setIntentions}
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <OnboardingReveal
            key="reveal"
            archetype={archetype}
            onComplete={handleComplete}
            loading={saving}
          />
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
