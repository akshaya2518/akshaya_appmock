import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText, Button, Card, ScreenContainer } from '../components';
import { APP_CONFIG } from '../constants/app';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme';

export function ProfileScreen() {
  const { theme, toggleTheme } = useTheme();
  const { user, isGuest, logout } = useAuth();
  const { colors, radii, spacing } = theme;

  return (
    <ScreenContainer scrollable>
      <View
        style={[
          styles.profileCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radii.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.navy, borderColor: colors.cyan }]}>
          <Ionicons name="shield-checkmark" size={32} color={colors.cyan} />
        </View>
        <AppText variant="h2">
          {isGuest ? 'Guest User' : user?.displayName || APP_CONFIG.name}
        </AppText>
        <AppText variant="bodySmall" tone="secondary">
          {isGuest ? 'Guest Mode' : user?.email ?? `Version ${APP_CONFIG.version}`} • {theme.isDark ? 'Dark Theme' : 'Light Theme'}
        </AppText>
        <Button
          title={theme.isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          icon={theme.isDark ? 'sunny-outline' : 'moon-outline'}
          onPress={toggleTheme}
          style={styles.themeButton}
        />
      </View>

      <View style={styles.list}>
        <Card
          title="Account Verification"
          subtitle={user?.emailVerified ? 'Email verified' : 'Pending verification'}
          icon={user?.emailVerified ? 'checkmark-circle-outline' : 'mail-unread-outline'}
        />
        <Card
          title="Platform"
          subtitle="Android (Expo Managed Workflow)"
          icon="logo-android"
        />
        <Card
          title="Theme Engine"
          subtitle="Dynamic navy, white & cyan light/dark modes"
          icon="color-palette-outline"
        />
      </View>

      <Button
        title={isGuest ? 'Exit Guest Mode' : 'Logout'}
        variant="outline"
        icon="log-out-outline"
        fullWidth
        onPress={logout}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    borderWidth: 1,
    gap: 6,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 9999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  themeButton: {
    marginTop: 10,
  },
  list: {
    gap: 10,
  },
});
