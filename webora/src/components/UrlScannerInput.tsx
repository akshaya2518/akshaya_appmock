import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../theme';
import { parseAndValidateUrl, type ParsedUrlResult } from '../utils';
import { Button } from './Button';
import { Input } from './Input';
import { AppText } from './Typography';

type UrlScannerInputProps = {
  onScan: (parsed: Required<Pick<ParsedUrlResult, 'normalizedUrl' | 'hostname' | 'isHttps'>> & ParsedUrlResult) => void;
};

export function UrlScannerInput({ onScan }: UrlScannerInputProps) {
  const { theme } = useTheme();
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');

  const handleChangeText = (value: string) => {
    setUrlInput(value);
    if (error) {
      setError('');
    }
  };

  const handlePaste = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) {
      setUrlInput(text.trim());
      setError('');
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setError('');
  };

  const handleScan = () => {
    const parsed = parseAndValidateUrl(urlInput);
    if (!parsed.valid || !parsed.normalizedUrl || !parsed.hostname) {
      setError(parsed.error ?? 'Invalid URL.');
      return;
    }

    setError('');
    onScan({
      ...parsed,
      normalizedUrl: parsed.normalizedUrl,
      hostname: parsed.hostname,
      isHttps: Boolean(parsed.isHttps),
    });
    setUrlInput('');
  };

  const preview = urlInput.trim() ? parseAndValidateUrl(urlInput) : null;

  return (
    <View style={styles.container}>
      <Input
        label="Website URL"
        placeholder="https://example.com"
        icon="globe-outline"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        value={urlInput}
        onChangeText={handleChangeText}
        error={error}
      />

      {preview && preview.valid && !error ? (
        <AppText
          variant="bodySmall"
          style={{ color: preview.isHttps ? theme.colors.success : theme.colors.warning }}
        >
          {preview.isHttps
            ? `Valid HTTPS URL • Host: ${preview.hostname}`
            : `Valid HTTP URL (not encrypted) • Host: ${preview.hostname}`}
        </AppText>
      ) : null}

      <View style={styles.utilityRow}>
        <Button
          title="Paste"
          variant="ghost"
          size="sm"
          icon="clipboard-outline"
          onPress={handlePaste}
          style={styles.flex}
        />
        <Button
          title="Clear"
          variant="outline"
          size="sm"
          icon="close-circle-outline"
          disabled={!urlInput}
          onPress={handleClear}
          style={styles.flex}
        />
      </View>

      <Button
        title="Scan Website"
        icon="scan-outline"
        fullWidth
        onPress={handleScan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  utilityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  flex: {
    flex: 1,
  },
});
