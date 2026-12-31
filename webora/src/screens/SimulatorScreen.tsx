import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
} from '../components';
import { useTheme } from '../theme';

type Scenario = {
  id: string;
  title: string;
  url: string;
  message: string;
  isSuspicious: boolean;
  clues: string[];
  explanation: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: 's1',
    title: 'Cloud Drive Storage Notice',
    url: 'https://cloudvault-example.com/settings/storage',
    message: 'Preview card: Official dashboard link accessed from your saved bookmark.',
    isSuspicious: false,
    clues: [
      'Uses HTTPS with a clean root domain.',
      'No urgent threats, strange symbols, or misleading subdomains.',
    ],
    explanation:
      'This fictional example shows a clean, direct URL with a consistent root domain and no phishing indicators.',
  },
  {
    id: 's2',
    title: 'Urgent Account Alert',
    url: 'http://verify-account-alert.xyz/reset-now',
    message: 'Preview card: "Your account will be suspended in 10 minutes! Act immediately."',
    isSuspicious: true,
    clues: [
      'Uses insecure HTTP instead of HTTPS.',
      'Uses a high-risk domain extension (.xyz).',
      'Relies on urgency and sensitive keywords ("verify-account").',
    ],
    explanation:
      'Combining urgency, unencrypted HTTP, and a low-trust extension is a classic warning pattern for a suspicious link.',
  },
  {
    id: 's3',
    title: 'Bank Statement Subdomain',
    url: 'https://mybank.example.com.secure-portal.top/view',
    message: 'Preview card: "Sign in to download your latest fictional statement."',
    isSuspicious: true,
    clues: [
      'Places the brand name inside a subdomain.',
      'The true root domain is "secure-portal.top", not "mybank.example.com".',
      'Even though it uses HTTPS, the owner is unrelated.',
    ],
    explanation:
      'Never trust a link just because it has HTTPS or a familiar name at the start. Always read the root domain right before the first slash.',
  },
  {
    id: 's4',
    title: 'Developer Documentation',
    url: 'https://docs.webora-demo.org/guides/security',
    message: 'Preview card: Public educational guide about URL hygiene.',
    isSuspicious: false,
    clues: [
      'Uses a clear subdomain ("docs") on a legitimate fictional root domain.',
      'Uses HTTPS with descriptive, non-urgent path wording.',
    ],
    explanation:
      'This fictional documentation link uses a normal subdomain and clear path without deceptive tricks.',
  },
  {
    id: 's5',
    title: 'Direct IP Link',
    url: 'http://198.51.100.42/portal/access',
    message: 'Preview card: "Tap here to claim your reward voucher."',
    isSuspicious: true,
    clues: [
      'Uses a raw IP address instead of a recognizable domain name.',
      'Uses unencrypted HTTP.',
      'Lures the reader with an unexpected reward claim.',
    ],
    explanation:
      'Legitimate consumer websites rarely ask you to visit a raw numeric IP address. Treat unexpected IP links with caution.',
  },
];

export function SimulatorScreen() {
  const { theme } = useTheme();
  const { colors, radii } = theme;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<'safe' | 'suspicious' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = SCENARIOS[index];
  const answeredCorrectly =
    selected !== null &&
    ((selected === 'suspicious') === scenario.isSuspicious);

  const handleAnswer = (choice: 'safe' | 'suspicious') => {
    if (selected !== null) return;
    setSelected(choice);
    if ((choice === 'suspicious') === scenario.isSuspicious) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index === SCENARIOS.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <ScreenContainer scrollable>
        <Card variant="accent">
          <View style={styles.section}>
            <IconBadge name="trophy-outline" tone="cyan" containerSize={52} size={28} />
            <AppText variant="overline" tone="cyan">
              Simulation Complete
            </AppText>
            <AppText variant="h1" style={styles.whiteText}>
              Score: {correctCount} / {SCENARIOS.length}
            </AppText>
            <AppText variant="bodySmall" style={styles.mutedLight}>
              Great practice! All examples in this simulator are fictional previews designed strictly for awareness—no real websites or credential forms are used.
            </AppText>
          </View>
        </Card>
        <Button
          title="Restart Simulator"
          icon="refresh-outline"
          fullWidth
          onPress={handleRestart}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <View style={styles.topRow}>
        <AppText variant="overline" tone="cyan">
          Scenario {index + 1} of {SCENARIOS.length}
        </AppText>
        <AppText variant="label" tone="secondary">
          Score: {correctCount}
        </AppText>
      </View>

      {/* Fictional Website Preview Card */}
      <Card variant="accent">
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            Fictional Website Preview
          </AppText>
          <AppText variant="h3" style={styles.whiteText}>
            {scenario.title}
          </AppText>
          <View
            style={[
              styles.urlBar,
              {
                backgroundColor: colors.navyLight,
                borderColor: colors.cyan,
                borderRadius: radii.sm,
              },
            ]}
          >
            <AppText variant="bodySmall" tone="cyan">
              {scenario.url}
            </AppText>
          </View>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            {scenario.message}
          </AppText>
        </View>
      </Card>

      {/* Decision Buttons */}
      {selected === null ? (
        <View style={styles.section}>
          <AppText variant="h3">How does this link look to you?</AppText>
          <Button
            title="Looks Safe"
            variant="secondary"
            icon="checkmark-circle-outline"
            fullWidth
            onPress={() => handleAnswer('safe')}
          />
          <Button
            title="Suspicious / Warning Signs"
            variant="outline"
            icon="warning-outline"
            fullWidth
            onPress={() => handleAnswer('suspicious')}
          />
        </View>
      ) : (
        <Card>
          <View style={styles.section}>
            <View style={styles.feedbackHeader}>
              <IconBadge
                name={answeredCorrectly ? 'checkmark-circle-outline' : 'alert-circle-outline'}
                tone={answeredCorrectly ? 'success' : 'error'}
                containerSize={40}
                size={22}
              />
              <View style={styles.flex}>
                <AppText
                  variant="h3"
                  style={{ color: answeredCorrectly ? colors.success : colors.error }}
                >
                  {answeredCorrectly ? 'Correct Assessment!' : 'Not Quite'}
                </AppText>
                <AppText variant="bodySmall" tone="secondary">
                  Actual classification:{' '}
                  {scenario.isSuspicious ? 'Suspicious' : 'Legitimate-looking'}
                </AppText>
              </View>
            </View>

            <AppText variant="bodySmall" tone="secondary">
              {scenario.explanation}
            </AppText>

            <View style={styles.clues}>
              <AppText variant="overline" tone="cyan">
                Key Clues
              </AppText>
              {scenario.clues.map((clue) => (
                <View key={clue} style={styles.clueRow}>
                  <AppText variant="bodySmall" tone="cyan">
                    •
                  </AppText>
                  <AppText variant="bodySmall" tone="secondary" style={styles.flex}>
                    {clue}
                  </AppText>
                </View>
              ))}
            </View>

            <Button
              title={index === SCENARIOS.length - 1 ? 'View Results' : 'Next Scenario'}
              iconRight="arrow-forward-outline"
              fullWidth
              onPress={handleNext}
            />
          </View>
        </Card>
      )}

      <Card variant="outlined">
        <AppText variant="bodySmall" tone="muted">
          Safe Training Note: Webora never displays functional phishing pages or collects credentials. All URLs shown above are fictional examples.
        </AppText>
      </Card>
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
  section: {
    gap: 10,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
  },
  urlBar: {
    borderWidth: 1,
    padding: 10,
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  clues: {
    gap: 6,
  },
  clueRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
