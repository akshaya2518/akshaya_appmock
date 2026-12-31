export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  // Brand
  navy: string;
  navyLight: string;
  cyan: string;
  cyanMuted: string;
  cyanGlow: string;
  // Surfaces
  background: string;
  surface: string;
  surfaceAlt: string;
  // Text
  text: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  textOnCyan: string;
  // Borders
  border: string;
  borderStrong: string;
  // Semantic
  success: string;
  warning: string;
  error: string;
  info: string;
}

export const lightColors: ThemeColors = {
  navy: '#0A192F',
  navyLight: '#172A45',
  cyan: '#00B8D9',
  cyanMuted: '#E0F7FC',
  cyanGlow: 'rgba(0, 184, 217, 0.16)',
  background: '#F4F7FB',
  surface: '#FFFFFF',
  surfaceAlt: '#EBF1F8',
  text: '#0A192F',
  textSecondary: '#334E68',
  textMuted: '#627D98',
  textOnPrimary: '#FFFFFF',
  textOnCyan: '#041221',
  border: '#D6E0EC',
  borderStrong: '#B5C5D8',
  success: '#0EA571',
  warning: '#E59A00',
  error: '#E11D48',
  info: '#00B8D9',
};

export const darkColors: ThemeColors = {
  navy: '#071324',
  navyLight: '#112240',
  cyan: '#00E5FF',
  cyanMuted: 'rgba(0, 229, 255, 0.12)',
  cyanGlow: 'rgba(0, 229, 255, 0.25)',
  background: '#050D1A',
  surface: '#0C1B33',
  surfaceAlt: '#132744',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#7B93B4',
  textOnPrimary: '#050D1A',
  textOnCyan: '#050D1A',
  border: '#1B3355',
  borderStrong: '#284B7A',
  success: '#10B981',
  warning: '#FBBF24',
  error: '#FB7185',
  info: '#00E5FF',
};

// Backwards-compatible default palette reference
export const colors = darkColors;
