import React, { useEffect, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  ScreenContainer,
} from '../components';
import {
  DEFAULT_PREFS,
  loadNotificationPrefs,
  sendTestTipNotification,
  syncAwarenessNotifications,
  type NotificationPrefs,
} from '../services';
import { useTheme } from '../theme';

export function NotificationsScreen() {
  const { theme } = useTheme();
  const { colors } = theme;
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULT_PREFS);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadNotificationPrefs().then(setPrefs);
  }, []);

  const togglePref = async (key: keyof NotificationPrefs) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    setStatus('');
    setBusy(true);
    try {
      const ok = await syncAwarenessNotifications(next);
      setStatus(
        ok
          ? 'Notification preferences updated.'
          : 'Enable notification permissions in device settings to receive reminders.'
      );
    } catch {
      setStatus('Could not schedule notifications on this device.');
    } finally {
      setBusy(false);
    }
  };

  const handleTest = async () => {
    setStatus('');
    try {
      const ok = await sendTestTipNotification();
      setStatus(
        ok
          ? 'Sample cybersecurity tip notification sent.'
          : 'Notification permission is required.'
      );
    } catch {
      setStatus('Unable to send test notification in this environment.');
    }
  };

  const rows: {
    key: keyof NotificationPrefs;
    title: string;
    subtitle: string;
    icon: 'bulb-outline' | 'book-outline' | 'help-circle-outline';
  }[] = [
    {
      key: 'dailyTips',
      title: 'Daily Cybersecurity Tips',
      subtitle: 'Short safety reminders every morning at 9:00 AM',
      icon: 'bulb-outline',
    },
    {
      key: 'learningReminders',
      title: 'Learning Reminders',
      subtitle: 'Daily nudge at 6:00 PM to keep your streak alive',
      icon: 'book-outline',
    },
    {
      key: 'quizReminders',
      title: 'Quiz Reminders',
      subtitle: 'Weekly Sunday 10:00 AM practice quiz reminder',
      icon: 'help-circle-outline',
    },
  ];

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.section}>
          <IconBadge name="notifications-outline" tone="cyan" containerSize={48} size={26} />
          <AppText variant="overline" tone="cyan">
            Awareness Notifications
          </AppText>
          <AppText variant="h2" style={styles.whiteText}>
            Stay Alert Every Day
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            Customize local Android-compatible reminders for daily safety tips, lessons, and practice quizzes.
          </AppText>
        </View>
      </Card>

      <View style={styles.list}>
        {rows.map((row) => (
          <Card key={row.key}>
            <View style={styles.row}>
              <IconBadge name={row.icon} tone="cyan" containerSize={40} size={20} />
              <View style={styles.flex}>
                <AppText variant="h3">{row.title}</AppText>
                <AppText variant="bodySmall" tone="secondary">
                  {row.subtitle}
                </AppText>
              </View>
              <Switch
                value={prefs[row.key]}
                disabled={busy}
                onValueChange={() => togglePref(row.key)}
                trackColor={{ false: colors.borderStrong, true: colors.cyan }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card>
        ))}
      </View>

      {status ? (
        <AppText variant="bodySmall" tone="cyan" style={styles.centerText}>
          {status}
        </AppText>
      ) : null}

      <Button
        title="Send Test Safety Tip"
        icon="paper-plane-outline"
        fullWidth
        onPress={handleTest}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  section: {
    gap: 8,
  },
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  centerText: {
    textAlign: 'center',
  },
});
