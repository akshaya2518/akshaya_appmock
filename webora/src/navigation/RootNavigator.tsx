import React from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AnalysisScreen,
  DetailsScreen,
  DomainAwarenessScreen,
  LearningCenterScreen,
  LibraryScreen,
  NotificationsScreen,
  ProgressScreen,
  QuizScreen,
  SafetyGuidelinesScreen,
  ScanHistoryScreen,
  SimulatorScreen,
} from '../screens';
import { useTheme } from '../theme';
import type { RootStackParamList } from '../types/navigation';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { theme } = useTheme();
  const { colors, isDark } = theme;

  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.cyan,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.cyan,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.navy,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '700',
          },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={({ route }) => ({ title: route.params.title })}
        />
        <Stack.Screen
          name="Analysis"
          component={AnalysisScreen}
          options={{ title: 'Website Analysis' }}
        />
        <Stack.Screen
          name="DomainAwareness"
          component={DomainAwarenessScreen}
          options={{ title: 'Domain & HTTPS Awareness' }}
        />
        <Stack.Screen
          name="LearningCenter"
          component={LearningCenterScreen}
          options={{ title: 'Learning Center' }}
        />
        <Stack.Screen
          name="Simulator"
          component={SimulatorScreen}
          options={{ title: 'Awareness Simulator' }}
        />
        <Stack.Screen
          name="Quiz"
          component={QuizScreen}
          options={{ title: 'Cybersecurity Quiz' }}
        />
        <Stack.Screen
          name="Progress"
          component={ProgressScreen}
          options={{ title: 'Learning Progress' }}
        />
        <Stack.Screen
          name="SafetyGuidelines"
          component={SafetyGuidelinesScreen}
          options={{ title: 'Safety & Reporting' }}
        />
        <Stack.Screen
          name="ScanHistory"
          component={ScanHistoryScreen}
          options={{ title: 'Scan History' }}
        />
        <Stack.Screen
          name="Library"
          component={LibraryScreen}
          options={{ title: 'Reference Library' }}
        />
        <Stack.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ title: 'Awareness Notifications' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
