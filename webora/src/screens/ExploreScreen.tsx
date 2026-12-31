import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, ScreenContainer } from '../components';
import { colors, spacing } from '../theme';

const MODULES = [
  {
    title: 'src/components',
    subtitle: 'Reusable UI building blocks across screens',
    icon: 'cube-outline' as const,
  },
  {
    title: 'src/navigation',
    subtitle: 'Typed stack and bottom tab navigators',
    icon: 'git-branch-outline' as const,
  },
  {
    title: 'src/screens',
    subtitle: 'Top-level screen views for each route',
    icon: 'phone-portrait-outline' as const,
  },
  {
    title: 'src/services',
    subtitle: 'API clients and external integrations',
    icon: 'cloud-outline' as const,
  },
  {
    title: 'src/hooks & src/utils',
    subtitle: 'Shared custom hooks and helper functions',
    icon: 'construct-outline' as const,
  },
];

export function ExploreScreen() {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Structure</Text>
        <Text style={styles.subtitle}>
          Key folders organized for scalable React Native development.
        </Text>
      </View>
      <View style={styles.list}>
        {MODULES.map((mod) => (
          <Card
            key={mod.title}
            title={mod.title}
            subtitle={mod.subtitle}
            icon={mod.icon}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  list: {
    gap: spacing.sm,
  },
});
