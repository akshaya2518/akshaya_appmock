import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AuthNavigator, RootNavigator } from './src/navigation';
import { OnboardingScreen, SplashScreen, VerifyEmailScreen } from './src/screens';
import { hasCompletedOnboarding, setOnboardingCompleted } from './src/services';
import { ThemeProvider, useTheme } from './src/theme';

function ThemedApp() {
  const { theme } = useTheme();
  const { user, isGuest, loading: authLoading } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);

  useEffect(() => {
    hasCompletedOnboarding().then(setOnboardingDone);
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleOnboardingComplete = useCallback(async () => {
    await setOnboardingCompleted(true);
    setOnboardingDone(true);
  }, []);

  if (showSplash || onboardingDone === null || authLoading) {
    return (
      <>
        <SplashScreen onFinish={handleSplashFinish} />
        <StatusBar style="light" />
      </>
    );
  }

  if (!onboardingDone) {
    return (
      <>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
        <StatusBar style="light" />
      </>
    );
  }

  if (!user && !isGuest) {
    return (
      <>
        <AuthNavigator />
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      </>
    );
  }

  if (user && !user.emailVerified) {
    return (
      <>
        <VerifyEmailScreen />
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      </>
    );
  }

  return (
    <>
      <RootNavigator />
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <ThemedApp />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
