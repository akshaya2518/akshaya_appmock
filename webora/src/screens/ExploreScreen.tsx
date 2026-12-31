import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Card, IconBadge, ScreenContainer } from '../components';
import { useTheme } from '../theme';

export function ExploreScreen() {
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const swatches = [
    { name: 'Navy', hex: colors.navy },
    { name: 'Cyan', hex: colors.cyan },
    { name: 'Surface', hex: colors.surface },
    { name: 'Border', hex: colors.borderStrong },
  ];

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <AppText variant="h1">Design System</AppText>
        <AppText variant="bodySmall" tone="secondary">
          Reusable tokens, typography, buttons, cards, and icons for Webora.
        </AppText>
      </View>

      <Card>
        <AppText variant="overline" tone="cyan">
          Color Palette
        </AppText>
        <View style={styles.swatchRow}>
          {swatches.map((swatch) => (
            <View key={swatch.name} style={styles.swatchItem}>
              <View
                style={[
                  styles.swatchBox,
                  {
                    backgroundColor: swatch.hex,
                    borderColor: colors.border,
                    borderRadius: radii.sm,
                  },
                ]}
              />
              <AppText variant="label">{swatch.name}</AppText>
              <AppText variant="bodySmall" tone="muted">
                {swatch.hex}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <AppText variant="overline" tone="cyan">
          Typography
        </AppText>
        <View style={styles.typeStack}>
          <AppText variant="display">Display Title</AppText>
          <AppText variant="h1">Heading 1</AppText>
          <AppText variant="h2">Heading 2</AppText>
          <AppText variant="h3">Heading 3</AppText>
          <AppText variant="body" tone="secondary">
            Body copy optimized for crisp readability in dark and light modes.
          </AppText>
          <AppText variant="label" tone="cyan">
            LABEL • STATUS TOKEN
          </AppText>
        </View>
      </Card>

      <Card>
        <AppText variant="overline" tone="cyan">
          Buttons
        </AppText>
        <View style={styles.buttonStack}>
          <Button title="Primary Action" icon="shield-outline" />
          <Button title="Secondary Action" variant="secondary" icon="key-outline" />
          <Button title="Outline Action" variant="outline" icon="scan-outline" />
          <Button title="Ghost Action" variant="ghost" icon="flash-outline" />
        </View>
      </Card>

      <Card>
        <AppText variant="overline" tone="cyan">
          Iconography
        </AppText>
        <View style={styles.iconRow}>
          <IconBadge name="shield-checkmark-outline" tone="cyan" />
          <IconBadge name="lock-closed-outline" tone="navy" />
          <IconBadge name="checkmark-circle-outline" tone="success" />
          <IconBadge name="warning-outline" tone="warning" />
          <IconBadge name="alert-circle-outline" tone="error" />
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  swatchRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  swatchItem: {
    minWidth: 70,
    gap: 4,
  },
  swatchBox: {
    height: 44,
    width: '100%',
    borderWidth: 1,
  },
  typeStack: {
    gap: 6,
    marginTop: 8,
  },
  buttonStack: {
    gap: 10,
    marginTop: 10,
  },
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 10,
  },
});
