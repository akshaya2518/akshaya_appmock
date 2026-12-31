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

const SUSPICIOUS_KEYWORDS = [
  'login',
  'verify',
  'secure-update',
  'bank',
  'password',
  'account',
  'free-gift',
  'urgent',
  'suspended',
];

const RISKY_TLDS = ['.xyz', '.top', '.zip', '.click', '.tk', '.ml'];

export function analyzeUrl(rawInput: string): ScanResult {
  const trimmed = rawInput.trim();
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const lower = normalized.toLowerCase();
  const indicators: string[] = [];
  let riskPoints = 0;

  if (lower.startsWith('http://')) {
    indicators.push('Uses insecure HTTP instead of HTTPS.');
    riskPoints += 35;
  }

  if (/^https?:\/\/\d{1,3}(\.\d{1,3}){3}/.test(lower)) {
    indicators.push('Uses a raw IP address instead of a domain name.');
    riskPoints += 40;
  }

  const matchedKeyword = SUSPICIOUS_KEYWORDS.find((kw) => lower.includes(kw));
  if (matchedKeyword) {
    indicators.push(`Contains sensitive keyword "${matchedKeyword}".`);
    riskPoints += 25;
  }

  const riskyTld = RISKY_TLDS.find((tld) => lower.includes(`${tld}/`) || lower.endsWith(tld));
  if (riskyTld) {
    indicators.push(`Uses a high-risk top-level domain (${riskyTld}).`);
    riskPoints += 30;
  }

  if (normalized.length > 75) {
    indicators.push('Unusually long URL may conceal the real destination.');
    riskPoints += 15;
  }

  const host = normalized.replace(/^https?:\/\//i, '').split('/')[0] ?? '';
  if (host.split('.').length >= 4) {
    indicators.push('Contains many subdomains, a common phishing pattern.');
    riskPoints += 20;
  }

  const score = Math.max(0, 100 - Math.min(100, riskPoints));
  let risk: ScanRiskLevel = 'safe';
  let summary = 'No common phishing indicators detected.';

  if (riskPoints >= 50) {
    risk = 'dangerous';
    summary = 'Multiple high-risk indicators detected. Avoid opening this link.';
  } else if (riskPoints >= 20) {
    risk = 'suspicious';
    summary = 'Some suspicious signals found. Verify the domain carefully.';
  }

  return {
    id: `${Date.now()}`,
    url: normalized,
    risk,
    score,
    summary,
    indicators: indicators.length > 0 ? indicators : ['Uses HTTPS with a standard domain format.'],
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
      'Uses insecure HTTP instead of HTTPS.',
      'Contains sensitive keyword "verify".',
      'Uses a high-risk top-level domain (.xyz).',
    ],
    scannedAt: '09:15 AM',
  },
];
