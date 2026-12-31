import React from 'react';
import { Alert, Linking, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText, Button, Card, IconBadge, ScreenContainer } from '../components';
import { useTheme } from '../theme';

type Guideline = {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  points: string[];
};

const GUIDELINES: Guideline[] = [
  {
    id: 'suspicious-websites',
    title: 'Suspicious Websites',
    icon: 'globe-outline',
    points: [
      'Avoid clicking shortened, misspelled, or unexpected links received via SMS, email, or chat.',
      'Check the root domain before the first slash and never treat HTTPS alone as proof of legitimacy.',
      'Close pages that use urgency, threats, or pop-ups asking for downloads or logins.',
    ],
  },
  {
    id: 'password-protection',
    title: 'Password Protection',
    icon: 'key-outline',
    points: [
      'Use long, unique passwords for every account and store them in a reputable password manager.',
      'Enable two-factor authentication (2FA) using an authenticator app or hardware key.',
      'Immediately change passwords if you suspect you entered them on a suspicious site.',
    ],
  },
  {
    id: 'otp-safety',
    title: 'OTP Safety',
    icon: 'chatbox-ellipses-outline',
    points: [
      'Never share one-time passwords (OTPs), PINs, or CVV numbers with anyone over phone, SMS, or email.',
      'No bank, government agency, or delivery service will ever ask for your OTP to "cancel a transaction".',
      'Read the full SMS carefully to confirm the amount and merchant before approving any request.',
    ],
  },
  {
    id: 'bank-contact',
    title: 'Bank Contact Procedures',
    icon: 'business-outline',
    points: [
      'Always use the official phone number printed on the back of your debit/credit card or inside the bank’s official app.',
      'Report unauthorized transactions immediately to request card blocking and account freezing.',
      'Note down the complaint/ticket reference number for follow-up and regulatory escalations.',
    ],
  },
  {
    id: 'evidence-preservation',
    title: 'Evidence Preservation',
    icon: 'document-text-outline',
    points: [
      'Take clear screenshots of suspicious URLs, messages, caller numbers, and transaction receipts.',
      'Save transaction IDs (UTR/RRN), timestamps, bank statements, and chat/email headers.',
      'Do not delete messages or apps involved until you have filed a formal report.',
    ],
  },
  {
    id: 'lawful-reporting',
    title: 'Lawful Cybercrime Reporting',
    icon: 'shield-checkmark-outline',
    points: [
      'File complaints only through official government portals, helplines, or your nearest cybercrime police station.',
      'Never pay third-party "recovery agents" promising to retrieve lost funds.',
      'Follow up using your official acknowledgement number from the portal.',
    ],
  },
];

const INDIAN_RESOURCES = [
  {
    id: 'ncrp',
    title: 'National Cybercrime Reporting Portal',
    subtitle: 'cybercrime.gov.in — Official Govt. of India portal',
    url: 'https://cybercrime.gov.in',
    icon: 'globe-outline' as const,
  },
  {
    id: 'helpline',
    title: 'Cybercrime Helpline: 1930',
    subtitle: '24×7 toll-free helpline for financial cyber fraud in India',
    url: 'tel:1930',
    icon: 'call-outline' as const,
  },
  {
    id: 'cert-in',
    title: 'CERT-In',
    subtitle: 'cert-in.org.in — Indian Computer Emergency Response Team',
    url: 'https://www.cert-in.org.in',
    icon: 'shield-outline' as const,
  },
  {
    id: 'rbi-sachet',
    title: 'RBI Sachet Portal',
    subtitle: 'sachet.rbi.org.in — Report unauthorized financial entities',
    url: 'https://sachet.rbi.org.in',
    icon: 'business-outline' as const,
  },
];

export function SafetyGuidelinesScreen() {
  const { theme } = useTheme();
  const { colors } = theme;

  const openResource = async (url: string) => {
    const isAllowed =
      url.startsWith('https://') || url === 'tel:1930';
    if (!isAllowed) {
      Alert.alert('Blocked Link', 'Only verified HTTPS and official helpline links are allowed.');
      return;
    }

    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) {
        Alert.alert('Unavailable', 'No application on this device can open this link.');
        return;
      }
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', 'Unable to open the external resource right now.');
    }
  };

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.section}>
          <IconBadge name="shield-checkmark" tone="cyan" containerSize={48} size={26} />
          <AppText variant="overline" tone="cyan">
            Safety & Legal Awareness
          </AppText>
          <AppText variant="h1" style={styles.whiteText}>
            Stay Protected. Report Lawfully.
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            Practical guidelines for preventing fraud, preserving evidence, and reaching verified official Indian cybercrime authorities.
          </AppText>
        </View>
      </Card>

      {/* Guidelines */}
      {GUIDELINES.map((item) => (
        <Card key={item.id}>
          <View style={styles.section}>
            <View style={styles.header}>
              <IconBadge name={item.icon} tone="cyan" containerSize={40} size={22} />
              <AppText variant="h3" style={styles.flex}>
                {item.title}
              </AppText>
            </View>
            {item.points.map((point) => (
              <View key={point} style={styles.pointRow}>
                <AppText variant="bodySmall" style={{ color: colors.success }}>
                  ✓
                </AppText>
                <AppText variant="bodySmall" tone="secondary" style={styles.flex}>
                  {point}
                </AppText>
              </View>
            ))}
          </View>
        </Card>
      ))}

      {/* Official Indian Resources */}
      <AppText variant="h3">Official Indian Cybercrime Resources</AppText>
      <View style={styles.list}>
        {INDIAN_RESOURCES.map((res) => (
          <Card
            key={res.id}
            title={res.title}
            subtitle={res.subtitle}
            icon={res.icon}
            onPress={() => openResource(res.url)}
          />
        ))}
      </View>

      <Button
        title="Open cybercrime.gov.in"
        icon="open-outline"
        fullWidth
        onPress={() => openResource('https://cybercrime.gov.in')}
      />

      {/* Disclaimer */}
      <Card variant="outlined">
        <View style={styles.section}>
          <AppText variant="overline" tone="muted">
            Disclaimer
          </AppText>
          <AppText variant="bodySmall" tone="muted">
            Webora provides educational cybersecurity guidance only and does not offer legal advice or act on behalf of law enforcement. In case of active financial fraud in India, call 1930 or file a complaint directly at cybercrime.gov.in.
          </AppText>
        </View>
      </Card>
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
  pointRow: {
    flexDirection: 'row',
    gap: 8,
  },
  list: {
    gap: 10,
  },
});
