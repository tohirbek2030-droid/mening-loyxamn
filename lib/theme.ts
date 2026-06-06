/** App-wide design tokens */
export const COLORS = {
  primary: '#6C63FF',
  primaryLight: '#8B85FF',
  primaryDark: '#5A52D5',
  orange: '#FF7043',
  orangeLight: '#FFB399',
  cyan: '#26C6DA',
  yellow: '#FFA726',
  green: '#66BB6A',
  purple: '#AB47BC',
} as const

export const DARK_COLORS = {
  primary: '#7C74FF',
  primaryLight: '#9B95FF',
  primaryDark: '#6C63FF',
  orange: '#FF8A65',
  cyan: '#4DD0E1',
  yellow: '#FFB74D',
  green: '#81C784',
} as const

/** Team colors for charts */
export const TEAM_COLORS = {
  marketing: COLORS.yellow,
  hr: COLORS.orange,
  developers: COLORS.cyan,
  design: COLORS.primary,
} as const

/** Stat card accent colors */
export const STAT_PALETTES = {
  top10:   { bg: '#FFF3E0', dark: '#2A1F10', value: COLORS.orange },
  onboard: { bg: '#EDE7F6', dark: '#1E1A30', value: COLORS.primary },
  clients: { bg: '#E1F5FE', dark: '#0F1E2A', value: '#0288D1' },
} as const

export type ThemeMode = 'light' | 'dark' | 'system'
