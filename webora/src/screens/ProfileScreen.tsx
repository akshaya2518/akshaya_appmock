import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Button,
  Card,
  Input,
  ScreenContainer,
} from '../components';
import { APP_CONFIG } from '../constants/app';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../theme';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';

type ProfileNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Profile'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const LANGUAGES = ['English', 'தமிழ் (Tamil)', 'हिन्दी (Hindi)'] as const;
const LANG_KEY = '@webora/language';

export function ProfileScreen() {
  const navigation = useNavigation<ProfileNavProp>();
  const { theme, toggleTheme } = useTheme();
  const { user, isGuest, logout, updateDisplayName, deleteAccount } = useAuth();
  const { colors, radii, spacing } = theme;

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.displayName ?? '');
  const [savingName, setSavingName] = useState(false);
  const [language, setLanguage] = useState<string>(LANGUAGES[0]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    AsyncStorage.getItem(LANG_KEY)
      .then((val) => {
        if (val) setLanguage(val);
      })
      .catch(() => {});
  }, []);

  const handleLanguageSelect = async (lang: string) => {
    setLanguage(lang);
    try {
      await AsyncStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore non-critical storage write errors.
    }
    setStatus(`Language preference set to ${lang}.`);
  };

  const handleSaveName = async () => {
    if (!nameInput.trim()) {
      setStatus('Display name cannot be empty.');
      return;
    }
    setSavingName(true);
    setStatus('');
    try {
      await updateDisplayName(nameInput.trim());
      setEditing(false);
      setStatus('Profile name updated.');
    } catch {
      setStatus('Unable to update profile name right now.');
    } finally {
      setSavingName(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your Webora account. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAccount();
            } catch {
              setStatus(
                'Account deletion requires a recent login. Please sign out, log in again, and retry.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer scrollable>
      {/* Profile Header */}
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
        <View
          style={[
            styles.avatar,
            { backgroundColor: colors.navy, borderColor: colors.cyan },
          ]}
        >
          <Ionicons name="shield-checkmark" size={32} color={colors.cyan} />
        </View>
        <AppText variant="h2">
          {isGuest ? 'Guest User' : user?.displayName || APP_CONFIG.name}
        </AppText>
        <AppText variant="bodySmall" tone="secondary">
          {isGuest
            ? 'Guest Mode'
            : user?.email ?? `Version ${APP_CONFIG.version}`}{' '}
          • {theme.isDark ? 'Dark Theme' : 'Light Theme'}
        </AppText>

        {!isGuest && !editing ? (
          <Button
            title="Edit Profile"
            variant="secondary"
            size="sm"
            icon="create-outline"
            onPress={() => {
              setNameInput(user?.displayName ?? '');
              setEditing(true);
            }}
            style={styles.topMargin}
          />
        ) : null}

        {!isGuest && editing ? (
          <View style={styles.editBox}>
            <Input
              label="Display Name"
              placeholder="Enter your name"
              icon="person-outline"
              value={nameInput}
              onChangeText={setNameInput}
            />
            <View style={styles.editActions}>
              <Button
                title="Save"
                size="sm"
                loading={savingName}
                onPress={handleSaveName}
                style={styles.flex}
              />
              <Button
                title="Cancel"
                variant="outline"
                size="sm"
                onPress={() => setEditing(false)}
                style={styles.flex}
              />
            </View>
          </View>
        ) : null}
      </View>

      {status ? (
        <AppText variant="bodySmall" tone="cyan" style={styles.centerText}>
          {status}
        </AppText>
      ) : null}

      {/* Appearance & Language */}
      <AppText variant="h3">Preferences</AppText>
      <Card>
        <View style={styles.section}>
          <Button
            title={theme.isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            icon={theme.isDark ? 'sunny-outline' : 'moon-outline'}
            fullWidth
            onPress={toggleTheme}
          />
          <AppText variant="overline" tone="cyan">
            Language Preference
          </AppText>
          <View style={styles.langRow}>
            {LANGUAGES.map((lang) => {
              const active = language === lang;
              return (
                <Pressable
                  key={lang}
                  onPress={() => handleLanguageSelect(lang)}
                  style={[
                    styles.pill,
                    {
                      backgroundColor: active ? colors.cyan : colors.surfaceAlt,
                      borderColor: active ? colors.cyan : colors.border,
                      borderRadius: radii.full,
                    },
                  ]}
                >
                  <AppText
                    variant="label"
                    style={{
                      color: active ? colors.textOnCyan : colors.textSecondary,
                    }}
                  >
                    {lang}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Card>

      {/* Settings Navigation */}
      <View style={styles.list}>
        <Card
          title="Notification Settings"
          subtitle="Manage daily tips, learning & quiz reminders"
          icon="notifications-outline"
          onPress={() => navigation.navigate('Notifications')}
        />
        <Card
          title="Account Verification"
          subtitle={
            isGuest
              ? 'Sign in for full account sync'
              : user?.emailVerified
                ? 'Email verified'
                : 'Pending verification'
          }
          icon={
            user?.emailVerified
              ? 'checkmark-circle-outline'
              : 'mail-unread-outline'
          }
        />
      </View>

      {/* Legal & About */}
      <AppText variant="h3">Legal & About</AppText>
      <View style={styles.list}>
        <Card
          title="Privacy Policy"
          subtitle="How Webora handles local scan & progress data"
          icon="lock-closed-outline"
          onPress={() =>
            navigation.navigate('Details', {
              id: 'privacy-policy',
              title: 'Privacy Policy',
              description:
                'Webora stores scan history, bookmarks, language preferences, and learning progress locally on your device using AsyncStorage. Authentication is powered by Firebase when signed in. Webora does not collect credentials from scanned websites or sell personal data.',
            })
          }
        />
        <Card
          title="Terms of Service"
          subtitle="Educational usage terms & limitations"
          icon="document-text-outline"
          onPress={() =>
            navigation.navigate('Details', {
              id: 'terms',
              title: 'Terms of Service',
              description:
                'Webora is an educational cybersecurity awareness application. Website risk scores and indicators are heuristic estimates only, not legal guarantees or confirmed fraud determinations. Always verify critical websites and report active cyber fraud to official authorities (1930 / cybercrime.gov.in in India).',
            })
          }
        />
        <Card
          title="About Webora"
          subtitle={`Version ${APP_CONFIG.version} • React Native & Expo`}
          icon="information-circle-outline"
          onPress={() =>
            navigation.navigate('Details', {
              id: 'about',
              title: 'About Webora',
              description: `${APP_CONFIG.name} v${APP_CONFIG.version}\n\n${APP_CONFIG.tagline}.\n\nBuilt with React Native, Expo, TypeScript, Firebase Auth, and a navy/white/cyan cybersecurity design system.`,
            })
          }
        />
      </View>

      {/* Account Actions */}
      <View style={styles.list}>
        <Button
          title={isGuest ? 'Exit Guest Mode' : 'Logout'}
          variant="outline"
          icon="log-out-outline"
          fullWidth
          onPress={logout}
        />
        {!isGuest ? (
          <Button
            title="Delete Account"
            variant="ghost"
            icon="trash-outline"
            fullWidth
            onPress={handleDeleteAccount}
          />
        ) : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
  topMargin: {
    marginTop: 8,
  },
  editBox: {
    width: '100%',
    gap: 10,
    marginTop: 10,
  },
  editActions: {
    flexDirection: 'row',
    gap: 10,
  },
  section: {
    gap: 12,
  },
  langRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  list: {
    gap: 10,
  },
  centerText: {
    textAlign: 'center',
  },
});
