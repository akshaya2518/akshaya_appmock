import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
} from '../components';
import { APP_CONFIG } from '../constants/app';
import { useResponsive } from '../hooks';
import { useTheme } from '../theme';
import type { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MODULES = [
  {
    id: 'threat-monitor',
    title: 'Threat Monitor',
    subtitle: 'Real-time anomaly & intrusion alerts',
    icon: 'pulse-outline' as const,
    description:
      'Monitors incoming traffic patterns and surfaces high-priority security anomalies using high-contrast navy and cyan visual hierarchy.',
  },
  {
    id: 'access-control',
    title: 'Zero-Trust Access',
    subtitle: 'Identity verification & session guard',
    icon: 'finger-print-outline' as const,
    description:
      'Enforces strict verification on every request with clear status indicators, accessible typography, and responsive cards.',
  },
  {
    id: 'encryption',
    title: 'Vault Encryption',
    subtitle: 'End-to-end key & token management',
    icon: 'lock-closed-outline' as const,
    description:
      'Built on consistent design tokens supporting both light and dark cybersecurity themes across phone and tablet screens.',
  },
];

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { theme, toggleTheme } = useTheme();
  const { isTablet } = useResponsive();

  return (
    <ScreenContainer scrollable>
      <View
        style={[
          styles.hero,
          {
            backgroundColor: theme.colors.navy,
            borderColor: theme.colors.cyan,
            borderRadius: theme.radii.lg,
            padding: theme.spacing.lg,
          },
        ]}
      >
        <View style={styles.heroTop}>
          <IconBadge name="shield-checkmark" tone="cyan" containerSize={48} size={26} />
          <Button
            title={theme.isDark ? 'Light' : 'Dark'}
            variant="ghost"
            size="sm"
            icon={theme.isDark ? 'sunny-outline' : 'moon-outline'}
            onPress={toggleTheme}
          />
        </View>
        <AppText variant="overline" tone="cyan">
          Cybersecurity Command Center
        </AppText>
        <AppText variant="display" style={styles.heroTitle}>
          {APP_CONFIG.name}
        </AppText>
        <AppText variant="body" style={styles.heroSubtitle}>
          Secure, high-contrast UI design system crafted with navy blue, white, and cyan.
        </AppText>
        <View style={[styles.actions, isTablet && styles.actionsRow]}>
          <Button
            title="Inspect System"
            icon="layers-outline"
            onPress={() =>
              navigation.navigate('Details', {
                id: 'design-system',
                title: 'Webora Design System',
                description:
                  'Includes light/dark themes, typography scale, reusable buttons, cards, icon badges, and responsive layout hooks.',
              })
            }
          />
          <Button
            title={theme.isDark ? 'Switch to Light' : 'Switch to Dark'}
            variant="outline"
            icon="color-palette-outline"
            onPress={toggleTheme}
          />
        </View>
      </View>

      <AppText variant="h3">Security Modules</AppText>
      <View style={styles.list}>
        {MODULES.map((item) => (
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
    borderWidth: 1,
    gap: 10,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  heroTitle: {
    color: '#FFFFFF',
  },
  heroSubtitle: {
    color: '#CBD5E1',
  },
  actions: {
    gap: 10,
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: 'row',
  },
  list: {
    gap: 10,
  },
});
