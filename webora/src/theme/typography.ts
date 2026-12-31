import type { TextStyle } from 'react-native';

export const fontWeights = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const typography = {
  display: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -0.5,
  } satisfies TextStyle,
  h1: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.3,
  } satisfies TextStyle,
  h2: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: fontWeights.bold,
  } satisfies TextStyle,
  h3: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: fontWeights.semibold,
  } satisfies TextStyle,
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: fontWeights.regular,
  } satisfies TextStyle,
  bodySmall: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: fontWeights.regular,
  } satisfies TextStyle,
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.4,
  } satisfies TextStyle,
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeights.bold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  } satisfies TextStyle,
  button: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: fontWeights.bold,
    letterSpacing: 0.3,
  } satisfies TextStyle,
};
