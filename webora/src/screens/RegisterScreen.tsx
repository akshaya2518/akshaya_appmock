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
import { getAuthErrorMessage } from '../services';
import { useTheme } from '../theme';
import type { AuthStackParamList } from '../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const { theme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    setError('');
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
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
      <ScreenContainer scrollable>
        <View style={styles.header}>
          <IconBadge name="person-add-outline" tone="cyan" containerSize={56} size={28} />
          <AppText variant="display">Create Account</AppText>
          <AppText variant="body" tone="secondary" style={styles.subtitle}>
            Join Webora to protect your browsing sessions.
          </AppText>
        </View>

        <Card>
          <View style={styles.form}>
            <Input
              label="Full Name"
              placeholder="Your name"
              icon="person-outline"
              autoCapitalize="words"
              value={name}
              onChangeText={setName}
            />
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
              placeholder="Minimum 6 characters"
              icon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
            />
            <Input
              label="Confirm Password"
              placeholder="Re-enter password"
              icon="shield-outline"
              isPassword
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            {error ? (
              <AppText variant="bodySmall" style={{ color: theme.colors.error }}>
                {error}
              </AppText>
            ) : null}
            <Button
              title="Register"
              icon="checkmark-circle-outline"
              size="lg"
              fullWidth
              loading={submitting}
              onPress={handleRegister}
            />
          </View>
        </Card>

        <View style={styles.footer}>
          <AppText variant="bodySmall" tone="secondary">
            Already have an account?
          </AppText>
          <Button
            title="Login"
            variant="outline"
            size="sm"
            onPress={() => navigation.navigate('Login')}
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
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
});
