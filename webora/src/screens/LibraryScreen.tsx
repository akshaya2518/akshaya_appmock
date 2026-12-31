import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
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
  addLibraryItem,
  deleteLibraryItem,
  loadLibrary,
  type LibraryCategory,
  type LibraryItem,
} from '../services';
import { useTheme } from '../theme';

type Filter = 'All' | LibraryCategory;

const CATEGORIES: LibraryCategory[] = [
  'Articles',
  'Safety Guidelines',
  'Learning Resources',
];

const FILTERS: Filter[] = ['All', ...CATEGORIES];

export function LibraryScreen() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { colors, radii } = theme;

  const [items, setItems] = useState<LibraryItem[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [newCategory, setNewCategory] = useState<LibraryCategory>('Articles');
  const [formError, setFormError] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadLibrary(user?.uid).then(setItems);
    }, [user?.uid])
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = filter === 'All' || item.category === filter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [filter, items, query]);

  const handleAdd = async () => {
    setFormError('');
    if (!title.trim() || !content.trim()) {
      setFormError('Please enter both a title and summary note.');
      return;
    }
    const updated = await addLibraryItem(
      {
        title: title.trim(),
        content: content.trim(),
        category: newCategory,
      },
      user?.uid
    );
    setItems(updated);
    setTitle('');
    setContent('');
    setShowAddForm(false);
  };

  const handleDelete = async (id: string) => {
    const updated = await deleteLibraryItem(id, user?.uid);
    setItems(updated);
  };

  const getIcon = (category: LibraryCategory) => {
    if (category === 'Articles') return 'newspaper-outline' as const;
    if (category === 'Safety Guidelines') return 'shield-checkmark-outline' as const;
    return 'book-outline' as const;
  };

  return (
    <ScreenContainer scrollable>
      <Card variant="accent">
        <View style={styles.section}>
          <AppText variant="overline" tone="cyan">
            Offline Reference Library
          </AppText>
          <AppText variant="h2" style={styles.whiteText}>
            Your Saved Knowledge Base
          </AppText>
          <AppText variant="bodySmall" style={styles.mutedLight}>
            Bookmark articles, safety guidelines, and learning resources for instant offline access.
          </AppText>
          <Button
            title={showAddForm ? 'Close Bookmark Form' : 'Add Bookmark'}
            icon={showAddForm ? 'close-outline' : 'bookmark-outline'}
            size="sm"
            onPress={() => setShowAddForm((prev) => !prev)}
          />
        </View>
      </Card>

      {showAddForm ? (
        <Card>
          <View style={styles.section}>
            <AppText variant="overline" tone="cyan">
              New Offline Bookmark
            </AppText>
            <Input
              label="Title"
              placeholder="e.g. Check root domain first"
              icon="bookmark-outline"
              value={title}
              onChangeText={setTitle}
            />
            <Input
              label="Notes / Summary"
              placeholder="Write key takeaways for offline reading..."
              icon="document-text-outline"
              value={content}
              onChangeText={setContent}
              error={formError}
            />
            <View style={styles.filterRow}>
              {CATEGORIES.map((cat) => {
                const active = newCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setNewCategory(cat)}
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
                      {cat}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
            <Button
              title="Save Bookmark"
              icon="save-outline"
              fullWidth
              onPress={handleAdd}
            />
          </View>
        </Card>
      ) : null}

      <Card>
        <View style={styles.section}>
          <Input
            label="Search Library"
            placeholder="Search saved articles & guides..."
            icon="search-outline"
            value={query}
            onChangeText={setQuery}
          />
          <View style={styles.filterRow}>
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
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
                    {f}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Card>

      {filtered.length === 0 ? (
        <Card variant="outlined">
          <AppText variant="bodySmall" tone="muted">
            No saved bookmarks match your search or category filter.
          </AppText>
        </Card>
      ) : (
        <View style={styles.list}>
          {filtered.map((item) => (
            <Card key={item.id}>
              <View style={styles.section}>
                <View style={styles.itemHeader}>
                  <IconBadge
                    name={getIcon(item.category)}
                    tone="cyan"
                    containerSize={40}
                    size={20}
                  />
                  <View style={styles.flex}>
                    <AppText variant="h3">{item.title}</AppText>
                    <AppText variant="bodySmall" tone="muted">
                      {item.category} • {item.savedAt}
                    </AppText>
                  </View>
                </View>
                <AppText variant="bodySmall" tone="secondary">
                  {item.content}
                </AppText>
                <Button
                  title="Delete Bookmark"
                  variant="outline"
                  size="sm"
                  icon="trash-outline"
                  onPress={() => handleDelete(item.id)}
                />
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
  whiteText: {
    color: '#FFFFFF',
  },
  mutedLight: {
    color: '#CBD5E1',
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
  list: {
    gap: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
