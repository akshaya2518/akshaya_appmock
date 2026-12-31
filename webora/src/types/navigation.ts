import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Details: {
    id: string;
    title: string;
    description: string;
  };
  Analysis: {
    url: string;
  };
  DomainAwareness: undefined;
  LearningCenter: undefined;
  Simulator: undefined;
  Quiz: undefined;
  Progress: undefined;
  SafetyGuidelines: undefined;
  ScanHistory: undefined;
  Library: undefined;
  Notifications: undefined;
};
