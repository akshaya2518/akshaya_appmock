import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export interface NotificationPrefs {
  dailyTips: boolean;
  learningReminders: boolean;
  quizReminders: boolean;
}

const PREFS_KEY = '@webora/notification_prefs';
const CHANNEL_ID = 'webora-awareness';

export const DEFAULT_PREFS: NotificationPrefs = {
  dailyTips: true,
  learningReminders: false,
  quizReminders: false,
};

const DAILY_TIPS = [
  'Check the root domain before the first slash—not just the beginning of the URL.',
  'Never share OTPs, PINs, or CVVs over phone calls, SMS, or email.',
  'HTTPS encrypts your connection, but phishing sites can also use HTTPS.',
  'Use a password manager and enable 2FA on your critical accounts.',
  'In India, call 1930 or visit cybercrime.gov.in to report cyber fraud.',
];

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function loadNotificationPrefs(): Promise<NotificationPrefs> {
  try {
    const raw = await AsyncStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<NotificationPrefs>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export async function saveNotificationPrefs(prefs: NotificationPrefs): Promise<void> {
  try {
    await AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore non-critical storage write errors.
  }
}

export async function ensureNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Webora Awareness Reminders',
      importance: 3, // AndroidImportance.DEFAULT
    });
  }

  const existing = await Notifications.getPermissionsAsync();
  if (existing.status === 'granted') return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === 'granted';
}

export async function syncAwarenessNotifications(
  prefs: NotificationPrefs
): Promise<boolean> {
  await saveNotificationPrefs(prefs);
  const granted = await ensureNotificationPermissions();
  if (!granted) return false;

  await Notifications.cancelAllScheduledNotificationsAsync();

  if (prefs.dailyTips) {
    const tip = DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)];
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Daily Cybersecurity Tip',
        body: tip,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 9,
        minute: 0,
        channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
      },
    });
  }

  if (prefs.learningReminders) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Time for a Security Lesson',
        body: 'Keep your streak alive with a quick lesson in Webora.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 18,
        minute: 0,
        channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
      },
    });
  }

  if (prefs.quizReminders) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Cybersecurity Quiz Challenge',
        body: 'Test your phishing detection skills with the 30-question quiz.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: 1,
        hour: 10,
        minute: 0,
        channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
      },
    });
  }

  return true;
}

export async function sendTestTipNotification(): Promise<boolean> {
  const granted = await ensureNotificationPermissions();
  if (!granted) return false;

  const tip = DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)];
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Webora Security Tip',
      body: tip,
    },
    trigger: null,
  });
  return true;
}
