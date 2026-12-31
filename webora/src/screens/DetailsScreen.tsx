import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText, Button, Card, ScreenContainer } from '../components';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route, navigation }: Props) {
  const { id, title, description } = route.params;

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.content}>
          <AppText variant="overline" tone="cyan">
            {id}
          </AppText>
          <AppText variant="h1" style={styles.title}>
            {title}
          </AppText>
          <AppText variant="body" style={styles.description}>
            {description}
          </AppText>
        </View>
      </Card>
      <Button
        title="Back to Overview"
        variant="outline"
        icon="arrow-back-outline"
        onPress={() => navigation.goBack()}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 8,
  },
  title: {
    color: '#FFFFFF',
  },
  description: {
    color: '#CBD5E1',
  },
});
