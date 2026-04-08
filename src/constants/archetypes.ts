import type { ArchetypeData } from '@/types'

export const ARCHETYPES: Record<string, ArchetypeData> = {
  persephone: {
    key: 'persephone',
    phase: 1,
    name: 'Persephone',
    title: 'The Descent',
    subtitle: 'Rest, intuition, inner world',
    emoji: '🌑',
    colorToken: 'persephone',
    colorHex: '#312E81',
    gradient: 'from-persephone-900/20 via-persephone-800/10 to-transparent',
    description:
      "You're in Persephone energy — the dreamer, the mystic. This is your time to rest, reflect, and listen to your inner world. Honor what's stirring beneath the surface.",
  },
  artemis: {
    key: 'artemis',
    phase: 2,
    name: 'Artemis',
    title: 'The Awakening',
    subtitle: 'Action, independence, fresh starts',
    emoji: '🌙',
    colorToken: 'artemis',
    colorHex: '#059669',
    gradient: 'from-artemis-600/20 via-artemis-500/10 to-transparent',
    description:
      "You're in Artemis energy — the huntress, the wild one. This is your time to move, initiate, and chase what matters. Trust your instincts and act boldly.",
  },
  aphrodite: {
    key: 'aphrodite',
    phase: 3,
    name: 'Aphrodite',
    title: 'The Radiance',
    subtitle: 'Connection, magnetism, expression',
    emoji: '🌕',
    colorToken: 'aphrodite',
    colorHex: '#E11D48',
    gradient: 'from-aphrodite-600/20 via-aphrodite-500/10 to-transparent',
    description:
      "You're in Aphrodite energy — the lover, the magnetic force. This is your time to connect, express, and let your light be seen. You are radiant — own it.",
  },
  hecate: {
    key: 'hecate',
    phase: 4,
    name: 'Hecate',
    title: 'The Wisdom',
    subtitle: 'Boundaries, review, release',
    emoji: '🌘',
    colorToken: 'hecate',
    colorHex: '#7C3AED',
    gradient: 'from-hecate-600/20 via-hecate-500/10 to-transparent',
    description:
      "You're in Hecate energy — the wise one, the keeper of thresholds. This is your time to set boundaries, review what's served you, and release what hasn't.",
  },
}

export const ARCHETYPE_ORDER: readonly string[] = [
  'persephone',
  'artemis',
  'aphrodite',
  'hecate',
] as const

export function getArchetypeByPhase(phase: 1 | 2 | 3 | 4): ArchetypeData {
  return ARCHETYPES[ARCHETYPE_ORDER[phase - 1]]
}
