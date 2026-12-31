import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { IconBadge } from './IconBadge';

type CardVariant = 'default' | 'outlined' | 'accent';

type CardProps = {
  title?: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: CardVariant;
  onPress?: () => void;
  children?: React.ReactNode;
  style?: ViewStyle;
};

export function Card({
  title,
  subtitle,
  icon,
  variant = 'default',
  onPress,
  children,
  style,
}: CardProps) {
  const { theme } = useTheme();
  const { colors, radii, spacing, typography } = theme;

  const containerStyle: ViewStyle = {
    backgroundColor:
      variant === 'accent'
        ? colors.navy
        : variant === 'outlined'
          ? 'transparent'
          : colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor:
      variant === 'accent'
        ? colors.cyan
        : variant === 'outlined'
          ? colors.borderStrong
          : colors.border,
  };

  const titleColor = variant === 'accent' ? '#FFFFFF' : colors.text;
  const subtitleColor = variant === 'accent' ? colors.cyan : colors.textSecondary;

  const content = children ?? (
    <View style={styles.row}>
      {icon ? (
        <IconBadge name={icon} tone={variant === 'accent' ? 'navy' : 'cyan'} />
      ) : null}
      <View style={styles.textContainer}>
        {title ? (
          <Text style={[typography.h3, { color: titleColor }]}>{title}</Text>
        ) : null}
        {subtitle ? (
          <Text style={[typography.bodySmall, { color: subtitleColor }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {onPress ? (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={variant === 'accent' ? colors.cyan : colors.textMuted}
        />
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [containerStyle, pressed && styles.pressed, style]}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={[containerStyle, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  pressed: {
    opacity: 0.82,
  },
});
