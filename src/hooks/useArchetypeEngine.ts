import { useMemo } from 'react'
import SunCalc from 'suncalc'
import { getArchetypeByPhase } from '@/constants/archetypes'
import type { ArchetypeState, PhaseNumber, UserProfile } from '@/types'

interface CycleInput {
  lastPeriodStart: Date
  cycleLength: number
  periodLength: number
}

export function getLunarPhase(date: Date = new Date()): ArchetypeState {
  const illumination = SunCalc.getMoonIllumination(date)
  const moonPhase = illumination.phase // 0.0 to 1.0

  let phaseNum: PhaseNumber
  if (moonPhase < 0.25) phaseNum = 1
  else if (moonPhase < 0.5) phaseNum = 2
  else if (moonPhase < 0.75) phaseNum = 3
  else phaseNum = 4

  const archetype = getArchetypeByPhase(phaseNum)

  // Calculate day within this quarter
  const quarterStart = (phaseNum - 1) * 0.25
  const positionInQuarter = moonPhase - quarterStart
  const quarterLength = 0.25
  const totalPhaseDays = phaseNum === 4 ? 8 : 7 // last quarter absorbs rounding
  const dayInPhase = Math.max(1, Math.ceil((positionInQuarter / quarterLength) * totalPhaseDays))

  return {
    phase: phaseNum,
    archetype: archetype.key,
    archetypeName: archetype.name,
    phaseTitle: archetype.title,
    phaseSubtitle: archetype.subtitle,
    dayInPhase,
    totalPhaseDays,
    phaseColor: archetype.colorToken,
    phaseColorHex: archetype.colorHex,
    phaseEmoji: archetype.emoji,
    phaseGradient: archetype.gradient,
    description: archetype.description,
  }
}

export function getCyclePhase(input: CycleInput, date: Date = new Date()): ArchetypeState {
  const { lastPeriodStart, cycleLength, periodLength } = input

  const daysSinceStart = Math.floor(
    (date.getTime() - lastPeriodStart.getTime()) / (1000 * 60 * 60 * 24)
  )

  // Handle rollover
  let effectiveDay = daysSinceStart % cycleLength
  if (effectiveDay < 0) effectiveDay += cycleLength
  effectiveDay += 1 // 1-indexed

  // Phase boundaries
  const persephoneEnd = periodLength
  const artemisEnd = Math.floor(cycleLength * 0.45)
  const aphroditeEnd = artemisEnd + 4

  let phaseNum: PhaseNumber
  let dayInPhase: number
  let totalPhaseDays: number

  if (effectiveDay <= persephoneEnd) {
    phaseNum = 1
    dayInPhase = effectiveDay
    totalPhaseDays = persephoneEnd
  } else if (effectiveDay <= artemisEnd) {
    phaseNum = 2
    dayInPhase = effectiveDay - persephoneEnd
    totalPhaseDays = artemisEnd - persephoneEnd
  } else if (effectiveDay <= aphroditeEnd) {
    phaseNum = 3
    dayInPhase = effectiveDay - artemisEnd
    totalPhaseDays = aphroditeEnd - artemisEnd
  } else {
    phaseNum = 4
    dayInPhase = effectiveDay - aphroditeEnd
    totalPhaseDays = cycleLength - aphroditeEnd
  }

  const archetype = getArchetypeByPhase(phaseNum)

  return {
    phase: phaseNum,
    archetype: archetype.key,
    archetypeName: archetype.name,
    phaseTitle: archetype.title,
    phaseSubtitle: archetype.subtitle,
    dayInPhase,
    totalPhaseDays,
    phaseColor: archetype.colorToken,
    phaseColorHex: archetype.colorHex,
    phaseEmoji: archetype.emoji,
    phaseGradient: archetype.gradient,
    description: archetype.description,
  }
}

export function isCycleStale(lastPeriodStart: Date, cycleLength: number): boolean {
  const daysSince = Math.floor(
    (Date.now() - lastPeriodStart.getTime()) / (1000 * 60 * 60 * 24)
  )
  return daysSince > cycleLength * 2
}

export function useArchetypeEngine(profile: UserProfile | null): ArchetypeState {
  return useMemo(() => {
    if (!profile) {
      return getLunarPhase()
    }

    if (
      profile.rhythmMode === 'cycle' &&
      profile.lastPeriodStart &&
      profile.cycleLength &&
      profile.periodLength
    ) {
      return getCyclePhase({
        lastPeriodStart: profile.lastPeriodStart.toDate(),
        cycleLength: profile.cycleLength,
        periodLength: profile.periodLength,
      })
    }

    return getLunarPhase()
  }, [
    profile?.rhythmMode,
    profile?.lastPeriodStart,
    profile?.cycleLength,
    profile?.periodLength,
  ])
}
