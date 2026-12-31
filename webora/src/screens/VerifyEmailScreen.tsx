import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Card, IconBadge, ScreenContainer } from '../components';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../services';
import { useTheme } from '../theme';

export function VerifyEmailScreen() {
  const { user, resendVerification, refreshUser, logout } = useAuth();
  const { theme } = useTheme();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleResend = async () => {
    setError('');
    setMessage('');
    setBusy(true);
    try {
      await resendVerification();
      setMessage('Verification email sent. Please check your inbox.');
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRefresh = async () => {
    setError('');
    setMessage('');
    setBusy(true);
    try {
      await refreshUser();
      setMessage('Verification status refreshed.');
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.content}>
          <IconBadge name="mail-unread-outline" tone="cyan" containerSize={56} size={28} />
          <AppText variant="h1" style={styles.title}>
            Verify Your Email
          </AppText>
          <AppText variant="body" style={styles.subtitle}>
            We sent a verification link to {user?.email ?? 'your email address'}. Verify it to unlock full access to Webora.
          </AppText>
          {message ? (
            <AppText variant="bodySmall" style={{ color: theme.colors.success }}>
              {message}
            </AppText>
          ) : null}
          {error ? (
            <AppText variant="bodySmall" style={{ color: theme.colors.error }}>
              {error}
            </AppText>
          ) : null}
          <Button
            title="I've Verified My Email"
            icon="refresh-outline"
            fullWidth
            loading={busy}
            onPress={handleRefresh}
          />
          <Button
            title="Resend Verification Email"
            variant="outline"
            icon="send-outline"
            fullWidth
            disabled={busy}
            onPress={handleResend}
          />
        </View>
      </Card>

      <Button
        title="Logout"
        variant="ghost"
        icon="log-out-outline"
        onPress={logout}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    gap: 12,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    color: '#CBD5E1',
    textAlign: 'center',
  },
});
