import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, ScreenContainer } from '../components';
import { APP_CONFIG } from '../constants/app';
import { colors, radii, spacing } from '../theme';

export function ProfileScreen() {
  return (
    <ScreenContainer scrollable>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="globe-outline" size={32} color={colors.surface} />
        </View>
        <Text style={styles.name}>{APP_CONFIG.name}</Text>
        <Text style={styles.meta}>Version {APP_CONFIG.version}</Text>
      </View>

      <View style={styles.list}>
        <Card
          title="Platform"
          subtitle="Android (Expo Managed Workflow)"
          icon="logo-android"
        />
        <Card
          title="Language"
          subtitle="TypeScript (strict mode)"
          icon="code-slash-outline"
        />
        <Card
          title="Linting"
          subtitle="ESLint with eslint-config-expo"
          icon="checkmark-circle-outline"
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radii.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  list: {
    gap: spacing.sm,
  },
});
