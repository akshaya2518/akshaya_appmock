import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { AppText } from './Typography';

type InputProps = TextInputProps & {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
  isPassword?: boolean;
};

export function Input({
  label,
  icon,
  error,
  isPassword = false,
  style,
  ...rest
}: InputProps) {
  const { theme } = useTheme();
  const { colors, radii } = theme;
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={styles.wrapper}>
      <AppText variant="label" tone="secondary">
        {label}
      </AppText>
      <View
        style={[
          styles.field,
          {
            backgroundColor: colors.surfaceAlt,
            borderColor: error ? colors.error : colors.border,
            borderRadius: radii.md,
          },
        ]}
      >
        {icon ? (
          <Ionicons name={icon} size={18} color={colors.textMuted} />
        ) : null}
        <TextInput
          style={[styles.input, { color: colors.text }, style]}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword ? hidden : false}
          autoCapitalize={isPassword ? 'none' : rest.autoCapitalize}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
          >
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.cyan}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="bodySmall" style={{ color: colors.error }}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
});
