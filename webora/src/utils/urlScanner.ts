import { evaluateWebsiteRisk } from './riskEngine';

export type ScanRiskLevel = 'safe' | 'suspicious' | 'dangerous';

export interface ScanResult {
  id: string;
  url: string;
  risk: ScanRiskLevel;
  score: number;
  summary: string;
  indicators: string[];
  scannedAt: string;
}

export function analyzeUrl(rawInput: string): ScanResult {
  const assessment = evaluateWebsiteRisk(rawInput);

  return {
    id: `${Date.now()}`,
    url: assessment.url,
    risk: assessment.risk,
    score: assessment.score,
    summary: assessment.summary,
    indicators:
      assessment.indicators.length > 0
        ? assessment.indicators.map((item) => `${item.title}: ${item.detail}`)
        : ['Uses HTTPS with a standard domain format.'],
    scannedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export const INITIAL_SCANS: ScanResult[] = [
  {
    id: 'seed-1',
    url: 'https://developer.mozilla.org',
    risk: 'safe',
    score: 100,
    summary: 'Trusted documentation domain using HTTPS.',
    indicators: ['Uses HTTPS with a standard domain format.'],
    scannedAt: '09:40 AM',
  },
  {
    id: 'seed-2',
    url: 'http://verify-account-login.xyz/reset',
    risk: 'dangerous',
    score: 10,
    summary: 'Multiple high-risk indicators detected. Avoid opening this link.',
    indicators: [
      'Insecure HTTP Protocol: Uses unencrypted http:// instead of https://.',
      'High-Risk Domain Extension: Uses top-level domain (.xyz) frequently abused in phishing.',
      'Sensitive Keyword Detected: Contains phishing-related keyword "verify".',
    ],
    scannedAt: '09:15 AM',
  },
];
