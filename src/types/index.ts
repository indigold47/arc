import type { Timestamp } from 'firebase/firestore'

export interface UserProfile {
  hasCompletedOnboarding: boolean
  rhythmMode: 'lunar' | 'cycle'
  interests: string[]
  intentions: string[]
  cycleLength?: number
  periodLength?: number
  lastPeriodStart?: Timestamp
  cycleHistory?: CycleEntry[]
  notificationsEnabled: boolean
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface CycleEntry {
  startDate: Timestamp
  endDate?: Timestamp
  cycleLength: number
}

export type ArchetypeKey = 'persephone' | 'artemis' | 'aphrodite' | 'hecate'
export type PhaseNumber = 1 | 2 | 3 | 4

export interface ArchetypeState {
  phase: PhaseNumber
  archetype: ArchetypeKey
  archetypeName: string
  phaseTitle: string
  phaseSubtitle: string
  dayInPhase: number
  totalPhaseDays: number
  phaseColor: string
  phaseColorHex: string
  phaseEmoji: string
  phaseGradient: string
  description: string
}

export interface ArchetypeData {
  key: ArchetypeKey
  phase: PhaseNumber
  name: string
  title: string
  subtitle: string
  emoji: string
  colorToken: string
  colorHex: string
  gradient: string
  description: string
}

export interface OnboardingData {
  interests: string[]
  rhythmMode: 'lunar' | 'cycle'
  cycleLength?: number
  periodLength?: number
  lastPeriodStart?: Date
  intentions: string[]
}
