import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components';
import { APP_CONFIG } from '../constants/app';
import { useTheme } from '../theme';

type SplashScreenProps = {
  onFinish: () => void;
};

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const { theme } = useTheme();
  const { colors } = theme;

  const [logoScale] = useState(() => new Animated.Value(0.6));
  const [logoOpacity] = useState(() => new Animated.Value(0));
  const [pulseScale] = useState(() => new Animated.Value(0.9));
  const [pulseOpacity] = useState(() => new Animated.Value(0.6));
  const [textOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 700,
        delay: 250,
        useNativeDriver: true,
      }),
    ]);

    const pulse = Animated.loop(
      Animated.parallel([
        Animated.timing(pulseScale, {
          toValue: 1.55,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseOpacity, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );

    entrance.start();
    pulse.start();

    const timer = setTimeout(onFinish, 1900);

    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, [logoOpacity, logoScale, onFinish, pulseOpacity, pulseScale, textOpacity]);

  return (
    <View style={[styles.container, { backgroundColor: colors.navy }]}>
      <View style={styles.logoWrapper}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              borderColor: colors.cyan,
              opacity: pulseOpacity,
              transform: [{ scale: pulseScale }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.logoCircle,
            {
              backgroundColor: colors.navyLight,
              borderColor: colors.cyan,
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Ionicons name="shield-checkmark" size={56} color={colors.cyan} />
        </Animated.View>
      </View>

      <Animated.View style={[styles.textContainer, { opacity: textOpacity }]}>
        <AppText variant="display" style={styles.title}>
          {APP_CONFIG.name}
        </AppText>
        <AppText variant="overline" tone="cyan">
          Cybersecurity Guard
        </AppText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  logoWrapper: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 9999,
    borderWidth: 2,
  },
  logoCircle: {
    width: 112,
    height: 112,
    borderRadius: 9999,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    gap: 6,
  },
  title: {
    color: '#FFFFFF',
    letterSpacing: 1,
  },
});
