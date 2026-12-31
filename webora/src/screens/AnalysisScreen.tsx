import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  RiskScoreGauge,
  ScreenContainer,
} from '../components';
import { useAuth } from '../context/AuthContext';
import { generateAndSharePdfReport, saveScanToHistory } from '../services';
import { useTheme } from '../theme';
import type { RootStackParamList } from '../types/navigation';
import { evaluateWebsiteRisk, type RiskAssessment } from '../utils';

type Props = NativeStackScreenProps<RootStackParamList, 'Analysis'>;

const SCAN_STEPS = [
  'Checking protocol & HTTPS security...',
  'Inspecting domain & subdomain structure...',
  'Scanning for typosquatting & unusual characters...',
  'Finalizing Webora risk report...',
];

function getPositiveObservations(assessment: RiskAssessment): string[] {
  const codes = new Set(assessment.indicators.map((i) => i.code));
  const positives: string[] = [];

  if (!codes.has('INSECURE_HTTP')) {
    positives.push('Uses encrypted HTTPS protocol.');
  }
  if (!codes.has('IP_ADDRESS')) {
    positives.push('Uses a standard domain name instead of a raw IP address.');
  }
  if (!codes.has('URL_SHORTENER')) {
    positives.push('Direct destination URL (not hidden behind a link shortener).');
  }
  if (!codes.has('UNUSUAL_CHARACTERS')) {
    positives.push('No suspicious symbols, punycode, or non-ASCII characters found.');
  }
  if (!codes.has('MISSPELLED_DOMAIN') && !codes.has('MISLEADING_DOMAIN')) {
    positives.push('No obvious brand impersonation or typosquatting detected.');
  }

  return positives;
}

function getRecommendations(risk: RiskAssessment['risk']): string[] {
  if (risk === 'dangerous') {
    return [
      'Do not enter passwords, OTPs, or payment information on this site.',
      'Close the page and navigate to the official website manually.',
      'If you received this link via SMS or email, report it as phishing.',
    ];
  }
  if (risk === 'suspicious') {
    return [
      'Double-check the root domain spelling before interacting.',
      'Avoid downloading files or signing in until the source is verified.',
      'Confirm the link directly with the sender using a trusted channel.',
    ];
  }
  return [
    'Continue checking the address bar before entering sensitive details.',
    'Keep two-factor authentication (2FA) enabled on important accounts.',
    'Stay cautious of unexpected login prompts even on HTTPS websites.',
  ];
}

export function AnalysisScreen({ route, navigation }: Props) {
  const { url } = route.params;
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const [progress] = useState(() => new Animated.Value(0));
  const [stepIndex, setStepIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(true);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState('');
  const [assessment] = useState<RiskAssessment>(() => evaluateWebsiteRisk(url));

  useEffect(() => {
    void saveScanToHistory(url, user?.uid);
  }, [url, user?.uid]);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    });

    animation.start(() => {
      setIsScanning(false);
    });

    const t1 = setTimeout(() => setStepIndex(1), 500);
    const t2 = setTimeout(() => setStepIndex(2), 1000);
    const t3 = setTimeout(() => setStepIndex(3), 1500);

    return () => {
      animation.stop();
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [progress]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const riskTone =
    assessment.risk === 'safe'
      ? 'success'
      : assessment.risk === 'suspicious'
        ? 'warning'
        : 'error';

  const riskIcon =
    assessment.risk === 'safe'
      ? 'checkmark-circle-outline'
      : assessment.risk === 'suspicious'
        ? 'warning-outline'
        : 'alert-circle-outline';

  const positives = getPositiveObservations(assessment);
  const recommendations = getRecommendations(assessment.risk);

  const handleExportPdf = async () => {
    setPdfNotice('');
    setExportingPdf(true);
    try {
      await generateAndSharePdfReport({
        assessment,
        positives,
        recommendations,
      });
      setPdfNotice('PDF report generated and ready to share.');
    } catch {
      setPdfNotice('Unable to generate PDF report on this device.');
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      {/* Submitted URL Header */}
      <Card variant="accent">
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            Submitted URL
          </AppText>
          <AppText variant="h3" style={styles.whiteText}>
            {assessment.url}
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            Host: {assessment.hostname || 'Unknown'}
          </AppText>
        </View>
      </Card>

      {/* Scanning Progress or Result Summary */}
      {isScanning ? (
        <Card>
          <View style={styles.section}>
            <View style={styles.row}>
              <IconBadge name="scan-outline" tone="cyan" containerSize={40} size={22} />
              <View style={styles.flex}>
                <AppText variant="h3">Analyzing Website...</AppText>
                <AppText variant="bodySmall" tone="secondary">
                  {SCAN_STEPS[stepIndex]}
                </AppText>
              </View>
            </View>
            <View
              style={[
                styles.track,
                {
                  backgroundColor: colors.surfaceAlt,
                  borderRadius: radii.full,
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.bar,
                  {
                    width: progressWidth,
                    backgroundColor: colors.cyan,
                    borderRadius: radii.full,
                  },
                ]}
              />
            </View>
          </View>
        </Card>
      ) : (
        <>
          {/* Visual Risk Score Card */}
          <Card>
            <View style={styles.section}>
              <AppText variant="overline" tone="cyan" style={styles.centerLabel}>
                Website Risk Score
              </AppText>
              <RiskScoreGauge score={Math.min(100, assessment.riskPoints)} />
            </View>
          </Card>

          {/* Summary Card */}
          <Card>
            <View style={styles.row}>
              <IconBadge name={riskIcon} tone={riskTone} containerSize={48} size={26} />
              <View style={styles.flex}>
                <AppText variant="overline" tone="cyan">
                  {assessment.risk.toUpperCase()} • SAFETY {assessment.score}/100
                </AppText>
                <AppText variant="bodySmall" tone="secondary">
                  {assessment.summary}
                </AppText>
              </View>
            </View>
          </Card>

          {/* Detected Warning Indicators */}
          <Card>
            <View style={styles.section}>
              <AppText variant="overline" tone="cyan">
                Detected Warning Indicators ({assessment.indicators.length})
              </AppText>
              {assessment.indicators.length === 0 ? (
                <AppText variant="bodySmall" tone="secondary">
                  No warning indicators were triggered for this URL.
                </AppText>
              ) : (
                assessment.indicators.map((item) => (
                  <View
                    key={`${item.code}-${item.title}`}
                    style={[
                      styles.itemBox,
                      {
                        backgroundColor: colors.surfaceAlt,
                        borderColor: colors.border,
                        borderRadius: radii.sm,
                      },
                    ]}
                  >
                    <View style={styles.itemHeader}>
                      <AppText variant="label">{item.title}</AppText>
                      <AppText
                        variant="overline"
                        style={{
                          color:
                            item.severity === 'high'
                              ? colors.error
                              : item.severity === 'medium'
                                ? colors.warning
                                : colors.cyan,
                        }}
                      >
                        {item.severity}
                      </AppText>
                    </View>
                    <AppText variant="bodySmall" tone="secondary">
                      {item.detail}
                    </AppText>
                  </View>
                ))
              )}
            </View>
          </Card>

          {/* Positive Observations */}
          <Card>
            <View style={styles.section}>
              <AppText variant="overline" style={{ color: colors.success }}>
                Positive Observations
              </AppText>
              {positives.map((item) => (
                <View key={item} style={styles.bulletRow}>
                  <AppText variant="bodySmall" style={{ color: colors.success }}>
                    ✓
                  </AppText>
                  <AppText variant="bodySmall" tone="secondary" style={styles.flex}>
                    {item}
                  </AppText>
                </View>
              ))}
            </View>
          </Card>

          {/* Educational Recommendations */}
          <Card>
            <View style={styles.section}>
              <AppText variant="overline" tone="cyan">
                Educational Recommendations
              </AppText>
              {recommendations.map((tip) => (
                <View key={tip} style={styles.bulletRow}>
                  <AppText variant="bodySmall" tone="cyan">
                    •
                  </AppText>
                  <AppText variant="bodySmall" tone="secondary" style={styles.flex}>
                    {tip}
                  </AppText>
                </View>
              ))}
            </View>
          </Card>

          {/* Disclaimer */}
          <Card variant="outlined">
            <View style={styles.section}>
              <AppText variant="overline" tone="muted">
                Detection Disclaimer
              </AppText>
              <AppText variant="bodySmall" tone="muted">
                Webora performs automated heuristic checks for educational and awareness purposes only. A safe score does not guarantee a website is legitimate, and a warning does not confirm malicious intent. Always verify critical links independently.
              </AppText>
            </View>
          </Card>

          <Button
            title="Download / Share PDF Report"
            icon="share-social-outline"
            fullWidth
            loading={exportingPdf}
            onPress={handleExportPdf}
          />
          {pdfNotice ? (
            <AppText variant="bodySmall" tone="cyan" style={styles.centerLabel}>
              {pdfNotice}
            </AppText>
          ) : null}

          <Button
            title="Scan Another Website"
            variant="outline"
            icon="arrow-back-outline"
            fullWidth
            onPress={() => navigation.goBack()}
          />
        </>
      )}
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
  centerLabel: {
    textAlign: 'center',
  },
  row: {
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
  track: {
    height: 10,
    overflow: 'hidden',
    width: '100%',
  },
  bar: {
    height: '100%',
  },
  itemBox: {
    padding: 10,
    borderWidth: 1,
    gap: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
