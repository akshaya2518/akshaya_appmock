import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AppText, Card, IconBadge, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import {
  loadProgress,
  TOTAL_LESSONS,
  type LearningProgress,
} from '../services';
import { useTheme } from '../theme';

export function ProgressScreen() {
  const { user, isGuest } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;
  const [progress, setProgress] = useState<LearningProgress>({
    completedLessons: [],
    quizAttempts: [],
    bestQuizPercent: 0,
    streakDays: 0,
    lastActiveDate: null,
  });

  useFocusEffect(
    useCallback(() => {
      loadProgress(user?.uid).then(setProgress);
    }, [user?.uid])
  );

  const completedCount = progress.completedLessons.length;
  const learningPercent = Math.min(
    100,
    Math.round((completedCount / TOTAL_LESSONS) * 100)
  );

  const badges = [
    {
      id: 'first-lesson',
      title: 'First Lesson',
      subtitle: 'Complete 1 lesson',
      icon: 'book-outline' as const,
      unlocked: completedCount >= 1,
    },
    {
      id: 'cyber-scholar',
      title: 'Cyber Scholar',
      subtitle: `Complete all ${TOTAL_LESSONS} lessons`,
      icon: 'school-outline' as const,
      unlocked: completedCount >= TOTAL_LESSONS,
    },
    {
      id: 'quiz-starter',
      title: 'Quiz Starter',
      subtitle: 'Finish 1 cybersecurity quiz',
      icon: 'help-circle-outline' as const,
      unlocked: progress.quizAttempts.length >= 1,
    },
    {
      id: 'quiz-ace',
      title: 'Quiz Ace',
      subtitle: 'Score 80% or higher',
      icon: 'trophy-outline' as const,
      unlocked: progress.bestQuizPercent >= 80,
    },
    {
      id: 'streak-3',
      title: '3-Day Streak',
      subtitle: 'Learn 3 days in a row',
      icon: 'flame-outline' as const,
      unlocked: progress.streakDays >= 3,
    },
  ];

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            {isGuest ? 'Guest Local Progress' : user?.email ?? 'Your Progress'}
          </AppText>
          <AppText variant="display" style={styles.whiteText}>
            {learningPercent}%
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            {completedCount} of {TOTAL_LESSONS} lessons completed
          </AppText>
          <View
            style={[
              styles.track,
              { backgroundColor: colors.navyLight, borderRadius: radii.full },
            ]}
          >
            <View
              style={[
                styles.bar,
                {
                  width: `${learningPercent}%`,
                  backgroundColor: colors.cyan,
                  borderRadius: radii.full,
                },
              ]}
            />
          </View>
        </View>
      </Card>

      {/* Stats Grid */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <IconBadge name="flame-outline" tone="warning" containerSize={40} size={20} />
          <AppText variant="h2">{progress.streakDays}</AppText>
          <AppText variant="bodySmall" tone="secondary">
            Day Streak
          </AppText>
        </Card>
        <Card style={styles.statCard}>
          <IconBadge name="trophy-outline" tone="success" containerSize={40} size={20} />
          <AppText variant="h2">{progress.bestQuizPercent}%</AppText>
          <AppText variant="bodySmall" tone="secondary">
            Best Quiz
          </AppText>
        </Card>
      </View>

      {/* Achievements & Badges */}
      <AppText variant="h3">Achievements & Badges</AppText>
      <View style={styles.list}>
        {badges.map((badge) => (
          <Card
            key={badge.id}
            variant={badge.unlocked ? 'default' : 'outlined'}
            title={badge.title}
            subtitle={`${badge.subtitle} • ${badge.unlocked ? 'Unlocked' : 'Locked'}`}
            icon={badge.icon}
          />
        ))}
      </View>

      {/* Recent Quiz Scores */}
      <AppText variant="h3">Recent Quiz Scores</AppText>
      {progress.quizAttempts.length === 0 ? (
        <Card variant="outlined">
          <AppText variant="bodySmall" tone="muted">
            No quiz attempts yet. Complete the Cybersecurity Quiz to see your scores here.
          </AppText>
        </Card>
      ) : (
        <View style={styles.list}>
          {progress.quizAttempts.map((attempt, idx) => (
            <Card
              key={`${attempt.date}-${idx}`}
              title={`Score: ${attempt.score}/${attempt.total} (${attempt.percent}%)`}
              subtitle={`Completed on ${attempt.date}`}
              icon="checkmark-done-outline"
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 8,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
  },
  track: {
    height: 10,
    overflow: 'hidden',
    width: '100%',
    marginTop: 4,
  },
  bar: {
    height: '100%',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  list: {
    gap: 10,
  },
});
