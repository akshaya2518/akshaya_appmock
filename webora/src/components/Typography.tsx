import React from 'react';
import { Text, type TextProps } from 'react-native';
import { useTheme, type typography as typographyTokens } from '../theme';

type Variant = keyof typeof typographyTokens;
type ColorTone = 'default' | 'secondary' | 'muted' | 'cyan' | 'onPrimary';

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: ColorTone;
};

export function AppText({
  variant = 'body',
  tone = 'default',
  style,
  ...rest
}: AppTextProps) {
  const { theme } = useTheme();
  const color = {
    default: theme.colors.text,
    secondary: theme.colors.textSecondary,
    muted: theme.colors.textMuted,
    cyan: theme.colors.cyan,
    onPrimary: theme.colors.textOnPrimary,
  }[tone];

  return <Text style={[theme.typography[variant], { color }, style]} {...rest} />;
}
