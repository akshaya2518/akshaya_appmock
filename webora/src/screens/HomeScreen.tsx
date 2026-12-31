import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
  UrlScannerInput,
} from '../components';
import { useAuth } from '../context/AuthContext';
import { useResponsive } from '../hooks';
import { useTheme } from '../theme';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';
import { analyzeUrl, INITIAL_SCANS, type ScanResult } from '../utils';

type DashboardNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const LEARNING_RESOURCES = [
  {
    id: 'phishing-basics',
    title: 'Spotting Phishing URLs',
    subtitle: 'Learn how attackers spoof trusted domains',
    icon: 'book-outline' as const,
    description:
      'Check the root domain before the first slash, watch for misspelled brand names (like paypa1.com), and be cautious with unexpected login links.',
  },
  {
    id: 'https-guide',
    title: 'HTTPS & Certificates',
    subtitle: 'Understand encrypted connections safely',
    icon: 'lock-closed-outline' as const,
    description:
      'HTTPS encrypts traffic between your device and the website. Always look for HTTPS on sensitive forms, though remember phishing sites can also use HTTPS.',
  },
];

const SAFETY_TIPS = [
  'Never enter passwords from links inside urgent emails or SMS messages.',
  'Verify the exact domain spelling before signing in to banking or work portals.',
  'Enable two-factor authentication (2FA) on all critical accounts.',
];

export function HomeScreen() {
  const navigation = useNavigation<DashboardNavProp>();
  const { user, isGuest } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { isTablet } = useResponsive();
  const { colors, radii, spacing } = theme;

  const [latestResult, setLatestResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<ScanResult[]>(INITIAL_SCANS);

  const displayName = isGuest
    ? 'Guest'
    : user?.displayName?.split(' ')[0] || 'Guardian';

  const handleScanUrl = (normalizedUrl: string) => {
    const result = analyzeUrl(normalizedUrl);
    setLatestResult(result);
    setRecentScans((prev) => [result, ...prev.slice(0, 4)]);
    navigation.navigate('Analysis', { url: normalizedUrl });
  };

  const getRiskTone = (risk: ScanResult['risk']) => {
    if (risk === 'safe') return 'success' as const;
    if (risk === 'suspicious') return 'warning' as const;
    return 'error' as const;
  };

  const getRiskIcon = (risk: ScanResult['risk']) => {
    if (risk === 'safe') return 'checkmark-circle-outline' as const;
    if (risk === 'suspicious') return 'warning-outline' as const;
    return 'alert-circle-outline' as const;
  };

  return (
    <ScreenContainer scrollable>
      {/* Welcome Banner */}
      <View
        style={[
          styles.hero,
          {
            backgroundColor: colors.navy,
            borderColor: colors.cyan,
            borderRadius: radii.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <View style={styles.heroTop}>
          <View style={styles.heroIdentity}>
            <IconBadge name="shield-checkmark" tone="cyan" containerSize={44} size={24} />
            <View>
              <AppText variant="overline" tone="cyan">
                Webora Dashboard
              </AppText>
              <AppText variant="h2" style={styles.heroTitle}>
                Welcome, {displayName}
              </AppText>
            </View>
          </View>
          <Button
            title={theme.isDark ? 'Light' : 'Dark'}
            variant="ghost"
            size="sm"
            icon={theme.isDark ? 'sunny-outline' : 'moon-outline'}
            onPress={toggleTheme}
          />
        </View>
        <AppText variant="bodySmall" style={styles.heroSubtitle}>
          Scan websites for phishing indicators, review recent checks, and sharpen your safe browsing habits.
        </AppText>
      </View>

      {/* Website Scanner */}
      <Card>
        <View style={styles.sectionStack}>
          <AppText variant="overline" tone="cyan">
            Website Scanner
          </AppText>
          <UrlScannerInput
            onScan={(parsed) => handleScanUrl(parsed.normalizedUrl)}
          />

          {latestResult ? (
            <View
              style={[
                styles.resultBox,
                {
                  backgroundColor: colors.surfaceAlt,
                  borderColor: colors.border,
                  borderRadius: radii.md,
                },
              ]}
            >
              <View style={styles.resultHeader}>
                <IconBadge
                  name={getRiskIcon(latestResult.risk)}
                  tone={getRiskTone(latestResult.risk)}
                  containerSize={36}
                  size={20}
                />
                <View style={styles.flex}>
                  <AppText variant="label" tone="cyan">
                    {latestResult.risk.toUpperCase()} • SCORE {latestResult.score}/100
                  </AppText>
                  <AppText variant="bodySmall" numberOfLines={1}>
                    {latestResult.url}
                  </AppText>
                </View>
              </View>
              <AppText variant="bodySmall" tone="secondary">
                {latestResult.summary}
              </AppText>
            </View>
          ) : null}
        </View>
      </Card>

      {/* Module Navigation */}
      <AppText variant="h3">Application Modules</AppText>
      <View style={[styles.moduleRow, isTablet && styles.moduleRowWide]}>
        <Button
          title="Design System"
          variant="secondary"
          icon="grid-outline"
          onPress={() => navigation.navigate('Explore')}
          style={styles.moduleBtn}
        />
        <Button
          title="Profile & Settings"
          variant="outline"
          icon="person-outline"
          onPress={() => navigation.navigate('Profile')}
          style={styles.moduleBtn}
        />
      </View>

      {/* Recent Scans */}
      <AppText variant="h3">Recent Scans</AppText>
      <View style={styles.list}>
        {recentScans.map((scan) => (
          <Card
            key={scan.id}
            title={scan.url}
            subtitle={`${scan.risk.toUpperCase()} • Score ${scan.score}/100 • ${scan.scannedAt}`}
            icon={getRiskIcon(scan.risk)}
            onPress={() =>
              navigation.navigate('Details', {
                id: 'scan-result',
                title: `Scan: ${scan.risk.toUpperCase()}`,
                description: `${scan.url}\n\n${scan.summary}\n\nFindings:\n- ${scan.indicators.join('\n- ')}`,
              })
            }
          />
        ))}
      </View>

      {/* Learning Resources */}
      <AppText variant="h3">Learning Resources</AppText>
      <View style={styles.list}>
        <Card
          title="Awareness Notifications"
          subtitle="Daily tips, learning & quiz reminder preferences"
          icon="notifications-outline"
          variant="accent"
          onPress={() => navigation.navigate('Notifications')}
        />
        <Card
          title="Personal Reference Library"
          subtitle="Bookmarked articles, guides & offline resources"
          icon="bookmarks-outline"
          onPress={() => navigation.navigate('Library')}
        />
        <Card
          title="Website Scan History"
          subtitle="Search, filter, view reports & manage saved scans"
          icon="time-outline"
          onPress={() => navigation.navigate('ScanHistory')}
        />
        <Card
          title="Safety Guidelines & Reporting"
          subtitle="OTP safety, evidence & official Indian resources (1930)"
          icon="shield-outline"
          onPress={() => navigation.navigate('SafetyGuidelines')}
        />
        <Card
          title="Learning Progress Dashboard"
          subtitle="Completed lessons, quiz scores, badges & streaks"
          icon="stats-chart-outline"
          onPress={() => navigation.navigate('Progress')}
        />
        <Card
          title="Cybersecurity Quiz"
          subtitle="30 multiple-choice questions with instant feedback"
          icon="help-circle-outline"
          onPress={() => navigation.navigate('Quiz')}
        />
        <Card
          title="Website Awareness Simulator"
          subtitle="Practice spotting safe vs. suspicious fictional URLs"
          icon="game-controller-outline"
          onPress={() => navigation.navigate('Simulator')}
        />
        <Card
          title="Cybersecurity Learning Center"
          subtitle="7 lessons: phishing, scams, banking fraud & more"
          icon="school-outline"
          onPress={() => navigation.navigate('LearningCenter')}
        />
        <Card
          title="Domain & HTTPS Awareness"
          subtitle="Structure, subdomains, SSL/TLS & impersonation"
          icon="shield-half-outline"
          onPress={() => navigation.navigate('DomainAwareness')}
        />
        {LEARNING_RESOURCES.map((item) => (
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

      {/* Safety Tips */}
      <Card variant="accent">
        <View style={styles.sectionStack}>
          <AppText variant="overline" tone="cyan">
            Safety Tips
          </AppText>
          {SAFETY_TIPS.map((tip) => (
            <View key={tip} style={styles.tipRow}>
              <AppText variant="bodySmall" tone="cyan">
                •
              </AppText>
              <AppText variant="bodySmall" style={styles.tipText}>
                {tip}
              </AppText>
            </View>
          ))}
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  hero: {
    borderWidth: 1,
    gap: 10,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  heroTitle: {
    color: '#FFFFFF',
  },
  heroSubtitle: {
    color: '#CBD5E1',
  },
  sectionStack: {
    gap: 12,
  },
  resultBox: {
    borderWidth: 1,
    padding: 12,
    gap: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  moduleRow: {
    gap: 10,
  },
  moduleRowWide: {
    flexDirection: 'row',
  },
  moduleBtn: {
    flex: 1,
  },
  list: {
    gap: 10,
  },
  tipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tipText: {
    color: '#E2E8F0',
    flex: 1,
  },
});
