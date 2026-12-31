export type RiskLevel = 'safe' | 'suspicious' | 'dangerous';

export interface RiskIndicator {
  code:
    | 'INSECURE_HTTP'
    | 'IP_ADDRESS'
    | 'URL_SHORTENER'
    | 'MISSPELLED_DOMAIN'
    | 'SUSPICIOUS_SUBDOMAIN'
    | 'MISLEADING_DOMAIN'
    | 'UNUSUAL_CHARACTERS'
    | 'RISKY_TLD'
    | 'SUSPICIOUS_KEYWORD';
  severity: 'low' | 'medium' | 'high';
  title: string;
  detail: string;
  points: number;
}

export interface RiskAssessment {
  url: string;
  hostname: string;
  risk: RiskLevel;
  score: number; // 0 (highest risk) to 100 (safest)
  riskPoints: number;
  summary: string;
  indicators: RiskIndicator[];
}

const KNOWN_BRANDS = [
  'google',
  'paypal',
  'amazon',
  'apple',
  'microsoft',
  'facebook',
  'instagram',
  'netflix',
  'github',
  'linkedin',
];

const URL_SHORTENERS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'cutt.ly',
  'rebrand.ly',
  'rb.gy',
];

const RISKY_TLDS = ['.xyz', '.top', '.zip', '.click', '.tk', '.ml', '.gq', '.cf'];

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

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;

function levenshtein(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[][] = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function normalizeLookalikes(value: string): string {
  return value
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/5/g, 's')
    .replace(/rn/g, 'm');
}

function getRootDomainParts(hostname: string): { sld: string; subdomains: string[] } {
  const labels = hostname.toLowerCase().split('.').filter(Boolean);
  if (labels.length < 2) {
    return { sld: labels[0] ?? '', subdomains: [] };
  }
  return {
    sld: labels[labels.length - 2] ?? '',
    subdomains: labels.slice(0, labels.length - 2),
  };
}

export function evaluateWebsiteRisk(rawInput: string): RiskAssessment {
  const trimmed = rawInput.trim();
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let hostname = '';
  let protocol = 'https:';
  let pathname = '';

  try {
    const parsed = new URL(normalized);
    hostname = parsed.hostname.toLowerCase();
    protocol = parsed.protocol;
    pathname = parsed.pathname.toLowerCase();
  } catch {
    hostname = normalized.replace(/^https?:\/\//i, '').split('/')[0]?.toLowerCase() ?? '';
  }

  const indicators: RiskIndicator[] = [];
  const lowerUrl = normalized.toLowerCase();

  // 1. Insecure HTTP
  if (protocol === 'http:') {
    indicators.push({
      code: 'INSECURE_HTTP',
      severity: 'medium',
      title: 'Insecure HTTP Protocol',
      detail: 'Uses unencrypted http:// instead of https://.',
      points: 30,
    });
  }

  // 2. IP-based URL
  if (IPV4_REGEX.test(hostname)) {
    indicators.push({
      code: 'IP_ADDRESS',
      severity: 'high',
      title: 'IP-Based URL',
      detail: `Uses raw IP address (${hostname}) instead of a domain name.`,
      points: 45,
    });
  }

  // 3. URL Shortener
  if (URL_SHORTENERS.includes(hostname)) {
    indicators.push({
      code: 'URL_SHORTENER',
      severity: 'medium',
      title: 'URL Shortener Detected',
      detail: `Uses shortened link service (${hostname}), hiding the real destination.`,
      points: 25,
    });
  }

  // 4. Unusual characters (@, punycode, non-ASCII, excessive hyphens)
  const hasAtSymbol = lowerUrl.includes('@');
  const hasPunycode = hostname.includes('xn--');
  const hasNonAscii = /[^\x00-\x7F]/.test(trimmed);
  const hyphenCount = (hostname.match(/-/g) ?? []).length;

  if (hasAtSymbol || hasPunycode || hasNonAscii || hyphenCount >= 3) {
    const reasons: string[] = [];
    if (hasAtSymbol) reasons.push('contains "@" symbol');
    if (hasPunycode) reasons.push('uses punycode encoding (xn--)');
    if (hasNonAscii) reasons.push('contains non-ASCII characters');
    if (hyphenCount >= 3) reasons.push('contains excessive hyphens');

    indicators.push({
      code: 'UNUSUAL_CHARACTERS',
      severity: hasAtSymbol || hasPunycode || hasNonAscii ? 'high' : 'medium',
      title: 'Unusual Characters',
      detail: `Address ${reasons.join(', ')}.`,
      points: hasAtSymbol || hasPunycode || hasNonAscii ? 35 : 20,
    });
  }

  const { sld, subdomains } = getRootDomainParts(hostname);
  const subdomainText = subdomains.join('.');

  // 5. Suspicious subdomains (depth or brand inside subdomain)
  const brandInSubdomain = KNOWN_BRANDS.find((brand) => subdomainText.includes(brand));
  if (subdomains.length >= 2 || brandInSubdomain) {
    indicators.push({
      code: 'SUSPICIOUS_SUBDOMAIN',
      severity: brandInSubdomain ? 'high' : 'medium',
      title: 'Suspicious Subdomain Structure',
      detail: brandInSubdomain
        ? `Places brand name "${brandInSubdomain}" inside a subdomain.`
        : 'Uses multiple nested subdomains commonly seen in phishing URLs.',
      points: brandInSubdomain ? 35 : 20,
    });
  }

  // 6. Misspelled domain (typosquatting) & Misleading domain
  if (sld && !KNOWN_BRANDS.includes(sld)) {
    const lookalike = normalizeLookalikes(sld);
    const misspelledBrand = KNOWN_BRANDS.find((brand) => {
      const dist = levenshtein(sld, brand);
      const normDist = levenshtein(lookalike, brand);
      return (dist === 1 || dist === 2 || normDist === 0) && Math.abs(sld.length - brand.length) <= 2;
    });

    if (misspelledBrand) {
      indicators.push({
        code: 'MISSPELLED_DOMAIN',
        severity: 'high',
        title: 'Possible Misspelled Domain',
        detail: `Domain "${sld}" closely resembles "${misspelledBrand}".`,
        points: 45,
      });
    } else {
      const embeddedBrand = KNOWN_BRANDS.find((brand) => sld.includes(brand));
      if (embeddedBrand) {
        indicators.push({
          code: 'MISLEADING_DOMAIN',
          severity: 'high',
          title: 'Misleading Domain Name',
          detail: `Domain "${sld}" embeds brand name "${embeddedBrand}" with extra words.`,
          points: 35,
        });
      }
    }
  }

  // 7. Risky TLD
  const riskyTld = RISKY_TLDS.find((tld) => hostname.endsWith(tld));
  if (riskyTld) {
    indicators.push({
      code: 'RISKY_TLD',
      severity: 'medium',
      title: 'High-Risk Domain Extension',
      detail: `Uses top-level domain (${riskyTld}) frequently abused in phishing.`,
      points: 25,
    });
  }

  // 8. Suspicious keywords
  const matchedKeyword = SUSPICIOUS_KEYWORDS.find(
    (kw) => sld.includes(kw) || pathname.includes(kw) || subdomainText.includes(kw)
  );
  if (matchedKeyword) {
    indicators.push({
      code: 'SUSPICIOUS_KEYWORD',
      severity: 'low',
      title: 'Sensitive Keyword Detected',
      detail: `Contains phishing-related keyword "${matchedKeyword}".`,
      points: 15,
    });
  }

  const riskPoints = indicators.reduce((sum, item) => sum + item.points, 0);
  const score = Math.max(0, 100 - Math.min(100, riskPoints));

  let risk: RiskLevel = 'safe';
  let summary = 'No common phishing or spoofing indicators detected.';
  if (riskPoints >= 50) {
    risk = 'dangerous';
    summary = 'Multiple high-risk indicators detected. Avoid opening this link.';
  } else if (riskPoints >= 20) {
    risk = 'suspicious';
    summary = 'Suspicious indicators found. Verify the website before interacting.';
  }

  return {
    url: normalized,
    hostname,
    risk,
    score,
    riskPoints,
    summary,
    indicators,
  };
}
