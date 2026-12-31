import AsyncStorage from '@react-native-async-storage/async-storage';
import { evaluateWebsiteRisk, type RiskLevel } from '../utils';

export interface ScanHistoryEntry {
  id: string;
  url: string;
  hostname: string;
  date: string;
  score: number;
  riskPoints: number;
  risk: RiskLevel;
  categories: string[];
  summary: string;
  indicators: string[];
}

function getHistoryKey(userId?: string | null): string {
  return `@webora/scan_history/${userId ?? 'guest'}`;
}

export async function loadScanHistory(userId?: string | null): Promise<ScanHistoryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(getHistoryKey(userId));
    if (!raw) return [];
    return JSON.parse(raw) as ScanHistoryEntry[];
  } catch {
    return [];
  }
}

export async function saveScanToHistory(
  url: string,
  userId?: string | null
): Promise<ScanHistoryEntry[]> {
  const assessment = evaluateWebsiteRisk(url);
  const entry: ScanHistoryEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    url: assessment.url,
    hostname: assessment.hostname,
    date: new Date().toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }),
    score: assessment.score,
    riskPoints: assessment.riskPoints,
    risk: assessment.risk,
    categories:
      assessment.indicators.length > 0
        ? Array.from(new Set(assessment.indicators.map((i) => i.title)))
        : ['Clean Domain'],
    summary: assessment.summary,
    indicators:
      assessment.indicators.length > 0
        ? assessment.indicators.map((i) => `${i.title}: ${i.detail}`)
        : ['No common warning indicators detected.'],
  };

  const current = await loadScanHistory(userId);
  const updated = [entry, ...current.filter((item) => item.url !== entry.url)].slice(0, 50);

  try {
    await AsyncStorage.setItem(getHistoryKey(userId), JSON.stringify(updated));
  } catch {
    // Ignore non-critical storage write errors.
  }

  return updated;
}

export async function deleteScanHistoryEntry(
  id: string,
  userId?: string | null
): Promise<ScanHistoryEntry[]> {
  const current = await loadScanHistory(userId);
  const updated = current.filter((item) => item.id !== id);
  try {
    await AsyncStorage.setItem(getHistoryKey(userId), JSON.stringify(updated));
  } catch {
    // Ignore non-critical storage write errors.
  }
  return updated;
}

export async function clearScanHistory(userId?: string | null): Promise<void> {
  try {
    await AsyncStorage.removeItem(getHistoryKey(userId));
  } catch {
    // Ignore non-critical storage write errors.
  }
}
