import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, IconBadge, ScreenContainer } from '../components';
import { useTheme } from '../theme';

const TOPICS = [
  {
    id: 'structure',
    title: 'Domain Structure',
    icon: 'git-network-outline' as const,
    body: 'A URL is read from the root domain outward. In https://login.example.com/account, the real owner is "example.com" — everything before it is a subdomain, and everything after "/" is a path.',
  },
  {
    id: 'subdomains',
    title: 'Subdomains',
    icon: 'layers-outline' as const,
    body: 'Attackers often put a trusted brand name inside a subdomain (e.g., paypal.com.verify-account.net). The actual website belongs to "verify-account.net", not PayPal.',
  },
  {
    id: 'extensions',
    title: 'Domain Extensions (TLDs)',
    icon: 'globe-outline' as const,
    body: 'The top-level domain (.com, .org, .gov, .xyz) ends the root domain. Official institutions usually use consistent domains, while phishing campaigns frequently rotate low-cost extensions.',
  },
  {
    id: 'https',
    title: 'HTTPS & SSL/TLS Certificates',
    icon: 'lock-closed-outline' as const,
    body: 'HTTPS encrypts data in transit between your device and the server using SSL/TLS certificates. It prevents eavesdropping, but anyone — including attackers — can obtain a free SSL/TLS certificate for a phishing site.',
  },
  {
    id: 'impersonation',
    title: 'Domain Impersonation',
    icon: 'warning-outline' as const,
    body: 'Lookalike domains mimic trusted sites through typosquatting (paypa1.com), extra words (secure-bank-login.com), or punycode/non-ASCII characters that visually resemble normal letters.',
  },
];

export function DomainAwarenessScreen() {
  const { theme } = useTheme();
  const { colors, radii } = theme;

  return (
    <ScreenContainer scrollable>
      {/* Important HTTPS Callout */}
      <Card variant="accent">
        <View style={styles.callout}>
          <IconBadge name="shield-half-outline" tone="warning" containerSize={48} size={26} />
          <AppText variant="overline" style={{ color: colors.warning }}>
            Critical Security Rule
          </AppText>
          <AppText variant="h2" style={styles.whiteText}>
            HTTPS is NOT proof of legitimacy.
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            A padlock icon only means your connection is encrypted. Phishing and fraudulent websites frequently use HTTPS and valid SSL/TLS certificates.
          </AppText>
        </View>
      </Card>

      {/* Visual Domain Breakdown */}
      <Card>
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            Anatomy of a URL
          </AppText>
          <View
            style={[
              styles.urlBox,
              {
                backgroundColor: colors.surfaceAlt,
                borderColor: colors.border,
                borderRadius: radii.sm,
              },
            ]}
          >
            <AppText variant="bodySmall" tone="cyan">
              https://
              <AppText variant="bodySmall" style={{ color: colors.warning }}>
                login.
              </AppText>
              <AppText variant="label" style={{ color: colors.success }}>
                example.com
              </AppText>
              <AppText variant="bodySmall" tone="muted">
                /account
              </AppText>
            </AppText>
          </View>
          <View style={styles.legend}>
            <AppText variant="bodySmall" tone="secondary">
              • Cyan: Protocol (encryption only)
            </AppText>
            <AppText variant="bodySmall" tone="secondary">
              • Amber: Subdomain (can be anything)
            </AppText>
            <AppText variant="bodySmall" tone="secondary">
              • Green: Root domain + extension (actual owner)
            </AppText>
            <AppText variant="bodySmall" tone="secondary">
              • Muted: Path inside that site
            </AppText>
          </View>
        </View>
      </Card>

      {/* Educational Topics */}
      {TOPICS.map((topic) => (
        <Card key={topic.id}>
          <View style={styles.section}>
            <View style={styles.topicHeader}>
              <IconBadge name={topic.icon} tone="cyan" containerSize={40} size={22} />
              <AppText variant="h3" style={styles.flex}>
                {topic.title}
              </AppText>
            </View>
            <AppText variant="bodySmall" tone="secondary">
              {topic.body}
            </AppText>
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
  callout: {
    gap: 8,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
  },
  section: {
    gap: 10,
  },
  urlBox: {
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
  },
  legend: {
    gap: 4,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
