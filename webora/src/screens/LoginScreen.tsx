import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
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
import { getAuthErrorMessage, isFirebaseConfigured } from '../services';
import { useTheme } from '../theme';
import type { AuthStackParamList } from '../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login, continueAsGuest } = useAuth();
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenContainer scrollable style={styles.scrollContent}>
        <View style={styles.header}>
          <IconBadge name="shield-checkmark" tone="cyan" containerSize={56} size={30} />
          <AppText variant="display">Sign in</AppText>
          <AppText variant="body" tone="secondary" style={styles.subtitle}>
            Access your Webora cybersecurity workspace.
          </AppText>
        </View>

        {!isFirebaseConfigured ? (
          <Card variant="outlined">
            <AppText variant="bodySmall" style={{ color: theme.colors.warning }}>
              Configure your Firebase keys in `.env` (see `.env.example`) to enable live authentication.
            </AppText>
          </Card>
        ) : null}

        <Card>
          <View style={styles.form}>
            <Input
              label="Email"
              placeholder="you@example.com"
              icon="mail-outline"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              icon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
            />
            {error ? (
              <AppText variant="bodySmall" style={{ color: theme.colors.error }}>
                {error}
              </AppText>
            ) : null}
            <Button
              title="Forgot Password?"
              variant="ghost"
              size="sm"
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotBtn}
            />
            <Button
              title="Login"
              icon="log-in-outline"
              size="lg"
              fullWidth
              loading={submitting}
              onPress={handleLogin}
            />
            <Button
              title="Continue as Guest"
              variant="secondary"
              icon="person-outline"
              fullWidth
              disabled={submitting}
              onPress={continueAsGuest}
            />
          </View>
        </Card>

        <View style={styles.footer}>
          <AppText variant="bodySmall" tone="secondary">
            Don&apos;t have an account?
          </AppText>
          <Button
            title="Create Account"
            variant="outline"
            size="sm"
            onPress={() => navigation.navigate('Register')}
          />
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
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
  forgotBtn: {
    alignSelf: 'flex-end',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
});
