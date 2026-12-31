import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  Input,
  ScreenContainer,
} from '../components';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../services';
import { useTheme } from '../theme';
import type { AuthStackParamList } from '../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const { sendPasswordReset } = useAuth();
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleReset = async () => {
    setError('');
    setSent(false);
    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }

    setSubmitting(true);
    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <IconBadge name="key-outline" tone="cyan" containerSize={56} size={28} />
        <AppText variant="h1">Forgot Password</AppText>
        <AppText variant="body" tone="secondary" style={styles.subtitle}>
          Enter your email and we&apos;ll send a link to reset your password.
        </AppText>
      </View>

      <Card>
        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="you@example.com"
            icon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          {error ? (
            <AppText variant="bodySmall" style={{ color: theme.colors.error }}>
              {error}
            </AppText>
          ) : null}
          {sent ? (
            <AppText variant="bodySmall" style={{ color: theme.colors.success }}>
              Password reset link sent! Check your email inbox.
            </AppText>
          ) : null}
          <Button
            title="Send Reset Link"
            icon="send-outline"
            size="lg"
            fullWidth
            loading={submitting}
            onPress={handleReset}
          />
        </View>
      </Card>

      <Button
        title="Back to Login"
        variant="outline"
        icon="arrow-back-outline"
        onPress={() => navigation.navigate('Login')}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
  },
  form: {
    gap: 14,
  },
});
