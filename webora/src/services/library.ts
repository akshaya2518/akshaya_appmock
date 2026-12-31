import AsyncStorage from '@react-native-async-storage/async-storage';

export type LibraryCategory =
  | 'Articles'
  | 'Safety Guidelines'
  | 'Learning Resources';

export interface LibraryItem {
  id: string;
  title: string;
  category: LibraryCategory;
  content: string;
  savedAt: string;
}

const DEFAULT_ITEMS: LibraryItem[] = [
  {
    id: 'lib-1',
    title: 'How to Read a URL Safely',
    category: 'Articles',
    content:
      'Always identify the root domain right before the first slash. Subdomains before it can include any brand name to mislead readers.',
    savedAt: 'Offline Default',
  },
  {
    id: 'lib-2',
    title: 'OTP & Banking Fraud Checklist',
    category: 'Safety Guidelines',
    content:
      'Never share OTPs, PINs, or CVVs. Call only the official number on the back of your card and report fraud immediately at 1930 (India).',
    savedAt: 'Offline Default',
  },
  {
    id: 'lib-3',
    title: 'Why HTTPS Alone Is Not Enough',
    category: 'Learning Resources',
    content:
      'HTTPS encrypts data in transit but does not verify whether the website owner is trustworthy. Phishing sites routinely use HTTPS.',
    savedAt: 'Offline Default',
  },
];

function getLibraryKey(userId?: string | null): string {
  return `@webora/library/${userId ?? 'guest'}`;
}

export async function loadLibrary(userId?: string | null): Promise<LibraryItem[]> {
  try {
    const raw = await AsyncStorage.getItem(getLibraryKey(userId));
    if (!raw) {
      await AsyncStorage.setItem(getLibraryKey(userId), JSON.stringify(DEFAULT_ITEMS));
      return DEFAULT_ITEMS;
    }
    return JSON.parse(raw) as LibraryItem[];
  } catch {
    return DEFAULT_ITEMS;
  }
}

export async function addLibraryItem(
  item: Omit<LibraryItem, 'id' | 'savedAt'>,
  userId?: string | null
): Promise<LibraryItem[]> {
  const current = await loadLibrary(userId);
  const newItem: LibraryItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    savedAt: new Date().toLocaleDateString(),
  };
  const updated = [newItem, ...current];
  try {
    await AsyncStorage.setItem(getLibraryKey(userId), JSON.stringify(updated));
  } catch {
    // Ignore non-critical storage write errors.
  }
  return updated;
}

export async function deleteLibraryItem(
  id: string,
  userId?: string | null
): Promise<LibraryItem[]> {
  const current = await loadLibrary(userId);
  const updated = current.filter((item) => item.id !== id);
  try {
    await AsyncStorage.setItem(getLibraryKey(userId), JSON.stringify(updated));
  } catch {
    // Ignore non-critical storage write errors.
  }
  return updated;
}
