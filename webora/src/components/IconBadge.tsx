import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';

type IconBadgeProps = {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  containerSize?: number;
  tone?: 'cyan' | 'navy' | 'success' | 'warning' | 'error';
  style?: ViewStyle;
};

export function IconBadge({
  name,
  size = 22,
  containerSize = 44,
  tone = 'cyan',
  style,
}: IconBadgeProps) {
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const palette = {
    cyan: { bg: colors.cyanMuted, fg: colors.cyan },
    navy: { bg: colors.navyLight, fg: '#FFFFFF' },
    success: { bg: 'rgba(16, 185, 129, 0.14)', fg: colors.success },
    warning: { bg: 'rgba(251, 191, 36, 0.14)', fg: colors.warning },
    error: { bg: 'rgba(251, 113, 133, 0.14)', fg: colors.error },
  }[tone];

  return (
    <View
      style={[
        styles.container,
        {
          width: containerSize,
          height: containerSize,
          borderRadius: radii.sm,
          backgroundColor: palette.bg,
        },
        style,
      ]}
    >
      <Ionicons name={name} size={size} color={palette.fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
