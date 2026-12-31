import React, { useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText, Button } from '../components';
import { useTheme } from '../theme';

type Slide = {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const SLIDES: Slide[] = [
  {
    id: 'fake-detection',
    tag: '01 • Detection',
    title: 'Fake Website Detection',
    description:
      'Analyze suspicious URLs and catch look-alike phishing websites before you enter any personal or financial details.',
    icon: 'globe-outline',
  },
  {
    id: 'indicators',
    tag: '02 • Analysis',
    title: 'Suspicious Indicators',
    description:
      'Spot red flags instantly—misspelled domains, missing HTTPS certificates, urgent prompts, and unusual redirect patterns.',
    icon: 'warning-outline',
  },
  {
    id: 'safe-browsing',
    tag: '03 • Protection',
    title: 'Safe Browsing Habits',
    description:
      'Stay protected online with clear risk ratings, actionable guidance, and real-time verification across every link.',
    icon: 'shield-checkmark-outline',
  },
];

type OnboardingScreenProps = {
  onComplete: () => void;
};

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { width } = useWindowDimensions();
  const { theme } = useTheme();
  const { colors, spacing } = theme;
  const listRef = useRef<FlatList<Slide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLastSlide = activeIndex === SLIDES.length - 1;

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (isLastSlide) {
      onComplete();
      return;
    }
    const nextIndex = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.navy }]}>
      <View style={[styles.header, { paddingHorizontal: spacing.md }]}>
        <AppText variant="overline" tone="cyan">
          Webora
        </AppText>
        <Button
          title="Skip"
          variant="ghost"
          size="sm"
          onPress={onComplete}
        />
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width, paddingHorizontal: spacing.lg }]}>
            <View
              style={[
                styles.iconCircle,
                {
                  backgroundColor: colors.navyLight,
                  borderColor: colors.cyan,
                },
              ]}
            >
              <Ionicons name={item.icon} size={56} color={colors.cyan} />
            </View>
            <AppText variant="overline" tone="cyan">
              {item.tag}
            </AppText>
            <AppText variant="h1" style={styles.title}>
              {item.title}
            </AppText>
            <AppText variant="body" style={styles.description}>
              {item.description}
            </AppText>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg }]}>
        <View style={styles.dots}>
          {SLIDES.map((slide, index) => (
            <View
              key={slide.id}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === activeIndex ? colors.cyan : colors.borderStrong,
                  width: index === activeIndex ? 28 : 8,
                },
              ]}
            />
          ))}
        </View>

        <Button
          title={isLastSlide ? 'Get Started' : 'Next'}
          iconRight={isLastSlide ? 'checkmark-circle-outline' : 'arrow-forward-outline'}
          size="lg"
          fullWidth
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 128,
    height: 128,
    borderRadius: 9999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  description: {
    color: '#CBD5E1',
    textAlign: 'center',
    maxWidth: 340,
  },
  footer: {
    gap: 20,
    paddingTop: 12,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 9999,
  },
});
