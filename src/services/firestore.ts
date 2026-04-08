import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { UserProfile, OnboardingData, CycleEntry } from '@/types'

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? (snap.data() as UserProfile) : null
}

export async function createUserProfile(uid: string): Promise<void> {
  await setDoc(doc(db, 'users', uid), {
    hasCompletedOnboarding: false,
    rhythmMode: 'lunar',
    interests: [],
    intentions: [],
    notificationsEnabled: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function completeOnboarding(
  uid: string,
  data: OnboardingData
): Promise<void> {
  const update: Record<string, unknown> = {
    hasCompletedOnboarding: true,
    rhythmMode: data.rhythmMode,
    interests: data.interests,
    intentions: data.intentions,
    updatedAt: serverTimestamp(),
  }

  if (data.rhythmMode === 'cycle') {
    update.cycleLength = data.cycleLength
    update.periodLength = data.periodLength
    if (data.lastPeriodStart) {
      update.lastPeriodStart = Timestamp.fromDate(data.lastPeriodStart)
    }
  }

  await updateDoc(doc(db, 'users', uid), update)
}

export async function updateUserProfile(
  uid: string,
  data: Partial<UserProfile>
): Promise<void> {
  await updateDoc(doc(db, 'users', uid), {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

export async function updateRhythmMode(
  uid: string,
  mode: 'lunar' | 'cycle',
  cycleData?: { cycleLength: number; periodLength: number; lastPeriodStart: Date }
): Promise<void> {
  const update: Record<string, unknown> = {
    rhythmMode: mode,
    updatedAt: serverTimestamp(),
  }

  if (mode === 'cycle' && cycleData) {
    update.cycleLength = cycleData.cycleLength
    update.periodLength = cycleData.periodLength
    update.lastPeriodStart = Timestamp.fromDate(cycleData.lastPeriodStart)
  }

  await updateDoc(doc(db, 'users', uid), update)
}

export async function logPeriodStart(
  uid: string,
  startDate: Date,
  profile: UserProfile
): Promise<void> {
  const newEntry: Partial<CycleEntry> = {
    startDate: Timestamp.fromDate(startDate),
  }

  const history = profile.cycleHistory ?? []

  if (profile.lastPeriodStart) {
    const prevStart = profile.lastPeriodStart.toDate()
    const daysDiff = Math.round(
      (startDate.getTime() - prevStart.getTime()) / (1000 * 60 * 60 * 24)
    )
    if (history.length > 0) {
      history[history.length - 1].cycleLength = daysDiff
    } else {
      history.push({
        startDate: profile.lastPeriodStart,
        cycleLength: daysDiff,
      })
    }
  }

  history.push({ ...newEntry, cycleLength: profile.cycleLength ?? 28 } as CycleEntry)

  const recentCycles = history.filter((c) => c.cycleLength > 0).slice(-3)
  const avgLength =
    recentCycles.length > 0
      ? Math.round(
          recentCycles.reduce((sum, c) => sum + c.cycleLength, 0) / recentCycles.length
        )
      : 28

  await updateDoc(doc(db, 'users', uid), {
    lastPeriodStart: Timestamp.fromDate(startDate),
    cycleHistory: history,
    cycleLength: avgLength,
    updatedAt: serverTimestamp(),
  })
}

export async function logPeriodEnd(uid: string, endDate: Date, profile: UserProfile): Promise<void> {
  const history = [...(profile.cycleHistory ?? [])]
  if (history.length > 0) {
    history[history.length - 1].endDate = Timestamp.fromDate(endDate)
  }

  await updateDoc(doc(db, 'users', uid), {
    cycleHistory: history,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteUserProfile(uid: string): Promise<void> {
  await deleteDoc(doc(db, 'users', uid))
}
