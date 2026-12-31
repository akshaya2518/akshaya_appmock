import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card, ScreenContainer } from '../components';
import { APP_CONFIG } from '../constants/app';
import { colors, radii, spacing } from '../theme';
import type { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const QUICK_ITEMS = [
  {
    id: 'architecture',
    title: 'Project Architecture',
    subtitle: 'Clean feature-ready folder structure',
    icon: 'layers-outline' as const,
    description:
      'Webora uses a modular src/ structure separating navigation, screens, reusable components, theme tokens, constants, hooks, services, types, and utilities.',
  },
  {
    id: 'navigation',
    title: 'Navigation Setup',
    subtitle: 'Bottom tabs + native stack navigator',
    icon: 'navigate-outline' as const,
    description:
      'Configured with React Navigation v7 using a typed RootStackNavigator wrapping a BottomTabNavigator for Home, Explore, and Profile tabs.',
  },
  {
    id: 'typescript',
    title: 'TypeScript & ESLint',
    subtitle: 'Strict typing and Expo lint rules',
    icon: 'shield-checkmark-outline' as const,
    description:
      'Strict TypeScript mode is enabled in tsconfig.json, and ESLint is configured with eslint-config-expo to keep code quality consistent.',
  },
];

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ScreenContainer scrollable>
      <View style={styles.hero}>
        <Text style={styles.badge}>ANDROID • EXPO • TYPESCRIPT</Text>
        <Text style={styles.title}>Welcome to {APP_CONFIG.name}</Text>
        <Text style={styles.subtitle}>{APP_CONFIG.tagline}</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Overview</Text>
      <View style={styles.list}>
        {QUICK_ITEMS.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            subtitle={item.subtitle}
            icon={item.icon}
            onPress={() =>
              navigation.navigate('Details', {
                id: item.id,
                title: item.title,
                description: item.description,
              })
            }
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  badge: {
    color: colors.primaryLight,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: colors.surface,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.primaryLight,
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xs,
  },
  list: {
    gap: spacing.sm,
  },
});
