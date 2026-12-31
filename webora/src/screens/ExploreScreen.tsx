import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText, Card, ScreenContainer } from '../components';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';

type HubNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Explore'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function ExploreScreen() {
  const navigation = useNavigation<HubNavProp>();

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <AppText variant="h1">All Webora Modules</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Quick access to every scanning, learning, tracking, and safety tool.
        </AppText>
      </View>

      <AppText variant="overline" tone="cyan">
        Scanning & Reports
      </AppText>
      <View style={styles.list}>
        <Card
          title="Website Scanner"
          subtitle="Validate URLs and run risk analysis"
          icon="scan-outline"
          variant="accent"
          onPress={() => navigation.navigate('Home')}
        />
        <Card
          title="Scan History & Reports"
          subtitle="Search, filter, reopen & share PDF reports"
          icon="time-outline"
          onPress={() => navigation.navigate('ScanHistory')}
        />
      </View>

      <AppText variant="overline" tone="cyan">
        Learning & Practice
      </AppText>
      <View style={styles.list}>
        <Card
          title="Cybersecurity Learning Center"
          subtitle="7 lessons with examples & prevention tips"
          icon="school-outline"
          onPress={() => navigation.navigate('LearningCenter')}
        />
        <Card
          title="Domain & HTTPS Awareness"
          subtitle="Structure, subdomains, SSL/TLS & impersonation"
          icon="shield-half-outline"
          onPress={() => navigation.navigate('DomainAwareness')}
        />
        <Card
          title="Website Awareness Simulator"
          subtitle="Spot warning signs on fictional URL previews"
          icon="game-controller-outline"
          onPress={() => navigation.navigate('Simulator')}
        />
        <Card
          title="Cybersecurity Quiz"
          subtitle="30 multiple-choice questions with explanations"
          icon="help-circle-outline"
          onPress={() => navigation.navigate('Quiz')}
        />
      </View>

      <AppText variant="overline" tone="cyan">
        Progress & Safety
      </AppText>
      <View style={styles.list}>
        <Card
          title="Learning Progress"
          subtitle="Completed lessons, scores, badges & streaks"
          icon="stats-chart-outline"
          onPress={() => navigation.navigate('Progress')}
        />
        <Card
          title="Personal Reference Library"
          subtitle="Saved bookmarks & offline reading"
          icon="bookmarks-outline"
          onPress={() => navigation.navigate('Library')}
        />
        <Card
          title="Safety Guidelines & Reporting"
          subtitle="OTP safety, evidence & Indian helpline 1930"
          icon="shield-checkmark-outline"
          onPress={() => navigation.navigate('SafetyGuidelines')}
        />
        <Card
          title="Awareness Notifications"
          subtitle="Daily tips, learning & quiz reminders"
          icon="notifications-outline"
          onPress={() => navigation.navigate('Notifications')}
        />
        <Card
          title="Profile & Settings"
          subtitle="Account, theme, language & legal pages"
          icon="settings-outline"
          onPress={() => navigation.navigate('Profile')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  list: {
    gap: 10,
  },
});
