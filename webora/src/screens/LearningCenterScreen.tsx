import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText, Button, Card, IconBadge, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import { loadProgress, toggleLessonCompleted } from '../services';
import { useTheme } from '../theme';

interface Lesson {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  lesson: string;
  example: string;
  tips: string[];
}

const LESSONS: Lesson[] = [
  {
    id: 'fake-websites',
    title: 'Fake Websites',
    icon: 'globe-outline',
    lesson:
      'Fake websites clone the layout, branding, and colors of trusted organizations to steal credentials, payment details, or personal data.',
    example: 'https://paypa1-security-center.xyz mimicking PayPal with a slightly altered domain.',
    tips: [
      'Always read the root domain right before the first slash.',
      'Navigate to important sites using bookmarks instead of random links.',
    ],
  },
  {
    id: 'phishing',
    title: 'Phishing',
    icon: 'mail-unread-outline',
    lesson:
      'Phishing uses deceptive emails, SMS, or chat messages to trick you into clicking malicious links or revealing sensitive information.',
    example: 'An urgent text saying: "Your package is held. Pay $2 at http://track-parcel.click".',
    tips: [
      'Be skeptical of urgent threats or time-limited warnings.',
      'Contact the organization directly through its official app or website.',
    ],
  },
  {
    id: 'shopping-scams',
    title: 'Shopping Scams',
    icon: 'cart-outline',
    lesson:
      'Fraudulent online stores advertise luxury or trending items at unrealistic discounts, take payment, and never deliver the product.',
    example: 'A brand-new site selling flagship phones at 80% off accepting only wire transfers.',
    tips: [
      'Verify independent customer reviews before purchasing.',
      'Use payment methods with buyer protection and avoid direct transfers.',
    ],
  },
  {
    id: 'banking-fraud',
    title: 'Banking Fraud',
    icon: 'card-outline',
    lesson:
      'Scammers impersonate banks claiming your account is locked or compromised to capture your card numbers, PINs, or one-time passwords (OTPs).',
    example: 'A caller asking you to read out an SMS OTP to "cancel a fraudulent transaction".',
    tips: [
      'Real banks never ask for your PIN, password, or OTP over phone or SMS.',
      'Enable transaction alerts and check statements regularly.',
    ],
  },
  {
    id: 'fake-login',
    title: 'Fake Login Pages',
    icon: 'log-in-outline',
    lesson:
      'Credential-harvesting pages copy sign-in screens for email, social media, or cloud accounts to capture usernames and passwords in plain text.',
    example: 'https://login.microsoft.verify-user.top asking you to re-enter your work password.',
    tips: [
      'Use a password manager — it refuses to autofill on mismatched domains.',
      'Enable two-factor authentication (2FA) on every critical account.',
    ],
  },
  {
    id: 'domain-impersonation',
    title: 'Domain Impersonation',
    icon: 'swap-horizontal-outline',
    lesson:
      'Attackers register lookalike domains using typosquatting, homograph characters, or brand names hidden inside subdomains.',
    example: 'https://amazon.com.order-update.net where the true owner is "order-update.net".',
    tips: [
      'Check for substituted digits or letters (e.g., 0 for o, 1 for l).',
      'Remember that HTTPS only encrypts traffic — it does not prove legitimacy.',
    ],
  },
  {
    id: 'social-engineering',
    title: 'Social Engineering',
    icon: 'people-outline',
    lesson:
      'Social engineering manipulates human psychology — fear, urgency, curiosity, or authority — to bypass technical defenses.',
    example: 'A message pretending to be your manager asking for urgent gift card codes.',
    tips: [
      'Pause and verify unusual requests through a separate trusted channel.',
      'Never share confidential details under pressure.',
    ],
  },
];

export function LearningCenterScreen() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    loadProgress(user?.uid).then((p) => setCompleted(p.completedLessons));
  }, [user?.uid]);

  const handleToggle = async (lessonId: string) => {
    const updated = await toggleLessonCompleted(lessonId, user?.uid);
    setCompleted(updated.completedLessons);
  };

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            Webora Academy
          </AppText>
          <AppText variant="h1" style={styles.whiteText}>
            Cybersecurity Learning Center
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            Short lessons, realistic examples, and practical prevention tips to help you recognize online threats.
          </AppText>
        </View>
      </Card>

      {LESSONS.map((item) => (
        <Card key={item.id}>
          <View style={styles.section}>
            <View style={styles.header}>
              <IconBadge name={item.icon} tone="cyan" containerSize={42} size={22} />
              <AppText variant="h3" style={styles.flex}>
                {item.title}
              </AppText>
            </View>

            <AppText variant="bodySmall" tone="secondary">
              {item.lesson}
            </AppText>

            <View
              style={[
                styles.exampleBox,
                {
                  backgroundColor: colors.surfaceAlt,
                  borderColor: colors.border,
                  borderRadius: radii.sm,
                },
              ]}
            >
              <AppText variant="overline" tone="cyan">
                Example
              </AppText>
              <AppText variant="bodySmall" tone="secondary">
                {item.example}
              </AppText>
            </View>

            <View style={styles.tips}>
              <AppText variant="overline" style={{ color: colors.success }}>
                Prevention Tips
              </AppText>
              {item.tips.map((tip) => (
                <View key={tip} style={styles.tipRow}>
                  <AppText variant="bodySmall" style={{ color: colors.success }}>
                    ✓
                  </AppText>
                  <AppText variant="bodySmall" tone="secondary" style={styles.flex}>
                    {tip}
                  </AppText>
                </View>
              ))}
            </View>

            <Button
              title={completed.includes(item.id) ? 'Completed' : 'Mark Complete'}
              variant={completed.includes(item.id) ? 'secondary' : 'outline'}
              size="sm"
              icon={
                completed.includes(item.id)
                  ? 'checkmark-circle'
                  : 'checkmark-circle-outline'
              }
              onPress={() => handleToggle(item.id)}
            />
          </View>
        </Card>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  section: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
  },
  exampleBox: {
    borderWidth: 1,
    padding: 10,
    gap: 4,
  },
  tips: {
    gap: 6,
  },
  tipRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
