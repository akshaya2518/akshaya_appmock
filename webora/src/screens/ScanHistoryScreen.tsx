import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppText,
  Button,
  Card,
  IconBadge,
  Input,
  ScreenContainer,
} from '../components';
import { useAuth } from '../context/AuthContext';
import {
  clearScanHistory,
  deleteScanHistoryEntry,
  loadScanHistory,
  type ScanHistoryEntry,
} from '../services';
import { useTheme } from '../theme';
import type { RootStackParamList } from '../types/navigation';
import type { RiskLevel } from '../utils';

type Filter = 'all' | RiskLevel;
type NavProp = NativeStackNavigationProp<RootStackParamList>;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'safe', label: 'Safe' },
  { key: 'suspicious', label: 'Suspicious' },
  { key: 'dangerous', label: 'Dangerous' },
];

export function ScanHistoryScreen() {
  const navigation = useNavigation<NavProp>();
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const [entries, setEntries] = useState<ScanHistoryEntry[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  useFocusEffect(
    useCallback(() => {
      loadScanHistory(user?.uid).then(setEntries);
    }, [user?.uid])
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      const matchesRisk = filter === 'all' || item.risk === filter;
      const matchesQuery =
        !q ||
        item.url.toLowerCase().includes(q) ||
        item.categories.some((cat) => cat.toLowerCase().includes(q));
      return matchesRisk && matchesQuery;
    });
  }, [entries, filter, query]);

  const handleDelete = async (id: string) => {
    const updated = await deleteScanHistoryEntry(id, user?.uid);
    setEntries(updated);
  };

  const handleClearAll = async () => {
    await clearScanHistory(user?.uid);
    setEntries([]);
  };

  const getTone = (risk: RiskLevel) =>
    risk === 'safe' ? 'success' : risk === 'suspicious' ? 'warning' : 'error';

  const getIcon = (risk: RiskLevel) =>
    risk === 'safe'
      ? 'checkmark-circle-outline'
      : risk === 'suspicious'
        ? 'warning-outline'
        : 'alert-circle-outline';

  return (
    <ScreenContainer scrollable>
      <Card>
        <View style={styles.section}>
          <Input
            label="Search History"
            placeholder="Search URL or category..."
            icon="search-outline"
            autoCapitalize="none"
            value={query}
            onChangeText={setQuery}
          />
          <View style={styles.filterRow}>
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <Pressable
                  key={f.key}
                  onPress={() => setFilter(f.key)}
                  style={[
                    styles.pill,
                    {
                      backgroundColor: active ? colors.cyan : colors.surfaceAlt,
                      borderColor: active ? colors.cyan : colors.border,
                      borderRadius: radii.full,
                    },
                  ]}
                >
                  <AppText
                    variant="label"
                    style={{ color: active ? colors.textOnCyan : colors.textSecondary }}
                  >
                    {f.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Card>

      <View style={styles.summaryRow}>
        <AppText variant="label" tone="secondary">
          {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
        </AppText>
        {entries.length > 0 ? (
          <Button
            title="Clear All"
            variant="ghost"
            size="sm"
            icon="trash-outline"
            onPress={handleClearAll}
          />
        ) : null}
      </View>

      {filtered.length === 0 ? (
        <Card variant="outlined">
          <AppText variant="bodySmall" tone="muted">
            No matching scan records found. Scan a website from the Dashboard to build your history.
          </AppText>
        </Card>
      ) : (
        <View style={styles.list}>
          {filtered.map((item) => (
            <Card key={item.id}>
              <View style={styles.section}>
                <View style={styles.itemHeader}>
                  <IconBadge
                    name={getIcon(item.risk)}
                    tone={getTone(item.risk)}
                    containerSize={40}
                    size={22}
                  />
                  <View style={styles.flex}>
                    <AppText variant="label" numberOfLines={1}>
                      {item.url}
                    </AppText>
                    <AppText variant="bodySmall" tone="secondary">
                      {item.risk.toUpperCase()} • Risk {item.riskPoints}/100 • {item.date}
                    </AppText>
                  </View>
                </View>

                <AppText variant="bodySmall" tone="muted">
                  Categories: {item.categories.join(', ')}
                </AppText>

                <View style={styles.actions}>
                  <Button
                    title="View Report"
                    variant="secondary"
                    size="sm"
                    icon="document-text-outline"
                    onPress={() => navigation.navigate('Analysis', { url: item.url })}
                    style={styles.flex}
                  />
                  <Button
                    title="Delete"
                    variant="outline"
                    size="sm"
                    icon="trash-outline"
                    onPress={() => handleDelete(item.id)}
                  />
                </View>
              </View>
            </Card>
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  section: {
    gap: 10,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  list: {
    gap: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
});
