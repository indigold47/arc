import type { ArchetypeKey } from '@/types'

export interface PhaseTheme {
  // Backgrounds
  bg50: string
  bg100: string
  bg600: string
  // Text
  text700: string
  // Borders
  border300: string
  border400: string
  // Chips & dots
  chipBg: string
  dotBg: string
  // Input focus
  focusBorder: string
  focusRing: string
  // Button: primary variant
  btnPrimary: string
  // Button: secondary variant
  btnSecondary: string
  // Button: ghost variant
  btnGhost: string
}

const themes: Record<ArchetypeKey | 'default', PhaseTheme> = {
  default: {
    bg50: 'bg-persephone-50',
    bg100: 'bg-persephone-100',
    bg600: 'bg-persephone-600',
    text700: 'text-persephone-700',
    border300: 'border-persephone-300',
    border400: 'border-persephone-400',
    chipBg: 'bg-persephone-600',
    dotBg: 'bg-persephone-600',
    focusBorder: 'focus:border-persephone-500',
    focusRing: 'focus:ring-persephone-500/30',
    btnPrimary: 'bg-persephone-900 hover:bg-persephone-950 text-white shadow-sm focus-visible:ring-persephone-500',
    btnSecondary: 'border-2 border-persephone-300 text-persephone-700 hover:bg-persephone-50 focus-visible:ring-persephone-500',
    btnGhost: 'text-persephone-700 hover:bg-persephone-50 focus-visible:ring-persephone-500',
  },
  persephone: {
    bg50: 'bg-persephone-50',
    bg100: 'bg-persephone-100',
    bg600: 'bg-persephone-600',
    text700: 'text-persephone-700',
    border300: 'border-persephone-300',
    border400: 'border-persephone-400',
    chipBg: 'bg-persephone-600',
    dotBg: 'bg-persephone-600',
    focusBorder: 'focus:border-persephone-500',
    focusRing: 'focus:ring-persephone-500/30',
    btnPrimary: 'bg-persephone-600 hover:bg-persephone-700 text-white shadow-sm focus-visible:ring-persephone-500',
    btnSecondary: 'border-2 border-persephone-300 text-persephone-700 hover:bg-persephone-50 focus-visible:ring-persephone-500',
    btnGhost: 'text-persephone-700 hover:bg-persephone-50 focus-visible:ring-persephone-500',
  },
  artemis: {
    bg50: 'bg-artemis-50',
    bg100: 'bg-artemis-100',
    bg600: 'bg-artemis-600',
    text700: 'text-artemis-700',
    border300: 'border-artemis-300',
    border400: 'border-artemis-400',
    chipBg: 'bg-artemis-600',
    dotBg: 'bg-artemis-600',
    focusBorder: 'focus:border-artemis-500',
    focusRing: 'focus:ring-artemis-500/30',
    btnPrimary: 'bg-artemis-600 hover:bg-artemis-700 text-white shadow-sm focus-visible:ring-artemis-500',
    btnSecondary: 'border-2 border-artemis-300 text-artemis-700 hover:bg-artemis-50 focus-visible:ring-artemis-500',
    btnGhost: 'text-artemis-700 hover:bg-artemis-50 focus-visible:ring-artemis-500',
  },
  aphrodite: {
    bg50: 'bg-aphrodite-50',
    bg100: 'bg-aphrodite-100',
    bg600: 'bg-aphrodite-600',
    text700: 'text-aphrodite-700',
    border300: 'border-aphrodite-300',
    border400: 'border-aphrodite-400',
    chipBg: 'bg-aphrodite-600',
    dotBg: 'bg-aphrodite-600',
    focusBorder: 'focus:border-aphrodite-500',
    focusRing: 'focus:ring-aphrodite-500/30',
    btnPrimary: 'bg-aphrodite-600 hover:bg-aphrodite-700 text-white shadow-sm focus-visible:ring-aphrodite-500',
    btnSecondary: 'border-2 border-aphrodite-300 text-aphrodite-700 hover:bg-aphrodite-50 focus-visible:ring-aphrodite-500',
    btnGhost: 'text-aphrodite-700 hover:bg-aphrodite-50 focus-visible:ring-aphrodite-500',
  },
  hecate: {
    bg50: 'bg-hecate-50',
    bg100: 'bg-hecate-100',
    bg600: 'bg-hecate-600',
    text700: 'text-hecate-700',
    border300: 'border-hecate-300',
    border400: 'border-hecate-400',
    chipBg: 'bg-hecate-600',
    dotBg: 'bg-hecate-600',
    focusBorder: 'focus:border-hecate-500',
    focusRing: 'focus:ring-hecate-500/30',
    btnPrimary: 'bg-hecate-600 hover:bg-hecate-700 text-white shadow-sm focus-visible:ring-hecate-500',
    btnSecondary: 'border-2 border-hecate-300 text-hecate-700 hover:bg-hecate-50 focus-visible:ring-hecate-500',
    btnGhost: 'text-hecate-700 hover:bg-hecate-50 focus-visible:ring-hecate-500',
  },
}

export function getPhaseTheme(phaseColor?: string): PhaseTheme {
  if (phaseColor && phaseColor in themes) {
    return themes[phaseColor as ArchetypeKey]
  }
  return themes.default
}
