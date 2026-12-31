import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './Typography';

type ConcernLevel = 'low' | 'medium' | 'high';

type RiskScoreGaugeProps = {
  score: number; // 0 (safest) to 100 (highest concern) OR safety score mapped below
  size?: number;
};

function getConcernMeta(score: number): {
  level: ConcernLevel;
  label: string;
  description: string;
} {
  if (score >= 70) {
    return {
      level: 'high',
      label: 'HIGH CONCERN',
      description: 'Multiple warning indicators detected.',
    };
  }
  if (score >= 30) {
    return {
      level: 'medium',
      label: 'MEDIUM CONCERN',
      description: 'Some suspicious patterns worth verifying.',
    };
  }
  return {
    level: 'low',
    label: 'LOW CONCERN',
    description: 'Few or no common risk indicators found.',
  };
}

export function RiskScoreGauge({ score, size = 152 }: RiskScoreGaugeProps) {
  const { theme } = useTheme();
  const { colors, radii } = theme;
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const meta = getConcernMeta(clamped);

  const ringColor =
    meta.level === 'high'
      ? colors.error
      : meta.level === 'medium'
        ? colors.warning
        : colors.success;

  const half = size / 2;
  const strokeWidth = 12;
  const rightDeg = Math.min(clamped, 50) * 3.6 - 180;
  const leftDeg = clamped > 50 ? (clamped - 50) * 3.6 - 180 : -180;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.gauge, { width: size, height: size }]}>
        {/* Base track */}
        <View
          style={[
            styles.track,
            {
              width: size,
              height: size,
              borderRadius: half,
              borderWidth: strokeWidth,
              borderColor: colors.surfaceAlt,
            },
          ]}
        />

        {/* Right half clip */}
        <View style={[styles.halfClip, { width: half, height: size, left: half }]}>
          <View
            style={[
              styles.halfCircle,
              {
                width: size,
                height: size,
                left: -half,
                borderRadius: half,
                borderWidth: strokeWidth,
                borderColor: 'transparent',
                borderTopColor: ringColor,
                borderRightColor: ringColor,
                transform: [{ rotate: `${rightDeg}deg` }],
              },
            ]}
          />
        </View>

        {/* Left half clip */}
        <View style={[styles.halfClip, { width: half, height: size, left: 0 }]}>
          <View
            style={[
              styles.halfCircle,
              {
                width: size,
                height: size,
                left: 0,
                borderRadius: half,
                borderWidth: strokeWidth,
                borderColor: 'transparent',
                borderBottomColor: ringColor,
                borderLeftColor: ringColor,
                transform: [{ rotate: `${leftDeg}deg` }],
              },
            ]}
          />
        </View>

        {/* Center label */}
        <View style={styles.center}>
          <AppText variant="display" style={{ color: ringColor }}>
            {clamped}
          </AppText>
          <AppText variant="overline" tone="muted">
            / 100 RISK
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.badge,
          {
            backgroundColor: colors.surfaceAlt,
            borderColor: ringColor,
            borderRadius: radii.full,
          },
        ]}
      >
        <AppText variant="overline" style={{ color: ringColor }}>
          {meta.label}
        </AppText>
      </View>

      <AppText variant="bodySmall" tone="secondary" style={styles.centerText}>
        {meta.description}
      </AppText>

      <AppText variant="bodySmall" tone="muted" style={styles.centerText}>
        Risk scores are educational indicators only, not guaranteed fraud probabilities.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 10,
  },
  gauge: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    position: 'absolute',
  },
  halfClip: {
    position: 'absolute',
    top: 0,
    overflow: 'hidden',
  },
  halfCircle: {
    position: 'absolute',
    top: 0,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  centerText: {
    textAlign: 'center',
    maxWidth: 300,
  },
});
