export const lightColors = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F5F5',
  text: '#111111',
  textSecondary: '#707072',
  textMuted: '#757575',
  border: '#E5E5E5',
  separator: '#E5E5E5',
  primary: '#111111',
  onPrimary: '#FFFFFF',
  accent: '#111111',
  accentSoft: '#F5F5F5',
  success: '#007D48',
  danger: '#D33918',
  warning: '#F5A623',
  overlay: 'rgba(0,0,0,0.45)',
  shadow: '#000000',
  tabBar: '#FFFFFF',
} as const;

export const darkColors = {
  background: '#111111',
  surface: '#1A1A1A',
  surfaceSecondary: '#222222',
  text: '#FFFFFF',
  textSecondary: '#B2B2B2',
  textMuted: '#8D8D8D',
  border: '#333333',
  separator: '#333333',
  primary: '#FFFFFF',
  onPrimary: '#111111',
  accent: '#FFFFFF',
  accentSoft: '#222222',
  success: '#1EE075',
  danger: '#FF5A36',
  warning: '#F5A623',
  overlay: 'rgba(0,0,0,0.6)',
  shadow: '#000000',
  tabBar: '#111111',
} as const;

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceSecondary: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  separator: string;
  primary: string;
  onPrimary: string;
  accent: string;
  accentSoft: string;
  success: string;
  danger: string;
  warning: string;
  overlay: string;
  shadow: string;
  tabBar: string;
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 30,
  full: 9999,
} as const;

/** Tipografía bold / athletic (inspirada en retail deportivo) */
export const typography = {
  largeTitle: { fontSize: 36, fontWeight: '900' as const, letterSpacing: -0.8 },
  title1: { fontSize: 28, fontWeight: '800' as const, letterSpacing: -0.6 },
  title2: { fontSize: 22, fontWeight: '800' as const, letterSpacing: -0.4 },
  title3: { fontSize: 18, fontWeight: '700' as const, letterSpacing: -0.2 },
  headline: { fontSize: 16, fontWeight: '700' as const, letterSpacing: -0.2 },
  body: { fontSize: 16, fontWeight: '400' as const, letterSpacing: -0.1 },
  callout: { fontSize: 15, fontWeight: '400' as const, letterSpacing: -0.1 },
  subhead: { fontSize: 14, fontWeight: '500' as const, letterSpacing: 0 },
  footnote: { fontSize: 12, fontWeight: '500' as const, letterSpacing: 0.2 },
  caption1: { fontSize: 12, fontWeight: '400' as const, letterSpacing: 0 },
  caption2: { fontSize: 11, fontWeight: '500' as const, letterSpacing: 0.4 },
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
  },
} as const;
