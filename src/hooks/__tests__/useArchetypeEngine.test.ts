import { describe, it, expect } from 'vitest'
import { getLunarPhase, getCyclePhase, isCycleStale } from '../useArchetypeEngine'

function daysAgo(n: number): Date {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(0, 0, 0, 0)
  return d
}

describe('getLunarPhase', () => {
  it('returns a valid ArchetypeState', () => {
    const state = getLunarPhase()
    expect(state.phase).toBeGreaterThanOrEqual(1)
    expect(state.phase).toBeLessThanOrEqual(4)
    expect(['persephone', 'artemis', 'aphrodite', 'hecate']).toContain(state.archetype)
    expect(state.dayInPhase).toBeGreaterThanOrEqual(1)
    expect(state.totalPhaseDays).toBeGreaterThanOrEqual(7)
    expect(state.totalPhaseDays).toBeLessThanOrEqual(8)
    expect(state.archetypeName).toBeTruthy()
    expect(state.phaseTitle).toBeTruthy()
    expect(state.phaseColorHex).toMatch(/^#/)
    expect(state.phaseEmoji).toBeTruthy()
  })

  it('maps new moon period to Persephone (phase 1)', () => {
    // Feb 2, 2025: suncalc phase ≈ 0.13 (clearly in 0-0.25 range)
    const state = getLunarPhase(new Date(2025, 1, 2))
    expect(state.phase).toBe(1)
    expect(state.archetype).toBe('persephone')
    expect(state.archetypeName).toBe('Persephone')
  })

  it('maps waxing moon to Artemis (phase 2)', () => {
    // Feb 8, 2025: suncalc phase ≈ 0.36 (clearly in 0.25-0.5 range)
    const state = getLunarPhase(new Date(2025, 1, 8))
    expect(state.phase).toBe(2)
    expect(state.archetype).toBe('artemis')
  })

  it('maps full moon period to Aphrodite (phase 3)', () => {
    // Feb 16, 2025: suncalc phase ≈ 0.62 (clearly in 0.5-0.75 range)
    const state = getLunarPhase(new Date(2025, 1, 16))
    expect(state.phase).toBe(3)
    expect(state.archetype).toBe('aphrodite')
  })

  it('maps waning moon to Hecate (phase 4)', () => {
    // Feb 24, 2025: suncalc phase ≈ 0.86 (clearly in 0.75-1.0 range)
    const state = getLunarPhase(new Date(2025, 1, 24))
    expect(state.phase).toBe(4)
    expect(state.archetype).toBe('hecate')
  })

  it('dayInPhase never exceeds totalPhaseDays', () => {
    // Test 30 consecutive days
    for (let i = 0; i < 30; i++) {
      const date = new Date(2025, 2, 1 + i)
      const state = getLunarPhase(date)
      expect(state.dayInPhase).toBeLessThanOrEqual(state.totalPhaseDays)
      expect(state.dayInPhase).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('getCyclePhase', () => {
  const defaultInput = {
    lastPeriodStart: daysAgo(0),
    cycleLength: 28,
    periodLength: 5,
  }

  it('day 1 of cycle is Persephone', () => {
    const state = getCyclePhase(defaultInput, defaultInput.lastPeriodStart)
    expect(state.phase).toBe(1)
    expect(state.archetype).toBe('persephone')
    expect(state.dayInPhase).toBe(1)
  })

  it('maps period days (1-5) to Persephone for 28-day cycle', () => {
    for (let day = 0; day < 5; day++) {
      const date = new Date(defaultInput.lastPeriodStart)
      date.setDate(date.getDate() + day)
      const state = getCyclePhase(defaultInput, date)
      expect(state.phase).toBe(1)
      expect(state.archetype).toBe('persephone')
    }
  })

  it('maps post-period to Artemis for 28-day cycle', () => {
    const date = new Date(defaultInput.lastPeriodStart)
    date.setDate(date.getDate() + 6) // day 7
    const state = getCyclePhase(defaultInput, date)
    expect(state.phase).toBe(2)
    expect(state.archetype).toBe('artemis')
  })

  it('maps mid-cycle to Aphrodite for 28-day cycle', () => {
    // artemisEnd = floor(28 * 0.45) = 12, so day 13 = Aphrodite
    const date = new Date(defaultInput.lastPeriodStart)
    date.setDate(date.getDate() + 12) // day 13
    const state = getCyclePhase(defaultInput, date)
    expect(state.phase).toBe(3)
    expect(state.archetype).toBe('aphrodite')
  })

  it('maps late cycle to Hecate for 28-day cycle', () => {
    // aphroditeEnd = 12 + 4 = 16, so day 17 = Hecate
    const date = new Date(defaultInput.lastPeriodStart)
    date.setDate(date.getDate() + 16) // day 17
    const state = getCyclePhase(defaultInput, date)
    expect(state.phase).toBe(4)
    expect(state.archetype).toBe('hecate')
  })

  it('rolls over after cycle ends', () => {
    const date = new Date(defaultInput.lastPeriodStart)
    date.setDate(date.getDate() + 28) // day 29 = day 1 of new cycle
    const state = getCyclePhase(defaultInput, date)
    expect(state.phase).toBe(1)
    expect(state.archetype).toBe('persephone')
    expect(state.dayInPhase).toBe(1)
  })

  it('handles very short cycle (21 days)', () => {
    const shortInput = { lastPeriodStart: daysAgo(0), cycleLength: 21, periodLength: 3 }
    // All 21 days should produce valid states
    for (let day = 0; day < 21; day++) {
      const date = new Date(shortInput.lastPeriodStart)
      date.setDate(date.getDate() + day)
      const state = getCyclePhase(shortInput, date)
      expect(state.phase).toBeGreaterThanOrEqual(1)
      expect(state.phase).toBeLessThanOrEqual(4)
      expect(state.dayInPhase).toBeGreaterThanOrEqual(1)
      expect(state.dayInPhase).toBeLessThanOrEqual(state.totalPhaseDays)
    }
  })

  it('handles very long cycle (40 days)', () => {
    const longInput = { lastPeriodStart: daysAgo(0), cycleLength: 40, periodLength: 7 }
    for (let day = 0; day < 40; day++) {
      const date = new Date(longInput.lastPeriodStart)
      date.setDate(date.getDate() + day)
      const state = getCyclePhase(longInput, date)
      expect(state.phase).toBeGreaterThanOrEqual(1)
      expect(state.phase).toBeLessThanOrEqual(4)
      expect(state.dayInPhase).toBeGreaterThanOrEqual(1)
      expect(state.dayInPhase).toBeLessThanOrEqual(state.totalPhaseDays)
    }
  })

  it('Hecate absorbs extra days in long cycles', () => {
    const longInput = { lastPeriodStart: daysAgo(0), cycleLength: 40, periodLength: 5 }
    // aphroditeEnd = floor(40 * 0.45) + 4 = 22
    // Hecate = days 23-40, so totalPhaseDays = 18
    const date = new Date(longInput.lastPeriodStart)
    date.setDate(date.getDate() + 39) // last day
    const state = getCyclePhase(longInput, date)
    expect(state.phase).toBe(4)
    expect(state.archetype).toBe('hecate')
  })

  it('all four phases appear in a standard 28-day cycle', () => {
    const phases = new Set<number>()
    for (let day = 0; day < 28; day++) {
      const date = new Date(defaultInput.lastPeriodStart)
      date.setDate(date.getDate() + day)
      phases.add(getCyclePhase(defaultInput, date).phase)
    }
    expect(phases.size).toBe(4)
  })
})

describe('isCycleStale', () => {
  it('returns false when within 2 cycles', () => {
    expect(isCycleStale(daysAgo(50), 28)).toBe(false)
  })

  it('returns true when past 2 full cycles', () => {
    expect(isCycleStale(daysAgo(60), 28)).toBe(true)
  })

  it('works with short cycles', () => {
    expect(isCycleStale(daysAgo(43), 21)).toBe(true)
    expect(isCycleStale(daysAgo(40), 21)).toBe(false)
  })
})
