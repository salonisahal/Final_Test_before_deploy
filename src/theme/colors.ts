export const colors = {
  primary: '#EF4444',
  primaryDark: '#B91C1C',
  primaryLight: '#FCA5A5',
  accent: '#F87171',
  background: '#0B0B0F',
  surface: '#14141A',
  card: '#1B1B22',
  border: '#2A2A33',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5F5',
  textDisabled: '#6B7280',
  textInverse: '#0B0B0F',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#38BDF8',
  shadowColor: '#000000',
} as const;

export type Colors = typeof colors;
