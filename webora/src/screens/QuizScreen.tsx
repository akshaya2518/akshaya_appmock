import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
} from '../components';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { useAuth } from '../context/AuthContext';
import { recordQuizAttempt } from '../services';
import { useTheme } from '../theme';

export function QuizScreen() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[index];
  const progressPercent = ((index + (selectedOption !== null ? 1 : 0)) / total) * 100;

  const handleSelect = (optIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index === total - 1) {
      void recordQuizAttempt(score, total, user?.uid);
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  const handleRetry = () => {
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / total) * 100);
    const verdict =
      percent >= 80
        ? 'Excellent cybersecurity awareness!'
        : percent >= 60
          ? 'Good job! Review a few topics to master safe browsing.'
          : 'Keep practicing! Revisit the Learning Center and retry.';

    return (
      <ScreenContainer scrollable>
        <Card variant="accent">
          <View style={styles.center}>
            <IconBadge name="trophy-outline" tone="cyan" containerSize={56} size={30} />
            <AppText variant="overline" tone="cyan">
              Quiz Complete
            </AppText>
            <AppText variant="display" style={styles.whiteText}>
              {score} / {total}
            </AppText>
            <AppText variant="h3" style={{ color: colors.cyan }}>
              {percent}%
            </AppText>
            <AppText variant="bodySmall" style={styles.mutedLightCenter}>
              {verdict}
            </AppText>
          </View>
        </Card>

        <Button
          title="Retry Quiz"
          icon="refresh-outline"
          size="lg"
          fullWidth
          onPress={handleRetry}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      {/* Progress & Score */}
      <View style={styles.topRow}>
        <AppText variant="overline" tone="cyan">
          Question {index + 1} of {total}
        </AppText>
        <AppText variant="label" tone="secondary">
          Score: {score}
        </AppText>
      </View>

      <View
        style={[
          styles.track,
          { backgroundColor: colors.surfaceAlt, borderRadius: radii.full },
        ]}
      >
        <View
          style={[
            styles.bar,
            {
              width: `${progressPercent}%`,
              backgroundColor: colors.cyan,
              borderRadius: radii.full,
            },
          ]}
        />
      </View>

      {/* Question Card */}
      <Card variant="accent">
        <AppText variant="h3" style={styles.whiteText}>
          {current.question}
        </AppText>
      </Card>

      {/* Options */}
      <View style={styles.options}>
        {current.options.map((option, optIdx) => {
          const isSelected = selectedOption === optIdx;
          const isCorrect = optIdx === current.correctIndex;
          const showResult = selectedOption !== null;

          let borderColor = colors.border;
          let backgroundColor = colors.surface;

          if (showResult && isCorrect) {
            borderColor = colors.success;
            backgroundColor = 'rgba(16, 185, 129, 0.14)';
          } else if (showResult && isSelected && !isCorrect) {
            borderColor = colors.error;
            backgroundColor = 'rgba(251, 113, 133, 0.14)';
          }

          return (
            <Pressable
              key={option}
              onPress={() => handleSelect(optIdx)}
              disabled={showResult}
              style={[
                styles.option,
                {
                  borderColor,
                  backgroundColor,
                  borderRadius: radii.md,
                },
              ]}
            >
              <AppText variant="bodySmall" style={styles.flex}>
                {option}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {/* Instant Feedback & Explanation */}
      {selectedOption !== null ? (
        <Card>
          <View style={styles.feedback}>
            <AppText
              variant="overline"
              style={{
                color:
                  selectedOption === current.correctIndex
                    ? colors.success
                    : colors.error,
              }}
            >
              {selectedOption === current.correctIndex ? 'Correct!' : 'Incorrect'}
            </AppText>
            <AppText variant="bodySmall" tone="secondary">
              {current.explanation}
            </AppText>
            <Button
              title={index === total - 1 ? 'View Results' : 'Next Question'}
              iconRight="arrow-forward-outline"
              fullWidth
              onPress={handleNext}
            />
          </View>
        </Card>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: {
    height: 8,
    overflow: 'hidden',
    width: '100%',
  },
  bar: {
    height: '100%',
  },
  options: {
    gap: 10,
  },
  option: {
    borderWidth: 1.5,
    padding: 14,
  },
  feedback: {
    gap: 10,
  },
  center: {
    alignItems: 'center',
    gap: 8,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLightCenter: {
    color: '#CBD5E1',
    textAlign: 'center',
  },
});
